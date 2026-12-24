---
id: JR-VE-2026-8379
title: Signal pilot of the Product Visual Decision standard (WI-0027)
research_area: color
author_agent: Anthropic Claude
created: 2026-12-19
related_mission:
related_package:
evidence_ids: []
hypothesis_ids: []
theory_ids: []
tags: [color, standards, visual-decision, pilot, signal]
provenance:
  contributions:
    EXE-20261219T144501335Z-43132964:
      operations: [created]
      at: 2026-12-19T14:45:46.126Z
      actor:
        kind: agent
        id: anthropic/claude-code
        provider: anthropic
        model: unknown
        runtime: claude-code
      reason: "Journal for the Signal pilot of the Product Visual Decision standard"
---

# Research Journal Entry

## Objective

Run stage 1 of `framework/protocols/PRODUCT-VISUAL-DECISION-ROLLOUT.md` in `kemiller2002/signal` against SIGNAL-VIS-001 (signal#125), and learn where `PRODUCT-VISUAL-DECISION` 0.1.0 (GV-VE-2026-EB88) is ambiguous, unmeasurable, or costly.

## Starting state

Signal at `20afb0f` pins `@echelon-foundry/design-system` 1.0.1 and `@echelon-foundry/echelon-theme` 1.1.0. Its requirement record (RQ-SIGNAL-VIS-001) classified SIGNAL-VIS-001.1 as awaiting an owner decision and .2 to .6 as blocked. It already had a visual capture harness (`tests/visual/`, three viewports, light and dark) but no decision record, no contrast measurement, and no forced-colors, zoom, focus, or screening captures.

## Actions taken

1. Built Signal's WASM engine locally (.NET SDK 10.0.405) and drove the real pages with Chromium 158 through Playwright 1.63.0.
2. Wrote a `provisional` decision record describing what Signal ships. No approval was recorded.
3. Declared three critical surfaces (assessment, survey, administration) with 11 states between them and captured the covering set: 62 screenshots.
4. Read computed colors in the page and composed them to opaque sRGB: 326 distinct pairs in 40 captures.
5. Ran `forma-color validate` and a pilot-local audit of `--echelon-*` references and color literals.
6. Generated the review record and two negative fixtures from the real record, and validated all three with `scripts/visual-review.mjs`.

All of it is in signal pull request 151 (draft): `docs/visual-decision/`, `docs/verification/visual-decision-2026-12-19/`, `tests/visual/pvd/`.

## Observations

Results for Signal:

| Dimension | Verdict | Basis |
| --- | --- | --- |
| Token validity | UNKNOWN | Forma's check passes; 0 literals; but 46 of 61 color references are `--echelon-*` theme variables |
| Accessibility semantics | PASS | 326 pairs, 0 below threshold, 0 unmeasured; 54 of 54 required captures; lowest text ratio 4.6:1 |
| Hierarchy coherence | UNKNOWN | No independent human review |

The standard caught the case it was written for. In the console's unreachable-store state, "Signed in; changes can be saved." remains above "Read-only." and "Offline: …", all in secondary text at 4.6:1. Every contrast pair passes; the hierarchy is wrong. This is one agent observation, not a verdict.

Friction with the standard, in order of how much it would mislead an adopter:

| # | Rule | What happened | Proposed change |
| --- | --- | --- | --- |
| F1 | PVD-D07 | Signal's colors come mostly from a brand theme's variables (`--echelon-*`), which are neither Forma public roles nor application-owned variables declared in the decision. The rule does not say which they are, so token validity cannot be PASS or FAIL. | Name a third source: variables published by the pinned brand or theme package, each checked as defined at the pinned version. Say which tool checks them. |
| F2 | PVD-E07 | The covering set pins screening to the default state. In Signal, and probably most products, color carries a category in results or error states, not the default. An adopter can satisfy the rule and screen nothing that matters. | Require screening on a state the surface declares as carrying the category; let the surface name it. |
| F3 | PVD-E08, validator | The validator accepts any 64-hex digest; it never reads the screenshot. A record can cite images that do not exist. | Add an optional `--evidence-root` that verifies each digest, and say that a record without verified digests is unverified. |
| F4 | PVD-R04 | A focus ring drawn as two bands (an inner band in the surface color and an outer contrasting band, as Forma does with `box-shadow`) measures 1:1 if only `outline-color` is read. The first run reported two false failures. | Define the focus indicator as the band that differs most from the adjacent backdrop, and require the record to say which CSS property it was read from. |
| F5 | PVD-E05 | A headless browser has no zoom control. A 640 CSS px layout viewport at device pixel ratio 2 is what 200% zoom at 1280 produces, and differs from a 640 px viewport at ratio 1 only in pixel density. The rule's wording ("a reflow-equivalent narrower viewport is a different condition") reads as forbidding the only automatable method. | Permit zoom by layout-viewport and device-pixel-ratio equivalence, recorded as the method; keep forbidding a narrower viewport at ratio 1. |
| F6 | PVD-D05, validator | Ranks must be unique across the whole decision, so a three-surface product gets one global ranking in which "the current question" outranks "is the store writable" on a different surface. | Scope rank uniqueness to a surface. |
| F7 | PVD-R04 | Text under ancestor `opacity` cannot be read from `color` alone. | Say that composition includes ancestor opacity, and that what cannot be composed is listed as unmeasured. |
| F8 | PVD-V03 | Accessibility can be PASS while icons and non-text graphics are unmeasured, as long as they are not listed as pairs. | Require the record to state which element classes the measurement covered. |
| F9 | distribution | The validator is a script in this repository. Signal calls it by path. | WI-0030 (ship in the installed UI context) should include the validator, or publish it. |
| F10 | evidence matrix | States the standard's enumeration lacks: `selected` is listed, but there is no `submitted`/`final` or `read-only`; Signal mapped them to `success` and `error`. | Leave the list open, or add them. |

Cost: 62 captures take 3.9 minutes on one worker. The evidence directory is 5.1 MB. The capture code is about 480 lines, most of it reaching states, which Signal's existing fixtures already knew how to do.

## Evidence collected

No EV record is created here. The evidence lives in the implementing repository, as the standard requires: signal pull request 151, `docs/verification/visual-decision-2026-12-19/visual-review.json` at Signal revision `20afb0f699539168b24405bf3ea0c8a2ffc30ada`.

## Hypotheses considered

- That a contrast-passing product can still have a wrong hierarchy: one supporting instance, observed by an agent.
- That an achromatic product makes PVD-E07 unnecessary: not tested. Signal carries meaning by words, glyphs, and inverse fill, so screening showed nothing; that is a property of Signal, not of the rule.

## Attempts to falsify

Both negative fixtures were built from the real record and are refused: the hierarchy fixture for PVD-V05, V06, V07, V08; the dark-mode contrast fixture for PVD-R05, V03. The two initial focus-indicator failures were examined in the screenshot before the measurement was changed, and the change is recorded as F4 rather than hidden.

## Decisions and rationale

- The decision is `provisional` and the review disposition `provisional`. An agent wrote both.
- Token validity is UNKNOWN, not PASS, because of F1. Choosing PASS would have settled an open question of the standard by default.
- The observations are recorded as not independent: the same agent wrote the hierarchy they are judged against.
- The pilot did not change Signal's product code, including the status-line finding. That is Signal's owner's call.

## Failures and dead ends

- Measuring only `outline` for focus (F4).
- Treating any ancestor opacity as unmeasurable; composing it removed 12 unknowns (F7).
- Two observations first cited captures that were never taken; the validator's PVD-R03 caught it.

## Confidence changes

- That the record shapes are usable by an adopter: higher. One product produced a valid record in a session.
- That 0.1.0's rules are complete enough to accept: lower. F1, F2, and F3 each let a careless adopter record a PASS that means little.

## Files changed

In this repository: this journal, `framework/rollouts/product-visual-decision/adoption.csv`, `framework/rollouts/requirement-distribution.csv`, `research/BACKLOG.md`, `HANDOFF.md`.

## Highest-value next step

Revise the standard to 0.2.0 for F1 to F8 (WI-0043), then run the Summa pilot (WI-0028) against the revision. A person must still review hierarchy for Signal and decide SIGNAL-VIS-001.1.
