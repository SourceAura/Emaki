# emaki-04 — Handscroll UI

Goal: the public face of Emaki — the handscroll itself. Quiet, futuristic,
ceremonial. This is what employers see.

## Design

- The scroll **unrolls right to left**, section by section:
  Identity → Projects → Stack → (reserved: Bounties, Employment).
- Each section: a column of claim cards. Each card: the claim, its evidence
  link, the attestation UID (mono, truncated), timestamp, and a **Verify**
  button opening the easscan page in a new tab.
- Doctrine (non-negotiable): chamfered tags (no pills), mono micro-labels,
  Oasis '83 palette, near-black surfaces, one restrained accent. Quiet.
- The unroll is a scroll-driven horizontal reveal — smooth, no jank,
  `prefers-reduced-motion` respected (sections simply appear).
- Mobile: sections stack vertically, still reading right-to-left order.

## Steps

1. `/` (home): the handscroll, fed by `getAttestations` per schema.
2. Decode attestation data per schema for display (repo, url, role, stack,
   date → human-readable date).
3. States: loading skeleton while the indexer resolves; empty section shows
   "the scroll is being written…" (never a blank page); indexer errors show
   "the archive is unreachable — try again" with a retry button.
4. Header: `0xSrcAura` + the pitch "don't trust my resume, verify it." as a
   mono micro-label. Footer: link back to the portfolio site.
5. No wallet connection required to view. Connecting is only for `/attest`.

## Done means

- [ ] Home renders all seeded claims as RTL unrolling sections
- [ ] Every claim has a working Verify link
- [ ] Loading, empty, and error states all render correctly
- [ ] Reduced-motion and mobile verified
- [ ] Callsign only, everywhere — audit the whole tree
- [ ] Commit: `emaki-04: handscroll UI`
