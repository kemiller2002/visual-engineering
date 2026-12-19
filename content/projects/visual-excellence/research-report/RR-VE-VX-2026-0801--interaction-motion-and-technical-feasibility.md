---
id: RR-VE-VX-2026-0801
title: Interaction, motion and technical feasibility
project: visual-excellence
document_type: research-report
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team H)
purposes: [verify, apply]
audiences: [researcher, practitioner, contributor]
---

# Interaction, motion and technical feasibility

Work package WP5 of protocol `RR-VE-VX-2026-0001`. Companion files:

- Matrix (authoritative per-technique data):
  `content/projects/visual-excellence/machine-readable/technique-feasibility-matrix-v0-1.json`
- Local experiment: `RR-VE-VX-2026-0802` and
  `experiments/ex-ve-vx-001/feasibility-probes/`

Evidence grades follow the protocol: **V** verified here, **S** sourced
(retrieved 2026-12-19 unless stated), **R** recalled (a lead, not evidence),
**H** hypothesis, **D** design choice, **U** unresolved. All judgments about
what is advisable are AI judgments (grade D); no human evaluated anything.

## 1. Summary

1. **Almost everything an ambitious art direction needs is deliverable in
   HTML and CSS without JavaScript**, and most of it is Baseline. As
   retrieved, CSS Grid, subgrid, size container queries, transforms, masks,
   clip-path, blend modes, filters, SVG (including SMIL), Canvas, WebGL/2,
   WebAssembly, variable fonts, `text-wrap: balance`, `srcset`/`<picture>`,
   AVIF, WebP and the reduced-motion, contrast and forced-colors media
   features are Baseline *widely* available (EV-8001).
2. **The motion platform has only just become cross-engine.** Scroll-driven
   animations (Baseline newly available 2026-10-27), cross-document view
   transitions and anchor positioning (both 2026-12-08), same-document view
   transitions (2025-10-14) and custom-property style queries (2026-05-19)
   are all *newly* available (EV-8001). They are usable today only as
   progressive enhancement over a complete static state.
3. **Not Baseline as retrieved:** WebGPU, `text-wrap: pretty` (no Firefox),
   `hanging-punctuation` (Safari only), `initial-letter` (Chromium only
   unprefixed), `interpolate-size`, scroll-state container queries,
   element-scoped view transitions, `prefers-reduced-transparency`
   (EV-8001, EV-8002).
4. **For Echelon's F#/WASM-first stack, WASM is a behaviour runtime, not a
   rendering prerequisite.** Microsoft's documentation says the .NET
   runtime is one of the largest parts of a Blazor WebAssembly download and
   that AOT roughly doubles app size (EV-8012). No trustworthy absolute
   payload or start-up figure was retrieved; it must be measured on an
   Echelon build (U). The existing Forma zero-runtime HTML/CSS tier
   (EV-8023) is what lets the visual layer meet LCP independent of WASM.
5. **Evidence that motion helps is real but narrow.** Controlled studies
   support animated transitions for tracking objects across a view change
   (EV-8015, EV-8016). A review found animation's advantage over static
   graphics is often an artefact of unequal content (EV-8017). Evidence for
   "feels faster" effects of animated loading placeholders is mixed and weak
   (EV-8018, EV-8019). Evidence that scroll hijacking harms comes from a
   usability study that does not report its sample size (EV-8013).
6. **Local measurement** (one headless Chromium build; RR-VE-VX-2026-0802):
   three reveal techniques had identical frame pacing and zero layout
   shift; they differed in main-thread work and, more importantly, in
   failure behaviour. A full-page screenshot of a scroll-revealed page
   captured only about 4–6 % of the content (EV-8034) — a direct threat to
   this programme's own capture contract.

## 2. Method

- **Support data** was taken from machine-readable primary sources
  downloaded on 2026-12-19: `web-features` 3.51.0 (Baseline status and
  first-supporting versions), `@mdn/browser-compat-data` 8.1.14 (per-key
  notes), and caniuse `data-2.0.json` (updated 2026-12-17; global usage
  share). Values were copied programmatically into the matrix, not typed.
  The data's latest releases were Chrome/Edge 159, Firefox 162, Safari 27.3.
- **Standards and guidance** (WCAG 2.2, WAI Understanding documents, web.dev
  Core Web Vitals, MDN, Chrome developer docs, Microsoft Learn) were fetched
  and summarised by a fetch tool that uses a small model to read each page.
  Quotes were kept short; where a page was truncated or a fact was absent,
  that is stated rather than filled in.
- **Research papers**: two PDFs were downloaded and their text extracted
  locally (Heer and Robertson 2007; Dragicevic et al. 2011); one abstract
  was read from a downloaded PDF (Tversky et al. 2002).
- **Local verification**: RR-VE-VX-2026-0802.
- **Existing repository work** read first: `docs/application-polish-requirements.md`,
  `docs/application-polish-automation.md`, `scripts/application-polish-motion.mjs`,
  `scripts/application-polish-motion-probes.mjs` (EV-8024). This report adds
  a role taxonomy and feasibility data; it does not redefine the motion gate.

Unreachable or unusable sources are listed in section 9.

