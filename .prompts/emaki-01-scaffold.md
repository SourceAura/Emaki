# emaki-01 — Scaffold

Goal: a working Next.js (App Router) + TypeScript app with wagmi + viem
wired to **Base Sepolia (chain id 84532)**.

## Steps

1. Scaffold: `pnpm create next-app@latest emaki --typescript --app --src-dir --import-alias "@/*"`.
   Run inside the repo root so the app lives at repo root (not nested).
2. Install: `wagmi`, `viem`, `@tanstack/react-query`,
   `@ethereum-attestation-service/eas-sdk`.
3. `src/lib/wagmi.ts`: wagmi config — Base Sepolia ONLY, `createConfig` with
   `http()` transport. No mainnet, no other chains. Add a comment:
   "Testnet only — never mainnet."
4. `src/app/providers.tsx`: `WagmiProvider` + `QueryClientProvider` client
   component wrapping the layout. Use a **custom connect button** (chamfered
   tag style) calling `useConnect`/`useDisconnect` — no RainbowKit, the
   doctrine can't wear its theming.
5. `.env.example`: `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=` placeholder only.
   No keys committed.
6. `README.md`: what Emaki is, the pitch line "don't trust my resume,
   verify it.", how to run (`pnpm install`, `pnpm dev`), the locked rules.
7. Root files: `.gitignore` (node_modules, .next, .env*), MIT license.

## Done means

- [ ] `pnpm install && pnpm dev` runs the app locally
- [ ] `pnpm typecheck` and `pnpm build` pass
- [ ] A connect button shows wallet address when connected, on Base Sepolia
- [ ] README documents the locked rules
- [ ] Commit: `emaki-01: scaffold wagmi/viem on Base Sepolia`
