# emaki-00 — Mission overview

You are the coding agent for **Emaki (絵巻)** — a Proof-of-Skill passport dApp.
Read `BUILD_SPEC.md` first; it is the source of truth for the concept.

## What you are building

An **Astro** + TypeScript dApp where the developer 0xSrcAura's claims
(projects shipped, stack) are published on-chain as Ethereum Attestation
Service (EAS) attestations on **Base Sepolia testnet** (chain id 84532),
presented as a handscroll that unrolls right to left, with one-click
verification via the EAS explorer.

## Hard rules (never bend these)

1. **Testnet only.** Base Sepolia and nothing else. Never request mainnet gas,
   never write code that defaults to a mainnet chain.
2. **Callsign only.** Every public surface says `0xSrcAura`. No government
   name anywhere — not in code, comments, docs, or metadata.
3. **No secrets.** Never ask for, print, or commit private keys or seed
   phrases. Testnet faucet links are fine to mention, not secrets.
4. **Astro + bun, loyally.** This is his stack doctrine. Never Next.js,
   never pnpm or npm. `bun` for all installs, scripts, and commands.
5. **Design doctrine:** chamfered tags (no pills), mono micro-labels,
   Oasis '83 palette, quiet and futuristic. No purple gradients, no emoji
   iconography, no stock styling.
6. **TypeScript strict, no `any` leaks, no dead code, no TODO comments left
   behind.** Each phase must end green: `bun run typecheck` and
   `bun run build` pass.

## Phase order

- `emaki-01-scaffold.md` — Astro scaffold, @wagmi/core + viem, Base Sepolia
- `emaki-02-schemas.md` — EAS schema registration + config
- `emaki-03-attest-verify.md` — attest form + attestation reading + verify links
- `emaki-04-handscroll-ui.md` — RTL handscroll presentation layer
- `emaki-05-polish-deploy.md` — states, docs, Vercel deploy

Execute phases in order. After each phase, commit with a message like
`emaki-01: scaffold astro + wagmi on Base Sepolia`. One phase per commit.
Report the "done means" checklist back when finished.