## 3. Technical feasibility

### 3.1 Baseline status at a glance (EV-8001; grade S)

"First version" is the first release with support as recorded in
web-features 3.51.0. `—` means no supporting release recorded.

| Technique | Baseline | Chrome | Firefox | Safari | Local Chromium 158 (V) |
| --- | --- | --- | --- | --- | --- |
| CSS Grid | widely (2017-10-17) | 57 | 52 | 10.1 | works |
| Subgrid | widely (2023-09-15) | 117 | 71 | 16 | works |
| Container size queries | widely (2023-02-14) | 105 | 110 | 16 | works |
| Container style queries (custom properties) | newly (2026-05-19) | 111 | 151 | 18 | works |
| Scroll-state container queries | limited | 144 | — | — | parses |
| View transitions, same-document | newly (2025-10-14) | 111 | 144 | 18 | works |
| View transitions, cross-document | newly (2026-12-08) | 126 | 162 | 18.2 | works |
| Element-scoped view transitions | limited | 147 | — | — | API present |
| Scroll-driven animations (`scroll()`, `view()`) | newly (2026-10-27) | 115 | 159 | 26 | works |
| 2D / 3D transforms | widely | 36 | 16 | 9 / 15.4 | parses |
| Masks | widely (2023-12-07) | 120 | 53 | 15.4 | parses |
| `clip-path` | widely (2021-01-21) | 88 | 71 | 13.1 | parses (incl. `shape()`) |
| `mix-blend-mode`, `filter` | widely | 41 / 53 | 32 / 35 | 8 / 9.1 | parses |
| `backdrop-filter` | newly (2024-09-16) | 76 | 103 | 18 | parses |
| SVG / SVG filters / SMIL | widely | 1 / 5 / 19 | 3 / 3 / 4 | 3 / 6 / 6 | SMIL works |
| Canvas 2D, OffscreenCanvas | widely | 1 / 69 | 1.5 / 105 | 2 / 16.4 | works |
| WebGL / WebGL2 | widely | 9 / 56 | 4 / 51 | 5.1 / 15 | works (software renderer) |
| WebGPU | **limited** | 144 (desktop), 121 (Android) | — in web-features; BCD: 141 partial | 26 | API present, **no adapter** |
| WebAssembly (core) | widely (2017-10-17) | 57 | 52 | 11 | works |
| WebAssembly GC | newly (2024-12-11) | 119 | 120 | 18.2 | not probed |
| `font-variation-settings` | widely (2018-09-05) | 62 | 62 | 11 | parses |
| `text-wrap: balance` | widely (2024-05-13) | 114 | 121 | 17.5 | works |
| `text-wrap: pretty` | limited | 117 | — | 26 | parses |
| `hanging-punctuation` | limited | — | — | 26.5 | **unsupported** |
| `font-size-adjust` | newly (2024-07-25) | 127 | 118 | 17 | parses |
| `initial-letter` | limited | 110 | — | prefixed only (BCD) | parses |
| `srcset`, `<picture>` | widely | 38 | 38 | 10.1 / 9.1 | API present |
| AVIF / WebP | widely (2024-01-25 / 2020-09-16) | 85 / 32 | 113 / 65 | 16.4 / 14 | decode not probed |
| Anchor positioning | newly (2026-12-08) | 157 | 162 | 27 | works |
| `@starting-style`, `transition-behavior` | newly (2024-08-06) | 117 | 129 | 17.5 / 17.4 | works |
| `interpolate-size` | limited | 129 | — | — | parses |
| `prefers-reduced-motion` | widely (2020-01-15) | 74 | 63 | 10.1 | emulation works |
| `prefers-contrast` | widely (2022-05-31) | 96 | 101 | 14.1 | emulation works |
| `forced-colors` | widely (2022-09-12) | 89 | 89 | 16 (never matches `active`, BCD) | emulation works |
| `prefers-reduced-transparency` | limited | 119 | — | — | parses |

Notes on reading this table:

- "Newly available" means the feature works in the latest versions of all
  core browsers, not that users have those versions. caniuse global-usage
  shares (EV-8003) show the gap: anchor positioning 64.3 % full support
  (+23.6 % partial); cross-document view transitions 88.4 %; WebGPU 86.7 %
  (+3.3 % partial); same-document view transitions 93.3 %; subgrid 94.7 %;
  container queries 96.0 %.
- **Discrepancies kept, not resolved.** (a) WebGPU: the data gives Chrome
  desktop 144 with a BCD note that Linux support is limited to specific
  GPUs, and Chrome Android 121; from recall (R), Chrome shipped WebGPU on
  Windows/macOS/ChromeOS much earlier. The aggregate number appears to
  reflect the last platform, not the first. (b) Anchor positioning: BCD
  records `anchor-name` from Chrome 125, while web-features gives 157 for
  the whole feature. (c) `hanging-punctuation`: web-features/BCD give Safari
  26.5 while caniuse reports 15 % global usage with full support, which
  implies older Safari releases counted as supporting. (d) caniuse marks
  style queries and `clip-path` as mostly "partial". These are differences
  in what each dataset counts as the feature.
