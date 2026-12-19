---
id: RR-VE-VX-2026-0802
title: Chromium feature-support and scroll-reveal cost probe
project: visual-excellence
document_type: experiment-report
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team H)
purposes: [verify]
audiences: [researcher, contributor]
---

# Chromium feature-support and scroll-reveal cost probe

Companion to `RR-VE-VX-2026-0801`. Source, pages and raw results:
`experiments/ex-ve-vx-001/feasibility-probes/`.

**Read this first.** Everything below was measured in **one engine**
(Chromium 158.0.8127.88, the Playwright-bundled build, user agent
`HeadlessChrome/158.0.8127.88`), **headless**, in a **shared 4-vCPU
container** (Intel Xeon 2.30 GHz, Linux 6.18, software rasteriser:
WebGL renderer string "ANGLE (… SwiftShader …)"). Host load average rose
from 2.4 to 3.1 during the timed runs because other workloads shared the
machine. Nothing here generalises to Safari, Firefox, real GPUs, real
devices or people. Per the web-features data retrieved the same day, the
current stable Chrome was 159 (2026-12-08), so the probed build is one
major version behind stable.

Reproduce:

```sh
node experiments/ex-ve-vx-001/feasibility-probes/run-probes.mjs --reps 5
```

## 1. Questions

1. Which of the techniques in the feasibility matrix does this Chromium
   build actually support, by declaration (`CSS.supports`) and by function?
2. What does a scroll-linked section reveal cost, comparing a CSS
   scroll-driven animation, an IntersectionObserver class toggle, a naive
   scroll listener, and no animation, on an original 30-section page?
3. How does each behave under `prefers-reduced-motion: reduce`, with
   JavaScript disabled, and in a full-page screenshot?

Pre-stated expectations (written before the timed run; H grade):
the naive scroll listener would have the highest main-thread cost; the CSS
scroll-driven variant would be closest to the no-animation control; none
would cause layout shift because only `opacity` and `transform` animate.

## 2. Feature support in this build (EV-VE-VX-2026-8030, grade V)

Source: `results/feature-support.json`.

| Check group | Result |
| --- | --- |
| `CSS.supports` property/value pairs | 42 of 43 true. Only miss: `hanging-punctuation: first`. |
| Selectors (`:has`, `:focus-visible`, `::view-transition-old(root)`, `:popover-open`, `::scroll-marker`, `:active-view-transition`) | 6 of 6 |
| Media features recognised (reduced-motion, contrast, forced-colors, reduced-transparency, reduced-data, color-scheme, scripting, update, dynamic-range) | 9 of 9 parse (recognition, not behaviour) |
| Globals (`ScrollTimeline`, `ViewTimeline`, `ViewTransition`, `CSSViewTransitionRule`, `CSSStartingStyleRule`, `CSSPositionTryRule`, `PageRevealEvent`, `GPU`, …) | 18 of 18 present |

Functional probes (each asserts an observable effect, not just parsing):

| Probe | Works | Observation |
| --- | --- | --- |
| Container size query | yes | child width 77 px inside a 400 px container |
| Container style query (custom property) | yes | child width 66 px |
| Subgrid | yes | child tracks 50 / 120 / 70 px inherited from parent |
| `animation-timeline: scroll()` | yes | opacity 0, 0.5, 1 at 0 %, 50 %, 100 % scroll; timeline is `ScrollTimeline` |
| `animation-timeline: view()` | yes | opacity 0 → 0.286 → 1 as the subject enters; `ViewTimeline` |
| Same-document view transition | yes | 10 `::view-transition-*` animations while running; `Element.prototype.startViewTransition` also present |
| Cross-document view transition | yes | `pagereveal.viewTransition` non-null after a same-origin link navigation with `@view-transition { navigation: auto }` |
| `@starting-style` | yes | inserted element at opacity 0 two frames after insert with one running transition |
| Discrete `display` transition (`allow-discrete`) | yes | `display` stayed `block` during the exit, `none` afterwards |
| `text-wrap: balance` | yes | line breaks changed at 8 of 11 box widths (200–400 px); at 260–300 px greedy and balanced breaks were identical |
| Anchor positioning | yes | target top = anchor bottom (483 px), lefts equal |
| SVG SMIL `<animate>` | yes | `x.animVal` reached 80 |
| Canvas 2D | yes | pixel read-back correct; canvas encodes WebP, not AVIF |
| WebGL / WebGL2 | yes | software renderer (SwiftShader); max texture 8192 |
| WebGPU | **no adapter** | `navigator.gpu` present, secure context true, `requestAdapter()` resolved `null` (EV-VE-VX-2026-8031) |
| WebAssembly | yes | minimal module instantiated in 1.3 ms; `instantiateStreaming` present |
| Responsive images | API only | `srcset`, `sizes`, `<picture>`, `loading`, `fetchPriority` present; AVIF/WebP decode **not probed** |
| Preference emulation | yes | Playwright emulation flipped `prefers-reduced-motion`, `forced-colors`, `prefers-contrast: more`, `prefers-color-scheme` as requested |

