# EX-VE-VX-001 laboratory runner and acceptance gates

Captures every lab stimulus in four states and runs ten acceptance gates that
are independent of any aesthetic judgement (protocol §8: "a failed gate is a
failed variant"). Team I-runner, WI-0024, 2026-12-19.

> **What a pass means.** These are automated checks on lab stimuli in one
> headless browser. A pass **does not establish WCAG conformance**; manual
> review (screen reader, real keyboard and switch use, zoom, cognitive load,
> meaningfulness of names and alternatives) is outstanding for every variant.
> Automated gates never substitute for the experience of disabled users. A
> fail is evidence of a specific, reproducible defect under the stated method.
> `not-evaluated` is never a pass.

## Commands

All commands run from the repository root. Node 22; Chromium via the
pre-installed Playwright (`playwright`, falling back to `playwright-core`;
nothing is installed or downloaded). No dependencies were added.

```sh
# Run everything: captures + gates for all briefs/variants (about 60 s per variant, sequential)
node experiments/ex-ve-vx-001/lab/runner/run-lab.mjs

# Narrow the run (writes results/gates.partial.json so the full result is not overwritten)
node experiments/ex-ve-vx-001/lab/runner/run-lab.mjs --brief occult --variant v3-concept-a

# Gates only, no capture files
node experiments/ex-ve-vx-001/lab/runner/run-lab.mjs --no-captures

# Options
node experiments/ex-ve-vx-001/lab/runner/run-lab.mjs --help

# Tests (50 tests; unit < 2 s; fixture integration launches Chromium: about 3 min)
node --test experiments/ex-ve-vx-001/lab/runner/tests/*.test.mjs

# Regenerate the self-test fixtures (deterministic)
node experiments/ex-ve-vx-001/lab/runner/fixtures/build-fixtures.mjs

# Blind evaluation set (key MUST live outside the evaluator directory)
node experiments/ex-ve-vx-001/lab/runner/make-blind-set.mjs \
  --seed <seed> --out <evaluator-dir> --key <key-file-elsewhere>
```

Exit codes of `run-lab.mjs`: `0` completed (gate failures are results, not
errors), `2` usage, `3` no variants found, `4` a gate failed and
`--fail-on-gate` was given, `5` runner error (the variant is reported
`runner-error` with every gate `not-evaluated`).

## Outputs

| Path | Content |
| --- | --- |
| `lab/results/gates.json` | All variants × gates, tool and browser versions, timestamp, per-gate `{gate, status, measured, threshold, details[], method, limits}`. |
| `lab/results/capture-manifest.json` | Every capture: path, sha256, format, pixel dimensions, bytes; totals against the 30 MB budget. |
| `lab/captures/<brief>/<variant>/<state>-fold.png` | Above-fold PNG. States: `desktop` 1440×900, `mobile` 390×844, `reduced-motion` (1440×900, `prefers-reduced-motion: reduce`), `text-200` (1440×900, root font-size doubled). DSF 1. |
| `lab/captures/<brief>/<variant>/<state>-full.jpg` | Full-page JPEG (quality 65, mozjpeg), height capped at 12 000 px (protocol §5); the page height and whether the cap applied are in `gates.json` → `fullPage`. |
| scratch (`--scratch`, default `$TMPDIR/ex-ve-vx-001-lab`) | Not committed: desktop screenshots after scrolling to 25/50/75/100 %, and `facts.json` (every raw observation the gates were computed from). |

Capture size: Playwright's PNG encoder is fast, not small (the first full run
wrote 61 MB, over the 30 MB budget). If `sharp` is importable (it is present in
this repository's `node_modules` as a transitive dependency; it was **not**
added to `package.json`), above-fold PNGs are recompressed **losslessly**
(zlib level 9) and full-page JPEGs are encoded once with mozjpeg from a
lossless PNG screenshot. Without `sharp`, or with `--no-sharp`, Playwright's
own bytes are written and the budget will be exceeded for 18 variants; the
manifest records the encoder per file and `totals.withinBudget`. Identical
files across states (e.g. `reduced-motion` equal to `desktop` when a page has
no motion, or `text-200` equal to `desktop` when all text is px-sized) are
written as separate files with equal sha256.