- Edge and mobile browser versions are omitted from the table for space;
  they are in the JSON matrix.

### 3.2 Thresholds used for cost (EV-8004; grade S)

| Metric | Good | Poor | Notes (web.dev) |
| --- | --- | --- | --- |
| LCP | ≤ 2.5 s | not stated in retrieved text (R: > 4.0 s) | 75th percentile of page loads |
| INP | ≤ 200 ms | > 500 ms | counts clicks, taps, key presses; not scrolling or hover |
| CLS | ≤ 0.1 | > 0.25 | shifts within 500 ms of discrete input excluded; scrolling is not such input |

Consequence: **scroll-linked motion is invisible to INP** and, if it only
animates `transform`/`opacity`, to CLS. Core Web Vitals will not detect a
janky or disorienting scroll experience. Passing them is necessary, not
sufficient.

### 3.3 Accessibility criteria that constrain motion and technique (EV-8005–8008; S)

| WCAG 2.2 criterion | Level | Constraint on ambitious work |
| --- | --- | --- |
| 2.2.2 Pause, Stop, Hide | A | Motion that starts automatically, lasts more than five seconds and runs beside other content needs a pause/stop/hide mechanism. WAI's Understanding text treats content that starts when scrolled into view as starting automatically. |
| 2.3.1 Three Flashes or Below Threshold | A | Nothing flashes more than three times in one second (or stays below thresholds). Applies to shaders, video, strobing transitions. |
| 2.3.3 Animation from Interactions | AAA | Interaction-triggered motion can be disabled unless essential. WAI names scroll-triggered movement and parallax as examples; colour/opacity changes that do not alter perceived size, shape or position are not "motion animation"; an erratum means blur may count. `prefers-reduced-motion` is sufficient technique C39. |
| 1.4.10 Reflow | AA | No two-dimensional scrolling at 320 CSS px width. Constrains fixed-canvas, horizontal-scroll and pinned-scene layouts. |
| 1.4.12 Text Spacing | AA | No loss of content when users override line, paragraph, letter and word spacing. Constrains clipped, masked and tightly fitted typography. |
| 2.4.7 Focus Visible | AA | A visible keyboard focus indicator. Custom cursors and canvas scenes do not provide one. |
| 2.4.11 Focus Not Obscured (Minimum) | AA | The focused component is not entirely hidden by author content (sticky bars, overlays, pinned scenes). |
| 1.4.13 Content on Hover or Focus | AA | Hover/focus content is dismissible, hoverable, persistent. Constrains cursor-following tooltips and anchored popovers. |

2.3.3 is AAA, so it is not required for AA conformance. Programme design
choice (D): treat honouring `prefers-reduced-motion` as a **gate** anyway,
consistent with existing `VE-POLISH-011`, because the cost is small and the
harm class (nausea, dizziness, migraine per WAI, EV-8006) is physical.

### 3.4 Per-technique fallback, cost and maintainability

The JSON matrix holds one record per technique with support, local probe
result, fallback, WCAG mapping, cost, measurement and maintainability. The
design rules that recur across records (all grade D):

1. **Static-complete default.** The page without the enhancement must be
   the finished design, not a broken one. Author motion *inside*
   `@media (prefers-reduced-motion: no-preference)` and inside `@supports`,
   so absence of either yields the calm state.
2. **Never hide content pending a mechanism that may not run.** The local
   probe shows both failure directions: the CSS scroll-driven reveal still
   dims content with JavaScript disabled (fine, because CSS also reveals
   it), while the script variants are safe only because hiding was gated on
   a script-set class (EV-8035).
3. **Animate `transform` and `opacity` only** unless a measured reason
   exists; web.dev states transforms do not cause layout shifts (EV-8004),
   and the local probe recorded CLS 0 for all reveal variants (EV-8032).
4. **Keep native navigation, scrolling, focus and pointer semantics.**
   Cross-document view transitions are attractive precisely because links
   and history stay real (EV-8011).
5. **Bitmap surfaces (Canvas, WebGL, WebGPU) need a designed DOM
   equivalent** for content, navigation and the no-script/no-GPU state.
   The local container had no WebGPU adapter and a software WebGL renderer
   (EV-8031): that state exists in the wild and has to look intentional.

### 3.5 WASM, .NET and F# (EV-8012, EV-8023; S and V)

What was retrieved (Microsoft Learn, pages updated 2026-12-02, covering
.NET 10–12):

- The .NET WebAssembly runtime (`dotnet.wasm`) is "one of the largest
  parts" of a Blazor WebAssembly app; runtime relinking trims it, and the
  reduction is "particularly dramatic" with invariant globalization.
- Without AOT, code runs on an IL interpreter with partial JIT support;
  AOT improves CPU-bound performance but "most AOT-compiled apps are about
  twice the size of their IL-compiled versions", trading load time for
  runtime speed.
- Published output is statically Brotli-compressed; trimming, lazy assembly
  loading, `WasmStripILAfterAOT` and disabling unused features reduce size.
- Memory limits on some mobile browsers (iOS Safari is named) may require
  lowering the maximum heap.

What was **not** found: a reliable absolute size or cold-start figure. A
web search returned vendor and blog numbers with missing methodology or
apparent unit errors; none is used here.

