import { useState, useEffect } from 'react'
import { getAttestations, type AttestationRecord } from '../lib/read'
import {
  PROJECT_SHIPPED_SCHEMA,
  SKILL_CLAIM_SCHEMA,
} from '../lib/schemas'
import { getAttestationUrl } from '../lib/eas'
import { SEED_PROJECTS, SEED_SKILLS, type SeedProject, type SeedSkill } from '../lib/seed'

export function Handscroll() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [projectAttestations, setProjectAttestations] = useState<AttestationRecord[]>([])
  const [skillAttestations, setSkillAttestations] = useState<AttestationRecord[]>([])

  const loadData = async () => {
    setLoading(true)
    setError(null)
    try {
      const [projects, skills] = await Promise.all([
        getAttestations(PROJECT_SHIPPED_SCHEMA),
        getAttestations(SKILL_CLAIM_SCHEMA),
      ])
      setProjectAttestations(projects)
      setSkillAttestations(skills)
    } catch (err: unknown) {
      console.error('Handscroll archive error:', err)
      setError('The archive is unreachable — try again')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadData()
  }, [])

  return (
    <div className="handscroll-wrapper">
      {/* Scroll controls / status banner */}
      <div className="handscroll-status-bar">
        <div className="status-indicator">
          <span className="pulsing-dot">●</span>
          <span className="mono-label" style={{ color: 'var(--text-muted)' }}>
            HANDSCROLL UNROLLING // RIGHT TO LEFT (RTL)
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="chamfer-tag mono-label status-pill">
            BASE SEPOLIA: 84532
          </span>
          {error && (
            <button
              type="button"
              onClick={() => void loadData()}
              className="chamfer-tag mono-label retry-btn"
            >
              Retry Archive
            </button>
          )}
        </div>
      </div>

      {/* Main scroll track */}
      <div className="scroll-outer-viewport">
        <div className="scroll-track">
          {/* 1. Identity Section (Scroll Header / Dowel) */}
          <section className="scroll-section identity-section">
            <div className="dowel-strip" />
            <div className="section-content">
              <div className="chamfer-tag mono-label section-tag">
                SECTION I // IDENTITY
              </div>

              <div className="identity-body">
                <div className="author-callsign">
                  <span className="callsign-label">0xSrcAura</span>
                  <span className="author-role mono-label">Systems & Application Architect</span>
                </div>

                <div className="pitch-block">
                  <h2 className="pitch-title">
                    &ldquo;Don&apos;t trust my resume, <span className="accent-text">verify it.</span>&rdquo;
                  </h2>
                  <p className="pitch-subtext">
                    All engineering claims, production repositories, and core technologies
                    are committed to the Ethereum Attestation Service on Base Sepolia.
                    Every entry below links directly to immutable cryptographic proof.
                  </p>
                </div>

                <div className="metadata-grid">
                  <div className="meta-item">
                    <span className="meta-label">ATTESTER</span>
                    <span className="meta-value">0xSrcAura</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">CHAIN</span>
                    <span className="meta-value">Base Sepolia (84532)</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">LEDGER</span>
                    <span className="meta-value">EAS Contracts</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">STATUS</span>
                    <span className="meta-value active-status">VERIFIED ISSUER</span>
                  </div>
                </div>

                <div className="scroll-guidance mono-label">
                  ← UNROLL LEFTWARD FOR SHIPPED PROJECTS &amp; STACK
                </div>
              </div>
            </div>
          </section>

          {/* 2. Projects Section */}
          <section className="scroll-section">
            <div className="section-content">
              <div className="section-header-row">
                <div className="chamfer-tag mono-label section-tag">
                  SECTION II // SHIPPED SYSTEMS
                </div>
                <span className="mono-label count-indicator">
                  {loading ? 'READING...' : `${Math.max(projectAttestations.length, SEED_PROJECTS.length)} CLAIMS`}
                </span>
              </div>

              {loading ? (
                <div className="skeleton-grid">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="chamfer-box skeleton-card" />
                  ))}
                </div>
              ) : projectAttestations.length > 0 ? (
                <div className="cards-column">
                  {projectAttestations.map((att) => {
                    const repo = (att.decoded?.repo as string) ?? 'Repository'
                    const url = (att.decoded?.url as string) ?? ''
                    const role = (att.decoded?.role as string) ?? 'Author'
                    const stack = (att.decoded?.stack as string) ?? ''
                    const date = att.decoded?.date
                      ? new Date(Number(att.decoded.date) * 1000).toLocaleDateString()
                      : new Date(att.time * 1000).toLocaleDateString()
                    const repoName = repo.split('/').pop() ?? repo

                    return (
                      <article key={att.uid} className="chamfer-box claim-card">
                        <div className="card-top-row">
                          <h3 className="card-title">{repoName}</h3>
                          <span className="chamfer-tag mono-label verified-tag">ON-CHAIN</span>
                        </div>

                        <div className="role-stack-line">
                          <span className="role-text mono-label">{role}</span>
                          <span className="date-text mono-label">{date}</span>
                        </div>

                        <p className="stack-text mono-label">STACK: {stack}</p>

                        <div className="card-footer-row">
                          <div className="links-group">
                            <a href={repo} target="_blank" rel="noopener noreferrer" className="mono-label text-link">
                              Repo ↗
                            </a>
                            {url && url !== repo && (
                              <a href={url} target="_blank" rel="noopener noreferrer" className="mono-label text-link">
                                Live ↗
                              </a>
                            )}
                          </div>

                          <a
                            href={getAttestationUrl(att.uid)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="chamfer-tag mono-label verify-button"
                          >
                            Verify ({att.uid.slice(0, 6)}...{att.uid.slice(-4)}) ↗
                          </a>
                        </div>
                      </article>
                    )
                  })}
                </div>
              ) : (
                <div className="cards-column">
                  {SEED_PROJECTS.map((p: SeedProject) => (
                    <article key={p.repo} className="chamfer-box claim-card">
                      <div className="card-top-row">
                        <h3 className="card-title">{p.repo.split('/').pop()}</h3>
                        <span className="chamfer-tag mono-label seed-tag">CANONICAL CLAIM</span>
                      </div>

                      <div className="role-stack-line">
                        <span className="role-text mono-label">{p.role}</span>
                        <span className="date-text mono-label">
                          {new Date(p.date * 1000).toLocaleDateString()}
                        </span>
                      </div>

                      <p className="card-description">{p.description}</p>
                      <p className="stack-text mono-label">STACK: {p.stack}</p>

                      <div className="card-footer-row">
                        <div className="links-group">
                          <a href={p.repo} target="_blank" rel="noopener noreferrer" className="mono-label text-link">
                            Repo ↗
                          </a>
                          {p.url && (
                            <a href={p.url} target="_blank" rel="noopener noreferrer" className="mono-label text-link">
                              Live ↗
                            </a>
                          )}
                        </div>

                        <a
                          href="/attest"
                          className="chamfer-tag mono-label attest-prompt-button"
                        >
                          Sign On-Chain ↗
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* 3. Technical Stack Section */}
          <section className="scroll-section">
            <div className="section-content">
              <div className="section-header-row">
                <div className="chamfer-tag mono-label section-tag">
                  SECTION III // STACK &amp; CAPABILITIES
                </div>
                <span className="mono-label count-indicator">
                  {loading ? 'READING...' : `${Math.max(skillAttestations.length, SEED_SKILLS.length)} SKILLS`}
                </span>
              </div>

              {loading ? (
                <div className="skeleton-grid">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="chamfer-box skeleton-card" />
                  ))}
                </div>
              ) : skillAttestations.length > 0 ? (
                <div className="cards-column">
                  {skillAttestations.map((att) => {
                    const skillName = (att.decoded?.skill as string) ?? 'Skill'
                    const evidenceUrl = (att.decoded?.evidenceUrl as string) ?? ''
                    const level = (att.decoded?.level as string) ?? 'Verified'

                    return (
                      <article key={att.uid} className="chamfer-box claim-card">
                        <div className="card-top-row">
                          <h3 className="card-title">{skillName}</h3>
                          <span className="chamfer-tag mono-label verified-tag">ON-CHAIN</span>
                        </div>

                        <p className="role-text mono-label">{level}</p>

                        <div className="card-footer-row" style={{ marginTop: '0.5rem' }}>
                          <a href={evidenceUrl} target="_blank" rel="noopener noreferrer" className="mono-label text-link">
                            Evidence Repo ↗
                          </a>

                          <a
                            href={getAttestationUrl(att.uid)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="chamfer-tag mono-label verify-button"
                          >
                            Verify ({att.uid.slice(0, 6)}...{att.uid.slice(-4)}) ↗
                          </a>
                        </div>
                      </article>
                    )
                  })}
                </div>
              ) : (
                <div className="cards-column">
                  {SEED_SKILLS.map((s: SeedSkill) => (
                    <article key={s.skill} className="chamfer-box claim-card">
                      <div className="card-top-row">
                        <h3 className="card-title">{s.skill}</h3>
                        <span className="chamfer-tag mono-label seed-tag">CANONICAL CLAIM</span>
                      </div>

                      <p className="role-text mono-label">{s.level}</p>

                      <div className="card-footer-row" style={{ marginTop: '0.5rem' }}>
                        <a href={s.evidenceUrl} target="_blank" rel="noopener noreferrer" className="mono-label text-link">
                          Evidence ↗
                        </a>

                        <a
                          href="/attest"
                          className="chamfer-tag mono-label attest-prompt-button"
                        >
                          Sign On-Chain ↗
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* 4. Reserved Chronicles */}
          <section className="scroll-section reserved-section">
            <div className="section-content">
              <div className="chamfer-tag mono-label section-tag reserved-tag">
                SECTION IV // RESERVED LANES
              </div>

              <div className="reserved-content">
                <div className="reserved-card">
                  <div className="mono-label lane-label">LANE A // SECURITY &amp; BOUNTIES</div>
                  <h4 className="reserved-title">BountyReport Protocol</h4>
                  <p className="reserved-text mono-label">
                    Schema registered on Base Sepolia. High-severity smart contract and systems
                    audit findings attested as disclosures occur.
                  </p>
                  <span className="chamfer-tag mono-label reserved-pill">SCHEMA READY</span>
                </div>

                <div className="reserved-card">
                  <div className="mono-label lane-label">LANE B // TENURE &amp; ORGS</div>
                  <h4 className="reserved-title">EmploymentClaim Protocol</h4>
                  <p className="reserved-text mono-label">
                    Schema registered on Base Sepolia. Cryptographically signed organizational
                    roles and tenure bounds.
                  </p>
                  <span className="chamfer-tag mono-label reserved-pill">SCHEMA READY</span>
                </div>
              </div>

              <div className="scroll-end-seal">
                <span className="seal-character">巻末</span>
                <span className="mono-label seal-caption">EMAKI // SCROLL TERMINUS</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Handscroll
