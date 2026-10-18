# Emaki (絵巻) — Proof-of-Skill Passport

> "Don't trust my resume, verify it."

Emaki is a Proof-of-Skill passport dApp where claims about 0xSrcAura (shipped projects, engineering stack, architecture, and security reports) are published on-chain as [Ethereum Attestation Service (EAS)](https://attest.org) attestations on **Base Sepolia testnet**, verifiable by any observer in one click.

Presented as a traditional Japanese handscroll (絵巻) that unrolls right to left, Emaki provides cryptographic proof of engineering work directly backed by on-chain records on Base Sepolia.

---

## Locked Rules

1. **Testnet only.** Base Sepolia (chain ID `84532`) and nothing else. Never request mainnet gas, never write code that defaults to a mainnet chain.
2. **Callsign only.** Every public surface says `0xSrcAura`. No government name anywhere — not in code, comments, docs, or metadata.
3. **No secrets.** Never ask for, print, or commit private keys or seed phrases. Testnet faucet links are fine to mention, not secrets.
4. **Astro + bun, loyally.** This is the stack doctrine. Never Next.js, never pnpm or npm. `bun` for all installs, scripts, and commands.
5. **Design doctrine:** Chamfered tags (no pills), mono micro-labels, Oasis '83 palette, quiet and futuristic. Near-black surfaces, restrained amber/sand accents. No purple gradients, no emoji iconography, no stock styling.
6. **TypeScript strict:** No `any` leaks, no dead code, no TODO comments left behind. Each phase ends green: `bun run typecheck` and `bun run build` pass.

---

## Architecture & Stack

- **Framework:** Astro (static output) + TypeScript
- **Runtime & Package Manager:** `bun`
- **Chain Logic:** `@wagmi/core` + `viem` on Base Sepolia (`84532`)
- **Attestation Engine:** `@ethereum-attestation-service/eas-sdk`
- **UI Islands:** React (`@astrojs/react`) for wallet and interactive state
- **Styling:** Custom Oasis '83 palette, chamfered geometry (`clip-path`), monospace micro-labels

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

# Production build
bun run build
```

---

## License

MIT © 2026 0xSrcAura