Capture timing: above-fold shots are taken 1.5 s after `load`; full-page shots
after a scripted scroll through the page and return to the top (so
scroll-triggered reveals have fired). Content revealed by scroll-*driven* CSS
timelines appears in a full-page capture in its scroll-position-0 state; use
the 25/50/75/100 % sequence for those.

### Method and limits of the `text-200` state

The computed root font size is read, then `html{font-size:<2×>px !important}`
is injected. This enlarges text sized in `rem`, `em` or `%` only. Text sized in
`px` or viewport units does not grow; the gate reports the share of text nodes
that actually scaled ≥ 1.9×. It is not the same as a browser minimum font
size, OS text scaling, or page zoom. Because WCAG 1.4.4 may also be met by
zoom, the gate additionally lays the page out in a 720×450 CSS px viewport at
DSF 2, which is the layout Chromium produces at 200 % zoom in a 1440×900
window. Both must pass. Captures show the root-font method.

## Architecture

Functional-style ES modules: `colour`, `util`, `gates` and `blind` are pure
(no I/O, no mutation of inputs). Side effects live at the edges
(`collect.mjs`, `run-lab.mjs`, `make-blind-set.mjs`, in-page probes), where
sequential browser work is written as `for`/`await` loops with locally scoped
accumulators (request log, tab stops, results) rather than shared state.

| File | Role |
| --- | --- |
| `lib/colour.mjs` | Pure WCAG colour maths (parse, composite, luminance, ratio, large-text rule). |
| `lib/util.mjs` | Pure text normalisation, `content.json` interpretation, seeded PRNG/shuffle, image header parsing, statistics. |
| `lib/page-probes.mjs` | Self-contained functions serialised into the page (read-only apart from scroll, focus and one temporary `<style>`). Loops with local mutation are confined here. |
| `lib/collect.mjs` | Playwright edge: opens each state, blocks/records requests, returns plain JSON "facts" and capture buffers. No judgement. |
| `lib/gates.mjs` | Pure functions facts → gate results. A gate that throws is reported `not-evaluated`. |
| `lib/blind.mjs`, `make-blind-set.mjs` | Pure blind-set plan; CLI edge that copies files and writes the key elsewhere. |
| `run-lab.mjs` | CLI edge: discovery, orchestration, output files. |
| `fixtures/` | `build-fixtures.mjs` generates one page that passes every gate and ten pages that each break one gate. |
| `tests/` | Unit tests for the pure parts; integration tests over the fixtures. |

Ideas reused from `scripts/application-polish-browser.mjs` and
`scripts/application-polish-motion-probes.mjs` (not modified): scrollWidth vs
clientWidth overflow, focus-indicator inspection via computed outline/shadow,
reduced-motion emulation with a 500 ms duration threshold, and evidence that
distinguishes passed/failed/untested (VE-POLISH-006: unknown never becomes
pass).

## Gates

Statuses: `pass`, `fail`, `not-evaluated`. Each gate lists named checks in
`details[]`; checks with status `info` are reported but never change the gate.
Every gate's `method` and `limits` strings are also embedded in `gates.json`.