Limits: `CSS.supports` proves parsing, not rendering quality. The WebGPU
result describes this container (no GPU adapter), not Chromium on user
hardware. `hanging-punctuation` being unsupported here agrees with the
retrieved compatibility data (Safari only).

## 3. Reveal cost (EV-VE-VX-2026-8032, grade V)

Stimulus: `pages/reveal-*.html`, 30 identical original sections (heading,
three paragraphs, inline SVG figure), page height 17 576 px at 1440 × 900.
Variants animate only `opacity` and `translateY(24px)`:

- `none`: control.
- `sda`: CSS only, `animation-timeline: view()`, range `entry 0% entry 60%`,
  inside `@supports` and `@media (prefers-reduced-motion: no-preference)`.
- `io`: IntersectionObserver adds a class; 400 ms CSS transition; hiding is
  gated on a `.js` class set by the same script.
- `scrolljs`: scroll listener reads `getBoundingClientRect()` for all 30
  sections and writes inline styles on every scroll event (a deliberately
  naive implementation, not a recommendation).

Design: 5 repetitions × 4 variants × CPU throttle {1×, 4×} × scroll mode
{`raf`: in-page 48 px per frame; `wheel`: runner-dispatched 120 px wheel
events every ~16 ms}; variant order rotated per repetition; fresh browser
context per run. 80 runs, all reached the end of the page.

### 3.1 Results common to every run

| Metric | Result |
| --- | --- |
| Layout-shift entries / CLS (during load and scroll) | **0 in all 80 runs** |
| Median frame interval | 16.7 ms in every cell |
| p95 frame interval | 16.7–16.8 ms in every cell |
| Frames over 50 ms | 0 in all runs |
| Long tasks at 1× | 0 in all runs |

So on this page, in this environment, **frame pacing as seen by
`requestAnimationFrame` did not distinguish the variants at all.** The page
is too light and the metric too coarse (see limits).

### 3.2 Main-thread work during the scroll (median [min, max] of 5 runs)

CDP `Performance.getMetrics` deltas, wheel-driven scroll (the mode closest to
user input; about 5 s of scrolling):

| Variant | CPU | Script (ms) | Style recalc (ms) | Style recalcs | Layouts | Task total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| none | 1× | 7.9 [6.5, 12.3] | 0 | 0 | 0 | 102 [86, 118] |
| sda | 1× | 9.7 [7.5, 13.3] | 11.9 [6.4, 12.2] | 114 | 0 | 171 [129, 195] |
| io | 1× | 9.5 [7.6, 22.1] | 36.9 [27.8, 47.1] | 329 [326, 330] | 30 | 251 [220, 264] |
| scrolljs | 1× | 26.1 [25.1, 30.0] | 6.8 [6.5, 8.1] | 105 | 0 | 154 [134, 191] |
| none | 4× | 30.1 [23.4, 46.6] | 0 | 0 | 0 | 364 [239, 477] |
| sda | 4× | 35.1 [21.8, 54.3] | 38.1 [21.5, 50.6] | 114 | 0 | 539 [363, 775] |
| io | 4× | 61.9 [40.0, 76.2] | 128.3 [92.3, 163.3] | 331 [328, 334] | 30 | 956 [685, 1016] |
| scrolljs | 4× | 112.2 [95.8, 208.3] | 26.1 [20.9, 32.2] | 105 | 0 | 702 [630, 1229] |

`raf` mode (in-page scripted scroll, 349 frames; the scroller's own script is
included in every row, including `none`):

| Variant | CPU | Script (ms) | Style recalc (ms) | Style recalcs | Layouts | Task total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| none | 1× | 31.8 [23.4, 34.6] | 0 | 0 | 0 | 148 [117, 240] |
| sda | 1× | 24.7 [19.4, 36.9] | 21.7 [18.8, 28.6] | 348 | 0 | 223 [186, 390] |
| io | 1× | 26.2 [23.9, 42.2] | 32.2 [25.9, 37.7] | 379 [379, 380] | 29 | 226 [217, 355] |
| scrolljs | 1× | 68.6 [53.3, 83.1] | 12.2 [8.7, 13.9] | 220 | 0 | 241 [201, 316] |
| none | 4× | 84.8 [68.3, 164.1] | 0 | 0 | 0 | 665 [361, 1299] |
| sda | 4× | 120.4 [77.3, 202.5] | 104.8 [94.9, 110.9] | 348 | 0 | 762 [601, 1307] |
| io | 4× | 148.0 [88.6, 214.6] | 126.6 [102.3, 173.6] | 379 [379, 380] | 29 | 1026 [813, 1404] |
| scrolljs | 4× | 274.1 [226.0, 450.6] | 60.4 [45.6, 66.6] | 220 | 0 | 985 [773, 1920] |