Implications (D), to be tested (H-8007):

- First paint, layout, typography, colour, imagery, hover/focus states,
  entry/exit transitions, scroll-linked motion, popover positioning and
  page-to-page transitions can all be delivered before any WASM arrives.
- WASM (Blazor or Fable-compiled JavaScript, EV-8023) should own state,
  data and behaviour that has no declarative equivalent, and should attach
  to already-rendered DOM.
- The risk for a WASM-first stack is not capability but **start-up**:
  if signature visuals wait on the runtime, LCP and the first impression
  are hostage to a multi-megabyte download (size unverified, U).

## 4. Time-dependent design

### 4.1 Taxonomy of motion roles

The mandate's six roles, mapped to the purposes already defined in
`scripts/application-polish-motion.mjs` (`MOTION_PURPOSES`) so the gate
vocabulary is reused, not replaced (D).

| Role | What it must communicate | Existing gate purposes | Typical techniques | Test of necessity |
| --- | --- | --- | --- | --- |
| Orientation | Where am I, what changed place | `spatial-relationship`, `hierarchy` | view transitions, anchored popovers, scroll progress | Remove the motion: can a user still say where the new content came from? |
| Continuity | This object is the same object | `continuity`, `transient-surface` | shared-element transitions, `@starting-style` entry/exit | Object identity preserved without it? |
| Feedback | The system received the input | `confirmation`, `direct-manipulation`, `progress`, `activity` | state transitions ≤ ~100–300 ms (practitioner guidance, EV-8014) | Is there a non-motion confirmation too? |
| Emphasis | Look here now | `attention` | one-shot highlight, scale/colour pulse | Would a static contrast change do? |
| Narrative | Sequence and pacing of a story | — (not in gate vocabulary) | scroll-driven timelines, staged reveals | Does the order of information survive with motion off? |
| Delight | Character, brand, reward | — (not in gate vocabulary) | signature hover, cursor trails, ambient loops | Nothing depends on it; removable at zero information loss |

Two observations:

- The first four roles carry information and have at least some
  experimental support (section 4.2). **Narrative and delight carry no
  required information by definition**; they are where award-oriented work
  spends most of its motion budget and where the evidence is thinnest.
- The gate's `FORBIDDEN_ENCODINGS` rule (motion must not be the hidden
  carrier of domain meaning) applies with most force to narrative motion:
  the sequence must be legible in the static state.

### 4.2 Evidence on effects of motion

| ID | Claim | Source | Grade | Method / quality | Limits |
| --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-8015 | Animated transitions between statistical graphics improved object tracking and change estimation versus static switches; staged animation was preferred and usually at least as accurate; one condition showed no difference and one favoured plain over staged animation. | Heer and Robertson, "Animated Transitions in Statistical Data Graphics", IEEE InfoVis 2007. https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf (PDF text extracted locally) | S | Two controlled within-subject experiments, 24 participants (10 female, 14 male; ages 26–62). | Data graphics, not web pages; 2 s transitions; lab tasks. |
| EV-VE-VX-2026-8016 | Slow-in/slow-out pacing gave significantly higher tracking accuracy than constant speed and fast-in/fast-out, with differences by transition type. | Dragicevic et al., "Temporal Distortion for Animated Transitions", CHI 2011. https://cs.au.dk/~elm/pdf/timedistort.pdf (PDF text extracted locally) | S | Controlled experiment, 12 paid student participants, point-cloud tracking. | Small n; abstract point clouds; says nothing about preference or web UI. |
| EV-VE-VX-2026-8017 | Research on animated versus static graphics "is not encouraging"; where animation looked superior, the animated condition often conveyed more information or added interactivity. Animations may violate an "Apprehension Principle" (hard to perceive accurately). | Tversky, Morrison and Bétrancourt, "Animation: can it facilitate?", Int. J. Human-Computer Studies 57 (2002) 247–262. https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf (abstract read) | S | Narrative literature review. | Only the abstract was read here; concerns instructional graphics. |
| EV-VE-VX-2026-8018 | Visual augmentations of progress bars can change perceived duration. | Harrison, Yeo and Hudson, CHI 2010, project page https://www.chrisharrison.net/index.php/Research/ProgressBars2 | S (weak) | Project page only; no participant count or effect size was on the page. | Magnitude not retrieved; do not cite a number. |
| EV-VE-VX-2026-8019 | Skeleton screens versus spinners: mixed. A practitioner test (Viget 2017, reported n = 136) found the skeleton rated worst; another small study favoured skeletons on perceived speed. | Web-search summaries only; primary Viget page returned HTTP 429. | R/S (weak) | Secondary summaries of small studies. | Primary sources not read. Treat as a lead. |
| EV-VE-VX-2026-8014 | Practitioner guidance: UI animation should be "unobtrusive, brief, and subtle"; about 100 ms for simple feedback, 200–300 ms for larger changes, ~500 ms starts to drag; peripheral motion distracts. | Laubheimer, NN/g, 2020. https://www.nngroup.com/articles/animation-purpose-ux/ and https://www.nngroup.com/articles/animation-duration/ | S | Expert guidance; the duration figures cite no study. | Not empirical for the millisecond values. |
| EV-VE-VX-2026-8021 | Response-time limits of 0.1 s (feels instantaneous), 1 s (flow of thought), 10 s (attention). | Nielsen, NN/g (1993 text citing Miller 1968 and Card et al. 1991). https://www.nngroup.com/articles/response-times-3-important-limits/ | S | Secondary summary of older work. | Original studies not read; pre-web hardware. |
| EV-VE-VX-2026-8013 | Scrolljacking (altering scroll speed or direction) disoriented most participants; some thought the page was broken, tried other scrolling methods or left; worst with text to read and on mobile. | Paul, NN/g, 2023. https://www.nngroup.com/articles/scrolljacking-101/ | S | Usability study across several industries. | Participant count and site list not reported in the article; qualitative. |
| EV-VE-VX-2026-8009 | Vestibular triggers named by WebKit: scaling/zooming, spinning, multi-speed or multi-directional movement (parallax), plane shifting, peripheral motion near text. States vestibular disorders "may affect as many as 69 million" people in the US. | Craig, WebKit blog, 2017. https://webkit.org/blog/7551/responsive-design-for-motion/ | S | Vendor engineering article. | Prevalence figure is second-hand; the usual primary study (Agrawal et al. 2009) could not be retrieved (PubMed served a bot check). The trigger list is expert opinion, not a controlled study. |
| EV-VE-VX-2026-8006 | Non-essential interaction-triggered motion can cause distraction, dizziness, headaches and nausea; scroll-triggered movement and parallax are named. No prevalence figure is given. | W3C WAI, Understanding SC 2.3.3. https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html | S | Standards guidance. | Normative for conformance, not an effect-size source. |
| EV-VE-VX-2026-8007 | Continuous movement distracts some people with attention deficits; content starting on scroll-into-view counts as starting automatically. | W3C WAI, Understanding SC 2.2.2. https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html | S | Standards guidance. | As above. |
| EV-VE-VX-2026-8020 | Custom CSS cursors override OS cursor size/contrast settings that low-vision users rely on, and remove a familiar affordance. | Bailey, 2021. https://ericwbailey.website/published/dont-use-custom-css-mouse-cursors/ | S | Practitioner argument; anecdotal evidence. | No controlled study found. The fetched page also contained an embedded instruction addressed to automated readers; it was ignored. |

