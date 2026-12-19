---
id: RR-VE-VX-2026-0C01
title: Forma ecosystem capability map and gap analysis
project: visual-excellence
document_type: research-report
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: medium
canonical: false
author_agent: Anthropic Claude (subagent, team K)
purposes: [verify, reference]
audiences: [researcher, contributor]
---

# Forma ecosystem capability map and gap analysis

Mandate section 24 asks what the Echelon framework and runtime stack can and
cannot do for art-directed, original web work. This report answers from the
source code and documents of the local clones, read on 2026-12-19. Nothing in
the inspected repositories was modified.

The machine-readable form is
`content/projects/visual-excellence/machine-readable/forma-capability-map-v0-1.json`.
Proposed requirements are in `RR-VE-VX-2026-0C02`. The website baseline audit is
`RR-VE-VX-2026-0C03`.

## 1. Summary

1. **Forma is a zero-runtime HTML and CSS system built for consistent,
   accessible application and marketing screens.** Its marketing layer supplies
   a shell, a hero with a text aside, sections, cards, facts, an index, steps,
   prose, callouts and a footer. All recomposition is wrap-or-stack.
2. **The primitives for art direction are mostly absent.** There is no
   page-level grid with bleed or overlap, no media hero or scrim, no focal-point
   or `<picture>` pattern, no display-type controls beyond three tracking values
   and one `text-wrap: balance`, and no entrance, sequence or scroll-reveal
   motion. Each absence is a search result over named files (section 4).
3. **The governance goes further than the absence.** A marketing site is told to
   "Write content, not CSS", and an F# checker rejects site CSS that restyles a
   Forma class, a bare element or a non-allowlisted token. A product may differ
   through content, imagery, three accent retargets, a backdrop, the masthead
   name, or a brand manifest of fonts, radii and colours.
4. **The one art-directed Echelon site works around that contract.** Aevor
   consumes Forma 1.6.0 and adds 1 781 lines of brand CSS, with 86 lines whose
   selectors reach into `.forma-*` classes, in an unlayered stylesheet written
   "so it wins over Forma's @layer rules". Its CI does not reference the site
   CSS policy. This is the strongest evidence in this report, and it cuts both
   ways (section 6).
5. **Three of the four inspected Echelon sites do not use Forma's marketing
   markup at all.** Echelon Foundry and Helix Note use their own stylesheets.
   The Forma Studio marketing site loads Forma and the Echelon theme, then uses
   local classes.
6. **Forma Studio is not yet a visual laboratory.** What exists is an F# engine
   compiled to WebAssembly with a Flow and Layout editor, semantic diff and
   merge review. Variants, screenshot history, annotations on rendered output,
   scoring and visual regression do not exist in code. Comparison is a SHOULD
   requirement and visual difference tooling is a MAY.
7. **Nothing was built or run from Forma, Forma Studio, Textus or Aevor.** The
   .NET SDK is not installed here, and every one of those builds needs it.

Confidence is medium for what exists and what is prohibited (read directly),
and low for the homogenisation claim (one measured coincidence, no controlled
comparison).

## 2. Method and limits

- **Inspection.** Files were read and searched with ripgrep and grep. Counts in
  this report are counts of matching lines in the named files.
- **Commits.** Forma `88a533b` (package 1.6.0), Forma Studio `8cf78de`, Limen
  `3eac420` (0.9.1), Echelon Design System `ffcaf9a` (1.1.3), Percepta
  `3a9e03f`, Folio `645c268`, Textus `5f59dfe`, Echelon Knowledge Store
  `8305b8b`, Echelon Foundry `6391ae4`, Aevor `c3c4c16`, Helix Note website
  `d6a3498`, Photography `0c22200`, Signal `20afb0f`.
- **Not done.** No F# tool was executed. `dotnet` is absent from this
  environment, so `SiteCssPolicy`, `BrandCompiler`, `TokenCompiler`, the Forma
  build, the Forma Studio app build and the Aevor site build could not run.
  Statements about what the checker rejects come from reading
  `tools/SiteCssPolicy/Program.fs`, not from running it.
- **Absence.** "Absent" means no occurrence in the inspected source at these
  commits. It does not mean the capability cannot be built on Forma.
- **Evidence grades** follow the protocol: V verified here, S sourced, R
  recalled, H hypothesis, D design choice, U unresolved.

## 3. Technology actually used

