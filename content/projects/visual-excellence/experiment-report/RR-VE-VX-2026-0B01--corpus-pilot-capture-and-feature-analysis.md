---
id: RR-VE-VX-2026-0B01
title: Corpus pilot — capture pipeline, deterministic features and feasibility analysis
project: visual-excellence
document_type: experiment-report
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team B+G)
purposes: [verify, reference]
audiences: [researcher, contributor]
---

# Corpus pilot — capture pipeline, deterministic features and feasibility analysis

**Status of every number below:** computed by code in
`experiments/ex-ve-vx-001/tools/` and copied from
`machine-readable/corpus-pilot-analysis-v0-1.json`,
`corpus-pilot-v0-1.json` or `corpus-pilot-exclusions-v0-1.json`
(grade **V**). Award facts are grade **S** (retrieved 2026-12-19 from the
awarding body's pages). No human took part. No feature here is a validated
measure of quality; each is an **unvalidated proxy**
(`tools/feature-definitions-v0-1.json`).

## 1. Summary

- The pipeline runs end to end: 58 candidate sites, 174 capture states
  attempted, 145 `ok`; 49 sites have a usable desktop/default capture
  (W 15, N 11, P 14, C 9).
- Of the 11 pre-stated comparisons (awarded W+N vs controls P+C), one has a
  bootstrap interval excluding zero: `image_area_share (fold)`
  (δ = +0.65, [+0.39, +0.88]). That feature is saturated at 1.00 in the
  award group because a full-viewport `<canvas>` or background wrapper counts
  as "image"; it measures a build technique, not composition. The other ten
  intervals include zero.
- The captured frame is often **not the designed page**. AI inspection of
  thumbnails (labelled AI) found a blank or preloader frame for 4 of 15 W
  sites and 1 of 14 P sites, and a consent dialog dominating the fold for 2 P
  sites. 77 % of award folds changed within a 3 s gap versus 26 % of control
  folds.
- Repeatability is good for DOM-derived features (median relative difference
  0.000) and poor for timing (0.35 for load time); only 30 % of repeated
  screenshots were byte-identical.
- A simple classifier beat the majority baseline under leave-family-out
  (balanced accuracy 0.69 vs 0.50) but **not on the holdout split**
  (0.52 vs 0.50). At this n the holdout result is the one to believe.
- No claim about what makes work award-winning is supported by this pilot.

## 2. Method

### 2.1 Tools (all under `experiments/ex-ve-vx-001/tools/`)

| Tool | What it does |
| --- | --- |
| `capture.mjs` | Protocol §5 capture: robots check, three states, fold + capped full-page screenshot, DOM statistics, SHA-256 |
| `extract_features.py` / `extract-features.mjs` | Deterministic image features for any PNG |
| `build-pilot-list.mjs` | Stratified list from retrieved inputs; seeded split and sampling |
| `assemble.py`, `analyse.py`, `stats.py` | Corpus records, exclusions log, pre-stated analysis |
| `feature-definitions-v0-1.json` | 51 definition records with failure modes and gaming risk |

Tests run on 2026-12-19: `node --test tests/lib.test.mjs` — 8 tests, 8
pass; `python3 -m unittest discover -s tests -p 'test_*.py'` — 37 tests, OK.
Fixtures are synthetic (blank image → whitespace 1, entropy 0, edge density
0; 2 px checkerboard → edge density > 0.9; alternating bands → negative
lag-1; known Cliff's δ values).

Capture conditions: Chromium 158.0.8127.88 headless, device scale factor 1,
desktop 1440×900 (default and `prefers-reduced-motion: reduce`) and mobile
390×844 (default); wait for `load` (45 s), then 5 s, a probe screenshot, 3 s,
then the recorded fold screenshot and a full-page screenshot clipped to
12 000 px. Nothing is scrolled, clicked or dismissed. Captures ran
sequentially between 20:12 and 20:44 UTC. Third-party screenshots were
written only to the session scratch directory; the repository holds hashes
and derived numbers.

### 2.2 Sampling

**Award cohorts (grade S).** Only one awarding body yielded usable listings:
CSS Winner. Selection rule, fixed before capture: the first 8 entries of
`/winners` (Site of the Day), first 8 of `/monthlywinners` (Site of the
Month), first 6 of `/nominees` and first 6 of `/stars`, in listing order.
Cohort mapping is a design choice (D): SOTD and SOTM → **W**; Nominee and
Star → **N**. Each record stores the detail-page URL, the badge text
verbatim, category and country. No recalled award claim is used; there are
zero grade-R award records.

**Controls.** No neutral design-industry list was reachable, so controls
were drawn from Wikidata (query service, CC0): organisations with an
industry statement (P452) and an official website (P856), ordered by
SHA-256 of `vx-pilot-1:<QID>`, first *k* per frame. **P** (design-led
professional sectors, matched to the DesignAgency/Portfolio/Art categories
that dominate W/N): web design 5, design 3, advertising 3, photography 2,
architecture 2. **C** (conventional commercial sectors, matched to
Business-Corporate/Services/Tour-Travel/Technology): accounting 4, tourism
4, pharmaceutical industry 4, software 3. No award search was run for
controls: "no award found" means *not searched*.

**Split.** `discovery`/`holdout` by SHA-256 of `vx-pilot-1:<family>`, 70/30;
family is the credited designer/agency for W/N and the host for controls.
Included sites: 32 discovery, 17 holdout, 47 families (two families
contribute two sites each).

### 2.3 Source reachability (one attempt each, 2026-12-19)

| Source | Result | Used |
| --- | --- | --- |
| csswinner.com | 200; listings and 28 detail pages retrieved | yes |
| thefwa.com | 200; RSS feed with 50 winners retrieved, but project URLs are served only by `/api/`, which robots.txt disallows | no |
| winners.webbyawards.com | 200; client-rendered gallery, `/api/` disallowed by robots.txt | no |
| webbyawards.com | 200; no listing with site URLs located | no |
| cssdesignawards.com | 502 | no |
| awwwards.com | no response in 25 s | no |
| dandad.org | 200; archive not mined (time) | no |
| commarts.com/webpicks | 200; listing not in static HTML | no |
| query.wikidata.org | 200 | yes (controls) |
| wikidata.org / en.wikipedia.org APIs | 429 | no |

**Protocol deviation, recorded:** two requests to `thefwa.com/api/winners`
were made before that site's robots.txt had been read. The responses were
deleted and nothing from them is used.

## 3. Sampling flow (actual counts)

| Stage | W | N | P | C | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Candidates | 16 | 12 | 15 | 15 | 58 |
| Excluded (no usable desktop/default capture) | 1 | 1 | 1 | 6 | 9 |
| Included in analysis | 15 | 11 | 14 | 9 | 49 |
| — discovery / holdout | 11 / 4 | 9 / 2 | 8 / 6 | 4 / 5 | 32 / 17 |

Included award tiers: SOTM 8, SOTD 7, Star 6, Nominee 5.

Site-level exclusions (full log in `corpus-pilot-exclusions-v0-1.json`):

| Site | Cohort | Reason |
| --- | --- | --- |
| VXS-ADB928 | W | screenshot timeout (30 s) on a WebGL page under software rendering |
| VXS-930586 | N | robots.txt `Disallow: /` |
| VXS-87735A | P | HTTP 404 |
| VXS-631E8F | C | navigation error (unclassified) |
| VXS-DF3A0A | C | HTTP 403 (blocked) |
| VXS-C59A43 | C | HTTP 404 |
| VXS-1E5061 | C | proxy refused or host unreachable |
| VXS-3A35FC | C | HTTP 502 |
| VXS-4ACAFB | C | HTTP 403 (blocked) |

One further site (VXS-DF4E12, N) returned HTTP 502 for the reduced-motion
and mobile states after a successful desktop/default load; it stays in the
primary analysis. Capture states: 145 ok, 20 failed, 6 blocked, 3 excluded.
robots.txt: 44 sites usable and allowing, 10 with no usable file, 3 where
the fetch failed (both treated as allowed and noted), 1 disallowing.

Missingness is **differential**: C lost 6 of 15 (stale Wikidata URLs,
corporate bot blocking); W lost 1 of 16 to rendering cost. The C cohort
(n = 9) is too small to analyse on its own.

Operational note: the first run was aborted after 3 sites to fix an
off-by-one in the box-union grid, so those 3 sites received one extra load;
a container restart interrupted the recapture once (one extra partial load
of VXS-728B51).

## 4. Results

Primary scope: desktop 1440×900, default state, **above-fold** image
features and DOM features. Full-page and rhythm features are exploratory
and biased (§4.5).

### 4.1 Descriptives by cohort — median [Q1, Q3] (n)

| Feature | W | N | P | C |
| --- | --- | --- | --- | --- |
| whitespace_ratio (fold) | 0.703 [0.522, 0.959] (15) | 0.477 [0.358, 0.591] (11) | 0.683 [0.527, 0.836] (14) | 0.682 [0.486, 0.779] (9) |
| colour_count_q (fold) | 33.00 [10.50, 73.50] (15) | 45.00 [39.50, 67.50] (11) | 38.00 [21.00, 56.75] (14) | 39.00 [31.00, 69.00] (9) |
| colour_entropy_bits (fold) | 2.694 [0.456, 3.996] (15) | 4.447 [3.688, 5.141] (11) | 2.644 [1.506, 3.488] (14) | 3.458 [2.202, 3.664] (9) |
| edge_density (fold) | 0.059 [0.022, 0.111] (15) | 0.075 [0.050, 0.095] (11) | 0.055 [0.050, 0.119] (14) | 0.109 [0.068, 0.147] (9) |
| text_area_share (fold) | 0.036 [0.017, 0.073] (15) | 0.124 [0.077, 0.154] (11) | 0.105 [0.054, 0.142] (14) | 0.112 [0.063, 0.133] (9) |
| type_size_ratio largest/body | 3.417 [1.000, 6.667] (15) | 5.367 [3.837, 6.781] (11) | 3.681 [2.750, 4.088] (14) | 3.167 [1.900, 4.250] (9) |
| type_distinct_families | 1.000 [1.000, 2.000] (15) | 2.000 [1.500, 2.500] (11) | 2.000 [1.000, 2.000] (14) | 2.000 [1.000, 3.000] (9) |
| dom_node_count | 642.0 [383.5, 1965] (15) | 977.0 [453.0, 1174] (11) | 910.5 [349.8, 2162] (14) | 844.0 [635.0, 1751] (9) |
| image_area_share (fold) | 1.000 [1.000, 1.000] (15) | 1.000 [0.724, 1.000] (11) | 0.658 [0.264, 0.891] (14) | 0.430 [0.222, 0.545] (9) |
| transfer_bytes_cdp | 5664886 [2428079, 8967920] (15) | 2265323 [778594, 8469778] (11) | 2694968 [1269629, 9062528] (14) | 1248137 [904775, 1627769] (9) |
| load_event_end_ms | 1850 [973.8, 3154] (15) | 2022 [1042, 2721] (11) | 2883 [1825, 3955] (14) | 2337 [1247, 3691] (9) |

### 4.2 Pre-stated comparison: W+N (n = 26) vs P+C (n = 23)

Cliff's δ > 0 means the awarded group tends to be higher. Intervals are
percentile bootstrap, 2 000 resamples, seed 20261219, unadjusted.

| Feature | Median award | Median control | Cliff δ | 95 % interval |
| --- | ---: | ---: | ---: | --- |
| whitespace_ratio (fold) | 0.620 | 0.682 | −0.07 | [−0.40, +0.27] |
| colour_count_q (fold) | 43.50 | 39.00 | +0.05 | [−0.27, +0.37] |
| colour_entropy_bits (fold) | 3.654 | 2.711 | +0.21 | [−0.12, +0.52] |
| edge_density (fold) | 0.065 | 0.075 | −0.17 | [−0.49, +0.16] |
| text_area_share (fold) | 0.065 | 0.112 | −0.20 | [−0.51, +0.13] |
| type_size_ratio largest/body | 4.927 | 3.294 | +0.22 | [−0.11, +0.54] |
| type_distinct_families | 2.000 | 2.000 | −0.10 | [−0.39, +0.20] |
| dom_node_count | 748.0 | 878.0 | −0.12 | [−0.44, +0.21] |
| image_area_share (fold) | 1.000 | 0.503 | +0.65 | [+0.39, +0.88] |
| transfer_bytes_cdp | 4929358 | 1627769 | +0.19 | [−0.13, +0.51] |
| load_event_end_ms | 1936 | 2703 | −0.26 | [−0.55, +0.05] |

Reading: one interval of eleven excludes zero (0.55 expected by chance if
all were null and independent). The one that does is explained by a known
failure mode of its definition (§1). Whitespace, colour count, edge
density, DOM size and font-family count show **no separation** at this n.

Sensitivity (same table recomputed; full numbers in the JSON):

| Variant | n award / control | Intervals excluding zero |
| --- | --- | --- |
| Excluding heuristic blank/preloader flags | 22 / 21 | image_area_share +0.58 [+0.29, +0.84]; colour_entropy_bits +0.35 [+0.01, +0.65] |
| Excluding AI-flagged frames (evaluator: ai) | 22 / 19 | image_area_share +0.62 [+0.31, +0.89] |
| Mobile 390×844 default | 25 / 23 | image_area_share +0.72 [+0.47, +0.93] |

Removing blank frames moves colour entropy and type-size ratio (+0.35,
[−0.01, +0.68]) upward: the blank frames were diluting them. That is a
statement about capture validity, not a finding about awards.

Secondary contrasts (`prestated_secondary` in the JSON): W vs N shows
`text_area_share` δ = −0.48 [−0.88, −0.02] and `image_area_share` +0.38
[+0.05, +0.73]; P vs C shows no interval excluding zero. Groups of 9–15
make these unstable.

### 4.3 Exploratory (not pre-stated): 94 features

21 of 94 unadjusted intervals exclude zero (4.7 expected under a global
null, ignoring correlation). The largest:

| Feature | Median award | Median control | Cliff δ | 95 % interval |
| --- | ---: | ---: | ---: | --- |
| dom.dom_canvas_count | 1.500 | 0.000 | +0.76 | [+0.57, +0.92] |
| dom.dom_webgl_present | 1.000 | 0.000 | +0.62 | [+0.42, +0.81] |
| dom.dom_link_count | 23.50 | 133.0 | −0.58 | [−0.81, −0.30] |
| dom.dom_text_chars_visible | 779.5 | 5891 | −0.53 | [−0.79, −0.22] |
| dom.fold_stable_over_gap | 0.000 | 1.000 | −0.51 | [−0.75, −0.27] |
| fold.rms_contrast | 0.155 | 0.256 | −0.46 | [−0.73, −0.17] |
| fold.mean_luminance | 0.267 | 0.707 | −0.37 | [−0.66, −0.06] |
| dom.dom_heading_count | 8.000 | 30.00 | −0.38 | [−0.68, −0.08] |

These describe **genre**: this award sample is canvas/WebGL-driven, dark,
sparse in text and links, and in motion; the controls are text-and-link
organisational sites. That contrast is what one would expect between
creative-studio showcase submissions and Wikidata-listed organisations
whatever their quality, so it cannot be attributed to excellence.

### 4.4 Motion and capture validity

| Indicator | Award (n = 26) | Control (n = 23) |
| --- | ---: | ---: |
| WebGL/WebGPU context requested | 0.62 | 0.00 |
| Canvas present | 0.81 | 0.09 |
| CSS/Web Animations running | 0.50 | 0.39 |
| Fold changed within the 3 s gap | 0.77 | 0.26 |
| Fold byte-identical between default and reduced-motion | 0.04 | 0.57 |
| Page is a single viewport high | 0.38 | 0.13 |
| ≥ half of later full-page bands blank (sites with ≥ 2 bands) | 0.56 (n = 16) | 0.21 (n = 19) |

`document.getAnimations()` does not see requestAnimationFrame, GSAP or
WebGL motion, so scroll-linked reveal cannot be identified directly; the
blank-band share is a proxy and is also high for genuinely sparse pages.

Reduced motion: for 48 sites with both desktop states, the median relative
difference of every pre-stated image/DOM feature is ≤ 0.006 (load time
0.538, which is network noise). A fold that differs between states (96 % of
award sites) does not show that the site honours the preference, because
77 % of award folds differ between two frames of the *same* state.

AI inspection of thumbnails (`evaluator: ai`, single pass, no reliability
estimate): blank or preloader frame — W 4, P 1; consent dialog dominating
the fold — P 2; partial consent banner — W 1, N 3, P 1, C 2; defunct
placeholder page — C 1.

### 4.5 Full-page and rhythm features (biased; reported as negative evidence)

Two findings from other teams apply and are recorded as limits. Team H
(RR-VE-VX-2026-0802 §4.3) measured that an unscrolled full-page screenshot
of a scroll-revealed page held 3.8–5.7 % of the content ink. Team E
estimated a per-page standard error of about 0.28 for lag-1 autocorrelation
with ≤ 13 bands. Consistent with both:

- Rhythm features are missing for 60 % of W sites (fewer than 3 bands)
  against 18 % N, 21 % P, 11 % C.
- Lag-1 features show nothing: density +0.16 [−0.26, +0.54], edge −0.24
  [−0.62, +0.16], colourfulness −0.06 [−0.47, +0.38] (n = 14 vs 19).
- Mean absolute step is *lower* for award sites (colourfulness −0.64
  [−0.92, −0.31]; edge −0.56 [−0.87, −0.22]; density −0.34 [−0.70, +0.06];
  n = 15 vs 19). Given the blank-band shares in §4.4 this most plausibly
  reflects unrevealed content, not calmer pacing. It must not be read as a
  rhythm result.

### 4.6 Repeatability (10 seeded-random sites recaptured later in the same session)

All 30 recapture states succeeded. Byte-identical screenshots: fold 30 %,
full page 30 %; full-page height equal 97 %.

| Feature (desktop default) | Median rel. diff | Max rel. diff | Share identical |
| --- | ---: | ---: | ---: |
| fold.whitespace_ratio | 0.009 | 0.775 | 0.30 |
| fold.colour_count_q | 0.091 | 0.667 | 0.30 |
| fold.colour_entropy_bits | 0.044 | 2.000 | 0.20 |
| fold.edge_density | 0.034 | 2.000 | 0.20 |
| dom.text_area_share_fold | 0.000 | 1.982 | 0.90 |
| dom.type_size_ratio | 0.000 | 0.000 | 1.00 |
| dom.type_distinct_families | 0.000 | 0.667 | 0.90 |
| dom.dom_node_count | 0.000 | 0.004 | 0.80 |
| dom.image_area_share_fold | 0.000 | 0.000 | 0.90 |
| dom.transfer_bytes_cdp | 0.000 | 0.699 | 0.20 |
| dom.load_event_end_ms | 0.350 | 1.933 | 0.00 |
| full.rhythm_density_mean_abs_step (6 pairs) | 0.023 | 1.896 | 0.17 |

Across 85 numeric features the median relative difference is 0 for 28 and
≤ 0.05 for 69; it exceeds 0.20 only for the four timing features. Medians
are reassuring; maxima are not: a relative difference of 2.0 means one
capture was zero and the other was not (an animated or preloading site
caught in a different frame). Mobile is similar (81 of 85 features ≤ 0.05).
With 10 sites these are rough estimates.

### 4.7 Classifier check (feasibility only)

Nearest centroid on the 11 pre-stated features (z-scored on training rows,
median imputation, log10 on counts and sizes, no tuning), award vs control.
Run because both classes have ≥ 15 sites (26 and 23).

| Evaluation | Accuracy | Balanced accuracy | Majority baseline (acc. / bal.) |
| --- | ---: | ---: | --- |
| Leave-family-out, 49 sites, 47 families | 0.69 | 0.69 | 0.53 / 0.50 |
| Holdout (train 32 discovery, test 17: 6 award, 11 control) | 0.53 | 0.52 | 0.35 / 0.50 |

Label-permutation null for leave-family-out balanced accuracy (500
permutations): mean 0.50, 95th percentile 0.64; 0.4 % of permutations
reached the observed 0.69. The holdout balanced accuracy of 0.52 is
indistinguishable from the baseline. The two results disagree; with 17
holdout sites neither is precise, and the honest summary is **no
demonstrated out-of-sample separation**. Whatever separation exists runs
through `image_area_share`, i.e. the canvas artefact.

## 5. Hypotheses and evidence

| ID | Statement | Alternatives | Falsification test | Status | Evidence |
| --- | --- | --- | --- | --- | --- |
| HY-VE-VX-2026-B001 | Static, unscrolled, fixed-delay capture under-represents awarded sites more than controls | Awarded sites are genuinely sparser and darker | Capture with scroll and readiness detection; compare blank-frame and blank-band rates by cohort | supported (pilot, AI-read thumbnails) | EV-…-B002, B003 |
| HY-VE-VX-2026-B002 | Simple global image statistics (whitespace, colour count, edge density) do not separate awarded from control sites | Separation exists but is hidden by capture bias or small n | ≥ 150 per group with validated capture; pre-registered δ threshold | untested at adequate power; pilot shows none | EV-…-B001 |
| HY-VE-VX-2026-B003 | Award-vs-control differences in this sample are differences of genre and build technique | They reflect design quality | Controls matched on genre (non-awarded creative-studio sites) | untested; consistent with §4.3 | EV-…-B004 |
| HY-VE-VX-2026-B004 | Unscrolled full-page rhythm features are not usable for cohort comparison | Award pages really have smaller band-to-band steps | Repeat with scrolled capture; step difference should shrink or reverse | supported by Team H and §4.5 | EV-…-B003 |

| ID | Claim | Source | Grade | Method | Limits |
| --- | --- | --- | --- | --- | --- |
| EV-VE-VX-2026-B001 | 10 of 11 pre-stated intervals include zero | `corpus-pilot-analysis-v0-1.json` → `prestated_award_vs_control` | V | Cliff's δ, bootstrap | n 26 vs 23; one awarding body |
| EV-VE-VX-2026-B002 | Blank/preloader frames: W 4 of 15, P 1 of 14 | same → `ai_visual_qa` | V (AI reading) | AI inspection of thumbnails | single AI pass; not human |
| EV-VE-VX-2026-B003 | 56 % of award vs 21 % of control multi-band pages have ≥ half blank later bands | same → `motion_and_reveal_indicators` | V | band density < 1 % | proxy; sparse pages also qualify |
| EV-VE-VX-2026-B004 | WebGL requested by 62 % of award and 0 % of control sites | same | V | init-script hook on `getContext` | misses worker contexts |
| EV-VE-VX-2026-B005 | Timing features differ by a median 35 % between captures | same → `repeatability` | V | recapture of 10 sites | 10 sites, one session |
| EV-VE-VX-2026-B006 | CSS Winner listings name the 28 W/N sites with tier and date | `tools/inputs/csswinner-selected-2026-12-19.json`; detail URLs in each record | S | retrieved 2026-12-19 | body's judging method not retrieved (`judging_method: null`) |

## 6. Negative results and failures

- No support for "award sites have more whitespace", "fewer colours", "less
  visual complexity" or "fewer fonts" in this sample.
- The only separating pre-stated feature is a definitional artefact.
- Holdout classification is at baseline.
- Lag-1 rhythm features carry no usable signal; step features are biased.
- Award evidence could be obtained from one body only; FWA, Webby,
  Awwwards, CSS Design Awards, D&AD and Communication Arts contributed
  nothing.
- The Design score on CSS Winner detail pages was not parsed (`null`).
- 6 of 15 C candidates were lost; the C cohort is under-powered.
- The pre-capture interstitial detector did not fire on any pilot site, yet
  an anti-bot interstitial was seen once during tool testing; its recall is
  unknown.

## 7. Limits that bound every statement above

1. **Current site ≠ judged version.** `version_matches_award` is `unknown`
   for all 28 W/N records (the team brief reports web.archive.org as
   unreachable; it was not retried here).
2. **Small n.** 26 vs 23; intervals span roughly ±0.3 in δ.
3. **Multiple comparisons.** 11 pre-stated and 94 exploratory unadjusted
   intervals.
4. **One awarding body, narrow window** (entries dated April–December
   2026); tiers are not comparable with other bodies.
5. **Cohort confounding.** W/N are creative showcase submissions; controls
   are organisations notable enough for Wikidata. Genre, age, budget and
   purpose all differ.
6. **Capture validity.** No scroll, no consent handling, software GL, fixed
   delay.
7. **No causal claims.** Predicting a label is not explaining excellence.
8. Bootstrap resamples sites, not families (two families have two sites).
9. `site_id` uses host minus `www.`, not a public-suffix registrable domain.

## 8. Recommended protocol revisions (for v0.2)

1. Replace the fixed delay with a readiness rule: wait until two fold
   frames 1 s apart are identical or 20 s elapse, and record which; record a
   `frame_kind` (content / preloader / consent / blank).
2. Add a scripted, logged scroll pass before the full-page capture and
   report both unscrolled and scrolled features; keep rhythm features
   exploratory until the scrolled capture is validated on lab stimuli with
   known ground truth.
3. Decide and document consent-dialog handling (capture as served *and*
   after a declared, uniform dismissal), since dialogs fall unevenly across
   cohorts.
4. Redefine `image_area_share` to exclude full-viewport canvases and
   wrappers, or split it into media vs canvas coverage.
5. Drop lag-1 rhythm features from any pre-stated list; keep band variance
   and mean absolute step.
6. Treat timing features as session measurements; require ≥ 3 loads and
   report the median, or drop them.
7. Add a genre-matched control cohort (non-awarded creative-studio and
   portfolio sites from a neutral directory) so that genre and award status
   can be separated.
8. Read robots.txt before any request to a source, including listing APIs.
9. Use a GPU-backed or longer-budget renderer for WebGL pages, and report
   capture loss by cohort as a primary outcome.

## 9. What scaling to 500 sites would actually require

- **Award evidence:** at least three awarding bodies with crawlable,
  robots-permitted listings or a licensed export. This pilot found one.
  Without that, a 500-site corpus is a CSS Winner corpus.
- **Judged versions:** archived captures near the award date; otherwise
  every record stays `version_matches_award: unknown`.
- **Controls:** a neutral, genre-matched frame with live URLs. The Wikidata
  frames used here hold 3 167 rows but lost 7 of 30 sampled sites and do not
  match genre.
- **Capture time:** this run took about 32 minutes for 58 sites, three
  states each, sequentially. The same contract gives roughly 4.6 hours for
  500 sites; a scroll pass, readiness detection and three timing loads
  would multiply that several times, so per-host-polite parallelism is
  needed.
- **Compute:** feature extraction took roughly 12 s per site on this
  container (observed wall-clock, not logged to a file); a few hours for 500 sites unless parallelised.
- **Loss budget:** 9 of 58 candidates (16 %) were lost here; plan for
  about 600 candidates to retain 500, and more for C-type frames.
- **Validation before scale:** frame-kind labelling with two independent
  annotators and a reliability estimate; without it the corpus measures
  loading screens for a material share of award sites.
- **Power:** to estimate δ to within about ±0.15, on the order of 150 or
  more sites per group are needed (this figure is a rule-of-thumb
  extrapolation from the pilot interval widths, grade H, not a computed
  power analysis).

## 10. Reproduction

Exact commands are in `experiments/ex-ve-vx-001/tools/README.md`. Inputs
retrieved on 2026-12-19 are stored under `tools/inputs/`. Screenshots are
not in the repository; re-capturing will give different hashes because the
sites change and animate.
