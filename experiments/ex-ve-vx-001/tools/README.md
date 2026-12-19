# ex-ve-vx-001 tools — capture, deterministic features, pilot analysis (v0.1)

Tooling for WP2 of the Visual Excellence protocol v0.1
(`content/projects/visual-excellence/research-plan/visual-excellence-protocol-v0-1.md`).
Everything here measures; nothing here judges. Every feature is an
**unvalidated proxy** (see `feature-definitions-v0-1.json`).

## Requirements

- Node 22 with Playwright + Chromium already installed (`playwright` globally or
  `playwright-core` in the repository). Do not install browsers.
- Python 3 with `numpy` and `Pillow` only.
- Outbound HTTPS through the session proxy: `capture.mjs` passes `HTTPS_PROXY`
  to Chromium. TLS verification is never disabled.

## Files

| File | Role |
| --- | --- |
| `lib/ids.mjs` | Pure: site id, seeded family split, seeded sampling key, robots.txt subset parser, box-union area |
| `lib/dom-stats.mjs` | In-page DOM statistics collector (read-only) |
| `lib/dom-derive.mjs` | Pure: type-size ratio, font families, text/image area shares |
| `capture.mjs` | Capture per protocol §5 (side effects isolated in `main`/`capture*`) |
| `extract_features.py` | Pure image features (numpy + Pillow); CLI for arbitrary PNGs |
| `extract-features.mjs` | Thin Node wrapper around `extract_features.py` |
| `build-pilot-list.mjs` | Builds the stratified pilot list from `inputs/` (seed `vx-pilot-1`) |
| `assemble.py` | Capture directories -> corpus records (schema v0.1) + exclusions log |
| `stats.py` | Pure statistics: Cliff's delta, bootstrap, descriptives, nearest-centroid, leave-group-out |
| `analyse.py` | Pre-stated pilot analysis (protocol §7) |
| `feature-definitions-v0-1.json` | Name, definition, units, range, failure modes, gaming risk, validation status |
| `inputs/` | Retrieved inputs: award listing extract, Wikidata control frames, source reachability log |
| `pilot-list-v0-1.json` | The generated candidate list (58 sites) |
| `tests/` | `node --test` and `python3 -m unittest` fixtures |

## Exact commands (run from the repository root)

```bash
T=experiments/ex-ve-vx-001/tools
CAP=/tmp/claude-0/s/387517298436/scratchpad/teamB/captures   # third-party screenshots: NEVER inside the repo
OUT=content/projects/visual-excellence/machine-readable

# tests
node --test $T/tests/lib.test.mjs
python3 -m unittest discover -s $T/tests -p 'test_*.py' -v

# features for arbitrary local PNGs (lab stimuli etc.)
node $T/extract-features.mjs a.png b.png > out.json
python3 $T/extract_features.py a.png b.png > out.json            # identical output
python3 $T/extract_features.py --band-height=900 a.png > out.json # override the rhythm band height

# pilot list (deterministic)
node $T/build-pilot-list.mjs > $T/pilot-list-v0-1.json

# capture (sequential; one load per state; resumable: finished sites are skipped)
node $T/capture.mjs --list $T/pilot-list-v0-1.json --out $CAP --run run1
node $T/capture.mjs --list $T/pilot-list-v0-1.json --out $CAP --run run2 --only <id,id,...>   # repeatability subset

# assemble + analyse
python3 $T/assemble.py --list $T/pilot-list-v0-1.json --run1 $CAP/run1 --run2 $CAP/run2 \
  --source-log $T/inputs/source-reachability-2026-12-19.json \
  --out-corpus $OUT/corpus-pilot-v0-1.json --out-exclusions $OUT/corpus-pilot-exclusions-v0-1.json
python3 $T/analyse.py --corpus $OUT/corpus-pilot-v0-1.json --ai-qa $T/inputs/ai-visual-qa-2026-12-19.json --out $OUT/corpus-pilot-analysis-v0-1.json
```

## Capture contract as implemented

- Chromium headless (version recorded per capture), device scale factor 1,
  locale `en-US`, timezone `UTC`.
- States: `desktop-1440x900/default`, `desktop-1440x900/reduced-motion`
  (`prefers-reduced-motion: reduce`), `mobile-390x844/default` (touch, mobile
  user agent). One page load per state, new browser context each time.
- `robots.txt` is fetched once per site and evaluated for the path with a
  subset parser (groups, Allow/Disallow, `*`, `$`; longest match; Allow wins
  ties). Disallowed -> `excluded`. No usable robots.txt -> treated as allowed
  and noted.
- Navigation waits for the `load` event (45 s timeout), then 5 s, a probe
  screenshot, 3 s more, then the recorded above-fold screenshot
  (`fold_stable_over_gap` = probe and recorded bytes identical) and a
  full-page screenshot clipped to 12 000 px (`height_capped`).
- HTTP 401/403/407/429/451 -> `blocked`; other >= 400 -> `failed`; short pages
  matching an anti-bot pattern -> `blocked (anti_bot_interstitial)`. If the
  first state is not `ok` the site is not loaded again.
- Nothing is clicked, scrolled, typed or dismissed. Cookie banners, preloaders
  and scroll-triggered content are captured as served. This is a known
  validity limit, flagged per capture by `qa_flags`.
- Per site directory (outside the repo): `capture.json`, PNGs, `*--boxes.json`
  (text/image rectangles), cached `*.features.json`.

## Known limits

- Full-page and rhythm features come from an **unscrolled** capture. Team H
  (RR-VE-VX-2026-0802 §4.3) measured 3.8–5.7 % of content ink captured on a
  scroll-revealed page; treat `full.*` and `rhythm_*` as biased. Lag-1 rhythm
  features are unreliable per page (Team E: SE ≈ 0.28 with ≤ 13 bands);
  prefer band variance and `rhythm_*_mean_abs_step`.
- `inputs/ai-visual-qa-2026-12-19.json` is an **AI** reading of thumbnails
  (`evaluator: ai`), used only for a sensitivity analysis.

- Software GL in headless Chromium: WebGL-heavy pages can exceed the
  screenshot timeout and are lost (differential missingness against
  award-style sites).
- `normalisedHost` strips one leading `www.`; no public-suffix list is used.
- Timing and transfer features describe this session's network path.
