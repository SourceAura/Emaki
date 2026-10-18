# emaki-01 — Scaffold

Goal: a working **Astro** + TypeScript app with @wagmi/core + viem wired to
**Base Sepolia (chain id 84532)**. bun for everything.

> NOTE 2026-10-18: an earlier Next.js scaffold was committed and SCRAPPED.
> His stack doctrine is Astro + bun, loyally. Remove the Next.js artifacts
> (`next.config.ts`, `next-env.d.ts`, `src/app`, etc.) and rebuild here.

## Steps

1. Scaffold: `bun create astro@latest emaki -- --typescript strict --template basics`
   in the repo root (no nested folder), then `bunx astro add react` for
   islands. Keep output `static` — the chain reads happen client-side.
2. Install: `bun add @wagmi/core viem @tanstack/react-query
   @ethereum-attestation-service/eas-sdk`.
3. `src/lib/wagmi.ts`: @wagmi/core config — Base Sepolia ONLY,
   `http()` transport. No mainnet, no other chains. Comment:
   "Testnet only — never mainnet."
4. Wallet UI as a React island (`src/components/ConnectButton.tsx`,
   `client:load`): custom chamfered-tag button using
   `@wagmi/core`'s `connect`/`disconnect` — no RainbowKit, the doctrine
   can't wear its theming. A second island provides the wagmi provider
   context for all client islands.
5. `.env.example`: `PUBLIC_WALLETCONNECT_PROJECT_ID=` placeholder only.
   No keys committed.
6. `README.md`: what Emaki is, the pitch line "don't trust my resume,
   verify it.", how to run (`bun install`, `bun dev`), the locked rules.
7. Root files: `.gitignore` (node_modules, dist, .astro, .env*), MIT license.

## Done means

- [ ] `bun install && bun dev` runs the app locally
- [ ] `bun run typecheck` and `bun run build` pass
- [ ] A connect button (client island) shows wallet address when connected,
      on Base Sepolia
- [ ] No Next.js artifacts remain
- [ ] README documents the locked rules
- [ ] Commit: `emaki-01: scaffold astro + wagmi on Base Sepolia`