| Component | What it is, from source | Evidence |
| --- | --- | --- |
| Forma | Semantic HTML patterns, CSS in cascade layers, DTCG tokens compiled to custom properties. No component runtime. Build tools are F# on .NET 10 (`TokenCompiler`, `BrandCompiler`, `TokenValidator`, `SiteCssPolicy`) plus Node scripts. | EV-VE-VX-2026-C001 |
| Custom elements | Not used. `<forma-*>` authoring tags are inert wrappers that are never registered. | EV-VE-VX-2026-C001 |
| Fable | Not used. `DS-ARCH-003` lists "Fable browser output" among things Forma shall not require. | EV-VE-VX-2026-C001 |
| Blazor | Not found. F# reaches the browser as .NET WebAssembly with a thin C# interop file (`src/wasm/FormaStudio.Wasm/Interop.cs`). | EV-VE-VX-2026-C013 |
| Forma Studio | F# engine (`src/engine/FormaStudio.Engine`, 57 `.fs` files) compiled to WebAssembly; Limen `BrowserKernel`; 393 lines of kernel JavaScript in five files for transport and gestures. | EV-VE-VX-2026-C013 |
| Limen | Dependency-free TypeScript browser kernel. Application state stays in the engine; browser capabilities are typed effects in optional packs. | EV-VE-VX-2026-C014 |
| Echelon Design System | The Echelon brand for Forma: brand manifest, marketing theme tokens, self-hosted fonts, marks. Built with Python tools against a pinned Forma ref. | EV-VE-VX-2026-C008 |

### How a site is built from Forma

`docs/MARKETING-SITES.md` describes the intended path: pin a release in
`forma.lock`, install `forma-marketing.css` with a checksum, optionally load the
organisation theme after it, start each page from the MarketingShell, compose
from the listed patterns, and keep `site.css` to identity imagery, unique
content presentation, allowlisted retargets and annotated experiments.

Aevor is the only inspected site that follows the pinned-release path. Its
build downloads Forma 1.6.0, verifies hashes, compiles its brand manifest with
Forma's `BrandCompiler`, and generates static HTML with F# scripts
(`website/build.sh`, `generate.fsx`).

## 4. Capability map by area

Each row records what exists, what is partial, what is absent, what is
prohibited, and what agents are told. The layer column separates (a) a general
framework primitive, (b) a brand or theme decision, (c) website art direction
and (d) agent procedure.

### 4.1 Composition and arbitrary layout

| | Finding | Layer |
| --- | --- | --- |
| Exists | `stack`, `cluster`, `sidebar`, `frame`, `measure` (`src/styles/components.css:3284-3346`), `switcher` (`:3551-3560`), `mosaic` with span-2 and full spans (`src/styles/foundations.css:390-393`). Marketing `container` widths, `split`, `hero` with content and aside (`src/marketing/layouts.css:39-93`). | a |
| Partial | `LAY-ASYMMETRIC-EDITORIAL` is marked `verified`. Its specimen is a `forma-switcher`: a wide column and a narrow column that wrap. It demonstrates unequal widths, not a designed asymmetric composition. | a |
| Absent | Page-level named-line grid, full-bleed or breakout tracks, overlap by stacked grid areas, free placement, negative-margin bleed (0 matches), multi-column text (0), `writing-mode` (0). | a |
| Prohibited | Site CSS that restyles a `.forma-*` class (`FORMA-COMPONENT`) or a bare element (`GLOBAL-ELEMENT`). CSS reordering that conflicts with source order. A separate landing-page layout (`MARKETING-PRESENTATION.md:55`). | d |
| Agents are told | "Start from `patterns/marketing-shell.html`. Compose pages from the marketing patterns. Write content, not CSS." (`docs/AGENT-USAGE.md:374-389`). | d |

A nuance matters here. `SiteCssPolicy` does not reject a rule on a site-prefixed
class with ordinary properties. A site could therefore write
`.site-collage { display: grid; ... }` and pass the checker. What blocks it is
the written rule that anything "another site could use" must go back into
Forma, and that local CSS is limited to identity imagery and unique content
presentation. The mechanical gate is narrower than the instruction.

### 4.2 Typography and optical adjustments