| Gate | Fails when | Threshold and rationale |
| --- | --- | --- |
| `contract` | Any request other than the document itself is attempted in any state (all are aborted and recorded); static `src`/`href`/`url()`/`@import` references to anything but `data:`/fragment; `variant.json` missing or inconsistent with its directory; visible text, `<title>` or text attributes contain the variant directory name, its declared level, or a fixed term list (variant, baseline, ablation, concept-led, v1…v5, …) unless the term is part of `content.json`. | 0 / 0 / 0. Stimulus contract items 1 and 6. |
| `content-parity` | A string from `content.json` `texts` is absent from the DOM text + text attributes (whitespace-normalised; typographic-quote and whitespace-insensitive fallback tiers are reported, not hidden); a required `anchor_id` is missing; no rendered `[data-cta="primary"]` on desktop or mobile; CTA elements differ in accessible name or from `cta.label`; an in-page link does not resolve; a nav destination or label is missing from `<nav>`. | 0 missing. Contract item 3 (constant content and function). |
| `semantics` | h1 count ≠ 1; a heading level is skipped downward (h2→h4); `header`/`nav`/`footer` missing or `main` ≠ 1; no `lang`; empty `<title>`; first Tab stop is not a working, visible-on-focus "skip…" link; an `img`/`svg`/`canvas`/`role=img` is neither named nor hidden (an SVG that contains links or controls is exempt as an interactive container); a link/button/form control/image has an empty name in the DOM approximation **or** in the Chromium accessibility tree; duplicate ids. | Contract item 4. |
| `contrast` | Any visible text node below 4.5:1, or below 3:1 when large (≥ 24 px, or ≥ 18.66 px at weight ≥ 700), at desktop or mobile. Offenders are listed with selector, measured ratio, colours and method. | WCAG 2.2 SC 1.4.3 thresholds as stated in contract item 5. No rounding: 4.48 fails. |
| `keyboard` | A rendered interactive element is never reached by Tab; Tab order goes backwards in DOM order; more than max(2, 25 %) of stops jump > 200 px upward; a focused stop is outside the viewport after scrolling settles, or its focused and blurred screenshots are identical (no rendered indicator); focus never returns to the document within 150 presses; first stop is not a skip link. | Contract item 5 ("keyboard alone with a visible focus indicator"). |
| `reflow-390` | Document wider than the 390 px viewport (> 1 px); text line boxes cut by the viewport edge; text clipped by an `overflow: hidden/clip` ancestor (> 2 px). Tap targets < 24×24 CSS px (WCAG 2.5.8, with inline and spacing exceptions approximated) are **reported only**. | Contract item 5. Target size is advisory because the contract does not list it. |
| `text-200` | With root font doubled at 1440 px, or in the 720 px zoom-equivalent layout: horizontal overflow, clipped/cut text, or overlapping text (line boxes of different text nodes, shrunk to their central 60 % height, intersecting by ≥ 15 % of the smaller). The 390 px run is advisory. | Contract item 5 ("usable at 200 % text size"). |
| `reduced-motion` | Under `prefers-reduced-motion: reduce`: an animation is still running ~2.2 s after load or after a scroll sweep and is infinite, longer than 500 ms, or longer than 200 ms while animating anything but colour/opacity; three fold screenshots at irregular intervals differ; a content string is carried by no visible text node after scrolling through the page. With JavaScript disabled: a content string is missing, or not visible, or anchors/CTA are missing. | Contract items 5 and 7. 500 ms follows the existing repository probe; short colour/opacity fades are treated as non-motion. |
| `performance` | Median of 3 runs exceeds a budget (below). | Lab-relative budgets, written down with reasoning. |
| `motion-safety` | **Heuristic.** An animation repeating > 3 times changes opacity/visibility/colour/background/filter faster than 3 cycles per second; or any animation is still running, or fold pixels are still changing, 5.5 s after load with no control named pause/stop/play/motion/animation. | WCAG 2.3.1 (three flashes) and 2.2.2 (pause, stop, hide), approximated. |

### Contrast method

For each visible text node: foreground = computed `color` (or `fill` for SVG
text, `-webkit-text-fill-color` when set) × effective ancestor opacity.

1. **computed** – walk ancestors compositing `background-color` layers until
   an opaque one (white canvas at the root). Used only when nothing on the way
   makes styles unreliable.
