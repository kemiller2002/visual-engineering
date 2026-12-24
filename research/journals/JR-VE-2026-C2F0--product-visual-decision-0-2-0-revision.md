---
id: JR-VE-2026-C2F0
title: Product Visual Decision standard revised to 0.2.0 (WI-0043)
research_area: color
author_agent: Anthropic Claude
created: 2026-12-19
related_mission:
related_package:
evidence_ids: []
hypothesis_ids: []
theory_ids: []
tags: [color, standards, visual-decision, revision]
provenance:
  contributions:
    EXE-20261219T150625320Z-6b065d19:
      operations: [created]
      at: 2026-12-19T15:16:11.958Z
      actor:
        kind: agent
        id: anthropic/claude-code
        provider: anthropic
        model: unknown
        runtime: claude-code
      reason: "Journal for the 0.2.0 revision of the Product Visual Decision standard"
---

# Research Journal Entry

## Objective

Change `PRODUCT-VISUAL-DECISION` (GV-VE-2026-EB88) so that the friction the Signal pilot found (JR-VE-2026-8379, F1 to F10) can no longer produce a PASS that means little, and prove the revision on Signal's real record.

## Starting state

Standard 0.1.0, proposed. One adopter record (Signal, draft pull request 151) valid under 0.1.0 with token validity UNKNOWN because of F1.

## Actions taken

1. Changed the rules, both schemas, the validator, and the tests together. Record formats are now `ve.visual-decision/0.2` and `ve.visual-review/0.2`.
2. Added `scripts/visual-review-migrate.mjs` (`npm run visual:migrate`), pure functions from a 0.1 record to a 0.2 record plus the list of what it could not supply.
3. Upgraded the three synthetic examples.
4. Re-ran Signal's capture and rebuilt its records natively in 0.2; validated them with the revised validator, evidence included.

## Observations

| Friction | Change in 0.2.0 | Rule |
| --- | --- | --- |
| F1 theme variables unclassified | `designSystem.colorSources` in the decision; one checked entry per source in `tokenUsage.sources`; `unclassifiedReferences` | PVD-D07, PVD-V02 |
| F2 screening pinned to the default state | `colorCategoryStates` replaces `colorCarriesCategory`; screening is required on each named state | PVD-E01, PVD-E07 |
| F3 digests never checked | The validator reads each screenshot under the evidence root; `--skip-evidence` reports the record as not verified | PVD-E08 |
| F4 two-band focus ring | The indicator is the band that differs most from the backdrop; a non-text pair names its CSS property | PVD-R04 |
| F5 zoom | `zoomMethod`; `device-pixel-ratio` must record a layout viewport and ratio that multiply back to the viewport | PVD-E05 |
| F6 global ranks | Unique within a surface | PVD-D05 |
| F7 opacity, F8 scope | Composition includes ancestor opacity; `contrastScope` and `unmeasuredElements`; PASS needs text and the focus indicator measured and nothing unmeasured | PVD-R04, PVD-R09 (new), PVD-V03 |
| F10 state names | Open, lower-case hyphenated, `default` required | PVD-E01 |
| F9 distribution | Not changed here; belongs to WI-0030 | |

The new rules found defects in this repository's own examples on first run: two focus captures with no measured focus indicator, and a focus pair attached to a capture that was not a focus capture. They were written by the same agent that wrote 0.1.0 and had passed it.

Signal under 0.2.0: token validity PASS (15 Forma contract references and 54 Echelon theme references, each source checked, nothing unclassified, no literals), accessibility PASS for a stated scope (text, control boundaries, focus indicator; icons, graphics, and status indicators listed as not measured), hierarchy UNKNOWN. Required captures fell from 62 to 54 because screening now targets two states instead of four.

## Evidence collected

No EV record. Tests: `npm run visual:test` 22 of 22. Signal: `tests/visual/pvd/verify.mjs` 6 of 6 against the revised validator, at signal pull request 151.

## Hypotheses considered

- That migration could be automatic. Rejected: five of the new requirements record facts 0.1 never captured. The tool migrates shape and lists the rest; the migrated record stays invalid until they are supplied.
- That dual-version support in the validator was needed. Rejected for a proposed standard with one adopter; a 0.1 record gets one clear `PVD-VERSION` finding.

## Attempts to falsify

Each new rule has a test that builds a violating record from a valid one. Signal's two negative fixtures are now refused for exactly the expected rules and no others.

## Decisions and rationale

- Stricter required rules are a minor version before 1.0.0; the versioning section now says the major-change rule applies from 1.0.0.
- Token validity for Signal moved to PASS on the strength of sources declared in a provisional, agent-drafted decision. The verdict is honest about what was checked; whether the Echelon theme is the right source is still the owner's decision (SIGNAL-VIS-001.1).
- `accessibilitySemantics` PASS is explicitly a PASS for the stated scope. Requiring icons and graphics to be measured was considered and left for a later version: no adopter can measure them yet.

## Failures and dead ends

- A property-name heuristic for "color reference" counted `outline: var(--forma-focus-ring-width) …` as a color; Signal's audit now excludes variables named for lengths. The standard does not define how a checker recognizes a color reference; that is Dokimos's question (dokimos#41).

## Confidence changes

- That an adopter cannot record an empty PASS: higher for tokens, screening, and evidence files. Unchanged for hierarchy, which still rests on a person.
- That the record shape is stable: lower. One pilot changed nine things. Expect the Summa pilot to change more.

## Files changed

`framework/standards/PRODUCT-VISUAL-DECISION.md`, both schemas in `framework/contracts/`, `scripts/visual-review.mjs`, `scripts/visual-review-migrate.mjs`, `scripts/test-visual-review.mjs`, `examples/visual-review/`, `framework/protocols/PRODUCT-VISUAL-DECISION-ROLLOUT.md`, `package.json`, the adoption table, backlog, and handoff.

## Highest-value next step

Run the Summa pilot (WI-0028) against 0.2.0. Summa has an owner-approved decision, so it exercises the `approved` path Signal could not.