| | Finding | Layer |
| --- | --- | --- |
| Exists | Role tokens: three families, nine sizes, four leadings, five weights, three trackings (`src/marketing/roles.css:40-67`). Fluid display sizes keep a rem term; `display-1` runs 2.5 rem to 7.25 rem. Heading measures of 14ch and 18ch. `text-wrap: balance` on site headings (`src/marketing/foundations.css:135`). | a |
| Exists | Editorial masthead name: family, size, weight, tracking, transform and colour as custom properties. | b |
| Partial | Variable fonts. The Echelon theme ships Manrope and Newsreader as weight-axis files only (`theme/echelon-fonts.json`, members `*-latin-wght-*.woff2`). No optical-size axis is packaged. Whether the upstream Newsreader family offers one is recalled, not verified here (grade R); the live Echelon Foundry page requests `opsz` from Google Fonts in its template, which suggests it does. | b |
| Absent | `font-variation-settings` (0), `font-optical-sizing` (0), `hanging-punctuation` (0), `initial-letter` (0), `hyphens` (0), `text-wrap: pretty` (0), `text-box` trim (0), tracking that varies with size, display sizes above 7.25 rem, a label family separate from mono, a marketing table or numeric role. | a |
| Prohibited | Site CSS setting any `--forma-type-*` token: none is on the identity allowlist. Restyling `h1`–`h6` or `p` globally. | d |
| Agents are told | Do not restate `--forma-type-size-*`; choose a `data-forma-type` role (`docs/AGENT-USAGE.md:154`). | d |

Aevor recorded two of these gaps itself: `GAP-WEB-006` (labels tied to the mono
family; upstream `forma#225`) and `GAP-WEB-007` (no table treatment or numeric
role; upstream `forma#226`).

### 4.3 Responsive art direction

| | Finding | Layer |
| --- | --- | --- |
| Exists | Container queries on header, main, documentation and index. A breakpoint register that gives a reason for each breakpoint (`MKT-RESP`). Tests at 320 px, 390 px, 200 % text and high zoom. | a |
| Partial | Recomposition is wrap or stack. The layout file says so: "All other recomposition is content-driven". Nothing changes composition, crop or emphasis by breakpoint. | a |
| Absent | A `<picture>` art-direction pattern, per-breakpoint focal point or crop, per-breakpoint composition variants. | a, c |
| Agents are told | Forma Studio `TRT-060`: prefer intrinsic behaviour over breakpoint-specific overrides. `TRT-061`: no breakpoint override unless the contract supports it. | d |

Aevor implemented responsive image art direction locally: an art slot may name
an approved `narrowAsset`, rendered as one `<picture>` with a phone `<source>`
(`docs/website/development/checkpoints/vp04/README.md`, WEB-FP-005).

### 4.4 Layering, masking and image treatment

| | Finding | Layer |
| --- | --- | --- |
| Exists | `frame` with an aspect-ratio property and `object-fit: cover`. Surface tones with validated text pairs. An optional fixed site backdrop hook. | a, b |
| Partial | `clip-path` appears only for visually hidden text and the character-grid reveal. | a |
| Absent | Media hero and scrim (`GAP-MKT-03`, recorded by Forma). Marketing figure with caption (`GAP-MKT-06`). `object-position` (0). Blend modes (0). Image masks. Duotone or filter treatment. A z-index scale token. | a |
| Prohibited | `color-mix()` surfaces in application CSS, because nothing checks the contrast of text on them (`docs/AGENT-USAGE.md:152`). | d |

Forma's own reason for the missing media hero is sound and should be kept:
"Text over imagery cannot be contrast-verified by token pairs". Any media hero
needs a contrast method that is not token arithmetic.

### 4.5 Sequenced motion and transitions

| | Finding | Layer |
| --- | --- | --- |
| Exists | A five-model motion taxonomy with audited tokens and a closed debt ledger (`catalog/motion/models.json`, `MOT-010` to `MOT-030`). Opt-in View Transition timing (`src/styles/components.css:933-950`). Model-aware reduced-motion rules (`MOT-027`). Limen's presentation capability lets an engine request a view transition and receive `finished`, `skipped` or `timedOut`. | a |
| Partial | The marketing layer has no `@keyframes`. Primitive durations run 0 to 280 ms. Motion there is hover and state feedback. | a |
| Absent | Entrance or reveal choreography, stagger or sequence tokens, a narrative timeline, cross-document view-transition guidance for static sites, and any motion purpose that covers pacing or atmosphere. | a, c |
| Prohibited | `MOT-001` lists seven purposes; animation outside them "should be removable without loss". A sixth model needs a ROS-recorded gap first. JavaScript may not compute timing. Unrelated elements may not morph in a view transition. | d |

