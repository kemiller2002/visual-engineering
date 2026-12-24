---
id: GV-VE-2026-30CE
---

# Visual review examples

Synthetic records for the [Product Visual Decision and Rendered Acceptance](../../framework/standards/PRODUCT-VISUAL-DECISION.md) standard. They exist to exercise the validator and to show the record shapes. **No browser was run and no person reviewed anything.** The repository, people, approval, and commit are invented, and each screenshot digest is the SHA-256 of the text `synthetic-fixture:<capture id>`, not of an image.

The colors are real:

- `decision.approved.json` and `review.accepted.json` use the light and dark values of the Forma 1.6.0 color contract (`forma.color-contract/1.0.0`).
- `review.wrong-hierarchy-high-contrast.json` uses the same values with the roles misassigned. Every pair passes contrast; the review is rejected on hierarchy.
- `review.low-contrast-dark.json` uses the literal fallbacks and dark surface recorded in kemiller2002/summa#110 (`#0b5cad` and `#b42318` on `#171a18`, 2.63:1 and 2.67:1).

```bash
npm run visual:review -- --decision examples/visual-review/decision.approved.json --review examples/visual-review/review.accepted.json --skip-evidence
```

The examples cite screenshots that do not exist, so they validate only with `--skip-evidence`, and the validator says the digests were not verified. Without the flag they are refused under PVD-E08, which is the point of that rule.

Do not copy these as evidence for a real application. A real record names a real commit, real captures, and a real reviewer.