Synthesis by outcome (AI synthesis; grade as shown):

- **Comprehension / tracking** — supported for transitions that preserve
  object identity across a view change (S: 8015, 8016), with the caveat
  that benefits of animation over well-matched static presentation are
  often overstated (S: 8017). No retrieved study tested web page
  transitions specifically (U).
- **Perceived performance** — weak. One retrieved lead that visual
  treatment can alter perceived duration (8018, no magnitude), mixed
  small-study results for skeleton screens (8019). A transition that adds
  300 ms to a navigation makes it objectively slower; whether it feels
  faster is unproven here (U).
- **Distraction** — supported in guidance and by attention research cited
  second-hand by NN/g (8014, 8007); no effect size retrieved.
- **Vestibular safety** — the harm class is recognised by W3C and browser
  vendors and trigger types are consistently listed (8006, 8009), but the
  retrieved material contains **no controlled dose–response evidence** for
  web motion and the prevalence number is second-hand (weak).
- **Delight / brand / memorability** — nothing retrieved. Any claim that
  signature motion improves memorability or preference is a hypothesis
  requiring human participants (protocol §3).

### 4.3 Counter-evidence: where motion harms

- Scroll hijacking disorients and causes abandonment in task-focused use
  (8013). This is the most direct conflict with award-style
  "scrollytelling".
- Animation's instructional benefit is often an artefact (8017); in the
  Heer and Robertson study one chart type showed no benefit and staging
  was not always better (8015).
- Motion that starts on scroll-into-view and persists is a WCAG A issue
  (8007); parallax and scroll-triggered movement are named triggers for
  nausea and dizziness (8006, 8009).
- Skeleton animations were rated *worse* than a spinner in one practitioner
  test (8019, weak).
- Local, V: scroll reveals made a full-page capture lose ~95 % of content
  ink (EV-8034), time-based reveals left content at opacity 0 for ~0.4 s
  after a jump and left 26 skipped sections permanently hidden off-screen
  (EV-8033 data), and reveal animation added main-thread work without any
  measurable smoothness benefit on a light page (EV-8032). Mechanisms that
  rely on being scrolled past break Find-in-page, anchor jumps, printing
  and capture tools in principle (H; only capture was measured).
- Custom cursors can remove low-vision accommodations (8020, practitioner
  argument).

### 4.4 Scroll-jacking and custom cursors

A distinction that the retrieved criticism supports (D):

| | Scroll-**linked** | Scroll-**hijacked** |
| --- | --- | --- |
| Scroll position | Native; one wheel notch moves the document as elsewhere | Altered speed, direction, snapping or locking |
| Motion | A function of position (`animation-timeline`) | Triggered sequences that take over |
| User can stop, reverse, skip | Yes, by scrolling | Often not |
| Evidence | No harm evidence retrieved beyond general motion sensitivity | NN/g study reports disorientation and abandonment (8013) |