The seven purposes of `MOT-001` are continuity, input confirmation, spatial
relationship, hierarchy, attention to a new result, entering or leaving a
temporary surface, and progress. A page-opening reveal fits "hierarchy" only by
argument. The requirement was written for application state, and the mandate's
"sequenced motion" has no home in it.

### 4.6 Scroll experiences

| | Finding | Layer |
| --- | --- | --- |
| Exists | One scroll-timeline use: the reading-progress bar, hidden where unsupported and under reduced motion (`src/styles/components.css:958-992`). Sticky header and rails gated by viewport width and height. `MOT-023` sets sound rules for scroll-linked effects. | a |
| Absent | View-timeline reveals (0), pinned storytelling sections, scroll snap (0), a parallax primitive, and a stated limit for parallax. | a, c |
| Prohibited | Spring lag on scroll. Operations triggered by a visual threshold. Parallax under reduced motion "should normally be removed" (`MOT-003`). | d |

`MOT-023` already permits what art direction needs, provided it is a
deterministic function of scroll and a progressive enhancement. The gap is a
primitive and a policy number, not a rule change.

### 4.7 Adaptive interaction

| | Finding | Layer |
| --- | --- | --- |
| Exists | 44 px targets. Two coarse-pointer adjustments. One focus treatment per shell. Hover lift only under `no-preference`. | a |
| Absent | `@media (hover: hover)` gating (0 matches). Pointer-aware or custom cursor treatment. A documented hover reveal with a touch equivalent. | a |
| Prohibited | Hover, drag, colour or pointer input as the only path (`docs/AGENT-USAGE.md`, boundary rules). Limen refuses inline style binding (`docs/29-binding-security.md:26`), so pointer-tracked effects cannot be bound through `data-bind-style`. | d |

Limen's rendering-surface adapters (`docs/52-rendering-surfaces.md`) are the
governed route for canvas, WebGL or WebGPU. Aevor's capability register lists a
"living hero" surface through that route as `not-investigated`.

### 4.8 Theming and brand identity differentiation

| | Finding | Layer |
| --- | --- | --- |
| Exists | Brand manifest: three font families, three radii, light and dark colour roles, elevation, logo assets, terminology, with contrast gates that stop the build (`schemas/brand-manifest.schema.json`, `docs/BRANDING.md`). Organisation theme package. Skins for density and corner shape. | b |
| Partial | `MKT-OWN-3`: a product may differ through content and imagery, the identity allowlist, or a brand manifest. "It must not do so through a separate component stylesheet." | b, d |
| Absent | Brand-level type scale, leading, tracking and weight roles in the manifest. Brand-level spacing rhythm, measure and layout width. Brand-level motion character. Any test that two brands look different. | b |
| Prohibited | Per-product component variants, style escape hatches beyond role tokens (`MKT-API`). | d |

**Can two products look different?** In colour, typeface and corner radius,
yes, and safely. In scale, rhythm, proportion, composition, image treatment and
motion, no brand-level mechanism exists. The Echelon marketing theme itself
aliases every type, layout and shape value to a Forma primitive
(`theme/echelon-marketing.tokens.json`) and adds one decision that is not a
scalar token: a 48 px drafting-grid backdrop.

One measured coincidence is recorded as EV-VE-VX-2026-C017: the Echelon Foundry
home page and the Forma Studio marketing page both render their `h1` in
Newsreader at a computed 115.2 px at 1440 px width, with Manrope body text, IBM
Plex Mono labels and the same grid backdrop. Both are Echelon-branded, so
sameness is intended there. The observation shows the shared system reproduces
one look faithfully. It does not show that a second brand would be
indistinguishable; that is HY-VE-VX-2026-C002, untested.

The Echelon Design System's own landing-page standard anticipates the risk:
shared components should provide consistency "without making all landing pages
identical" (`patterns/application-landing-pages.md`, item 5). No inspected test
checks it.

### 4.9 Tooling

