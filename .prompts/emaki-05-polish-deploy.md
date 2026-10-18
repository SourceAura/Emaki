# emaki-05 — Polish + deploy

Goal: Emaki is live, linked, and documented. The fast lane ships.

## Steps

1. Full audit pass:
   - `bun run typecheck`, `bun run build`, `bun run lint` all green
   - No `any` leaks, no dead code, no TODOs
   - Callsign audit: grep for any government name, email, or personal
     identifier — there must be none
   - Chain audit: grep for mainnet chain ids (1, 8453) — Base Sepolia
     (84532) only
   - Stack audit: no Next.js remnants, no pnpm-lock / package-lock files —
     bun.lock only
2. README finale: architecture diagram (text), schema table with UIDs,
   how to verify a claim, how to run, how to attest, deploy notes.
3. Deploy to Vercel: `bunx vercel --prod` from the repo root. Set
   `PUBLIC_WALLETCONNECT_PROJECT_ID` in the Vercel dashboard
   (free tier). Confirm the production URL loads the scroll and the
   Verify links resolve.
4. Portfolio linkage: note the production URL in this file's report so the
   portfolio's Emaki petal can link to it (petal work happens in the
   portfolio repo — do NOT edit the portfolio here).

## Done means

- [ ] All checks green, audits clean
- [ ] Production URL live on Vercel, scroll renders, Verify links work
- [ ] README is complete enough that a stranger can verify a claim
- [ ] Report back: production URL, schema UIDs, seed attestation UIDs
- [ ] Commit: `emaki-05: polish and deploy`
- [ ] The fast lane is SHIPPED. On to the next scroll.