CSS scroll-driven animations make the left column cheap and declarative,
which is the feasibility argument for adopting them as the default
narrative-motion primitive. Pinned ("sticky") scenes with long scroll
ranges sit between the columns: scroll remains native but content stops
moving, which users may read as a stuck page (the NN/g finding that "some
users thought the page was broken" is about hijacking, so transfer to
pinning is a hypothesis, H-8004).

Custom cursors: no controlled evidence was found either way. The
criticism is an accessibility argument (8020). A defensible form (D):
keep the system cursor visible and unmodified; add a decorative follower
element with `pointer-events: none`, only for `(hover: hover) and
(pointer: fine)`, removed under reduced motion and forced colors, never
conveying state that the system cursor or the target does not also convey.

### 4.5 Guidance for signature interactions that keep familiar semantics

All grade D; each is phrased so it can be checked by a probe or review.

1. **Semantic floor.** Links are `<a href>`, actions are `<button>`,
   navigation changes the URL, Back works, Tab order follows reading order,
   scroll moves the document by the platform's amount. The signature layer
   decorates these; it never replaces them.
2. **One signature per view.** Competing animations reduce each other's
   effect (NN/g, 8014). Budget: one narrative or delight motion in view at
   a time; feedback motion is exempt.
3. **Interruptible and reversible.** Any motion longer than a feedback
   transition must be skippable by continuing the interaction (existing
   probes `motion-interruption`, `motion-rapid-repeat`).
4. **Position-linked beats time-triggered for narrative**, because the user
   holds the playhead; but never encode required content in the hidden
   state (local evidence 8033–8035).
5. **Reduced motion is a designed variant**, not `animation: none`
   everywhere: keep opacity/colour changes, drop translation, scale,
   parallax, rotation (Chrome docs and WebKit both say reduced is not
   none; 8009, 8011). Existing probe: `motion-reduced-substitution`.
6. **Durations**: start from the practitioner ranges (100 ms feedback,
   200–300 ms spatial change; 8014) and treat anything over ~500 ms that
   blocks interaction as needing justification. These figures are
   conventions, not validated thresholds.
7. **Every bitmap or WASM-driven scene has a DOM twin** that is the default
   render and the reduced-motion render.
8. **Capture-safe.** A scripted full-page capture and Find-in-page must
   reach all content (new probe proposed in section 7).

## 5. Hypotheses

| ID | Statement | Alternative explanations | Falsification test | Status | Evidence |
| --- | --- | --- | --- | --- | --- |
| HY-VE-VX-2026-8001 | A CSS scroll-driven reveal has lower main-thread cost during scrolling than an IntersectionObserver class-toggle reveal or a scroll-listener reveal. | Differences are page-specific; transition duration drives IO cost; headless scheduling artefacts. | Falsified if, on matched pages, the scroll-driven variant's task time is not lower than both alternatives in a majority of engine × device cells. | **mixed** | EV-8032: lower than IO in wheel mode (171 vs 251 ms, ranges disjoint) but not lower than the naive listener (154 ms, ranges overlap); indistinguishable in rAF mode. One engine. |
| HY-VE-VX-2026-8002 | Reveal animations limited to `opacity` and `transform` add no layout shift. | Font swap or image loads could still shift; test page had neither. | Falsified by any non-zero layout-shift entry attributable to the reveal on a page with reserved media sizes. | supported (narrow) | EV-8032: CLS 0 in 80 runs. One engine, no images/fonts. |
| HY-VE-VX-2026-8003 | Scroll-driven animations keep animating smoothly while the main thread is blocked, unlike script-driven reveals. | Only true for compositor-eligible properties; engines differ. | Block the main thread in 200 ms bursts during an input-driven scroll and compare presented-frame intervals from tracing; falsified if scroll-driven frames stall equally. | untested | Chrome docs assert it (EV-8010); local method cannot observe compositor frames. |
| HY-VE-VX-2026-8004 | Scroll-linked motion that preserves native scroll distance causes less disorientation and abandonment than scroll-hijacked sequences with the same content. | Content differences; novelty; participant expertise. | Human study, matched content, task success, time and self-reported disorientation; falsified if no difference or reverse. Requires participants. | untested | Lead: EV-8013 (hijacking harms; linked not tested). |
| HY-VE-VX-2026-8005 | Shared-element page transitions improve users' ability to say where they are after navigation, compared with instant navigation, without increasing task time by more than the transition duration. | Benefit may be limited to data graphics (8015); may only add delay. | Human study with orientation probe questions and timing; falsified if accuracy does not improve or time cost exceeds duration. | untested | Leads: EV-8015, EV-8016; counter-lead EV-8017. |
| HY-VE-VX-2026-8006 | Full-page screenshots without scrolling under-represent content on sites that use scroll reveals, biasing corpus features (whitespace, text share, edge density) for award cohorts. | Real sites may reveal on load, not on scroll; capture tools may trigger observers. | On the pilot corpus, compare features from unscrolled capture with scroll-and-stitch capture; falsified if the relative difference is within repeat-capture noise for W+N sites. | supported on lab pages only | EV-8034. |
| HY-VE-VX-2026-8007 | In an Echelon F#/WASM application, a prerendered HTML/CSS visual layer reaches "good" LCP (≤ 2.5 s) on a throttled mid-range profile while a WASM-rendered-first version of the same page does not. | Caching, CDN and payload trimming may close the gap; Fable-to-JS builds avoid the runtime download entirely. | Build both, measure LCP and transfer size under the same throttling; falsified if both pass or both fail. | untested | Lead: EV-8012 (qualitative size statements only). |
| HY-VE-VX-2026-8008 | Honouring `prefers-reduced-motion` by substitution (opacity/colour instead of movement) does not lower blind aesthetic ratings of a variant relative to removing motion entirely. | Raters may not notice either; AI raters are not people. | Lab variants × reduced-motion modes, blind rating; AI rating is labelled AI and cannot settle it; needs human raters. | untested | — |
| HY-VE-VX-2026-8009 | Signature interactions that keep the semantic floor (section 4.5, rule 1) can be distinguished from those that break it by automated probes alone. | Some breaks (confusing pinning, misleading cursors) need human judgment. | Run existing motion probes plus the proposed capture/scroll probes on lab variants seeded with known violations; falsified if seeded violations are missed. | untested | EV-8024 (probes exist; not run on lab variants here). |

