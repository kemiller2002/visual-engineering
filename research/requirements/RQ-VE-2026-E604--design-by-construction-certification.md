---
id: RQ-VE-2026-E604
title: Design by Construction Certification Matrix and Evidence Methodology
status: draft
version: 0.1.0
owners:
  - visual-engineering
created: 2026-12-19
updated: 2026-12-19
related_documents:
  - content/layouts/certification/README.md
  - content/layouts/certification/reference-layouts.json
  - content/layouts/certification/prevention-coverage.json
  - scripts/layout-certification.mjs
  - framework/standards/UI-LAYOUT-INTERACTION.md
tags: [design-by-construction, layouts, certification, evidence]
derived_from: [INPUT-c823d7cd636a51e0]
provenance:
  contributions:
    EXE-20261219T135304988Z-80be2261:
      operations: [created]
      at: 2026-12-19T13:55:59.168Z
      actor:
        kind: agent
        id: anthropic/claude-code
        provider: anthropic
        model: unknown
        runtime: claude-code
      reason: "Design by Construction intake: certification matrix and evidence methodology"
---

# Design by Construction Certification Matrix and Evidence Methodology

Status: **Draft requirement**. Source: `INPUT-c823d7cd636a51e0`, the Design by Construction input of 2026-10-15 with its expressiveness and flexibility addendum. Ingestion records the obligation. It does not certify any layout, and the proposed targets are not results.

Work item: `WI-0026`. Per the source, work is tracked in repository-local Praxis work items, not GitHub issues.

## Objective

Prevent known classes of invalid UI and print designs structurally, instead of depending primarily on post-hoc visual inspection and testing.

## Repository scope

Preserved from the source: develop a prevention coverage taxonomy, invalid-state fixtures, responsive, keyboard, and machine-operable evidence, visual regression sampling, and a comparison of agent effort, tokens, and escaped defects. Visual Engineering owns the certification matrix and evidence methodology.

## Requirements

Identifiers are assigned here; the source text is preserved.

### Shared

- **VE-DBC-001:** Use a versioned machine-readable design contract with explicit compatibility rules.
- **VE-DBC-002:** Standard mode constrains semantic layout, alignment, overflow, typography, color, accessibility, motion and action semantics.
- **VE-DBC-003:** Extended mode permits documented semantic overrides; custom mode requires a reason and additional validation evidence.
- **VE-DBC-004:** Preserve ordinary HTML/CSS and accessible web semantics; do not make a proprietary designer format mandatory for consumers.
- **VE-DBC-005:** Reject structurally invalid compositions before code generation with actionable error messages.
- **VE-DBC-006:** Preserve backward compatibility or provide a documented, versioned migration path.
- **VE-DBC-007:** Ensure interactive controls can be driven by keyboard and machine tools such as Playwright, and that commands have observable meaningful behavior.
- **VE-DBC-008:** Treat runtime and visual testing as evidence for properties that contracts cannot guarantee.

### Layout expressiveness

- **VE-DBC-009:** Support composable stack, grid, split, dock, flow, canvas, overlay, page and repeater layout models where applicable to this repository; do not require all renderers to implement irrelevant models.
- **VE-DBC-010:** Apply context-specific invariants: standard forms align fields, canvases permit deliberate free positioning/overlap, and print pages enforce pagination and safe areas.
- **VE-DBC-011:** Allow nested compositions, responsive container-based adaptation, dense/comfortable modes, themes and white labeling.
- **VE-DBC-012:** Do not hard-code one visual arrangement, navigation pattern, or form column count as universal.

### Behavioral expressiveness

- **VE-DBC-013:** Support declarative data binding, computed values, validation, conditional visibility, state-dependent commands and asynchronous feedback.
- **VE-DBC-014:** Support appropriate drag/drop, reordering, resizing, docking, virtualization, keyboard navigation and Playwright-operable interactions.
- **VE-DBC-015:** Provide documented extension points for charts, diagrams, maps, photography and other specialized content without bypassing semantic or safety contracts.
- **VE-DBC-016:** Distinguish hard structural constraints from subjective design guidance. Unsupported but legitimate designs must have a documented, auditable extension path.

