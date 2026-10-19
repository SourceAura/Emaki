# Emaki (絵巻) — Proof-of-Skill Passport

> "Don't trust my resume, verify it."

Emaki is a Proof-of-Skill passport dApp where claims about 0xSrcAura (shipped projects, engineering stack, architecture, and security reports) are published on-chain as [Ethereum Attestation Service (EAS)](https://attest.org) attestations on **Base Sepolia testnet**, verifiable by any observer in one click.

Presented as a traditional Japanese handscroll (絵巻) that unrolls right to left, Emaki provides cryptographic proof of engineering work directly backed by on-chain records on Base Sepolia.

---

## Architecture

```text
+-----------------------------------------------------------------------------------+
|                                 EMAKI CLIENT                                      |
|                                                                                   |
|  +------------------------+  +-------------------------+  +--------------------+  |
|  |     / (Handscroll)     |  |         /attest         |  |   /admin/register  |  |
|  |  RTL Unrolling Scroll  |  |  Interactive Sign Desk  |  |   Schema Registry  |  |
|  +-----------+------------+  +------------+------------+  +---------+----------+  |
+--------------|----------------------------|-------------------------|-------------+
               |                            |                         |
               | (Reads Indexer)            | (Signs Attestation)     | (Registers Schema)
               v                            v                         v
+-------------------------------+  +------------------------------------------------+
|       EAS GraphQL Indexer     |  |             Base Sepolia (Chain 84532)         |
|  base-sepolia.easscan.org/gql |  |                                                |
|                               |  |  +------------------+    +------------------+  |
|  - Real-time attestation data |  |  |   EAS Contract   |    |  SchemaRegistry  |  |
|  - Decoded schema fields      |  |  |  0x42...0021     |    |  0x42...0020     |  |
|  - Time-ordered stream        |  |  +------------------+    +------------------+  |
+-------------------------------+  +------------------------------------------------+
```

---

## Locked Rules

1. **Testnet only.** Base Sepolia (chain ID `84532`) and nothing else. Never request mainnet gas, never write code that defaults to a mainnet chain.
2. **Callsign only.** Every public surface says `0xSrcAura`. No government name anywhere — not in code, comments, docs, or metadata.
3. **No secrets.** Never ask for, print, or commit private keys or seed phrases. Testnet faucet links are fine to mention, not secrets.
4. **Astro + bun, loyally.** This is the stack doctrine. Never Next.js, never pnpm or npm. `bun` for all installs, scripts, and commands.
5. **Design doctrine:** Chamfered tags (no pills), mono micro-labels, Oasis '83 palette, quiet and futuristic. Near-black surfaces, restrained amber/sand accents. No purple gradients, no emoji iconography, no stock styling.
6. **TypeScript strict:** No `any` leaks, no dead code, no TODO comments left behind. Each phase ends green: `bun run typecheck` and `bun run build` pass.

---

## Base Sepolia Verified Contracts

Verified against official Ethereum Attestation Service deployments:

| Contract | Address |
|---|---|
| **EAS** | `0x4200000000000000000000000000000000000021` |
| **SchemaRegistry** | `0x4200000000000000000000000000000000000020` |
| **EASScan Explorer** | `https://base-sepolia.easscan.org` |
| **EAS GraphQL API** | `https://base-sepolia.easscan.org/graphql` |

---

## Schemas

Registered once via `SchemaRegistry` on Base Sepolia, reused for all attestations:

| Schema Name | Schema Definition | UID | Purpose |
|---|---|---|---|
| `ProjectShipped` | `string repo,string url,string role,string stack,uint64 date` | `0xaac7e91ea3dd85e929b58d0d86ef810e32a0292d95e57826f4c5da960203301d` | Shipped engineering systems & repositories |
| `SkillClaim` | `string skill,string evidenceUrl,string level` | `0x3b81176c77450d0ee7a5b10fdaa255cf66e1a88a75d9668bcfc144dfb3b0c3d6` | Stack & architecture claims with proof |
| `BountyReport` | `string finding,string severity,string status` | `0x457c6629f1094b2204fb6d75f3927b1cfd24974fb683505f662e7e717d1d5e15` | Security findings & vulnerability disclosures |
| `EmploymentClaim` | `string org,string role,uint64 from,uint64 to` | `0x54ffbb785b674fb67c888a4993fcd68654c77a8d58f649b4017032a5d9c02907` | Formal tenure and organizational roles |

---

## How to Verify a Claim

Zero trust required. Anyone can verify an attestation on-chain:

1. **Click "Verify" on any card:** Each claim card in the handscroll displays a truncated Attestation UID (e.g., `0x1234...5678`). Clicking it opens the EASScan record in a new tab:
   `https://base-sepolia.easscan.org/attestation/view/<UID>`
2. **Inspect Attester Address:** Verify that the attestation issuer address matches `0xSrcAura`.
3. **Inspect Schema & Decoded Data:** Confirm the claim fields (repository URL, live deployment, role, stack, and date) were signed on-chain and not revoked.
4. **Inspect Transaction Receipt:** Follow the transaction hash directly to [BaseScan Sepolia](https://sepolia.basescan.org) to view the block number, timestamp, and gas fee.

---

## How to Attest a Claim (Author Flow)

1. Open `/attest` in your browser.
2. Connect your wallet (`0xSrcAura`) on Base Sepolia testnet.
3. Select claim type: `ProjectShipped` or `SkillClaim` (or click a quick preset like `Emaki`, `Euthymia`, or `TypeScript`).
4. Click **Sign Attestation**. Approve the transaction in your wallet.
5. The transaction is submitted to the Base Sepolia EAS contract (`0x4200000000000000000000000000000000000021`). Upon receipt confirmation, the attestation UID is returned with a direct EASScan verification link.

Alternatively, via CLI:
```bash
PRIVATE_KEY=0x... bun run scripts/attest-seeds.ts
```

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (>= 1.1)

### Installation

```bash
bun install
```

### Development Server

```bash
bun dev
```

Open [http://localhost:4321](http://localhost:4321) with your browser.

### Quality Checks

```bash
# Type checking
bun run typecheck

# Linting
bun run lint

# Production build
bun run build
```

---

## Deployment (Vercel)

Emaki builds to pure static HTML/JS/CSS (`output: 'static'`), requiring zero server compute.

To deploy to Vercel:
```bash
bunx vercel --prod
```

Configure `PUBLIC_WALLETCONNECT_PROJECT_ID` in the Vercel project environment variables (free tier from [Reown / WalletConnect Cloud](https://cloud.reown.com)).

---

## License

MIT © 2026 0xSrcAura