| | Finding | Layer |
| --- | --- | --- |
| Exists | Playwright suites in Forma for containment, axe, focus, zoom, forced colours and print. Screenshots are written as test artefacts in three specs. The Echelon theme has a render test that measures contrast for every visible text node. Visual Engineering has the application-polish browser gate. | a, d |
| Absent | Pixel or perceptual screenshot comparison (no `toHaveScreenshot`, no `pixelmatch`). Variant management. Screenshot history. Scoring records. Decision lineage for visual choices. | a, e (studio) |
| Related | Percepta verifies semantic UI contracts through a Playwright adapter and states it is not "a screenshot-only visual regression system". Aevor has its own capture scripts and a checkpoint history with before and after images. | — |

## 5. Forma Studio: is there a laboratory?

**What exists in code.** An editor page (`src/kernel/index.html`) built from
Forma classes and Limen bindings. An F# engine with commands, undo, semantic
diff (`Diff.fs`), merge review (`Interaction.Review.fs`), HTML export, layout
checks and validation. Annotations and scenarios exist in the model and codec.

**What exists only as a requirement.** Viewport presets at 320, 375, 768, 1024
and 1440 px (`TRT-040`). Preview of every theme the pinned Forma supplies
(`TRT-020`). Scenario and viewport comparison (`SP-100`, `SP-101`, both SHOULD).
"Visual-difference tooling MAY be added later" (`SP-103`).

**What is absent everywhere.** Side-by-side variants of one design, typography
or palette or motion preview as such, screenshot history, annotation of
rendered pixels, scoring, tracked variation lineage, reproducibility manifests,
visual regression, asset provenance.

**What is a stated non-goal.** Freehand drawing (`RN-001`), vector path editing
(`RN-002`), photo or image editing (`RN-003`).

**A design tension to respect.** Studio's first product rule is that the
project document is authoritative and screenshots are not the specification
(`PS-002`, `PS-022`). A laboratory that stores screenshots, scores and
annotations must attach them to the document as evidence, not let them become
the design. The proposed requirements are written that way.

Studio could not be built or run here. Its app build needs `dotnet publish`.

## 6. Counter-evidence and what it changes

**Aevor shows the stack can carry an art-directed site.** The repository's own
checkpoint image for the home page (dark, 1536 × 1024) shows an italic
Cormorant display line over a CSS-drawn night skyline, three illustrated
gateway cards and a brass accent. It reads as a distinct identity. So "Forma
homogenises" is false as a claim about outcomes.

**It does so by leaving the contract.** `website/brand/identity.css` restyles
`.forma-site-header[data-forma-variant="editorial"]` and its children directly.
The file's header says it is "unlayered so it wins over Forma's @layer rules".
Counts of lines whose selector reaches a `.forma-*` class: 43 in `identity.css`,
32 in `cinematic.css`, 11 in `editorial.css`. There are 3 `--forma-*`
declarations in `cinematic.css`. No rule carries a `forma-exception`
annotation. No file under `.github` or `website` references `check-site-css` or
`SiteCssPolicy`. Aevor's own contract note asks for an audit of "every direct
.forma-* override in identity.css" (`docs/website/forma-layout-css-and-icon-contract.md`,
WEB-FC-007).

Read together: the framework did not prevent the work, the governance did not
either because it was not enforced there, and the identity lives in 1 781 lines
that Forma does not test, version or reuse. The policy checker was not run
here, so the statement that these rules would be reported as `FORMA-COMPONENT`
is an inference from reading the checker's regular expression, graded H.

**Aevor also shows the gap process working.** Its capability register and
defect list fed Forma: the editorial masthead (1.4.0), theme choice (1.5.0,
`forma#223`) and collapsible navigation (1.6.0, `forma#229`) all arrived that
way. The process generalises navigation and controls quickly. It has not yet
generalised composition, imagery or type.

**The existing rules protect real things.** Contrast gates, source-order
preservation, 320 px containment, reduced-motion substitution and one focus
treatment are the acceptance gates the mandate itself requires. No proposed
requirement in `RR-VE-VX-2026-0C02` relaxes any of them.

**Visual Engineering's own context pushes the same way as Forma.**
`.visual-engineering/UI-ANTI-PATTERNS.md` lists "Visual novelty prioritized over
recognition and verification". That is right for a consequential application
screen. An agent building a brand site reads the same line with no scope
attached.

## 7. Evidence records