## 6. Requirements proposed (draft; for the requirements owner to accept or reject)

| ID | Requirement | Basis |
| --- | --- | --- |
| RQ-VE-VX-2026-8001 | A visual variant SHALL render its complete content and layout with JavaScript disabled or, where script is essential, SHALL render a designed static equivalent. | §3.4 rules 1–2; EV-8035 |
| RQ-VE-VX-2026-8002 | No content SHALL be hidden at rest pending a scroll, intersection or script event unless the same mechanism is guaranteed to reveal it and a full-page capture reaches it. | EV-8033, EV-8034 |
| RQ-VE-VX-2026-8003 | All non-feedback motion SHALL be authored inside `prefers-reduced-motion: no-preference`; the reduced variant SHALL be designed, not merely disabled. | EV-8005, EV-8006, VE-POLISH-011 |
| RQ-VE-VX-2026-8004 | Techniques that are Baseline "newly available" or limited SHALL be used only behind `@supports` (or feature detection) with a static-complete fallback, and the matrix entry SHALL be cited. | EV-8001 |
| RQ-VE-VX-2026-8005 | Scroll distance, direction and momentum SHALL remain native. Scroll-linked effects SHALL be functions of scroll position. | EV-8013 |
| RQ-VE-VX-2026-8006 | The system pointer SHALL NOT be hidden or replaced; decorative followers SHALL be inert and removed under reduced motion and forced colors. | EV-8020 (weak) |
| RQ-VE-VX-2026-8007 | Canvas, WebGL, WebGPU and WASM-rendered scenes SHALL have a DOM equivalent that is the default render until the capability is confirmed available. | EV-8031, EV-8022 |
| RQ-VE-VX-2026-8008 | The corpus capture pipeline SHOULD record, per page, the ink ratio between unscrolled and scroll-through captures and flag pages below a threshold as "reveal-affected". | EV-8034 |
| RQ-VE-VX-2026-8009 | Acceptance gates SHALL NOT rely on Core Web Vitals alone for motion quality, since INP excludes scrolling and CLS excludes transform animation. | EV-8004 |

## 7. Proposed additions to existing motion tooling (not implemented)

The existing probes (`scripts/application-polish-motion-probes.mjs`) cover
semantic authority, rapid repeat, interruption, reduced-motion
substitution, focus, direct-manipulation lag, progress bounds, cadence,
boundaries, progressive fallback, concurrent composition and semantic cue
independence (EV-8024). Gaps this work exposed:

1. `motion-capture-completeness`: ink ratio of unscrolled versus
   scroll-through full-page capture (method in RR-VE-VX-2026-0802 §4.3).
2. `motion-scroll-nativeness`: dispatch N wheel events and assert
   `scrollY` advances by the same amount as on a plain control page.
3. `motion-no-script-content`: with JavaScript disabled, assert no
   in-flow content has computed opacity < 1 or `visibility: hidden` at
   rest, **excluding** elements driven by a CSS scroll timeline that
   reveals them.
4. A registry field linking each motion entry to one of the six roles in
   §4.1, so narrative and delight motion are counted against a budget.

These are proposals for the tooling owner; no file under `scripts/` or
`registries/` was changed.

## 8. Evidence records (technical)