### Reference-layout certification

- **VE-DBC-017:** Maintain a cross-repository reference suite of at least 20 diverse layouts, including dashboard, complex form, mobile wizard, financial ledger, calendar, kanban board, visual workflow editor, marketing page, article, resume, menu, business card and journal publication.
- **VE-DBC-018:** For each reference, record required capabilities, expected rendering modes, accessibility and machine-operability evidence, and whether custom overrides were needed.
- **VE-DBC-019:** Acceptance target: 100% of reference layouts representable via documented APIs; 100% of defined invalid structural fixtures rejected; aim for fewer than 10% of reference layouts needing custom exceptions. Targets are proposed and must be validated, not claimed as achieved.
- **VE-DBC-020:** Measure agent implementation effort, escape-hatch usage, regressions and visual quality separately. Visual taste and composition balance remain reviewable guidance, not arbitrary compile failures.

## First end-to-end slice

Preserved from the source: a customer form containing two fields, email validation, a real save command, and responsive layout. The contract must prevent misaligned standard fields, unsupported layout overrides, missing action bindings, and invalid parent-child compositions. Validate narrow/mobile and desktop viewports and reduced-motion behavior.

## Acceptance evidence

Preserved from the source.

- Versioned schema and documented supported/unsupported examples.
- Invalid fixtures fail deterministically with specific diagnostics.
- Valid fixtures generate or render correctly on desktop and mobile.
- Keyboard, screen reader semantics and Playwright operability demonstrated.
- Regression and migration tests, with measured escape defects and agent correction effort.
- Repository-local canonical work items created by Praxis with provenance linking to this input; do not use GitHub Issues.

## Dependencies

Preserved from the source: coordinate the Forma contract first, then Forma Studio and Ordo integration, Praxis agent guidance, Visual Engineering evidence, and Folio print extensions. Contract and schema owners must agree on the layout model taxonomy and compatibility rules before consumer enforcement. Forma Studio must exercise both constrained authoring and permitted extensions; Ordo and Praxis must preserve the contract in generated work.

## State on 2026-12-19

| Requirement | State | Basis |
| --- | --- | --- |
| VE-DBC-001 to 008, first slice | Implemented upstream for forms | Forma `forma.design` 1.0.0 (RQ-FORMA-2026-A001); five invalid fixtures observed refused at forma `88a533b`. Rendering on desktop and mobile, keyboard, and screen reader evidence were not re-observed here |
| VE-DBC-009 to 016 | Open | Contract 1.0.0 covers form stack and grid only; no structural contract was found for the other seven layout models or for the behaviors in VE-DBC-013 to 015 |
| VE-DBC-017 | Proposed | 22 references in `content/layouts/certification/reference-layouts.json`, covering all 13 named kinds and all nine layout models |
| VE-DBC-018 | Structure in place, values unknown | Every certification value is `unknown`; no reference has been built |
| VE-DBC-019 | Fixture target met for the five form fixtures; other two targets unknown | `npm run certification:validate` |
| VE-DBC-020 | Open | No measurement exists; needs a preregistered comparison |
| Prevention coverage taxonomy | Proposed | 15 classes: 5 prevented, 6 detected, 2 reviewed, 2 unknown |
| Visual regression sampling | Open | Not started |

## Open questions

1. Do the contract and schema owners accept the nine layout models and the fifteen behaviors as the shared taxonomy?
2. Is "representable via documented APIs" satisfied by a hand-authored catalog pattern, or only by a contract document that can be validated before rendering? The targets mean different things under each reading.
3. Which repository builds each reference, and where does its evidence live?
4. Does Folio have, or plan, a paged-media contract? Five references depend on it.
