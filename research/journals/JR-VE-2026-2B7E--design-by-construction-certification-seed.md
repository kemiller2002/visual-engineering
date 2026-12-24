---
id: JR-VE-2026-2B7E
title: Design by Construction intake and certification seed
research_area: layout
author_agent: Anthropic Claude
created: 2026-12-19
related_mission:
related_package:
evidence_ids: []
hypothesis_ids: []
theory_ids: []
tags: [design-by-construction, layouts, certification]
provenance:
  contributions:
    EXE-20261219T135304988Z-80be2261:
      operations: [created]
      at: 2026-12-19T13:55:59.610Z
      actor:
        kind: agent
        id: anthropic/claude-code
        provider: anthropic
        model: unknown
        runtime: claude-code
      reason: "Design by Construction intake: certification matrix and evidence methodology"
derived_from: [INPUT-c823d7cd636a51e0]
---

# Research Journal Entry

## Objective

Process the Design by Construction input of 2026-10-15, which had waited in the Praxis inbox, and produce what Visual Engineering owns: the certification matrix and the evidence methodology.

## Starting state

The input was unprocessed here. Forma had already ingested its copy (RQ-FORMA-2026-A001) and ships a `forma.design` 1.0.0 contract for forms.

## Actions taken

1. Claimed the input as `INPUT-c823d7cd636a51e0` and derived `RQ-VE-2026-E604`, assigning identifiers VE-DBC-001 to 020 to the source statements.
2. Read Forma at commit `88a533b`: `docs/DESIGN-CONTRACT.md`, `contracts/design-capabilities.json`, `catalog/layouts.json`.
3. Ran Forma's contract validator on its five invalid fixtures and one valid fixture.
4. Proposed 22 reference layouts and a 15-class prevention coverage taxonomy, with a validator and eight tests.

## Observations

- All five invalid fixtures exit 1 with a specific diagnostic; the valid fixture exits 0.
- The contract root must be a form with stack or grid layouts. Twenty-one of the 22 references cannot be expressed in it; the complex form can in part.
- Forma's catalog has 33 families, 29 verified by its own conformance run. Fifteen references map to a candidate family.
- No structural contract was found for split, dock, flow, canvas, overlay, page, or repeater compositions.

## Evidence collected

Observed: the six validator runs above. Everything else in the suite is a proposal or a reading of Forma's documents, and every certification value is `unknown`.

## Hypotheses considered

None tested. The initiative's premise, that structural prevention lowers escaped defects and agent correction effort, has no measurement behind it yet.

## Attempts to falsify

The metric report was tested against mutated suites: one decided failure makes the representability target `not-met`; three custom overrides in 22 breach the ten percent limit; an escaped fixture makes the fixture target `not-met`; an empty fixture set is `unknown`; a certification claim without evidence is refused.

## Decisions and rationale

- **Family mappings are candidates.** A verified Forma family shows that family passes Forma's checks, not that it satisfies the reference's required behaviors.
- **Two readings of "representable" are recorded separately** (`formaFamily` and `designContract`) because the intake's 100% target means different things under each. Raised as an open question.
- **Targets report `unknown` while anything is unassessed.**

## Failures and dead ends

Folio was not inspected, so the five print references and class PRV-14 rest on no observation.

## Confidence changes

None to existing claims.

## Files changed

See the commit for WI-0026.

## Highest-value next step

Get the taxonomy agreed by the contract owners, then build one non-form reference (the kanban board exercises flow, repeater, drag and drop, and reorder) to find out what "representable via documented APIs" costs in practice.