2. **pixel-sampled** – when a `background-image`/gradient, filter, blend mode,
   `opacity < 1`, SVG, or positioned/transformed ancestor intervenes, **or**
   when the two methods differ by more than 0.5, the page is screenshotted
   full-page with all text colour made transparent (animations frozen), and
   the pixels behind the central 70 % of each line box are sampled. The
   contrast against the 5th- and 95th-percentile-luminance pixels is computed
   and the worse one is reported ("worst plausible case").

`details[].items` flag each offender's method; counts of pixel-sampled and
not-evaluated nodes are in `measured`.

### Performance budgets (lab-relative; not field data)

Measured from `file://` in headless Chromium on a shared container: no
network, no HTTP cache, no real GPU, no CPU throttling, no low-end device.
The numbers compare lab stimuli with each other and catch gross regressions.
They say nothing about Core Web Vitals for real users. INP is not measured.

| Metric | Budget | Reasoning |
| --- | --- | --- |
| Total bytes (the one HTML file) | ≤ 500 kB (gzip size also reported) | Everything is inline and uncompressed with no raster images or fonts; 500 kB leaves room for elaborate inline SVG and flags runaway generated markup. |
| DOM elements | ≤ 1500 | Fixed content of ~40 strings needs a few hundred elements; the rest is decoration. Same order as Lighthouse's DOM-size audit thresholds (grade R: recalled, not re-verified in this session). |
| DOMContentLoaded / load | ≤ 500 ms / ≤ 1000 ms | Local file, no sub-resources: only parse and inline script. |
| LCP | ≤ 1000 ms | Without network LCP is bounded by parse, style, layout and paint; the 2.5 s field threshold is not meaningful here. |
| CLS (load + scripted scroll) | ≤ 0.1 | Same value as the Core Web Vitals "good" threshold (grade R); any shift here is caused by the page's own script or animation. |
| Long tasks during scroll | ≤ 2 tasks and ≤ 150 ms total time beyond 50 ms | Long tasks during scroll are visible hitches; small allowance for machine noise. |
| rAF cadence during scroll | median ≤ 20 ms, p95 ≤ 50 ms | Headless Chromium schedules frames at ~60 Hz; a 20 ms median means sustained drops. |

The scripted scroll moves 40 px per animation frame over the whole page. Each
variant is loaded in three fresh contexts; the median per metric is gated and
the per-run values are kept in `details`.

## Known false positives and false negatives

False positives (a fail that a human may overrule; record the overrule):

- `contrast`: an icon, border or neighbouring element inside a line box can
  pull the 5th/95th percentile; intentionally faint *decorative* text must be
  `aria-hidden` to be skipped; text with a legibility-preserving shadow or
  stroke is judged without it.
- `semantics`: a `<footer>`/`<header>` nested in `main`/`section`/`article` is
  not counted as a landmark (it is not exposed as contentinfo/banner); the raw
  element counts are reported next to the landmark counts so a reviewer can
  decide whether the contract's intent is met.
- `keyboard`: roving-tabindex widgets and radio groups are reported
  unreachable; a deliberate visual order that differs from DOM order counts
  as backward jumps.
- `text-200`: intentional layered type (text over text) that is not
  `aria-hidden`; absolutely positioned text is compared with clipping
  ancestors that may not be its containing block.
- `reduced-motion`: an essential animation (e.g. a progress indicator) is
  flagged; whether motion is essential is a human call.
- `motion-safety`: small-area flashing that WCAG permits is flagged; any
  ambient infinite animation fails without a pause control even if a reviewer
  would judge it not to be "moving, blinking or scrolling" content.
- `contract`: a leak term used innocently in copy that is not in
  `content.json`.
- `performance`: timing checks can fail from load on the shared machine;
  re-run before treating a marginal timing failure as a finding.

False negatives (a pass that hides a defect):

