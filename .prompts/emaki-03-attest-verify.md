# emaki-03 — Attest + verify

Goal: 0xSrcAura can sign attestations from his own wallet, and anyone can
read them back with a one-click path to the on-chain record.

## Steps

1. `src/lib/attest.ts`: helper `attestClaim(schemaUid, encodedData)` using
   the EAS SDK with the connected wallet's signer. Returns the attestation
   UID. Handle user rejection cleanly (show "signature rejected", not a
   stack trace).
2. `/attest` page (wallet-gated — show "connect your wallet" when not
   connected): a form with a claim-type selector (ProjectShipped, SkillClaim;
   BountyReport and EmploymentClaim marked "coming later" and disabled),
   dynamic fields per schema, and a Sign button. Pending state shows a
   spinner + "waiting for signature"; success shows the attestation UID
   with a verify link.
3. `src/lib/read.ts`: read attestations via the EAS GraphQL indexer for
   Base Sepolia (endpoint from the EAS docs). Query by schema UID, newest
   first. Provide `getAttestations(schemaUid)` returning
   `{ uid, attester, time, data }`.
4. Verify links: every attestation UID links to
   `https://base-sepolia.easscan.org/attestation/view/<uid>`.
5. Seed data: after the form works, attest the real seed claims from
   `BUILD_SPEC.md` (Euthymia, Valence, Insei/portfolio, Emaki itself, the
   seven skills). These are HIS claims — attest them from his wallet and
   record the UIDs. The scroll must never be empty.

## Done means

- [ ] `/attest` signs ProjectShipped and SkillClaim attestations end to end
- [ ] Rejected signatures show a clean message, no crash
- [ ] Attestation list reads from the indexer, newest first
- [ ] Every claim links to its easscan verify page
- [ ] Seed claims attested; UIDs recorded in README
- [ ] Commit: `emaki-03: attest and verify flow`