Isolated incidents at 4×: one long task in single runs of `none` (raf),
`sda` (wheel) and up to one per run in `scrolljs` (wheel; total blocking
0–47 ms); occasional single 33 ms frames in `io` and `scrolljs`; `io`
wheel runs had 1–6 frames over 25 ms and one 50 ms frame. With n = 5 and a
loaded host these are not reliable differences.

### 3.3 Reading of the cost results

- **Layout stability: no difference.** All variants had CLS 0. Expectation
  met. (web.dev states transforms animate without layout shifts; this run is
  consistent with it for `opacity` + `transform`.)
- **Script time: the naive scroll listener was highest**, about 3.3× the
  control at 1× in wheel mode (26.1 vs 7.9 ms) and non-overlapping with the
  other variants. Expectation met for script time.
- **Total main-thread task time: expectation contradicted.** The
  IntersectionObserver variant, not the naive listener, had the highest
  median task time in wheel mode (251 ms vs 154 ms at 1×, ranges
  non-overlapping), driven by style recalculation and 30 layouts from the
  class toggles and running transitions. In `raf` mode the three animated
  variants overlap and cannot be ordered.
- **The CSS scroll-driven variant was not free on the main thread**: it ran
  with no extra script but still incurred 114 (wheel) to 348 (raf) style
  recalculations, and its task time exceeded the control (171 vs 102 ms at
  1× wheel; ranges do not overlap). The claim that scroll-driven animations
  run off the main thread (Chrome documentation) is **not tested** by this
  probe; what is shown is that this build still did per-frame main-thread
  style work for them.
- **Magnitude.** At 1× every variant added roughly 50–150 ms of main-thread
  task time over ~5 s of scrolling, i.e. a few percent of the main thread.
  On this page the choice of technique is not a frame-rate decision. It is
  decided by the behavioural differences in section 4.

## 4. Behaviour (EV-VE-VX-2026-8033, 8034, 8035; grade V)

Source: `results/reveal-behaviour.json`, `results/fullpage-capture-ink.json`.

### 4.1 Reduced motion and no JavaScript

| Variant | Default: sections dimmed at load (of 30) | `prefers-reduced-motion: reduce` | JavaScript disabled |
| --- | --- | --- | --- |
| none | 0 | 0 dimmed, 0 animations | 0 dimmed |
| sda | 29 (30 animations attached) | 0 dimmed, 0 animations | **29 dimmed, still animates on scroll** (CSS only) |
| io | 30 (2 in viewport mid-transition 300 ms after load) | 0 dimmed, 0 animations | 0 dimmed (hiding is gated on the script-set class) |
| scrolljs | 29 | 0 dimmed | 0 dimmed (no script, no styles applied) |

All three animated variants were authored to respect reduced motion, and the
emulation confirms they do: no dimmed sections and no running animations.
That is a property of how the pages were written (motion inside
`no-preference`), not of the techniques themselves.

### 4.2 Jumping (e.g. in-page link, Find, End key)

After an instant jump to the middle of the page:

- `sda` and `scrolljs` (position-scrubbed): 2 of 3 in-viewport sections
  were fully opaque immediately; the section in its entry range was at
  opacity 0.19 / 0.12 and **stays partly transparent for as long as the
  scroll position is held** (still dimmed after 1.5 s). The state is a pure
  function of scroll position.
- `io` (time-based): all 3 in-viewport sections were at opacity 0 on the
  first sample; after 1.5 s one section that intersected by less than the
  observer threshold was still invisible. After a jump to the end, the
  last section became legible after about 394 ms, and 26 skipped sections
  remained at opacity 0 off-screen.

### 4.3 Full-page screenshots (affects this programme's capture contract)

Share of screenshot pixels that differ from the page background
("ink"), full-page capture at 1440 px without scrolling:

| Variant | Default, unscrolled | Default, after scroll-through and return to top | Reduced motion, unscrolled |
| --- | --- | --- | --- |
| none | 0.11398 | 0.11398 | 0.11398 |
| sda | **0.00650** (5.7 % of control) | **0.00650** | 0.11397 |
| io | **0.00429** (3.8 % of control) | 0.11394 | 0.11394 |
| scrolljs | **0.00655** (5.7 % of control) | **0.00655** | 0.11402 |

A full-page screenshot of a page with scroll reveals captured about
4–6 % of the content. Scrolling through first repaired the time-based
(`io`) variant but **not** the position-scrubbed variants, whose sections
return to their hidden state when off-screen. Emulating
`prefers-reduced-motion: reduce` restored full content in all three — but
only because these pages honour the preference.

