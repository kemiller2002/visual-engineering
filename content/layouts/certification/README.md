---
id: GV-VE-2026-DD82
project: visual-engineering
purposes:
  - reference
  - apply
audiences:
  - contributor
  - practitioner
---

# Reference-Layout Certification

Status: proposed (suite 0.1.0). Nothing in this directory certifies any layout yet.  
Requirement: [RQ-VE-2026-E604](../../../research/requirements/RQ-VE-2026-E604--design-by-construction-certification.md) (Design by Construction, 2026-10-15)

Design by Construction aims to prevent known classes of invalid UI and print design structurally, before output exists, instead of finding them by inspection afterwards. Visual Engineering owns two things in that initiative: the certification matrix and the evidence methodology. This directory holds both.

## Files

- `reference-layouts.json`: 22 reference layouts, the taxonomy they are described in, the proposed targets, and the invalid structural fixtures observed so far.
- `prevention-coverage.json`: defect classes and the strongest mechanism known for each.

Validate and report with:

```bash
npm run certification:validate
npm run certification:test
```

## What a reference records

| Field | Meaning | Source |
| --- | --- | --- |
| `layoutModels` | Which of the nine composable models the layout needs | Proposed here; taxonomy from Forma `contracts/design-capabilities.json` (`catalogLayoutModels`) |
| `behaviors` | Behavioral capabilities the layout needs | Proposed here; vocabulary from the intake |
| `renderingModes`, `surface`, `renderer` | Desktop, mobile, print; Forma or Folio | Proposed here |
| `formaFamily` | The Forma catalog family that most plausibly implements it, with that family's catalog status | Forma `catalog/layouts.json` at the recorded commit. The mapping is a **candidate**: a family being verified does not show that it satisfies this reference |
| `designContract` | Whether `forma.design` 1.0.0 can represent it | Read from Forma `docs/DESIGN-CONTRACT.md` and `contracts/design-capabilities.json` |
| `certification` | Representable through documented APIs, accessibility evidence, machine-operability evidence, and whether a custom override was needed | `unknown` until someone builds the reference and records evidence |

The required capabilities are a first proposal by one agent. The contract and schema owners must agree the taxonomy before any consumer is held to it, as the intake requires.

## What is known on 2026-12-19

Observed at Forma commit `88a533b` (design system 1.6.0):

- All five invalid fixtures under `examples/design/invalid/` are refused by `node tools/design-contract/cli.mjs validate` with exit code 1 and a specific diagnostic. The one valid fixture is accepted.
- `forma.design` 1.0.0 represents forms with a stack or grid of native fields and submit or reset actions. Of the 22 references, 21 are not forms or are print output and are not representable in it; the complex form is partly representable.
- Forma's catalog lists 33 layout families, 29 of them verified by its own conformance run. Fifteen references map to a candidate family.

Not known:

- Whether any reference is representable through documented APIs taken together (catalog patterns plus contract). No reference has been built.
- Anything about Folio. Print references name Folio as the renderer but no Folio contract was inspected.
- Agent effort, escaped defects, and override rates. No measurement has been taken.

## Targets

The intake proposes: 100% of reference layouts representable through documented APIs, 100% of defined invalid structural fixtures rejected, and fewer than 10% of references needing a custom exception. The report states each target as `met`, `not-met`, or `unknown`. A target is `unknown` while any reference that could change it is unassessed. The fixture target currently reads `met`, but the fixture set covers form compositions only; see class PRV-15 in the coverage taxonomy.

## Evidence methodology

1. **Certify by building.** A reference is certified by implementing it once with documented APIs at a pinned design system version, not by argument. Record the commit.
2. **Evidence kinds stay separate.** Computed, simulated, observed, and studied, as in `content/themes/research/accessibility-data-color-protocol.md`. A certification value other than `unknown` needs at least one evidence entry; the validator refuses a bare claim.
3. **Four results per reference.** Representable (yes, partial, no); accessibility evidence; machine-operability evidence (keyboard order and role-and-name Playwright locators, no coordinates); override used (none, extended, custom).
4. **Use the existing standards as the evidence form.** Layout and action evidence follows `framework/contracts/ui-conformance.schema.json`. Color evidence follows `framework/contracts/visual-review.schema.json`.
5. **Invalid fixtures are executable.** Each names the contract, the fixture, the diagnostic, and an observed run. A fixture that is accepted is an escape and makes the target `not-met`.
6. **Prevention is graded, not assumed.** `prevented` needs a refused fixture. `detected` needs a deterministic check. `reviewed` is for what only a person can judge. Taste and composition balance stay reviewed and are never a compile failure.
7. **Effort and escapes are measured separately** from visual quality, and only under a preregistered comparison. None exists yet.

## Updating

Change a certification value only with evidence, and only from the implementing repository's own record. Re-observe the Forma facts when the pinned commit changes, and update `sources.forma.commit`.