- No hover, focus-within, active, visited, pressed, open-menu or
  form-validation states are exercised by any gate except focus rings in
  `keyboard`. Contrast in those states is unmeasured.
- `contrast`: pseudo-element and placeholder text, gradient
  (`background-clip: text`) text, text beyond the 12 000 px cap and text over
  scroll-dependent opacity are not evaluated (counted and listed);
  percentile sampling can miss a small unreadable patch; non-text contrast
  (1.4.11) is not measured at all.
- `semantics`: names are checked for presence, not meaning; no screen reader
  is run; reading order, live regions and ARIA correctness are not examined.
- `keyboard`: forward Tab only; "visible" focus means *some* rendered change,
  not WCAG 2.4.11/2.4.13 size or 3:1 contrast; only the skip link is
  activated; desktop viewport only.
- `reflow-390`: 390 px only (WCAG 1.4.10 references 320 px); clipping of
  non-text content and text covered by other boxes are not detected.
- `text-200`: px- and vw-sized text does not enlarge under the root-font
  method (share reported); text overlapped by non-text boxes is not seen.
- `reduced-motion`: motion started by hover/click, and motion outside the
  fold driven by JS/canvas/SMIL, are not seen; visibility is judged by
  opacity/visibility/clipping, not by occlusion or colour.
- `motion-safety`: no luminance, red-flash or area analysis; canvas/JS/SMIL
  flashing is invisible to `document.getAnimations()`.
- `content-parity`: presence, not prominence, order or hierarchy; text
  *added* by a variant is not detected; a visual leak drawn in SVG paths is
  not detected by `contract`.
- Everything: one browser engine (Chromium), one OS font set (system font
  stacks resolve to whatever the container has), headless, DSF 1, no forced
  colours, no dark mode, no print, no RTL, no real assistive technology.

## Blind-evaluation packager

`make-blind-set.mjs --seed S --out DIR --key FILE [--captures DIR] [--brief B]`

- Each variant with a complete capture set gets a random id `S-XXXX`
  (seeded; independent of directory listing order).
- `DIR/<ID>/` receives `desktop-fold.png`, `desktop-full.jpg`,
  `mobile-fold.png`; `DIR/pairs.json` lists every within-brief pair once, in
  seeded random order with seeded random left/right position; `DIR/README.txt`
  gives evaluator instructions. Nothing in `DIR` names a variant or level.
- The id → variant key is written to `FILE`, which is refused if it lies
  inside `DIR` (and `DIR` is refused if it overlaps the captures directory).
- Same seed + same set of variants ⇒ identical ids, pairs, sides and
  `pairs.json` bytes.

Limits that the experimenter must manage: the copied images are byte-identical
to the committed captures, so anyone (human or AI evaluator) who can read
`lab/captures/` or `capture-manifest.json` can match hashes and unblind
themselves; so can anyone who can read the key file or `variant.json`. Give
evaluators only the evaluator directory. Stimuli also differ visibly in
ambition, so blinding conceals the *label*, not the design. AI evaluators'
judgements are AI judgements and must be labelled as such.

## Evidence grades for statements in this document

- V (verified here): everything the tests assert; tool versions in
  `gates.json`.
- D (design choice): all budgets, tolerances (1 px, 2 px, 15 %, 0.5 ratio
  disagreement, 5th/95th percentiles, 500 ms, 5.5 s), and the leak term list.
- R (recalled, not retrieved in this session): WCAG success-criterion numbers
  and thresholds (1.4.3 4.5:1/3:1 and the large-text definition, 1.4.4,
  1.4.10 320 px, 2.2.2 five seconds, 2.3.1 three flashes, 2.5.8 24 px), the
  Core Web Vitals thresholds, and Lighthouse's DOM-size audit. The contrast
  formula's reference values (#777 on #fff = 4.48:1) are verified by unit
  test against the formula as recalled, not against a retrieved copy of the
  specification.
