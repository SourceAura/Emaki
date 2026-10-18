# Emaki — 絵巻, the painted handscroll

A **Proof-of-Skill passport dApp**. Claims about 0xSrcAura (projects shipped,
stack, later bounty reports) are published on-chain as
[Ethereum Attestation Service](https://attest.org) attestations on
**Base Sepolia testnet**, verifiable by any employer in one click.

Pitch: *"don't trust my resume, verify it."*

## Stack

- **Astro JS (loyally)** + TypeScript + **bun**
- `@wagmi/core` + viem for chain logic; React islands (`astro add react`)
  only where wallet UI needs client state
- `@ethereum-attestation-service/eas-sdk` for schema registration + attestation
- Base Sepolia (chain id 84532) — **testnet only, no mainnet, no gas money**
- Deploy: Vercel

## Schemas (register once, reuse forever)

| Schema | Fields | Purpose |
|---|---|---|
| `ProjectShipped` | `string repo`, `string url`, `string role`, `string stack`, `uint64 date` | Projects he shipped |
| `SkillClaim` | `string skill`, `string evidenceUrl`, `string level` | Stack claims with proof |
| `BountyReport` | `string finding`, `string severity`, `string status` | Later: security lane |
| `EmploymentClaim` | `string org`, `string role`, `uint64 from`, `uint64 to` | Later: formal work |

## User flow

1. Visitor lands on the handscroll — it unrolls **right to left**, section by
   section: Identity → Projects → Stack → (later) Bounties.
2. Each section lists claims, each claim shows its attestation UID, timestamp,
   issuer address.
3. One click on "verify" opens the attestation on the EAS explorer
   (base-sepolia.easscan.org) — nothing to take on faith.
4. Behind a wallet gate: an attestation form so 0xSrcAura can sign new claims
   himself (his wallet is the issuer).

## Locked rules

- **Testnet only.** Never ask the user to fund mainnet gas.
- **Callsign only.** 0xSrcAura on everything public. The government name
  appears nowhere — not in code comments, not in docs, not in metadata.
- **No secrets in chat.** No private keys, no seed phrases, ever.
- **Astro + bun, loyally.** Never Next.js, never pnpm/npm on this build.
- **Design doctrine:** chamfered tags (no pills), mono micro-labels,
  Oasis '83 palette, quiet and futuristic. Matches the portfolio site.
- Achievable in days — momentum is the point. It builds in parallel with
  Euthymia polish, which is the long lane.

## Build phases

See `.prompts/emaki-00-overview.md` through `emaki-05-polish-deploy.md`.
Execute in order; each phase ends with a "done means" checklist.

## Seed data (attest these first)

- Euthymia — multiplayer web game client/server, TypeScript, Node
- Valence — XR shell, local-first, Python/TypeScript
- Portfolio concierge (Insei) — corpus, retrieval, Astro
- Emaki itself — yes, the dApp attests its own existence. That's the point.
- Skills: TypeScript, React/Next.js, Astro, wagmi/viem, Node, Python, Arch Linux