Implication for protocol §5 (capture contract): full-page screenshots of
third-party sites that use scroll reveals will under-represent content, and
features computed from them (whitespace ratio, text-area share, image-area
share, edge density) will be biased towards "emptier" for exactly the
motion-heavy sites the award cohorts are likely to contain. The
reduced-motion capture state is not a safe substitute, because it depends on
each site honouring the preference. This was observed on lab pages only; the
size of the bias on the real corpus is unmeasured (U).

## 5. Failed attempts and corrections

- **Timers with JavaScript disabled.** The first behaviour probe awaited
  `requestAnimationFrame`/`setTimeout` promises inside `page.evaluate`. With
  `javaScriptEnabled: false` these never resolve (synchronous evaluation
  works; injected callbacks do not fire) and the run hung until killed. The
  probe was rewritten with synchronous jumps and runner-side polling
  (~25 ms resolution). Settling times are therefore coarse.
- **`text-wrap: balance` false negative.** The first functional probe used
  one box width (300 px) at which greedy and balanced line breaks happen to
  coincide, and reported "not working". The probe now sweeps 11 widths.
- **"Settled" metric is not comparable across techniques.** For scrubbed
  reveals "still dimmed after 1.5 s" is the designed resting state at that
  scroll position, not lateness. It is reported, not ranked.
- **`import … from "playwright"`** does not resolve in this repository; the
  runner uses `playwright-core`, like the existing scripts.

## 6. Limits

- One engine, one build, headless, software GPU, shared and loaded host,
  n = 5 per cell. Ranges are min–max, not confidence intervals. No
  statistical test is reported.
- `requestAnimationFrame` intervals measure main-thread frame production
  only. Compositor-thread smoothness — the main claimed benefit of
  scroll-driven animations when the main thread is busy — is **not
  observable** with this method and remains untested. A fair test needs
  tracing (frame/"dropped frame" metrics) on real hardware with a
  deliberately busy main thread.
- The page is light (523 elements of simple content, no raster images,
  no web fonts, no third-party script). Costs on heavy production pages
  could differ in size and in rank order.
- The `scrolljs` variant is a strawman; a throttled, cached implementation
  would cost less. The `io` variant's cost depends on transition duration
  and class-toggle strategy.
- INP was not measured (scrolling is not an INP interaction, per web.dev);
  LCP was not compared (identical markup, text-only above the fold).
- No human observed any of this. Nothing here says which reveal looks or
  feels better.

## 7. Evidence records

| ID | Claim | Source | Grade | Method | Limits |
| --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-8030 | Chromium 158.0.8127.88 headless passes 42/43 `CSS.supports` checks and 17 of 18 functional probes (all except WebGPU adapter). | `results/feature-support.json` | V | `CSS.supports` plus functional fixtures | One build; parsing ≠ quality |
| EV-VE-VX-2026-8031 | `navigator.gpu` exists but `requestAdapter()` resolves `null` in this container. | same | V | functional probe over `http://localhost` | Environment fact only |
| EV-VE-VX-2026-8032 | On a 30-section page, scroll-driven CSS, IntersectionObserver and naive scroll-listener reveals all had CLS 0 and 16.7 ms median rAF intervals; they differed only in main-thread work (tables in §3.2). | `results/reveal-cost-raw.json`, `reveal-cost-summary.json` | V | 80 runs, CDP metric deltas, PerformanceObserver | §6 |
| EV-VE-VX-2026-8033 | All three animated variants show 0 dimmed sections and 0 animations under emulated `prefers-reduced-motion: reduce`. | `results/reveal-behaviour.json` | V | emulation + computed style | Pages were authored to comply |
| EV-VE-VX-2026-8034 | Unscrolled full-page screenshots of the reveal variants contain 3.8–5.7 % of the control's ink; scroll-through repairs only the time-based variant. | `results/fullpage-capture-ink.json` | V | in-browser PNG decode, background-difference count | Lab pages only; one tolerance (6/255) |
| EV-VE-VX-2026-8035 | With JavaScript disabled the CSS scroll-driven reveal still runs (29 sections dimmed at load); the script-gated variants show all content. | `results/reveal-behaviour.json` | V | `javaScriptEnabled: false` context | — |
| EV-VE-VX-2026-8036 | Injected timers/rAF never fire in a JavaScript-disabled Playwright context (probe hung). | this report §5; scratch reproduction not committed | V | observed failure, minimal reproduction | Playwright/Chromium build specific |

## 8. Follow-up tests not run

1. Busy-main-thread test with tracing to check the off-main-thread claim.
2. Same pages in Firefox and WebKit (Playwright builds were not exercised;
   only Chromium is specified by the protocol).
3. Heavier page (images, fonts, 5 000+ nodes) and mid-range mobile hardware.
4. Quantify the full-page-capture bias on the pilot corpus by comparing
   unscrolled capture with a scroll-and-stitch capture.
