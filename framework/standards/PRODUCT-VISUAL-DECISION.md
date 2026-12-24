---
id: GV-VE-2026-EB88
---

# Product Visual Decision and Rendered Acceptance

Version: 0.2.0  
Status: proposed. Revised after the Signal pilot ([JR-VE-2026-8379](../../research/journals/JR-VE-2026-8379--signal-pilot-product-visual-decision.md)). Usable for the Summa and Signal pilots as a provisional contract; it becomes canonical and normative when the repository owner accepts it and the version is raised to 1.0.0.  
Canonical reference: `visual-engineering/PRODUCT-VISUAL-DECISION@0.2.0` (schemas `framework/contracts/visual-decision.schema.json` and `framework/contracts/visual-review.schema.json`, `standardVersion: "0.2.0"`)  
Owner: Visual Engineering  
Requirement: [RQ-VE-2026-EDC1](../../research/requirements/RQ-VE-2026-EDC1--product-visual-decision-and-rendered-acceptance.md) (VE-COLOR-001, GitHub issue #49)  
Applies to: every maintained Echelon application or site whose interface carries color, brand, or status meaning.

This standard extends [UI-LAYOUT-INTERACTION.md](UI-LAYOUT-INTERACTION.md) and [APPLICATION-POLISH.md](APPLICATION-POLISH.md). It does not replace them, the Forma color contract, or WCAG. It reuses the theme research in `content/themes/research/` and the UI decision checklist in `agent-context/UI-DECISION-CHECKLIST.md`; where those say how to evaluate a color relationship, this standard says what must be decided, recorded, and evidenced before a product's color use is accepted.

## Principle

A valid token reference proves compatibility with the design system. A passing contrast ratio proves a pair is legible. Neither proves that the product chose the right palette, that emphasis follows task importance, or that a status color means the same thing on every screen. Those are product decisions. They must be made deliberately, recorded before implementation, and judged on rendered evidence by someone other than the implementer.

Three failures motivate the standard, all observed in Echelon applications:

1. Summa referenced token names that the pinned design system never published. Literal fallbacks decided the rendering, and on the dark surface the fallback link and error colors measured 2.63:1 and 2.67:1 (kemiller2002/summa#110).
2. Signal consumed the design system correctly but recorded no decision about which palette the product uses (kemiller2002/signal#125).
3. Behavioral, layout, and accessibility checks passed in both without establishing hierarchy or product identity.

## Authority and ownership

- **Visual Engineering** owns this standard, the evidence matrix, the review record, and the verdict rules.
- **Ordo** owns the approved decision as a typed part of its requirement and construction path (kemiller2002/ordo#92). Until that exists, the decision record defined here is the interim carrier. Ordo's form must preserve every field this standard requires.
- **Forma** owns the public color contract (`forma.color-contract/1.0.0`) and its reference validator. This standard never restates token names or values.
- **Dokimos** owns independent static checks that feed the token validity dimension (kemiller2002/dokimos#41).
- **Praxis** owns the acceptance gate that requires these records at work-package boundaries (kemiller2002/praxis#270).
- **The product** owns its decision, its task hierarchy, and its evidence.

## Terms

The decision distinguishes seven concerns. A record that merges them cannot be reviewed.

| Concern | Question it answers | Carried by |
| --- | --- | --- |
| Brand | Which identity does this product present, and is it distinct from the design system default? | `designSystem.brand`, `identity.intent` |
| Theme | Which design system themes render light and dark, and who chooses between them? | `designSystem.themes`, `designSystem.userPreference` |
| Semantic status | Which states exist, what does each mean, and which role renders it? | `semanticStates` |
| Task hierarchy | What must be recognized first, second, and third on each critical surface, and why? | `taskHierarchy` |
| Aesthetic fit | Why is this character appropriate to the task and audience? | `identity.aestheticFit` |
| Contrast | Do the rendered pairs meet their measured thresholds? | review record `contrast` |
| Non-color meaning | What carries each state when hue is unavailable? | `semanticStates[].nonColorCues` |

Aesthetic fit is a stated rationale, not a measured property. Per the theme research baseline, a decision must not claim that a palette makes users calm, trusting, or productive without direct evidence for that product and audience.

## Decision rules

A decision is a JSON record in the form `ve.visual-decision/0.2`.

| ID | Strength | Rule |
| --- | --- | --- |
| PVD-D01 | Required | Each product surface scope that carries color, brand, or status meaning has exactly one current decision, written before implementation of that scope begins or changes. |
| PVD-D02 | Required | The decision status is one of `approved`, `provisional`, `unknown`, or `not-applicable`. Only an `approved` decision carries an approval, and an `approved` decision always carries one. |
| PVD-D03 | Required | An agent never approves a decision. Approval is either `human-review` by a named person with a citable reference, or `policy`, which cites a decision that a person approved and that covers this choice. An agent that selects a palette records the decision as `provisional`. |
| PVD-D04 | Required | The decision names the design system package, its exact version, its color contract format, the brand, the theme used for each supported mode, and how the mode is chosen. |
| PVD-D05 | Required | An `approved` or `provisional` decision ranks the elements that must be recognized on each critical surface. Each rank is unique within its surface and has a treatment and a reason tied to the cost of misunderstanding. Ranks on different surfaces are not compared. |
| PVD-D06 | Required | Every `critical` or `important` semantic state names at least one non-color cue. A `supporting` state may be color only. |
| PVD-D07 | Required | The decision declares every source of color variables in `designSystem.colorSources`. A source is the design system's color contract, a brand or theme package, or the application itself; a package source names the package and its exact version, and every source names its variable prefix. Every color in product CSS resolves to a variable from a declared source or to a recorded exception. A literal fallback is never a decision. |
| PVD-D08 | Required | An exception names the rule, scope, reason, owner, and the event that triggers re-review. There are no repository-wide exceptions. |
| PVD-D09 | Required | A decision that cannot yet be made is recorded as `unknown` with the open questions listed. Absence of a decision is `unknown`; it is never treated as approval of the default. |
| PVD-D10 | Recommended | Where charts or data series use color, the decision records categorical or ordinal use, the maximum simultaneous series, and the non-color encoding, following `content/themes/research/accessibility-data-color-protocol.md`. |

### When a person must review

| Situation | Approval route |
| --- | --- |
| First decision for a product, or a change of brand, theme, status meaning, or task hierarchy | `human-review` |
| An exception affecting a `critical` semantic state | `human-review` |
| A new surface that applies an already approved decision unchanged | `policy`, citing that decision |
| Inheriting the design system default brand and themes under a standing owner policy that says products do so unless they decide otherwise | `policy`, citing that policy |
| A design system upgrade whose color contract values for the used roles are unchanged | `policy`, citing the approved decision |
| A surface with no color, brand, or status meaning | `not-applicable`, with the reason; no approval |

A `provisional` decision lets work proceed and be diagnosed. It cannot be accepted (PVD-V07). This keeps headless construction possible without manufacturing approval.

## Evidence matrix

Rendering is evidence. It is not a substitute for an independent evaluator.

Evidence is collected per **critical surface**: a route or screen where misunderstanding has a material consequence, plus at least one representative surface for each remaining surface family. Each surface declares the semantic states it can show and, in `colorCategoryStates`, the states in which color carries a category: a status, a series, a severity. An empty list is a claim that color carries no category anywhere on the surface.

State names are the product's own, in lower-case words joined by hyphens. Every surface has `default`. Use `success`, `empty`, `error`, `unknown`, `loading`, `warning`, `selected`, `disabled`, `submitted`, and `read-only` where they fit, so that records can be compared; add a name when none fits.

The matrix is a covering set, not a full cross product. For each critical surface, at the product's supported modes (light, dark, or both):

| ID | Strength | Required captures |
| --- | --- | --- |
| PVD-E01 | Required | Every critical surface is declared with its route, its states including `default`, and the states in which color carries a category. Each such state is one of the declared states. An undeclared surface is `UNKNOWN`. |
| PVD-E02 | Required | Default state at 390 and 1280 CSS px in every supported mode, and at 320 and 768 CSS px in at least one mode. |
| PVD-E03 | Required | Every declared non-default state (success, empty, error, unknown or pending, and any others the surface has) in every supported mode. |
| PVD-E04 | Required | Keyboard focus visible on a representative control in every supported mode. |
| PVD-E05 | Required | 200% zoom at 1280 CSS px in at least one mode, with the method recorded. `browser-zoom` is the browser's own zoom. `device-pixel-ratio` is its exact equivalent where a browser cannot be zoomed by automation: the layout viewport divided by the zoom factor (640 CSS px) at a device pixel ratio equal to the factor (2), both recorded. A narrower viewport at a device pixel ratio of 1 is reflow, a different condition, and is never recorded as zoom. |
| PVD-E06 | Required | Forced colors, at least once per surface. |
| PVD-E07 | Required where color carries a category | Grayscale, protan, deutan, and tritan simulation of every state named in `colorCategoryStates`. Screening a state in which color carries no category is not evidence for one in which it does. Simulation is screening, not proof of lived accessibility. |
| PVD-E08 | Required | Each capture records surface, state, mode, viewport, zoom, focus, condition, and a screenshot path with its SHA-256 digest. The file exists at that path under the evidence root and matches the digest. A record validated without its files is unverified, and is reported so. |

A required capture that was not taken is recorded as missing. It leaves the dependent dimension `UNKNOWN` (PVD-V04). "As practical" means a product may leave a capture out and say why; it does not mean the capture is presumed to pass.

## Review record

A review is a JSON record in the form `ve.visual-review/0.2`. It is the evidence manifest and the verdict together, bound to one commit.

| ID | Strength | Rule |
| --- | --- | --- |
| PVD-R01 | Required | The record names the repository, the full source commit, the design system version, brand and modes, the browser, and the capture time. |
| PVD-R02 | Required | The record cites the decision by identifier, status, and SHA-256 digest of the decision file. A review judged against a different or changed decision is not evidence for this one. |
| PVD-R03 | Required | Every contrast pair and observation cites captures that exist in the record, and every capture names a declared surface. |
| PVD-R04 | Required | Each contrast pair records the computed foreground and background colors after browser composition, the element, the role pairing, the ratio, whether it is text, large text, or non-text, and the part measured: `text`, `control-boundary`, `focus-indicator`, `icon`, `graphic`, or `status-indicator`. Composition includes translucent layers and ancestor opacity. A non-text pair names the CSS property its color was read from. The recorded ratio must equal the WCAG 2 ratio of the recorded colors. |
| PVD-R05 | Required | Thresholds are 4.5:1 for text and 3:1 for large text and for non-text boundaries or indicators that carry meaning. A pair below its threshold is recorded as `FAIL`. |
| PVD-R06 | Required | Reviewer observations name the reviewer, whether the reviewer is independent of the implementation, the captures looked at, the finding, and a result. |
| PVD-R07 | Required | Unresolved unknowns are listed. An empty list is a claim that nothing is unknown. |
| PVD-R08 | Required | The disposition is `accepted`, `rejected`, `provisional`, or `unknown`, with who recorded it, when, and why. |
| PVD-R09 | Required | The record states the scope of its contrast measurement: the parts measured, which are exactly the parts its pairs measure, and the parts not measured, each with a reason. Every element that should have been measured and could not be is listed in `unmeasuredElements` with the reason; an empty list is a claim that there were none. |

**The focus indicator.** A focus ring is often drawn in bands: an inner band in the surface color that separates the ring from the control, and an outer band that contrasts. The indicator is the band that differs most from the backdrop adjacent to the control. That band is the one measured, and the pair names the property it came from (`outline-color`, or `box-shadow` with its spread). Measuring only `outline-color` on a two-band ring reports the separator, at 1:1, as a failure that is not there.

## Verdict dimensions

Three dimensions are judged separately. None implies another.

| Dimension | Asks | Evidence |
| --- | --- | --- |
| `tokenValidity` | Does every color reference resolve to a variable that a declared source publishes at its pinned version, or to a recorded exception? | One check per declared color source: the design system's validator for its contract, a defined-at-this-version check for a theme package or the application's own variables |
| `accessibilitySemantics` | Are the rendered pairs legible, are states distinguishable without hue, and do focus and forced colors survive? | Contrast pairs, captures, declared non-color cues |
| `hierarchyCoherence` | Does emphasis follow the declared task hierarchy, and does each role mean one thing across the product? | Independent reviewer observations against the decision |

Each dimension takes `PASS`, `FAIL`, `UNKNOWN`, `NOT_APPLICABLE`, or `EXCEPTION`, with the same meanings as [UI-LAYOUT-INTERACTION.md](UI-LAYOUT-INTERACTION.md).

| ID | Strength | Rule |
| --- | --- | --- |
| PVD-V01 | Required | The three dimensions are recorded separately, each with its basis. |
| PVD-V02 | Required | `tokenValidity` is `PASS` only when the token check passed with no unsupported reference and no unapproved literal, every color source the decision declares was checked with no unresolved reference, no checked source is undeclared, and no color reference falls outside the declared sources. |
| PVD-V03 | Required | `accessibilitySemantics` is `PASS` only when no measured pair is below its threshold, text and the focus indicator are both in the measured scope, every focus capture has a measured focus indicator, and no element is listed as unmeasured. A `PASS` is a `PASS` for the stated scope; parts listed as not measured remain unknown and belong in `unknowns`. |
| PVD-V04 | Required | `accessibilitySemantics` and `hierarchyCoherence` are `PASS` only when every required capture is present. Missing evidence is `UNKNOWN`, never `PASS`. |
| PVD-V05 | Required | `hierarchyCoherence` is `PASS` only on a passing observation from a reviewer independent of the implementation, and never while any hierarchy observation records `FAIL`. Contrast `PASS` never implies hierarchy `PASS`. |
| PVD-V06 | Required | A review is `accepted` only when every dimension is `PASS`, `NOT_APPLICABLE`, or an owned `EXCEPTION`. |
| PVD-V07 | Required | A review is `accepted` only against an `approved` decision. |
| PVD-V08 | Required | An `initial` or `decision-changed` review is accepted only with a passing hierarchy observation from an independent human reviewer, and the acceptance is not recorded by an agent. A review of an unchanged approved decision may be accepted on an independent evaluator's observation. |
| PVD-V09 | Required | A dimension recorded as `EXCEPTION` cites an exception in the record. |

`PVD-V08` is the line between review a person must do and a repeatable policy choice at acceptance time, matching the approval routes above.

## Validation

`scripts/visual-review.mjs` checks both records against their schemas and against every rule above that a machine can decide. It recomputes each contrast ratio from the recorded colors, derives the required captures from the declared surfaces and modes, and reads every screenshot to compare its digest.

```bash
npm run visual:review -- --decision decision.json --review review.json
npm run visual:review -- --decision decision.json --review review.json --evidence-root path/to/evidence
npm run visual:test
```

Screenshot paths resolve against the review file's directory unless `--evidence-root` says otherwise; a path outside the root is never read. `--skip-evidence` validates the record alone and prints that the digests were not verified. Exit code 0 means both records are valid; 3 means a rule is violated. A valid record is internally consistent and honest about coverage. It is not a finding that the design is good: `hierarchyCoherence` rests on the reviewer's observation, and the validator checks only that the observation exists, is independent, and is not contradicted.

`examples/visual-review/` holds a synthetic approved decision and three reviews, with no screenshot files, so they validate only with `--skip-evidence`: one accepted, one whose palette passes every contrast check but inverts the declared hierarchy, and one reproducing the Summa dark-theme fallback failure. The tests mutate these to confirm that a claimed `PASS` or acceptance is refused in each case.

## Migrating from 0.1.0

A 0.1 record is refused with `PVD-VERSION`. `scripts/visual-review-migrate.mjs` converts one and lists what it could not supply:

```bash
npm run visual:migrate -- old.json new.json
```

The migration renames and reshapes. It never invents evidence: color sources, zoom method, contrast scope, unmeasured elements, and per-source token results were not recorded in 0.1, so the migrated record stays invalid until someone who knows supplies them. `colorCarriesCategory: true` becomes `colorCategoryStates: ["default"]`, which is what 0.1 screened; name the real states and capture them.

## What this standard does not decide

- It does not choose a palette, brand, or theme for any product.
- It does not make simulation, screenshots, or an agent's judgment equivalent to a study with users. Evidence kinds follow `content/themes/research/accessibility-data-color-protocol.md`: computed, simulated, observed, studied.
- Whether requiring a decision before coding reduces defects and rework is an open research question, preregistered separately (kemiller2002/percepta#36). This standard is a control on known failures, not a claim of measured benefit.

## Adoption

The staged rollout, the adoption matrix, and the per-repository checklist are in [PRODUCT-VISUAL-DECISION-ROLLOUT.md](../protocols/PRODUCT-VISUAL-DECISION-ROLLOUT.md) and `framework/rollouts/product-visual-decision/adoption.csv`.

## Versioning

This standard follows semantic versioning. From 1.0.0, a new required rule, a stricter threshold, or a changed status vocabulary is a major change; a new recommended rule or clarification is minor; editorial fixes are patches. The `standardVersion` in both schemas changes with the major and minor version.

| Version | Date | Change |
| --- | --- | --- |
| 0.2.0 | 2026-12-19 | Revised from the Signal pilot (JR-VE-2026-8379, F1 to F8 and F10). Declared color sources and per-source token checks (PVD-D07, PVD-V02); screening on the states where color carries a category (PVD-E01, PVD-E07); screenshot digests verified against files (PVD-E08); zoom method, with device-pixel-ratio equivalence permitted (PVD-E05); measured part, property, and composition for contrast pairs, and the focus-indicator definition (PVD-R04); stated measurement scope (PVD-R09, PVD-V03); ranks unique per surface (PVD-D05); open state names. Record formats `/0.2`; 0.1 records migrate. Stricter rules before 1.0.0 are minor changes. |
| 0.1.0 | 2026-12-19 | First proposed release: decision rules PVD-D01 to D10, evidence matrix PVD-E01 to E08, review record PVD-R01 to R08, verdict rules PVD-V01 to V09, schemas, validator, and examples. |