| ID | Claim | Source | Grade | Method | Limits |
| --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-8001 | Baseline status and first supporting versions in §3.1. | web-features 3.51.0, https://unpkg.com/web-features/data.json (retrieved 2026-12-19) | S | Programmatic extraction | Aggregate features hide sub-feature and platform differences |
| EV-VE-VX-2026-8002 | Per-key notes: WebGPU platform limits; Safari `forced-colors: active` never matches; `initial-letter` prefixed in Safari; Firefox lacks `text-wrap: pretty`. | @mdn/browser-compat-data 8.1.14, https://unpkg.com/@mdn/browser-compat-data/data.json | S | Programmatic extraction | Same |
| EV-VE-VX-2026-8003 | Global usage shares quoted in §3.1. | caniuse `data-2.0.json` (updated 2026-12-17), https://raw.githubusercontent.com/Fyrd/caniuse/main/fulldata-json/data-2.0.json | S | Programmatic extraction | Usage data is StatCounter-derived (R); not Echelon's audience |
| EV-VE-VX-2026-8004 | Core Web Vitals thresholds and scope in §3.2. | https://web.dev/articles/vitals, https://web.dev/articles/inp, https://web.dev/articles/cls | S | Fetched and summarised | LCP "poor" bound not in retrieved text |
| EV-VE-VX-2026-8005 | WCAG 2.2 criterion text and levels in §3.3; W3C Recommendation dated 12 December 2024. | https://www.w3.org/TR/WCAG22/ | S | Fetched (first 100 000 characters) | 2.5.7 text truncated, not used |
| EV-VE-VX-2026-8008 | `prefers-reduced-motion` semantics; scaling/panning large objects named as vestibular triggers; Baseline since January 2020. | https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion | S | Fetched | — |
| EV-VE-VX-2026-8010 | Chrome documentation says scroll-driven animations can run off the main thread and recommends animating `transform`; gives no benchmark numbers; support badges Chrome 115, Firefox 159, Safari 26. | https://developer.chrome.com/docs/css-ui/scroll-driven-animations | S | Fetched | Vendor claim, unverified here |
| EV-VE-VX-2026-8011 | View transitions: feature-detect fallback; cross-document needs `@view-transition` opt-in on both pages and is same-origin; page is "frozen" during the update callback; reduced-motion snippet with caution that reduced is not none; duplicate names skip the transition. | https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using, https://developer.chrome.com/docs/web-platform/view-transitions/same-document | S | Fetched | MDN page has no accessibility section |
| EV-VE-VX-2026-8012 | Blazor WebAssembly size and AOT statements in §3.5. | https://learn.microsoft.com/en-us/aspnet/core/blazor/webassembly-build-tools-and-aot, …/performance/webassembly-runtime-performance, …/performance/app-download-size (updated 2026-12-02) | S | Fetched | Qualitative; no absolute sizes |
| EV-VE-VX-2026-8022 | WebGPU is "Limited availability", secure-context only, available in workers; detection via `navigator.gpu` then a non-falsy adapter. | https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API | S | Fetched | — |
| EV-VE-VX-2026-8023 | Forma research package RP-DESIGN-2026-0002 specifies a zero-runtime HTML/CSS component tier; EV-DESIGN-2026-0009 records Fable (F# to JavaScript) as an implementation path. | `/home/user/forma/research/packages/RP-DESIGN-2026-0002--zero-runtime-html-css-architecture.md`, `/home/user/forma/research/evidence/EV-DESIGN-2026-0009--fable-web-component-options.md` (headers and summaries read) | V | File read | Only the opening sections were read |
| EV-VE-VX-2026-8024 | The repository already has a motion evidence model (models, purposes, forbidden encodings) and 13 framework-neutral motion probes. | `scripts/application-polish-motion.mjs`, `scripts/application-polish-motion-probes.mjs`, `docs/application-polish-automation.md` | V | File read | Probes were not executed in this work |

Local experiment records EV-VE-VX-2026-8030 to 8036 are in RR-VE-VX-2026-0802.

## 9. Failures, gaps and open questions

Unreachable or unusable sources:

- PubMed record for the vestibular prevalence study: bot-verification page.
- Viget skeleton-screen article: HTTP 429.
- Two PDFs were unreadable through the fetch tool and were instead
  downloaded and text-extracted locally (successful).
- MDN scroll-driven animations overview: fetched text was truncated before
  any compatibility or accessibility content; not used for support claims.
- No reliable absolute Blazor/.NET WASM payload or start-up figure found.

Not done:

- Firefox and WebKit were not probed locally.
- The off-main-thread claim for scroll-driven animations was not tested.
- AVIF/WebP decoding, variable-font rendering and WASM runtime start-up
  were not probed.
- WCAG criteria other than the eight in §3.3 are cited in the matrix from
  recall (R).
- No material on motion and memorability, brand or emotion was retrieved.
- Material Design, Apple HIG and other platform motion guidance were not
  retrieved (leads only).

Open questions:

1. What is the actual compressed payload and cold start of an Echelon
   F#/WASM application, and how much visual quality survives before it
   loads? (H-8007)
2. How large is the reveal-induced capture bias in the pilot corpus, and
   does it differ by cohort? (H-8006)
3. Is there any controlled evidence that narrative or delight motion
   improves preference, memorability or conversion on websites? None was
   found; the business team's evidence should be checked for it.
4. Does pinned-scene scrollytelling behave like scroll-linked or like
   scroll-hijacked motion for users? (H-8004)
5. Which "newly available" features should the programme treat as usable
   without fallback, and from what date? The Baseline "widely available"
   convention is 30 months after "newly" (R); that would place scroll-driven
   animations and anchor positioning in 2029.