| ID | Claim | Source | Grade | Method | Limits |
| --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-C001 | Forma 1.6.0 is zero-runtime HTML and CSS; build tools are F#; custom elements and Fable output are excluded. | `forma/package.json`; `forma/README.md`; `forma/requirements/DESIGN-SYSTEM-REQUIREMENTS.md` DS-ARCH-001 to 004; `forma/global.json` | V | File read | Did not build |
| EV-VE-VX-2026-C002 | The site CSS policy reports five codes and allows twelve identity properties. | `forma/tools/SiteCssPolicy/Program.fs`; `forma/requirements/MARKETING-PRESENTATION.md:137-163` | V | File read | Checker not executed |
| EV-VE-VX-2026-C003 | Marketing-site agents are told to write content, not CSS, and that reusable needs return to Forma. | `forma/docs/MARKETING-SITES.md:30, 359-383`; `forma/docs/AGENT-USAGE.md:374-389` | V | File read | — |
| EV-VE-VX-2026-C004 | Composition primitives are flow-based; no bleed, overlap or free-placement primitive exists in the marketing or core CSS. | `forma/src/styles/components.css:3284-3346, 3551-3560`; `foundations.css:390-393`; `src/marketing/layouts.css` | V | Read plus pattern counts | Absence in source only |
| EV-VE-VX-2026-C005 | The verified asymmetric editorial layout is a wrapping two-column flex. | `forma/catalog/specimens/LAY-ASYMMETRIC-EDITORIAL.html`; `forma/catalog/layouts.json` | V | File read | — |
| EV-VE-VX-2026-C006 | Type controls: three tracking values, display maximum 7.25 rem, one `text-wrap`, zero variable-axis, optical-size, hanging-punctuation, initial-letter or hyphenation declarations. | `forma/tokens/forma.tokens.json`; `forma/src/marketing/roles.css:40-67`; pattern counts over `src/styles` and `src/marketing` | V | Read plus counts | Counts are line matches |
| EV-VE-VX-2026-C007 | The brand manifest carries font families, radii, colours, elevation, assets and terms, and nothing for scale, rhythm, layout or motion. | `forma/schemas/brand-manifest.schema.json`; `forma/brands/example-orchard.brand.json`; `forma/docs/BRANDING.md` | V | Schema walk | — |
| EV-VE-VX-2026-C008 | The Echelon marketing theme aliases Forma primitives, ships weight-axis-only variable fonts, and adds a 48 px grid backdrop. | `echelon-design-system/theme/echelon-marketing.tokens.json`, `echelon-fonts.json`, `echelon-marketing.template.css` | V | File read | Upstream font axes not checked |
| EV-VE-VX-2026-C009 | The hero has content and aside only; Forma records the missing media hero as GAP-MKT-03. | `forma/patterns/hero.html`; `forma/src/marketing/layouts.css:80-93`; `MARKETING-PRESENTATION.md:264` | V | File read | — |
| EV-VE-VX-2026-C010 | Motion is a five-model, purpose-bound system; the marketing layer has no keyframes; one scroll-timeline use exists. | `forma/requirements/MOTION-AND-INTERACTION.md` MOT-001, 022, 023; `forma/catalog/motion/models.json`; `forma/src/styles/components.css:933-992` | V | Read plus counts | — |
| EV-VE-VX-2026-C011 | No hover-capability media query exists; pointer coarse appears twice. | Pattern counts over `forma/src` | V | Counts | — |
| EV-VE-VX-2026-C012 | Forma tests take screenshots as artefacts and never compare them. | `forma/tests/browser/marketing.spec.mjs:269`, `editorial-masthead.spec.mjs:102`, `application-ui.spec.mjs:58, 225`; no match for `toHaveScreenshot` or `pixelmatch` in `tests` or `tools` | V | Search | — |
| EV-VE-VX-2026-C013 | Forma Studio is an F# WebAssembly engine behind Limen with Flow and Layout editing, diff and merge; comparison and visual difference are unimplemented requirements. | `forma-studio/src/kernel/README.md`; `src/engine/FormaStudio.Engine/Diff.fs`, `Interaction.Review.fs`; `requirements/04`, `05` (TRT-020, TRT-040, SP-100 to SP-103), `12` (RN-001 to RN-003) | V | Read plus search | App not run |
| EV-VE-VX-2026-C014 | Limen offers engine-requested view transitions, governed rendering surfaces and refuses inline style binding. | `limen/docs/45-hints-and-transitions.md`, `52-rendering-surfaces.md`, `29-binding-security.md:26` | V | File read | — |
| EV-VE-VX-2026-C015 | Aevor's brand CSS is 1 781 lines, unlayered, with 86 selector lines reaching `.forma-*` classes, masks, clip paths, absolute layering and local `<picture>` art direction; its CI does not reference the site CSS policy. | `aevor/website/brand/*.css`; `aevor/website/README.md`; `aevor/docs/website/development/capability-register.json`, `known-defects.md`, `checkpoints/vp04/README.md` | V | Read plus counts | Selector count is a line-pattern count, not a parsed rule count |
| EV-VE-VX-2026-C016 | Markup of Echelon Foundry, Helix Note and the Forma Studio marketing site contains no `forma-` class; Aevor page fragments contain 219 `forma-` and 292 `aevor-` class tokens. | `echelon-foundry/src`, `helix-note-website/index.html`, `forma-studio/site/index.html`, `aevor/website/pages` | V | Class-token counts | Aevor shell markup generated by `generate.fsx` not counted |
| EV-VE-VX-2026-C017 | Echelon Foundry home and Forma Studio marketing home both compute `h1` at 115.2 px in Newsreader at 1440 px, with Manrope and IBM Plex Mono. | Playwright Chromium 158 capture of local Echelon Foundry build and of `https://forma-studio.echelonfoundry.com/`, 2026-12-19 | V | `getComputedStyle` | Both are Echelon-branded; two pages only |
| EV-VE-VX-2026-C018 | The Visual Engineering agent context lists visual novelty over recognition as an anti-pattern without scoping it to application UI. | `visual-engineering/.visual-engineering/UI-ANTI-PATTERNS.md` | V | File read | — |
| EV-VE-VX-2026-C019 | `dotnet` is not installed in this environment. | `which dotnet` returned nothing | V | Command | — |
| EV-VE-VX-2026-C020 | Identity of adjacent repositories (section 8). | Each repository's `README.md` and `PROJECT-CHARTER.md` | V | File read | Depth limited to charter and tree |
| EV-VE-VX-2026-C021 | Requirement and gap ID conventions in Forma and Forma Studio (section 9). | `forma/requirements/*.md`; `forma-studio/scripts/validate-requirements.mjs` | V | File read | — |
| EV-VE-VX-2026-C022 | The Echelon landing-page standard asks for consistency "without making all landing pages identical". | `echelon-design-system/patterns/application-landing-pages.md`, item 5 | V | File read | Standard is a normative draft |

