---
id: RR-VE-VX-2026-0C02
title: Proposed Forma and Forma Studio requirements for art-directed work
project: visual-excellence
document_type: requirements
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team K)
purposes: [apply, verify]
audiences: [contributor, practitioner]
---

# Proposed Forma and Forma Studio requirements for art-directed work

> **Status note, 2026-12-19 (lead).** These requirements were re-tiered
> after the red-team review and the experiments: 8 ready to propose, 3
> wording or low priority, 13 "experiment first", 4 conditional. Priority
> labels below are superseded by `DF-VE-VX-2026-0001` section D1. Nothing
> here has been filed in any target repository.


These 28 requirements follow from the capability map `RR-VE-VX-2026-0C01`.
**Every one has the status "proposed — not filed in target repository".** None
is a Forma or Forma Studio requirement until its owner accepts it through that
repository's own process. Nothing was changed in either repository.

Confidence is low because the gaps are verified but the remedies are untested.
Three hypotheses in `RR-VE-VX-2026-0C01` (C001 to C003) should be tested before
anything beyond the P1 group is built.

## 1. How to read this document

**Layers.** Each requirement belongs to one layer, so that a reusable
capability is never confused with one site's taste:

| Layer | Meaning | Owner |
| --- | --- | --- |
| primitive | Brand-neutral mechanism any site could use | Forma |
| theme | A brand's identity decision, expressed as data | Brand or theme package |
| art-direction | One site's composition; deliberately not generalised | Site repository |
| agent-procedure | What agents are told to do and in what order | Forma and Visual Engineering agent contracts |
| studio | Laboratory capability | Forma Studio |

**Fields.** Each requirement gives a statement, layer, rationale with evidence,
acceptance criteria, test method, priority, compatibility risk, adoption cost,
an anti-homogenisation check, what happens if it is not built, and a suggested
native home.

**Priority.** P1 unblocks the laboratory and the Echelon website challenge and
is cheap. P2 is valuable after a hypothesis test supports it. P3 waits for
demonstrated need.

**Adoption cost.** S is days and touches one file family. M is one to three
weeks, with patterns, tests and documentation. L is more than a month or
crosses repositories. These are AI estimates from the size of comparable
existing Forma work, not measured effort.

**Constraints every requirement keeps.** Zero component runtime in Forma.
Source order equals reading and focus order. Containment at 320 px. Contrast
gates. Model-aware reduced motion. Forced-colours survival. No requirement
below relaxes any of these, and several add tests for them.

## 2. Priority summary

| ID | Short name | Layer | Priority | Cost |
| --- | --- | --- | --- | --- |
| RQ-VE-VX-2026-C001 | Sanctioned site art-direction layer | agent-procedure | P1 | S |
| RQ-VE-VX-2026-C002 | Page composition grid with bleed and overlap | primitive | P2 | M |
| RQ-VE-VX-2026-C003 | Media hero with measured contrast | primitive | P1 | M |
| RQ-VE-VX-2026-C004 | Art-directed figure | primitive | P1 | M |
| RQ-VE-VX-2026-C005 | Display typography roles | primitive | P1 | M |
| RQ-VE-VX-2026-C006 | Brand identity dimensions beyond colour and face | theme | P2 | L |
| RQ-VE-VX-2026-C007 | Variable-font axes in theme font packages | theme | P3 | S |
| RQ-VE-VX-2026-C008 | Editorial sequence motion | primitive | P2 | M |
| RQ-VE-VX-2026-C009 | Scroll-linked reveal and pin, with a parallax limit | primitive | P2 | M |
| RQ-VE-VX-2026-C010 | Cross-document view transitions for static sites | primitive | P3 | S |
| RQ-VE-VX-2026-C011 | Decorative layer contract | primitive | P2 | S |
| RQ-VE-VX-2026-C012 | Input-capability gating | primitive | P2 | S |
| RQ-VE-VX-2026-C013 | Brand distinctness check | theme | P1 | M |
| RQ-VE-VX-2026-C014 | Concept-first procedure for brand sites | agent-procedure | P1 | S |
| RQ-VE-VX-2026-C015 | Scope the novelty anti-pattern | agent-procedure | P1 | S |
| RQ-VE-VX-2026-C016 | Screenshot regression for Forma specimens | primitive | P2 | M |
| RQ-VE-VX-2026-C017 | Side-by-side variants | studio | P1 | M |
| RQ-VE-VX-2026-C018 | Typography preview | studio | P2 | M |
| RQ-VE-VX-2026-C019 | Composition and responsive matrix preview | studio | P1 | M |
| RQ-VE-VX-2026-C020 | Palette preview with contrast | studio | P2 | S |
| RQ-VE-VX-2026-C021 | Motion preview | studio | P3 | M |
| RQ-VE-VX-2026-C022 | Screenshot history | studio | P1 | M |
| RQ-VE-VX-2026-C023 | Located annotations | studio | P2 | M |
| RQ-VE-VX-2026-C024 | Scoring with uncertainty | studio | P2 | M |
| RQ-VE-VX-2026-C025 | Tracked variations and lineage | studio | P1 | M |
| RQ-VE-VX-2026-C026 | Reproducibility manifest | studio | P1 | S |
| RQ-VE-VX-2026-C027 | Visual regression with expected-difference classes | studio | P2 | M |
| RQ-VE-VX-2026-C028 | Decision lineage and asset provenance | studio | P2 | M |

