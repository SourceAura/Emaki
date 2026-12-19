import { useState, useSyncExternalStore, type SyntheticEvent } from 'react'
import { getConnection, watchConnection } from '@wagmi/core'
import { config } from '../lib/wagmi'
import { attestClaim } from '../lib/attest'
import {
  PROJECT_SHIPPED_SCHEMA,
  PROJECT_SHIPPED_SCHEMA_STRING,
  SKILL_CLAIM_SCHEMA,
  SKILL_CLAIM_SCHEMA_STRING,
} from '../lib/schemas'
import { getAttestationUrl } from '../lib/eas'
import { SEED_PROJECTS, SEED_SKILLS } from '../lib/seed'

const emptySubscribe = () => () => {}

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
}

function useConnectionState() {
  return useSyncExternalStore(
    (callback) => watchConnection(config, { onChange: () => callback() }),
    () => getConnection(config),
    () => getConnection(config)
  )
}

type ClaimType = 'ProjectShipped' | 'SkillClaim'

export function AttestForm() {
  const mounted = useIsMounted()
  const connection = useConnectionState()
  const [claimType, setClaimType] = useState<ClaimType>('ProjectShipped')
  const [isPending, setIsPending] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successUid, setSuccessUid] = useState<string | null>(null)
  const [txHash, setTxHash] = useState<string | null>(null)

  // ProjectShipped Form State
  const [repo, setRepo] = useState('https://github.com/SourceAura/Emaki')
  const [url, setUrl] = useState('https://emaki.srcaura.io')
  const [role, setRole] = useState('Author & Architect')
  const [stack, setStack] = useState('Astro, Bun, TypeScript, EAS, Base Sepolia')
  const [date, setDate] = useState('2026-10-18')

  // SkillClaim Form State
  const [skill, setSkill] = useState('TypeScript')
  const [evidenceUrl, setEvidenceUrl] = useState('https://github.com/SourceAura/Euthymia')
  const [level, setLevel] = useState('Expert / Strict Mode Daily')

  if (!mounted) {
    return (
      <div className="chamfer-box" style={{ padding: '2rem', background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <p className="mono-label" style={{ color: 'var(--text-muted)' }}>Loading attestation module...</p>
      </div>
    )
  }

  const { isConnected, address } = connection

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsPending(true)
    setErrorMessage(null)
    setSuccessUid(null)
    setTxHash(null)

    try {
      if (claimType === 'ProjectShipped') {
        const unixTimestamp = BigInt(Math.floor(new Date(date).getTime() / 1000))
        const res = await attestClaim({
          schemaUid: PROJECT_SHIPPED_SCHEMA,
          schemaString: PROJECT_SHIPPED_SCHEMA_STRING,
          items: [
            { name: 'repo', value: repo, type: 'string' },
            { name: 'url', value: url, type: 'string' },
            { name: 'role', value: role, type: 'string' },
            { name: 'stack', value: stack, type: 'string' },
            { name: 'date', value: unixTimestamp, type: 'uint64' },
          ],
        })
        setSuccessUid(res.uid)
        setTxHash(res.txHash)
      } else {
        const res = await attestClaim({
          schemaUid: SKILL_CLAIM_SCHEMA,
          schemaString: SKILL_CLAIM_SCHEMA_STRING,
          items: [
            { name: 'skill', value: skill, type: 'string' },
            { name: 'evidenceUrl', value: evidenceUrl, type: 'string' },
            { name: 'level', value: level, type: 'string' },
          ],
        })
        setSuccessUid(res.uid)
        setTxHash(res.txHash)
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Attestation failed'
      setErrorMessage(msg)
    } finally {
      setIsPending(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', color: 'var(--text-main)', fontWeight: 600 }}>
          Sign Attestation // Base Sepolia
        </h2>
        <p className="mono-label" style={{ color: 'var(--text-muted)', marginTop: '0.35rem' }}>
          Publish cryptographic proof-of-work claims directly to the Ethereum Attestation Service.
        </p>
      </div>

      {!isConnected ? (
        <div className="chamfer-box" style={{
          padding: '2rem',
          background: 'var(--surface)',
          border: '1px solid rgba(212, 163, 115, 0.4)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
        }}>
          <span className="mono-label" style={{ color: 'var(--accent)', fontSize: '13px' }}>
            WALLET GATE // AUTH REQUIRED
          </span>
          <p className="mono-label" style={{ color: 'var(--text-muted)', maxWidth: '28rem' }}>
            Connect your author wallet (SrcAura) on Base Sepolia to sign and broadcast new attestations to the scroll.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {/* Claim type selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label className="mono-label" style={{ color: 'var(--text-muted)' }}>
              SELECT SCHEMA / CLAIM TYPE
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={() => setClaimType('ProjectShipped')}
                className="chamfer-tag mono-label"
                style={{
                  padding: '0.75rem 1rem',
                  background: claimType === 'ProjectShipped' ? 'var(--surface-raised)' : 'var(--surface)',
                  border: `1px solid ${claimType === 'ProjectShipped' ? 'var(--accent)' : 'var(--border)'}`,
                  color: claimType === 'ProjectShipped' ? 'var(--accent)' : 'var(--text-main)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                ProjectShipped
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Shipped repos & architecture
                </div>
              </button>

              <button
                type="button"
                onClick={() => setClaimType('SkillClaim')}
                className="chamfer-tag mono-label"
                style={{
                  padding: '0.75rem 1rem',
                  background: claimType === 'SkillClaim' ? 'var(--surface-raised)' : 'var(--surface)',
                  border: `1px solid ${claimType === 'SkillClaim' ? 'var(--accent)' : 'var(--border)'}`,
                  color: claimType === 'SkillClaim' ? 'var(--accent)' : 'var(--text-main)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                SkillClaim
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Stack & evidence URLs
                </div>
              </button>

              <div
                className="chamfer-tag mono-label"
                style={{
                  padding: '0.75rem 1rem',
                  background: 'var(--surface)',
                  border: '1px dashed var(--border)',
                  color: 'var(--text-muted)',
                  opacity: 0.5,
                  cursor: 'not-allowed',
                }}
              >
                BountyReport
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Coming later
                </div>
              </div>

              <div
                className="chamfer-tag mono-label"
                style={{
                  padding: '0.75rem 1rem',
                  background: 'var(--surface)',
                  border: '1px dashed var(--border)',
                  color: 'var(--text-muted)',
                  opacity: 0.5,
                  cursor: 'not-allowed',
                }}
              >
                EmploymentClaim
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Coming later
                </div>
              </div>
            </div>
          </div>

          {/* Quick presets */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <span className="mono-label" style={{ color: 'var(--text-muted)', fontSize: '10px' }}>
              LOAD SEED PRESET:
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {claimType === 'ProjectShipped'
                ? SEED_PROJECTS.map((p) => (
                    <button
                      key={p.repo}
                      type="button"
                      onClick={() => {
                        setRepo(p.repo)
                        setUrl(p.url)
                        setRole(p.role)
                        setStack(p.stack)
                        setDate(new Date(p.date * 1000).toISOString().split('T')[0])
                      }}
                      className="chamfer-tag mono-label"
                      style={{
                        padding: '0.25rem 0.5rem',
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-muted)',
                        fontSize: '10px',
                        cursor: 'pointer',
                      }}
                    >
                      {p.repo.split('/').pop()}
                    </button>
                  ))
                : SEED_SKILLS.map((s) => (
                    <button
                      key={s.skill}
                      type="button"
                      onClick={() => {
                        setSkill(s.skill)
                        setEvidenceUrl(s.evidenceUrl)
                        setLevel(s.level)
                      }}
                      className="chamfer-tag mono-label"
                      style={{
                        padding: '0.25rem 0.5rem',
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-muted)',
                        fontSize: '10px',
                        cursor: 'pointer',
                      }}
                    >
                      {s.skill}
                    </button>
                  ))}
            </div>
          </div>

          {/* Dynamic form fields */}
          {claimType === 'ProjectShipped' ? (
            <div className="chamfer-box" style={{ padding: '1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label className="mono-label" style={{ color: 'var(--text-muted)' }}>REPOSITORY URL (repo)</label>
                <input
                  type="url"
                  required
                  value={repo}
                  onChange={(e) => setRepo(e.target.value)}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    padding: '0.6rem 0.75rem',
                    color: 'var(--text-main)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label className="mono-label" style={{ color: 'var(--text-muted)' }}>LIVE DEMO / URL (url)</label>
                <input
                  type="url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    padding: '0.6rem 0.75rem',
                    color: 'var(--text-main)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label className="mono-label" style={{ color: 'var(--text-muted)' }}>ENGINEERING ROLE (role)</label>
                  <input
                    type="text"
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                      padding: '0.6rem 0.75rem',
                      color: 'var(--text-main)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.85rem',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label className="mono-label" style={{ color: 'var(--text-muted)' }}>DATE (uint64 date)</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                      padding: '0.6rem 0.75rem',
                      color: 'var(--text-main)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.85rem',
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label className="mono-label" style={{ color: 'var(--text-muted)' }}>TECHNOLOGY STACK (stack)</label>
                <input
                  type="text"
                  required
                  value={stack}
                  onChange={(e) => setStack(e.target.value)}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    padding: '0.6rem 0.75rem',
                    color: 'var(--text-main)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="chamfer-box" style={{ padding: '1.5rem', background: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label className="mono-label" style={{ color: 'var(--text-muted)' }}>SKILL NAME (skill)</label>
                <input
                  type="text"
                  required
                  value={skill}
                  onChange={(e) => setSkill(e.target.value)}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    padding: '0.6rem 0.75rem',
                    color: 'var(--text-main)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label className="mono-label" style={{ color: 'var(--text-muted)' }}>EVIDENCE REPO / URL (evidenceUrl)</label>
                <input
                  type="url"
                  required
                  value={evidenceUrl}
                  onChange={(e) => setEvidenceUrl(e.target.value)}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    padding: '0.6rem 0.75rem',
                    color: 'var(--text-main)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label className="mono-label" style={{ color: 'var(--text-muted)' }}>EXPERTISE LEVEL (level)</label>
                <input
                  type="text"
                  required
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    padding: '0.6rem 0.75rem',
                    color: 'var(--text-main)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                  }}
                />
              </div>
            </div>
          )}

          {/* Feedback states */}
          {errorMessage && (
            <div className="chamfer-box" style={{
              padding: '1rem 1.25rem',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              color: '#f87171',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
            }}>
              {errorMessage}
            </div>
          )}

          {successUid && (
            <div className="chamfer-box" style={{
              padding: '1.25rem',
              background: 'rgba(52, 211, 153, 0.1)',
              border: '1px solid rgba(52, 211, 153, 0.4)',
              color: '#34d399',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
            }}>
              <div style={{ fontWeight: 600 }}>Attestation Broadcast & Confirmed!</div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ color: 'var(--text-muted)' }}>UID:</span>
                <code style={{ color: 'var(--accent)' }}>{successUid}</code>
                <a
                  href={getAttestationUrl(successUid)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'underline', color: 'var(--teal)', marginLeft: '0.5rem' }}
                >
                  Verify on EASScan ↗
                </a>
              </div>
              {txHash && (
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  TX: <a href={`https://sepolia.basescan.org/tx/${txHash}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'var(--text-muted)' }}>{txHash} ↗</a>
                </div>
              )}
            </div>
          )}

          {/* Submit button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              type="submit"
              disabled={isPending}
              className="chamfer-tag mono-label"
              style={{
                padding: '0.75rem 1.75rem',
                background: 'var(--surface-raised)',
                border: '1px solid rgba(212, 163, 115, 0.6)',
                color: 'var(--accent)',
                cursor: isPending ? 'not-allowed' : 'pointer',
                opacity: isPending ? 0.6 : 1,
                fontSize: '12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              {isPending ? 'Waiting for signature...' : 'Sign Attestation'}
            </button>

            <span className="mono-label" style={{ color: 'var(--text-muted)', fontSize: '11px' }}>
              Signer: {address?.slice(0, 6)}...{address?.slice(-4)}
            </span>
          </div>
        </form>
      )}
    </div>
  )
}

export default AttestForm