## 8. Adjacent repositories

| Repository | What it is | Relevance to this programme |
| --- | --- | --- |
| Percepta | A typed mechanism for preserving product meaning when agents change UI: contracts, evidence envelopes, a Playwright adapter (`src/Percepta.Core`, `Percepta.Adapter.Playwright`). Not a design system and not screenshot regression. | Candidate owner of acceptance-gate evidence for lab variants. It constrains meaning "without unnecessarily constraining layout", which fits art direction. |
| Folio | Print component system: light-DOM custom elements, print CSS, named pages. | Low for screen work. Relevant if a site ships printable material, as Aevor plans. |
| Textus | Runtime knowledge publishing engine: F# in WebAssembly, Limen boundary, Forma screen, Folio print, two brands. Deployed, marked not production-ready. | Medium. A route to publish this research. Its "two brands" are a ready test bed for brand distinctness. |
| Echelon Knowledge Store | Research into typed knowledge delivery to agents. Finding: keep Markdown with front matter canonical and compile it. | The registries in this programme already fit that conclusion. Integration means validating these documents with its CLI once released; no stable schema exists yet. |
| Signal | An anonymous survey application in F# WebAssembly behind Limen. | Low. It is an application consumer, not a brand site. The Echelon Design System holds a visual review of it with 136 before and after screenshots. |
| Marketing Engineering, Communication Engineering | Present as clones; not inspected in depth by this team. | Out of scope for team K. |

## 9. Governance conventions for filing requirements

**Forma.** Requirements live in `requirements/*.md` as prefixed IDs inside
topic documents: `DS-ARCH-001`, `MOT-023`, `MKT-LOCAL-2`. Capability gaps for
the marketing layer are rows `GAP-MKT-01` to `GAP-MKT-14` in
`requirements/MARKETING-PRESENTATION.md`, each with an owner and next step.
Changes are tracked as GitHub issues (`forma#229`) and ROS work items
(`WI-0043`). A new marketing capability needs a pattern file, CSS in
`src/marketing/` using role tokens only, a catalog entry, tests for structure,
browser, axe and 320 px, and a closed gap row (`docs/MARKETING-SITES.md`,
question 10). New motion needs a model chosen from the five, or a gap recorded
through ROS first.

