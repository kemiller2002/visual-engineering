---
id: RQ-VE-2026-EDC1
title: Product Visual Decision and Rendered Acceptance Standard
status: draft
version: 0.1.0
owners:
  - visual-engineering
created: 2026-12-19
updated: 2026-12-19
related_documents:
  - framework/standards/PRODUCT-VISUAL-DECISION.md
  - framework/protocols/PRODUCT-VISUAL-DECISION-ROLLOUT.md
  - framework/contracts/visual-decision.schema.json
  - framework/contracts/visual-review.schema.json
  - framework/rollouts/product-visual-decision/adoption.csv
  - scripts/visual-review.mjs
tags: [color, visual-decision, evidence, accessibility, standards]
derived_from: [INPUT-d8296ed525c061a0]
provenance:
  contributions:
    EXE-20261219T134452184Z-671d7e9c:
      operations: [created]
      at: 2026-12-19T13:50:50.725Z
      actor:
        kind: agent
        id: anthropic/claude-code
        provider: anthropic
        model: unknown
        runtime: claude-code
      reason: "Ingest VE-COLOR-001 (GH-49) as a draft requirement preserving its numbered requirements and acceptance criteria"
---

# Product Visual Decision and Rendered Acceptance Standard

Status: **Draft requirement**. Source: `INPUT-d8296ed525c061a0`, preserving GitHub issue [#49](https://github.com/kemiller2002/visual-engineering/issues/49) (`VE-COLOR-001`). Ingestion records the obligation. It does not approve a palette for any product, and it does not claim the pilots are done.

Work item: `WI-0024`.

## Problem and boundary

In Summa, unsupported Forma token names fell back to hard-coded blue and red. Signal consumes Forma but does not select its product palette explicitly. Existing behavioral, layout, and accessibility checks do not establish sound visual hierarchy or coherent product identity.

Visual Engineering owns the normative standard and evaluation criteria. Ordo owns the approved decision IR, Forma owns the public styling contract, Dokimos owns independent static checks, and Praxis owns execution gates.

## Requirements

Preserved from the source with their original identifiers.

- **VE-COLOR-001.1:** Publish a normative product visual-decision standard distinguishing brand, theme, semantic status, task hierarchy, aesthetic fit, contrast, and non-color meaning. Reuse existing theme research and UI decision checklists rather than replacing them.
- **VE-COLOR-001.2:** Require a reviewable product palette/hierarchy rationale *before* implementation or a clearly identified provisional state; no agent-invented approvals. Specify when a human/design review is necessary versus a repeatable policy choice.
- **VE-COLOR-001.3:** Define representative browser evidence matrix: critical screens/states, light/dark, desktop/mobile (including 320/390/768/1280 px as practical), 200% zoom, focus, success/empty/error/unknown states, forced colors, grayscale and CVD screening. Rendering is evidence, not a substitute for an independent evaluator.
- **VE-COLOR-001.4:** Provide a standardized review record with source commit, Forma version, selected theme, requirement/decision IDs, computed colors/contrast, screenshots, reviewer observations, unresolved unknowns and disposition.
- **VE-COLOR-001.5:** Define *separate* pass/fail dimensions: machine-valid token usage; accessibility/semantic integrity; functional visual hierarchy and coherence. Contrast PASS cannot automatically imply design PASS.
- **VE-COLOR-001.6:** Maintain an adoption matrix and rollout checklist for Summa and Signal first, then other maintained Echelon apps; track genuine exceptions and remove repeated defect classes upstream.

## Acceptance criteria

Preserved from the source.

- **AC-1:** An agent can consume the standard and produce an unambiguous visual decision record and evidence manifest for an application.
- **AC-2:** Reviewers can identify the intent, what was tested, what remains unknown and why the design was accepted; absence of screenshots or test coverage is UNKNOWN, never PASS.
- **AC-3:** Pilot with Summa and Signal, including at least one intentionally wrong-but-high-contrast palette and one low-contrast dark-theme case.
- **AC-4:** Cross-link existing universal UI conformance rollout #47, theme specimen catalog #11, perceptual theme research #13, and controlled variants #14.

## Trace to the standard

| Requirement | Where it is met | State on 2026-12-19 |
| --- | --- | --- |
| VE-COLOR-001.1 | Standard: Terms, Decision rules PVD-D01 to D10; reuses `content/themes/research/` and the UI decision checklist | Proposed (0.1.0), awaiting owner acceptance |
| VE-COLOR-001.2 | PVD-D01, D02, D03, D09; "When a person must review"; PVD-V07, V08 | Proposed; machine-checked by the validator |
| VE-COLOR-001.3 | Evidence matrix PVD-E01 to E08; `requiredCells` in `scripts/visual-review.mjs` | Proposed; coverage is computed, not asserted |
| VE-COLOR-001.4 | Review record PVD-R01 to R08; `framework/contracts/visual-review.schema.json` | Proposed |
| VE-COLOR-001.5 | Verdict dimensions PVD-V01 to V09 | Proposed; machine-checked |
| VE-COLOR-001.6 | Rollout protocol and `framework/rollouts/product-visual-decision/adoption.csv` | Matrix exists; every row is `UNKNOWN` |
| AC-1 | Schemas, validator, and `examples/visual-review/` | Met for synthetic records only |
| AC-2 | PVD-R07, PVD-V04, coverage report | Met by rule and test |
| AC-3 | Both negative cases exist as synthetic fixtures with tests | **Not met.** The pilots in Summa and Signal have not been run |
| AC-4 | Cross-links below | Met |

## Cross-links

- Universal UI conformance rollout: issue #47, `framework/standards/UI-LAYOUT-INTERACTION.md`. Status vocabulary and exception form are shared.
- Theme specimen catalog: issue #11, `content/themes/`. A product decision may cite a `THM` specimen as the origin of a palette; the specimen's measured contrast does not replace a rendered review.
- Perceptual theme research: issue #13, `content/themes/research/color-combination-perception.md`. Bounds what a decision may claim about aesthetic fit.
- Controlled variants: issue #14, `content/themes/research/theme-perception-experiment-matrix.md`.

## Downstream obligations

These repositories hold work that consumes the standard. Filing or linking them is not evidence that they are implemented.

| Repository | Issue | Consumes |
| --- | --- | --- |
| kemiller2002/ordo | #92 ORDO-VIS-001 | Fields of `ve.visual-decision` and the four decision statuses |
| kemiller2002/dokimos | #41 DOKIMOS-COLOR-001 | `tokenValidity` dimension and `tokenUsage` evidence shape |
| kemiller2002/praxis | #270 PRX-VIS-001 | `ve.visual-review` record, PVD-R02 commit and decision binding, PVD-V rules |
| kemiller2002/signal | #125 SIGNAL-VIS-001 | Decision record, evidence matrix, review record (pilot) |
| kemiller2002/summa | #110 SUMMA-VIS-001 (closed) | Existing evidence predates the standard; re-expression as records is pilot work |
| kemiller2002/percepta | #36 PERCEPTA-VIS-001 | The standard is the treatment-arm guidance; its benefit is the hypothesis under test |
| kemiller2002/forma | #159, #160 (closed) | Provides `forma.color-contract/1.0.0`, consumed by the decision and review records |

## Open questions

1. Who is the named reviewer for the pilots' hierarchy judgment, and what is the standing policy, if any, that lets a product inherit the design system default without a per-product review (PVD-D03)?
2. Are the 4.5:1 and 3:1 thresholds sufficient for the critical states of each product, or should a product be able to declare a stricter threshold in its decision?
3. PVD-E05 treats a reflow-equivalent viewport as different from 200% zoom. Summa's existing evidence used the equivalent. Is the distinction worth its cost?
4. Should inter-reviewer agreement be required before `hierarchyCoherence` is `PASS`, and at what sample size? Percepta #36 may answer this.
