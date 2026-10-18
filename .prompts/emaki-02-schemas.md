# emaki-02 — EAS schemas

Goal: the four attestation schemas registered on Base Sepolia, with their
UIDs captured in code config.

## Verify the contract addresses first

From the official EAS docs (https://docs.attest.org) or the EAS
deployments page, confirm the **Base Sepolia** addresses for:
- `EAS` contract
- `SchemaRegistry` contract
- `EASScan` explorer URL (`base-sepolia.easscan.org/...`)

(OP-stack predeploys are commonly
`0x4200000000000000000000000000000000000021` for EAS and
`0x4200000000000000000000000000000000000020` for the registry —
confirm before using, do not hard-code blindly.)

## Steps

1. `src/lib/eas.ts`: EAS SDK instance wired to Base Sepolia via the app's
   viem public client; export the verified contract addresses.
2. `src/lib/schemas.ts`: the four schemas with their EAS schema strings:
   - `ProjectShipped`: `string repo,string url,string role,string stack,uint64 date`
   - `SkillClaim`: `string skill,string evidenceUrl,string level`
   - `BountyReport`: `string finding,string severity,string status`
   - `EmploymentClaim`: `string org,string role,uint64 from,uint64 to`
   Register each via the SchemaRegistry from the connected wallet
   (testnet — gas is free from a faucet). Provide a small script or
   admin page (`/admin/register-schemas`, wallet-gated) that registers
   any schema not yet registered and prints its UID.
3. Store the resulting schema UIDs in `src/lib/schemas.ts` as constants,
   e.g. `export const PROJECT_SHIPPED_SCHEMA = "0x..."`.
4. Document the registration transactions in the README (tx hashes,
   schema UIDs).

## Done means

- [ ] All four schemas registered on Base Sepolia; UIDs in code
- [ ] `src/lib/eas.ts` + `src/lib/schemas.ts` exist and typecheck
- [ ] README lists schema UIDs and registration tx hashes
- [ ] Contract addresses verified against official EAS docs, not guessed
- [ ] Commit: `emaki-02: register EAS schemas on Base Sepolia`