**A cheaper path exists and should be tried first.** The laboratory
requirements C017, C019, C022, C025 and C026 can be met for this programme by
scripts in the Visual Engineering repository (team I's lab runner and this
team's `capture.mjs` already do part of it). Forma Studio needs them only if
the practice proves worth keeping. Section 6 says how to decide.

## 3. Forma requirements

### RQ-VE-VX-2026-C001 — Sanctioned site art-direction layer

- **Statement.** Forma SHALL define a named cascade layer and class prefix in
  which a site may compose and decorate its own regions, and SHALL state what
  that layer may and may not touch. The site CSS policy SHALL report rules in
  that layer as art direction, counted separately from violations and from
  `forma-exception` experiments.
- **Layer.** agent-procedure (with a small checker change).
- **Rationale.** Today the instruction is "Write content, not CSS"
  (EV-VE-VX-2026-C003) while the only art-directed site carries 1 781 lines of
  unlayered brand CSS with 86 selector lines reaching `.forma-*` classes
  (EV-VE-VX-2026-C015). The rule and the practice have separated.
- **Acceptance criteria.** (1) A documented layer name and prefix. (2) The
  layer may set layout, placement, imagery and display treatment on
  site-prefixed classes. (3) It may not restyle Forma component anatomy, focus,
  targets, tone pairs or global elements. (4) The checker prints counts for
  compliant, art-direction, exception and violation rules. (5) Aevor's brand
  CSS is classified with the new output and the result recorded.
- **Test method.** Checker unit tests with fixtures for each class of rule;
  one run against Aevor's files.
- **Priority.** P1.
- **Compatibility risk.** Low. Additive. Existing sites pass unchanged.
- **Adoption cost.** S. One checker rule, one documentation section.
- **Anti-homogenisation check.** This requirement adds no shared look. It
  creates room for difference and makes the amount of it visible.
- **If not built.** Sites keep choosing between conventional output and
  unreported overrides. Forma cannot see which local rules recur and so cannot
  promote the right ones.
- **Suggested native home.** New `MKT-LOCAL-5` in
  `requirements/MARKETING-PRESENTATION.md`; `tools/SiteCssPolicy`.

### RQ-VE-VX-2026-C002 — Page composition grid with bleed and overlap

- **Statement.** Forma SHOULD provide a zero-runtime page grid with named
  lines for content, breakout and full-bleed tracks, and a documented way to
  stack two children in one grid area, with source order unchanged.
- **Layer.** primitive.
- **Rationale.** Composition primitives are flow-based; no bleed, overlap or
  placement primitive exists (EV-VE-VX-2026-C004). The verified "asymmetric
  editorial" layout is two wrapping columns (EV-VE-VX-2026-C005).
- **Acceptance criteria.** (1) A child can occupy content, breakout or full
  width by attribute. (2) Two children can overlap by a declared offset.
  (3) Below a container threshold all children linearise in source order with
  no overlap. (4) No horizontal overflow at 320 px. (5) Overlapped text keeps
  its validated tone pair or the overlap is refused in documentation.
- **Test method.** Browser tests for containment at 1280, 768, 390 and 320 px;
  DOM order versus visual order check; axe; 200 % text.
- **Priority.** P2. Test HY-VE-VX-2026-C003 first, and read Forma's RLP-002
  experiment before designing it.
- **Compatibility risk.** Low if new classes only. Medium if `forma-site__main`
  padding changes, which it should not.
- **Adoption cost.** M. New pattern, catalog entry, specimen and tests.
- **Anti-homogenisation check.** The primitive supplies tracks, not
  proportions. Column ratios and offsets are custom properties with no default
  "designed" value beyond full-width flow.
- **If not built.** Bleed and overlap stay site-local, as in Aevor. That is
  acceptable under C001 until a second site needs the same thing.
- **Suggested native home.** New `GAP-MKT-15`; `requirements/LAYOUT-CATALOG.md`
  composition vocabulary; `src/marketing/layouts.css`.

### RQ-VE-VX-2026-C003 — Media hero with measured contrast

- **Statement.** Forma SHALL provide a hero variant with a media region behind
  or beside the copy and a mandatory scrim, and SHALL verify text contrast over
  the media by measurement on the rendered page, not by token pairs.
- **Layer.** primitive.
- **Rationale.** Forma records this gap itself as `GAP-MKT-03` and explains
  why token arithmetic cannot close it (EV-VE-VX-2026-C009). Aevor built its
  own scene hero with a scrim and mask.
- **Acceptance criteria.** (1) Media is decorative or has alternative text by
  explicit choice. (2) Copy remains in source order before or after media.
  (3) A published test samples rendered pixels under each text run and fails
  below 4.5:1, or 3:1 for large text. (4) The phone layout places media above
  or below copy without covering it unless the test still passes. (5) Forced
  colours removes media behind text.
- **Test method.** Reuse the per-text-node composited-background measurement
  already written for the Echelon theme (`echelon-design-system/tests/visual/run.cjs`),
  run in light and dark at 1280 and 390 px.
- **Priority.** P1. It is an acknowledged gap and the first thing an
  image-led site needs.
- **Compatibility risk.** Low. Opt-in variant.
- **Adoption cost.** M. The contrast sampler exists in a sibling repository;
  the hero CSS is small; the test integration is the work.
- **Anti-homogenisation check.** Scrim shape, direction and strength are
  properties. The default is a plain tone, not a signature gradient.
- **If not built.** Each site reinvents text over imagery without a shared
  contrast test. This is the most likely place for an accessibility failure in
  ambitious work.
- **Suggested native home.** Closes `GAP-MKT-03`; `patterns/hero.html` variant.

### RQ-VE-VX-2026-C004 — Art-directed figure

- **Statement.** Forma SHALL provide a figure pattern with caption, a
  focal-point custom property, a per-container aspect ratio, and a documented
  `<picture>` structure for breakpoint-specific crops.
- **Layer.** primitive.
- **Rationale.** `frame` has ratio and `object-fit` but no focal point
  (`object-position` has 0 matches) and no caption in the marketing layer
  (`GAP-MKT-06`). Aevor implemented `<picture>` crops locally
  (EV-VE-VX-2026-C015).
- **Acceptance criteria.** (1) Focal point set by two custom properties.
  (2) Ratio may differ at a named container width. (3) A pattern file shows
  `<picture>` with `width`, `height` and `alt`. (4) No layout shift when the
  image loads. (5) Caption stays adjacent in source order.
- **Test method.** Browser test asserting computed `object-position`, ratio at
  two container widths, and zero cumulative layout shift on a throttled load.
- **Priority.** P1.
- **Compatibility risk.** Low. Extends `frame`; existing markup unchanged.
- **Adoption cost.** M.
- **Anti-homogenisation check.** No filter, border or shadow is part of the
  pattern. Treatment belongs to the theme or the site.
- **If not built.** Crops are decided by the browser's centre default at every
  width, which is the opposite of art direction.
- **Suggested native home.** Closes part of `GAP-MKT-06`; `patterns/frame.html`.

### RQ-VE-VX-2026-C005 — Display typography roles

- **Statement.** Forma SHALL extend its type roles with: a label family role
  distinct from mono; display sizes above the current 7.25 rem ceiling as
  opt-in roles; tracking that can differ by size role; `text-wrap: pretty` for
  prose and `balance` for headings as documented defaults; hanging punctuation
  and optical sizing as progressive enhancements; and lining and tabular
  numeral roles for the marketing layer.
- **Layer.** primitive.
- **Rationale.** Type controls are three tracking values, one `text-wrap`
  declaration and no optical or punctuation features (EV-VE-VX-2026-C006).
  Aevor filed two of these upstream (`forma#225`, `forma#226`).
- **Acceptance criteria.** (1) Each new role is a token with a neutral
  default equal to today's rendering. (2) Fluid sizes keep a rem term.
  (3) Display roles are refused below a stated minimum size, matching Aevor's
  `type-display-size-floor` check. (4) Enhancements sit behind `@supports`.
  (5) 200 % text and text-spacing tests pass.
- **Test method.** Token compiler tests; browser tests for computed values and
  for containment with the largest role at 320 px.
- **Priority.** P1. Low risk and it addresses the craft items the mandate
  names in section 15.
- **Compatibility risk.** Low. Defaults reproduce current output.
- **Adoption cost.** M. About ten tokens, their documentation and tests.
- **Anti-homogenisation check.** Roles are empty slots with neutral defaults.
  A theme that sets none looks exactly as before; two themes that set them
  differently diverge.
- **If not built.** Display typography, the cheapest route to a distinct
  identity, stays capped at one scale and one treatment for every brand.
- **Suggested native home.** `MKT-TOK` type table; `tokens/forma.tokens.json`.

### RQ-VE-VX-2026-C006 — Brand identity dimensions beyond colour and face

- **Statement.** The brand manifest SHOULD accept optional, validated values
  for type scale ratio, leading, tracking and weight roles, spacing rhythm,
  reading measure, and motion character, compiled to the existing role tokens.
- **Layer.** theme.
- **Rationale.** The manifest carries fonts, radii, colours, elevation, assets
  and terms only (EV-VE-VX-2026-C007). The Echelon marketing theme aliases
  every type and layout value to a Forma primitive (EV-VE-VX-2026-C008).
- **Acceptance criteria.** (1) All new fields optional; every 1.x manifest
  compiles unchanged. (2) Each field has a validated range, for example body
  leading between 1.4 and 1.8. (3) The compiler rejects values that break the
  200 % text or 320 px tests on the reference page. (4) Two example brands in
  Forma differ on at least four non-colour dimensions.
- **Test method.** Compiler tests; the brand distinctness check of C013.
- **Priority.** P2. Run HY-VE-VX-2026-C002 first: if colour and face already
  separate brands in blind comparison, this is unnecessary.
- **Compatibility risk.** Medium. It widens the brand contract, and theme
  packages built against a pinned Forma must rebuild.
- **Adoption cost.** L. Schema, F# compiler, documentation, example brands
  and the Echelon theme package all change.
- **Anti-homogenisation check.** This is the anti-homogenisation requirement.
  Its own risk is the reverse: ranges set too narrowly make every brand a
  small variation of one.
- **If not built.** Brands differ in palette and typeface and share
  proportion, rhythm and pace. Whether that reads as "the same site" is
  HY-VE-VX-2026-C002, currently untested.
- **Suggested native home.** `requirements/WHITE-LABEL-AND-SKINNING.md`;
  `schemas/brand-manifest.schema.json` minor version.

### RQ-VE-VX-2026-C007 — Variable-font axes in theme font packages

- **Statement.** A theme's font record MAY declare the axes each face ships,
  and Forma SHOULD expose axis values as role tokens when declared.
- **Layer.** theme.
- **Rationale.** The Echelon theme ships weight-axis files only
  (EV-VE-VX-2026-C008). The Echelon Foundry site's template requests an optical
  size range for Newsreader from Google Fonts, so the axis appears to exist
  upstream; that inference is grade R until the font files are inspected.
- **Acceptance criteria.** (1) Axis list recorded per face with checksum.
  (2) `font-optical-sizing: auto` works when the axis ships. (3) No synthetic
  weights or styles are requested, as the existing theme test already checks.
- **Test method.** Extend `echelon-design-system/tests/visual/run.cjs` font
  checks.
- **Priority.** P3.
- **Compatibility risk.** Low. Font payload grows; measure it.
- **Adoption cost.** S.
- **Anti-homogenisation check.** Neutral. It deepens one brand's typography.
- **If not built.** Large display type uses text-size letterforms. The effect
  is small and most visitors will not name it.
- **Suggested native home.** `echelon-design-system/theme/echelon-fonts.json`;
  Forma `GAP-MKT-02`.

### RQ-VE-VX-2026-C008 — Editorial sequence motion

- **Statement.** Forma SHOULD record a motion gap for narrative sequence and,
  if accepted, add an opt-in contract for entrance and reveal of page regions:
  a sequence index, a stagger interval token, and distance and duration tokens
  inside the existing models, with a stated communication purpose.
- **Layer.** primitive.
- **Rationale.** The marketing layer has no keyframes and `MOT-001` has no
  purpose that covers pacing (EV-VE-VX-2026-C010). Forma forbids a sixth model
  in CSS without a recorded gap, so the gap record comes first.
- **Acceptance criteria.** (1) A ROS-recorded gap per Forma's rule.
  (2) Content is visible and readable with the stylesheet's animation removed.
  (3) Reduced motion shows the final state with at most a short opacity
  change. (4) Total sequence time has a stated ceiling. (5) Nothing waits on
  the sequence: focus, links and reading are immediate. (6) The motion audit
  classifies every new track.
- **Test method.** Existing `motion-audit.mjs` plus browser tests under both
  motion preferences; a no-animation render must match the final frame.
- **Priority.** P2. Team H's feasibility matrix and the lab's motion ablation
  should show a benefit first.
- **Compatibility risk.** Medium. It extends a governed taxonomy that was
  closed on purpose.
- **Adoption cost.** M.
- **Anti-homogenisation check.** High risk if a default choreography ships.
  The contract MUST ship with no default sequence applied to any pattern; a
  site or theme opts in per region and sets its own values.
- **If not built.** Sites that want an opening sequence write local keyframes
  outside the motion audit, or do without. Static work can still excel, as the
  mandate notes.
- **Suggested native home.** `requirements/MOTION-AND-INTERACTION.md` new
  `MOT-031`; `catalog/motion/models.json`.

### RQ-VE-VX-2026-C009 — Scroll-linked reveal and pin, with a parallax limit

- **Statement.** Forma SHOULD provide a view-timeline reveal and a pinned
  section primitive as progressive enhancements under `MOT-023`, and SHALL
  state a numeric limit for parallax displacement.
- **Layer.** primitive.
- **Rationale.** One scroll-timeline use exists, the reading-progress bar; no
  view-timeline, pin or snap primitive exists; `MOT-003` says parallax "should
  normally be removed" under reduced motion but no limit is stated otherwise
  (EV-VE-VX-2026-C010).
- **Acceptance criteria.** (1) Behind `@supports (animation-timeline: view())`;
  unsupported browsers get the static final state. (2) Visual progress is a
  pure function of scroll position. (3) Pinned sections never trap keyboard
  focus and never exceed a stated share of viewport height on short screens.
  (4) Reduced motion disables displacement. (5) A parallax displacement limit
  is published with its rationale and evidence grade.
- **Test method.** Browser tests scrubbing scroll position and asserting
  computed transforms; keyboard traversal through a pinned section; short
  viewport test at 320 × 568.
- **Priority.** P2.
- **Compatibility risk.** Low. Opt-in classes.
- **Adoption cost.** M.
- **Anti-homogenisation check.** Same rule as C008: no pattern uses it by
  default.
- **If not built.** Scroll experiences stay site-local and untested for
  focus and short viewports, which is where they usually fail.
- **Suggested native home.** `MOT-023` extension; new pattern files.

### RQ-VE-VX-2026-C010 — Cross-document view transitions for static sites

- **Statement.** Forma MAY document an opt-in for cross-document view
  transitions on multi-page static sites, with named regions limited to
  elements of continuous identity.
- **Layer.** primitive.
- **Rationale.** Forma styles same-document transitions that an application
  starts (`components.css:933-950`); static sites have no orchestrator and no
  guidance (EV-VE-VX-2026-C010).
- **Acceptance criteria.** (1) Navigation works identically without support.
  (2) Only header identity and one hero element may be named by default
  guidance, per `MOT-022`. (3) Reduced motion disables it.
- **Test method.** Two-page fixture; navigation assertions with the feature
  on, off and under reduced motion.
- **Priority.** P3. Browser support should be confirmed by team H first.
- **Compatibility risk.** Low.
- **Adoption cost.** S.
- **Anti-homogenisation check.** Neutral.
- **If not built.** Page changes cut. No functional loss.
- **Suggested native home.** `MOT-022` note; `docs/MARKETING-SITES.md`.

### RQ-VE-VX-2026-C011 — Decorative layer contract

- **Statement.** Forma SHOULD define how a decorative layer (drawn scene,
  texture, mask, blend) is marked, stacked and removed: a z-order scale token,
  `aria-hidden` and `pointer-events: none` requirements, and removal under
  forced colours and print.
- **Layer.** primitive.
- **Rationale.** Blend modes and image masks have 0 matches in Forma; Aevor
  uses masks, clip paths and CSS-drawn scenes locally and handles forced
  colours itself (EV-VE-VX-2026-C015). Forma forbids `color-mix()` surfaces
  under text because contrast cannot be checked.
- **Acceptance criteria.** (1) A decorative layer never sits between text and
  its validated background unless the C003 measurement passes. (2) It is
  absent from the accessibility tree. (3) It disappears under forced colours
  and print. (4) It cannot receive pointer events.
- **Test method.** Structure test for the attributes; forced-colours and print
  browser tests; contrast sampler where text overlaps.
- **Priority.** P2.
- **Compatibility risk.** Low.
- **Adoption cost.** S. Mostly a written contract and three tests.
- **Anti-homogenisation check.** The contract says how to add decoration
  safely and supplies none.
- **If not built.** Decoration is added ad hoc; the usual failures are text
  over texture and decoration surviving into forced colours.
- **Suggested native home.** `requirements/ACCESSIBILITY-AND-INCLUSIVE-DESIGN.md`.

### RQ-VE-VX-2026-C012 — Input-capability gating

- **Statement.** Forma SHOULD publish custom media for hover-capable and
  coarse-pointer input and SHALL require that any hover-revealed content has a
  non-hover equivalent. Custom cursors are out of scope unless a site records
  a reason.
- **Layer.** primitive.
- **Rationale.** No `@media (hover: hover)` gating exists; coarse pointer
  appears twice (EV-VE-VX-2026-C011). The agent contract already forbids hover
  as the only path.
- **Acceptance criteria.** (1) Two custom media names exported. (2) A
  structural test fails when content is reachable only under `:hover`.
  (3) Hover effects do not apply on touch-only devices.
- **Test method.** Playwright with `hasTouch` and with a mouse; computed-style
  assertions.
- **Priority.** P2.
- **Compatibility risk.** Low.
- **Adoption cost.** S.
- **Anti-homogenisation check.** Neutral.
- **If not built.** Hover states stick after a tap on touch devices. This is a
  craft defect, not a blocker.
- **Suggested native home.** `custom-media.css` export; `MKT-A11Y` table.

### RQ-VE-VX-2026-C013 — Brand distinctness check

- **Statement.** Forma SHOULD provide a test that renders one reference page
  under two brands and reports measured differences across named dimensions,
  and SHOULD report when two brands differ on colour alone.
- **Layer.** theme.
- **Rationale.** No inspected test checks that two brands look different
  (EV-VE-VX-2026-C007). The Echelon landing standard asks for consistency
  "without making all landing pages identical" (EV-VE-VX-2026-C022). Two
  Echelon pages measured the same `h1` size and families (EV-VE-VX-2026-C017).
- **Acceptance criteria.** (1) Dimensions reported: display family, type
  ratio, body leading, measure, spacing rhythm, radius, palette distance,
  motion duration. (2) Output is a report, not a pass or fail gate, until a
  threshold has evidence. (3) Runs on Forma's two example brands and on the
  Echelon theme.
- **Test method.** Playwright computed-style extraction, the same technique as
  this team's `capture.mjs`; palette distance in a perceptual colour space.
- **Priority.** P1. It is the instrument for HY-VE-VX-2026-C002, and it is
  cheap.
- **Compatibility risk.** None. Reporting only.
- **Adoption cost.** M.
- **Anti-homogenisation check.** This is the measurement of it. Gaming risk:
  brands could differ on measured dimensions and still read as one template,
  so the report must be paired with blind judgement before any threshold is
  set.
- **If not built.** "Each product must have its own visual identity" stays an
  intention with no evidence either way.
- **Suggested native home.** `tests/browser/brand-isolation.spec.mjs` sibling;
  later `MKT-TEST`.

### RQ-VE-VX-2026-C014 — Concept-first procedure for brand sites

- **Statement.** The Forma agent contract SHOULD give brand and marketing
  sites their own decision order: audience and intent, concept and art
  direction, composition and type decisions, then selection of Forma
  primitives, then gap recording under C001. The existing component-first
  order SHALL remain for application screens.
- **Layer.** agent-procedure.
- **Rationale.** The required order begins with searching `patterns/*.html`
  and using the existing pattern "unchanged where possible"
  (`docs/AGENT-USAGE.md:14-32`). The mandate states that concept precedes
  component selection (section 20).
- **Acceptance criteria.** (1) Two decision orders, each with a stated scope.
  (2) The brand-site order requires a written concept and at least two
  competing directions before markup. (3) Acceptance gates are identical in
  both orders. (4) The handoff records which order was used.
- **Test method.** Team L's multi-pass versus single-pass experiment with the
  two orders as arms, evaluated blind; gate pass rates compared.
- **Priority.** P1. It is a documentation change and the experiment to test
  it is already planned.
- **Compatibility risk.** Low for applications. Medium for marketing sites:
  more variance in output is the intent and also the risk.
- **Adoption cost.** S.
- **Anti-homogenisation check.** Requiring competing directions is the check.
  The procedure must not name preferred aesthetics.
- **If not built.** Agents keep starting from the pattern list, and pattern
  lists produce pattern-shaped pages (HY-VE-VX-2026-C004, untested).
- **Suggested native home.** `docs/AGENT-USAGE.md`, "Marketing and public
  sites"; `docs/MARKETING-SITES.md` question 1.

### RQ-VE-VX-2026-C015 — Scope the novelty anti-pattern

- **Statement.** The Visual Engineering agent context SHOULD scope "Visual
  novelty prioritized over recognition and verification" to consequential
  application surfaces, and SHOULD add guidance for brand surfaces: keep
  interaction semantics familiar while visual expression may be unfamiliar.
- **Layer.** agent-procedure.
- **Rationale.** The line is unscoped (EV-VE-VX-2026-C018). The mandate's
  section 12 makes the same distinction this requirement proposes.
- **Acceptance criteria.** (1) The anti-pattern names its scope. (2) A brand
  surface section exists with the semantics rule. (3) The context version is
  bumped and consumers re-pinned through the normal release.
- **Test method.** Document review; `visual-engineering verify` on a
  consumer.
- **Priority.** P1.
- **Compatibility risk.** Low. Consumers pin a context version.
- **Adoption cost.** S. This repository owns the file.
- **Anti-homogenisation check.** Removes an instruction that pushes every
  surface toward the conventional.
- **If not built.** The research discipline's own agent context argues
  against the programme's goal on brand surfaces.
- **Suggested native home.** `.visual-engineering/UI-ANTI-PATTERNS.md` in this
  repository, through the lead and the normal context release.

### RQ-VE-VX-2026-C016 — Screenshot regression for Forma specimens

- **Statement.** Forma SHOULD compare screenshots of catalog specimens and the
  marketing fixture against stored baselines, per browser engine, and report
  differences for review.
- **Layer.** primitive (tooling).
- **Rationale.** Tests take screenshots as artefacts and never compare them
  (EV-VE-VX-2026-C012). Geometry and axe tests do not catch a changed look.
- **Acceptance criteria.** (1) Baselines per engine and viewport, stored with
  their commit. (2) A difference threshold stated with its reason. (3) Font
  loading awaited before capture. (4) A changed baseline needs an explicit
  update in the same change.
- **Test method.** Playwright snapshot comparison; a seeded one-pixel and a
  seeded colour change must each be detected.
- **Priority.** P2.
- **Compatibility risk.** Low. CI time rises; cross-platform font rendering
  causes false positives unless the runner is pinned.
- **Adoption cost.** M.
- **Anti-homogenisation check.** Neutral for sites. It guards Forma's own
  output only.
- **If not built.** A release can change how every consuming site looks with
  all tests green.
- **Suggested native home.** `requirements/QUALITY-AND-DISTRIBUTION.md`.

## 4. Forma Studio laboratory requirements (mandate section 25)

Forma Studio's rule is that the project document is authoritative and a
screenshot is not a specification (`PS-002`, `PS-022`). Each requirement below
stores laboratory records as evidence attached to stable document IDs. None
makes an image the source of truth.

What exists today: an F# WebAssembly editor with semantic diff and merge
review; requirements for viewport presets, theme preview and SHOULD-level
comparison (EV-VE-VX-2026-C013). None of the following exists in code.

### RQ-VE-VX-2026-C017 — Side-by-side variants

- **Statement.** Studio SHOULD render two to four variants of one page beside
  each other at the same viewport, theme and scenario, with synchronised
  scroll and anonymised labels available for blind review.
- **Layer.** studio.
- **Rationale.** `SP-100` and `SP-101` ask for comparison of scenarios and
  viewport or theme combinations of the same tree; they do not cover different
  designs of the same content. Mandate section 25 lists side-by-side variants.
- **Acceptance criteria.** (1) Each variant is a separate tracked document
  revision (C025), not a duplicated page in one saved state, keeping `SP-102`.
  (2) Labels can be replaced by random IDs. (3) Order can be randomised with a
  recorded seed. (4) Works from 320 px upward by stacking.
- **Test method.** Engine unit tests for the comparison projection; browser
  test asserting equal viewport and theme across panes.
- **Priority.** P1 for the laboratory; see section 6 for the script-first
  alternative.
- **Compatibility risk.** Low. New projection.
- **Adoption cost.** M.
- **Anti-homogenisation check.** Comparing variants only helps if they differ.
  Studio SHOULD show a structural distance between variants so near-duplicates
  are visible.
- **If not built.** Comparison happens in image viewers or generated HTML
  boards, which works at pilot scale.
- **Suggested native home.** `requirements/05-scenarios-prototyping.md`,
  after `SP-103`.

### RQ-VE-VX-2026-C018 — Typography preview

- **Statement.** Studio SHOULD preview a type system on real content: scale,
  measure, leading and tracking per role, with computed values shown and
  line-length counted in characters.
- **Layer.** studio.
- **Rationale.** Mandate section 25. Forma's type roles are tokens
  (EV-VE-VX-2026-C006), so a preview can bind to them directly.
- **Acceptance criteria.** (1) Renders the project's own headings and prose,
  not placeholder text. (2) Shows computed size, leading and characters per
  line at each viewport preset. (3) Flags a display face used below its
  stated floor. (4) Changes are editor state until saved to the brand or
  theme.
- **Test method.** Browser test comparing displayed values with
  `getComputedStyle`.
- **Priority.** P2. Depends on C005 for anything beyond today's roles.
- **Compatibility risk.** Low.
- **Adoption cost.** M.
- **Anti-homogenisation check.** The preview MUST NOT ship preset pairings.
- **If not built.** Type decisions are made by editing tokens and reloading.
- **Suggested native home.** `requirements/04-tokens-responsive-themes.md`.

### RQ-VE-VX-2026-C019 — Composition and responsive matrix preview

- **Statement.** Studio SHOULD show one page across the viewport presets at
  once, and SHOULD overlay region outlines, grid lines and the first-screen
  boundary on request.
- **Layer.** studio.
- **Rationale.** `TRT-040` names presets at 320, 375, 768, 1024 and 1440 px
  and `TRT-043` requires resizing the real container; a matrix is the same
  rendering repeated. Aevor measured "main action in first screen" by script
  for five viewports (`checkpoints/vp04/README.md`), which is this requirement
  done by hand.
- **Acceptance criteria.** (1) Real rendered composition in each cell.
  (2) Overlays are editor adornments and never exported, as `studio.css`
  already requires. (3) Reports the position of the first heading and primary
  action per viewport. (4) Reports the smallest width at which containment
  fails, per `TRT-062`.
- **Test method.** Browser test against a fixture with a known overflow width.
- **Priority.** P1.
- **Compatibility risk.** Low. Rendering cost rises with the number of cells.
- **Adoption cost.** M.
- **Anti-homogenisation check.** Neutral.
- **If not built.** Capture scripts produce the same matrix as images, which
  is what this programme does now.
- **Suggested native home.** `requirements/04-tokens-responsive-themes.md`,
  after `TRT-062`.

### RQ-VE-VX-2026-C020 — Palette preview with contrast

- **Statement.** Studio SHOULD preview a palette on the real page with every
  text and background pair's contrast ratio shown, in light, dark, forced
  colours and a greyscale screen.
- **Layer.** studio.
- **Rationale.** Mandate section 25. `BrandCompiler` already gates role pairs;
  Studio can surface the same numbers before a build.
- **Acceptance criteria.** (1) Ratios equal the compiler's for the same pair.
  (2) Failing pairs are named by role. (3) Greyscale and forced-colours views
  are labelled as screens, not as user validation, as Forma's verification
  contract says.
- **Test method.** Fixture brand with one known failing pair.
- **Priority.** P2.
- **Compatibility risk.** Low. Risk of two contrast implementations drifting;
  share the compiler's code.
- **Adoption cost.** S if the F# contrast functions are reused in the engine.
- **Anti-homogenisation check.** Neutral.
- **If not built.** Palette errors surface at build time, which is later but
  still before release.
- **Suggested native home.** `requirements/04-tokens-responsive-themes.md`.

### RQ-VE-VX-2026-C021 — Motion preview

- **Statement.** Studio MAY preview motion with a reduced-motion toggle, a
  scrubber for scroll-linked effects, and a readout of each track's model and
  duration.
- **Layer.** studio.
- **Rationale.** Mandate section 25. Forma classifies every animated track in
  `catalog/motion/classification.json`, which a readout can use.
- **Acceptance criteria.** (1) Toggle switches emulated preference without
  changing the document. (2) Scrubber drives scroll position, never animation
  time directly, to respect `MOT-023`. (3) Readout names model and tokens.
- **Test method.** Browser test under both preferences.
- **Priority.** P3. Little motion exists to preview until C008 or C009 ships.
- **Compatibility risk.** Low.
- **Adoption cost.** M.
- **Anti-homogenisation check.** Neutral.
- **If not built.** Browser developer tools cover the need.
- **Suggested native home.** `requirements/05-scenarios-prototyping.md`.

### RQ-VE-VX-2026-C022 — Screenshot history

- **Statement.** Studio SHOULD keep a history of captures per page, viewport,
  theme and scenario, each tied to the document revision that produced it,
  with image hash, browser version and timestamp.
- **Layer.** studio.
- **Rationale.** Mandate section 25. Aevor keeps this by hand as checkpoint
  directories with `before`, `after` and `geometry.json`
  (EV-VE-VX-2026-C015), which shows the need and a workable shape.
- **Acceptance criteria.** (1) A capture record cannot exist without a
  revision ID. (2) Images are stored outside the project document; the
  document holds hashes and metadata. (3) Third-party captures are never
  stored, matching this programme's capture contract. (4) History is
  browsable by page and viewport.
- **Test method.** Engine tests for record integrity; a capture round trip in
  the browser suite.
- **Priority.** P1 for the laboratory.
- **Compatibility risk.** Low. Storage growth needs a retention rule.
- **Adoption cost.** M. Capture itself needs a browser automation host, which
  Studio's WebAssembly engine does not have; a companion CLI is likely.
- **Anti-homogenisation check.** Neutral.
- **If not built.** History lives in repository directories, as Aevor does.
  That is durable and reviewable, and is the recommended interim.
- **Suggested native home.** `requirements/07-persistence-versioning-collaboration.md`.

### RQ-VE-VX-2026-C023 — Located annotations

- **Statement.** Studio SHOULD let a reviewer attach an annotation to a
  document node and a region of a capture, with the fields: location, issue,
  principle, consequence, proposed experiment, and author kind (human or AI).
- **Layer.** studio.
- **Rationale.** Annotations exist in Studio's model and codec; `PS-098`
  requires review metadata to be distinguishable from content. The mandate's
  Visual Critic format (section 22) needs located, structured findings.
- **Acceptance criteria.** (1) The annotation targets a stable node ID first
  and pixel coordinates second. (2) Author kind is mandatory and an AI
  annotation is always displayed as AI. (3) Annotations survive a capture
  being replaced. (4) Export includes them in machine-readable form.
- **Test method.** Engine tests for ID stability across edits; schema test.
- **Priority.** P2.
- **Compatibility risk.** Low. Extends an existing concept.
- **Adoption cost.** M.
- **Anti-homogenisation check.** The principle field must be free text or a
  registry reference, not a fixed checklist that steers every critique the
  same way.
- **If not built.** Critiques stay in Markdown tables, as in
  `RR-VE-VX-2026-0C03`. That is adequate until volume makes them hard to
  track.
- **Suggested native home.** `requirements/02-editor-canvas-composition.md`.

### RQ-VE-VX-2026-C024 — Scoring with uncertainty

- **Statement.** Studio MAY record scores for a variant per dimension, and if
  it does it SHALL store rater kind, rater count, scale anchors, spread, and
  whether the rating was blind, and SHALL NOT display a single composite
  without its dimensions.
- **Layer.** studio.
- **Rationale.** Mandate sections 19 and 25. The protocol forbids reporting AI
  ratings as human perception and warns against false precision.
- **Acceptance criteria.** (1) A score without rater kind is rejected.
  (2) Display shows an interval or the raw ratings, never a bare number.
  (3) Acceptance gates are shown separately and a failed gate marks the
  variant failed whatever its scores. (4) Scores never reorder or hide
  variants automatically.
- **Test method.** Engine validation tests; display test with one rater, where
  the interface must say that spread is unavailable.
- **Priority.** P2. Team F's reliability analysis should exist first.
- **Compatibility risk.** Low technically. High for misuse: a number invites
  optimisation toward it.
- **Adoption cost.** M.
- **Anti-homogenisation check.** Optimising all variants toward one score is
  the main homogenising force in this whole programme. Criterion 4 and the
  no-composite rule exist to resist it.
- **If not built.** Scores stay in research registries with their caveats
  beside them, which may be the safer place.
- **Suggested native home.** New numbered requirements document in Forma
  Studio, for example `18-visual-laboratory.md` with prefix `VL`.

### RQ-VE-VX-2026-C025 — Tracked variations and lineage

- **Statement.** Studio SHOULD track variants as named branches of a project
  with parent links, a statement of what changed and why, and a status of
  kept, rejected or merged; rejected variants SHALL be retained.
- **Layer.** studio.
- **Rationale.** Mandate sections 23 and 25. Studio already has semantic diff
  and merge against a saved copy (`Diff.fs`, `Interaction.Review.fs`), so the
  mechanism to describe a change exists.
- **Acceptance criteria.** (1) Every variant has one parent or is a root.
  (2) The difference from its parent is available as a semantic diff.
  (3) Rejection requires a reason and deletes nothing. (4) An ablation variant
  records which single property was removed.
- **Test method.** Engine tests over a three-level variant tree.
- **Priority.** P1 for the laboratory.
- **Compatibility risk.** Medium. It touches the persistence model; Git
  branches may already serve, and Studio's requirements favour Git
  collaboration.
- **Adoption cost.** M.
- **Anti-homogenisation check.** Lineage makes it visible when all variants
  descend from one root. Studio SHOULD report the number of independent roots.
- **If not built.** Variants are directories and Git branches with a README,
  as team I's laboratory does. Lineage is then prose.
- **Suggested native home.** `requirements/07-persistence-versioning-collaboration.md`.

### RQ-VE-VX-2026-C026 — Reproducibility manifest

- **Statement.** Every laboratory artefact SHOULD carry a manifest: document
  revision, Forma and theme versions with checksums, browser name and version,
  viewport, device scale, motion and colour preferences, fonts loaded, and the
  command that produced it.
- **Layer.** studio.
- **Rationale.** Mandate section 25. Forma already pins releases by checksum
  in `forma.lock`, and Aevor writes `build-info.json`. The pieces exist.
- **Acceptance criteria.** (1) Re-running the manifest's command on the same
  revision reproduces the capture within a stated tolerance. (2) A missing
  field is reported, not defaulted. (3) Fonts that failed to load are listed.
- **Test method.** Capture twice from one manifest and compare hashes or a
  bounded pixel difference.
- **Priority.** P1. It is small and everything else depends on it.
- **Compatibility risk.** None.
- **Adoption cost.** S.
- **Anti-homogenisation check.** Neutral.
- **If not built.** Captures cannot be compared across time with confidence,
  and a "regression" may be a font that did not load.
- **Suggested native home.** `requirements/11-testing-release-operations.md`.

### RQ-VE-VX-2026-C027 — Visual regression with expected-difference classes

- **Statement.** Studio SHOULD compare a capture with its predecessor and
  classify differences as expected (theme, viewport, declared edit) or
  unexpected, using the semantic diff to explain expected ones.
- **Layer.** studio.
- **Rationale.** `SP-103` already says visual-difference tooling "MUST
  distinguish expected theme/responsive differences from regressions". This
  requirement makes that concrete.
- **Acceptance criteria.** (1) A pixel difference in a region whose node has
  no semantic change is flagged unexpected. (2) A declared edit suppresses the
  flag for its node only. (3) Thresholds are stated and versioned. (4) The
  tool reports; it does not block saving.
- **Test method.** Fixtures: an edit with a matching visual change, an edit
  with a side effect elsewhere, and a no-edit capture with font fallback.
- **Priority.** P2. Needs C022 and C026.
- **Compatibility risk.** Low.
- **Adoption cost.** M. Mapping pixels to node IDs is the hard part.
- **Anti-homogenisation check.** Neutral.
- **If not built.** Regressions are found by eye. C016 covers Forma itself.
- **Suggested native home.** `requirements/05-scenarios-prototyping.md`,
  refining `SP-103`.

### RQ-VE-VX-2026-C028 — Decision lineage and asset provenance

- **Statement.** Studio SHOULD record, for each kept or rejected visual
  decision, the evidence it relied on and who decided; and for each asset its
  origin, licence, generator and prompt if generated, and approval state.
  Unapproved assets SHALL NOT appear in an export.
- **Layer.** studio.
- **Rationale.** Mandate sections 25 and 32. Aevor already enforces an artwork
  gate in which only `publication_approved` assets may appear in output, with
  hashes (`website/verify.fsx`, `src/Aevor.Artwork`). The Echelon theme records
  font licences and checksums.
- **Acceptance criteria.** (1) A decision record links to capture, annotation
  and score IDs. (2) An asset without origin and licence blocks export.
  (3) A generated asset records generator and prompt. (4) Export fails on an
  unapproved asset, with a negative test.
- **Test method.** Export test with one unapproved asset; schema validation.
- **Priority.** P2.
- **Compatibility risk.** Low. Extends metadata Studio already models
  (`PS-091` lists asset-bearing objects).
- **Adoption cost.** M.
- **Anti-homogenisation check.** Neutral.
- **If not built.** Provenance stays per site. Aevor's gate shows that works,
  and also that each site must write it again.
- **Suggested native home.** `requirements/13-content-assets-forms.md`.

## 5. Traceability

| Gap in `RR-VE-VX-2026-0C01` | Evidence | Requirements |
| --- | --- | --- |
| Rule and practice have separated on site CSS | C002, C003, C015 | C001, C014 |
| No bleed, overlap or placement | C004, C005 | C002 |
| No media hero, figure, focal point | C009, C015 | C003, C004, C011 |
| Thin display typography | C006, C008 | C005, C007 |
| Identity limited to colour, face, radius | C007, C008, C017, C022 | C006, C013 |
| Motion bound to application purposes | C010 | C008, C009, C010 |
| No input-capability gating | C011 | C012 |
| Agent context steers to convention | C003, C018 | C014, C015 |
| No screenshot comparison | C012 | C016, C027 |
| Studio is not a laboratory | C013 | C017 to C028 |

Evidence IDs in this table are `EV-VE-VX-2026-C0nn` and requirement IDs are
`RQ-VE-VX-2026-C0nn`.

## 6. Avoiding over-engineering

**Do first, at low cost.** C001, C014, C015 and C026 are small written
contracts. C013 is an instrument. C003, C004 and C005 close gaps that Forma or
a consuming site has already recorded.

**Decide by experiment.** C002, C006, C008 and C009 each rest on an untested
hypothesis. The tests are named in `RR-VE-VX-2026-0C01` section 10.

**Prefer scripts until the practice proves itself.** The Studio requirements
describe a laboratory that this programme is running today with Playwright
scripts, directories and Markdown. A reasonable rule: move a capability into
Forma Studio only after it has been used by script on at least two real sites
and the script's limits are written down. Aevor's checkpoint history is one
such site already.

**Do not build.** A design generator, a scoring gate that blocks release, or a
default choreography. Each would push every site toward one result.

## 7. Open questions

1. Should art direction be absorbed into Forma as primitives (C002 to C005),
   or kept outside as a sanctioned, tested site layer (C001)? The proposal is
   C001 first, then promote what recurs.
2. Who owns capture for Forma Studio, given its engine runs in WebAssembly
   with no automation host?
3. Is Percepta the right owner of acceptance-gate evidence for laboratory
   variants?
4. What threshold, if any, makes the brand distinctness report a gate? None
   is proposed here because none has evidence.