**Forma Studio.** Requirements are numbered documents `requirements/NN-*.md`.
Each line starts with an ID matching `[A-Z]{2,4}-\d{3,4}` and uses MUST, SHOULD
or MAY. `scripts/validate-requirements.mjs` rejects duplicate IDs. Existing
prefixes include `PS`, `PPN`, `ECC`, `FCP`, `TRT`, `SP`, `VA`, `TRO`, `RN`.

`RR-VE-VX-2026-0C02` gives each proposed requirement a suggested native home in
these terms. None has been filed.

## 10. Hypotheses

**HY-VE-VX-2026-C001.** The Forma marketing contract, as written and enforced,
cannot express an art-directed page without site CSS that the policy forbids.

- Alternative explanations: Aevor's authors chose overrides for speed, not
  necessity; the policy would pass most of Aevor's rules if they were moved to
  site-prefixed wrappers.
- Falsification test: run `SiteCssPolicy` on Aevor's brand CSS; then rebuild
  the Aevor home page using only public Forma contracts and policy-clean local
  CSS, and compare captures. If the result matches, the hypothesis fails.
- Status: supported by one case, by inference; the checker was not run.
- Evidence: EV-VE-VX-2026-C002, C003, C015.

**HY-VE-VX-2026-C002.** Two different brand manifests on the same marketing
patterns produce pages that evaluators judge to be the same template.

- Alternative explanations: colour and typeface carry enough identity; content
  and imagery dominate perceived difference.
- Falsification test: render one reference page under `example-harbor`,
  `example-orchard` and the Echelon theme with matched content; run a blind
  pairwise "same template or not" judgement, AI first and labelled as AI, then
  humans when authorised. If raters reliably separate them, the hypothesis
  fails.
- Status: untested.
- Evidence: EV-VE-VX-2026-C007, C017 (suggestive only).

**HY-VE-VX-2026-C003.** A small set of primitives (media hero with scrim,
bleed and overlap grid, display type roles, art-directed figure) would remove
most of Aevor's `.forma-*` overrides.

- Alternative explanations: the overrides are mostly header identity that no
  general primitive should absorb.
- Falsification test: classify each of the 86 override lines as reusable
  primitive, brand decision or site art direction. If fewer than half are
  reusable primitive, the hypothesis fails.
- Status: untested.
- Evidence: EV-VE-VX-2026-C015.

**HY-VE-VX-2026-C004.** Agents following the current instructions produce more
conventional marketing pages than agents given a concept-first procedure, with
no loss on acceptance gates.

- Alternative explanations: model defaults dominate over instructions; the
  concept-first arm fails more gates.
- Falsification test: team L's multi-pass versus single-pass experiment, with
  the Forma agent contract as one arm.
- Status: untested.
- Evidence: EV-VE-VX-2026-C003, C018.

## 11. Failed attempts and things not done

- `dotnet` absent: no F# tool, no Forma build, no Forma Studio app, no Textus,
  no Aevor site build.
- The Forma Studio marketing site was not built locally. Its build installs
  pinned tarballs from GitHub releases, which was outside this team's install
  limits. The live page was captured instead.
- `https://aevor.kevinmmiller.us/` returned HTTP 404 with GitHub's "There isn't
  a GitHub Pages site here" page at 2026-12-19T20:04Z from this environment.
  The cause is unknown.
- Marketing Engineering and Communication Engineering were not inspected.
- Forma's `experiments/` (RLP-001, RLP-002, LCE-001, EII-F) were identified by
  title only. RLP-002, "zero-runtime relational layout compilation", may bear
  on a composition grid and deserves a read before `RQ-VE-VX-2026-C002` is
  designed.

## 12. Open questions

1. Would `SiteCssPolicy` actually report Aevor's 86 lines, and how many are
   header identity versus composition?
2. Does the organisation want art direction inside Forma as primitives, or
   outside it as a sanctioned site layer with tests? The requirements propose
   both in a fixed order; the owner decides.
3. Is the Echelon Foundry site, which Forma names as "the visual reference",
   meant to migrate onto Forma's marketing markup? It has not.
4. Does the upstream Newsreader family ship an optical-size axis that the
   Echelon theme could package?
5. Where should lab evidence live so that Forma Studio's "document is
   authoritative" rule holds?
