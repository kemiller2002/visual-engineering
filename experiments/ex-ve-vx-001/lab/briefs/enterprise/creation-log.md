# Creation log: enterprise brief (team I)

Date: 2026-12-19. Author: Anthropic Claude (subagent, team I, lab creator).
This log records intentions, rejected directions, iterations and known
weaknesses. It makes no claim about the quality of the variants; evaluation
is done by independent critics.

## How the variants were built

All six `index.html` files and `variant.json` files are emitted by a small
functional-style generator kept in `source/` (`node source/gen.mjs`
regenerates them byte-identically; verified). Content strings and the shared
SVG assets live in `source/content.mjs` and are interpolated into three
document structures:

| Structure | Used by |
| --- | --- |
| conventional (`conv.mjs`) | v1-baseline, v2-refined, v5-ablation-composition |
| margin-and-entry sheet (`ledger.mjs`) | v3-concept-a, v5-ablation-signature |
| rail and strata (`strata.mjs`) | v4-concept-b |

The stylesheets are split so that the ablations are literal: v2 = conventional
layout CSS + v2 skin; v3 = sheet layout CSS + v3 tokens + set-piece CSS.

## Concept statements

- **v3-concept-a, "The kept record"**: the page is laid out as a well-kept
  engineering record (numbered entries, a margin for notes, monospaced
  metadata), so the site demonstrates the durable documentation the firm
  sells. Signature: the headline sentence eroding word by word over 36 months
  "held in memory", then restored whole as the "written record".
- **v4-concept-b, "Core sample"**: knowledge consolidates like sediment, so
  the page is one vertical section through strata, loose marks at the surface
  settling into continuous layers and ending on bedrock where the visitor
  books. Signature: the hero consolidation field and the seams that continue
  it down the page.

## Concepts considered and rejected

| Concept | Why rejected |
| --- | --- |
| Engineering drawing sheet with title block and revision table | The most predictable visual answer to "engineering"; a familiar trope, and the title-block furniture would add text not in `content.json`. |
| Ship's lines plan (from the name "Keelson": stations as navigation) | Metaphor depends on the invented name rather than on the service; station numbering as navigation weakens familiar navigation semantics. |
| Index-card / card-catalogue drawer | Cards are already the conventional pattern in v1/v2, so the concept would not separate visually from the refined variant. |
| Terminal / code-editor aesthetic | Common in developer marketing; reads as a product for individual engineers, not a services firm addressing senior leaders. |
| Headline with words fading by reduced opacity (decay shown through contrast) | Would need low-contrast text to make the point; replaced by blank rules at full contrast (the v3 set-piece). |
| Scroll-triggered reveal of the erosion rows | Contract forbids reveals that hide content; a static set-piece says the same thing and needs no motion. |
| For v4: dark blueprint grid with glowing accent | Close to a widespread "technical dark mode" look and too near v3 in logic (a ruled sheet in negative). |
| For v4: fixed rail with rotated vertical navigation labels | Rotated labels harm familiar navigation; kept horizontal labels in a vertical list. |
| For v4: rail text using blend modes over the bands | Contrast could not be guaranteed; the rail has its own solid ground. |
| For v4: proof points as three side-by-side giant figures | Tried first; "9 days" collided with "3 in 4" at 1440 px. Replaced by full-width rows. |

## Content decisions

- Firm name, service names, figures and method are invented. Figures are
  called illustrative in each proof point and in a visible disclaimer.
- No onward links that would be dead in a single file: the insight teaser
  carries a meta line ("Essay, 8 minute read") instead of a link.
- The set-piece in v3 uses only strings already in the content (the h1 and
  two diagram labels) plus month numerals, so it adds no new copy.

## Iterations after looking at renders

Each cycle = generate, capture with Playwright Chromium at 1440x900 and
390x844 (fold + full page), read the PNGs, fix. Full capture runs of all six
variants: 9. Additional captures: 200 % root font size at both widths,
keyboard-focus strip, 1024 px and 768 px full pages.

| Variant | Renders inspected | Fix cycles | What changed |
| --- | --- | --- | --- |
| v1-baseline | 3 (desktop, mobile, 200 %) | 1 | Card/step grids changed from fixed four columns to auto-fit so words no longer break mid-word at 200 % text. Shared: long email/phone links allowed to wrap. |
| v2-refined | 4 (desktop, mobile, 200 %, 768 px) | 1 | Same auto-fit change in the conventional layout stylesheet (shared with the composition ablation). |
| v3-concept-a | 6 (desktop full, mobile full, fold x2, 200 %, 1024/768 px) | 5 | (1) h1 measure too narrow ("Make" alone on a line): widened; fourth service glyph illegible at size: redrawn; diagram label "Held in memory" overlapped the curve: moved. (2) Balanced wrapping still stranded "knowledge": measure cap removed, three-line headline. Mobile booking block showed Contact before the heading: reordered. (3) Diagram label sizes raised; `text-wrap: pretty` on h1. (4) At 200 % text the service description column collapsed to one character per line: rows rebuilt as wrapping flex inside a three-column grid; method track, essay split and hero foot made intrinsic (auto-fit / flex-wrap). (5) Method track left a 3+1 orphan at 1024 px: forced 2x2 between 52rem and 75rem. |
| v4-concept-b | 6 (desktop full x2, mobile full, fold, 200 %, 1024/768 px) | 5 | (1) Proof figures collided: rows instead of columns; fixed rail vanished below the first viewport in stitched captures: body background continues the strip; h1 measure widened; glyphs enlarged. (2) Gauge ticks missing on the fixed rail after (1): restored. (3) Step numbers ochre on moss measured 4.07:1: changed to pale (6.71:1). (4) 200 % text: contact row, hero foot, method steps and insight split made intrinsic; staircase offsets gated on viewport width in rem so they vanish when the steps wrap. (5) 3+1 orphan in method steps at 768-1024 px: forced 2x2 below 80rem. |
| v5-ablation-signature | 3 (mobile, desktop fold, inherits v3) | 0 own | Generated from the v3 template with the set-piece switched off; inherits every v3 fix. |
| v5-ablation-composition | 3 (desktop full, mobile, 200 %) | 1 | Inherits the conventional-layout auto-fit fix. |

Not re-inspected visually after the final fix: the 2x2 mid-width method grids
in v3 and v4 (cycle 5) were confirmed by computed column counts and overflow
checks only.

## Self-check results (final build)

Run with a scratch script (Playwright Chromium, `file://`):

| Check | v1 | v2 | v3 | v4 | v5-sig | v5-comp |
| --- | --- | --- | --- | --- | --- | --- |
| Non-file network requests (1440 / 390) | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Horizontal scroll at 390 px | none | none | none | none | none | none |
| `content.json` texts missing (of 47) | 0 | 0 | 0 | 0 | 0 | 0 |
| `<title>` matches | yes | yes | yes | yes | yes | yes |
| h1 count | 1 | 1 | 1 | 1 | 1 | 1 |
| header / nav / main / footer | 1/1/1/1 | 1/1/1/1 | 1/1/1/1 | 1/1/1/1 | 1/1/1/1 | 1/1/1/1 |
| `data-cta="primary"` -> `#book` | yes | yes | yes | yes | yes | yes |
| Dead in-page anchors | 0 | 0 | 0 | 0 | 0 | 0 |
| First Tab = skip link, visible | yes | yes | yes | yes | yes | yes |
| Focus outline on nav link | 3px solid | 3px solid | 2px solid | 3px solid | 2px solid | 2px solid |
| 200 % root font size, 1440 and 390: horizontal scroll | none | none | none | none | none | none |
| Running animations under reduced motion | 0 | 0 | 0 | 0 | 0 | 0 |
| JavaScript | none | none | none | none | none | none |

Running animations without reduced motion: v4 only (9 at 1440 px: eight
drifting stroke groups and the scroll-linked gauge marker).

Contrast (computed from declared colours, WCAG relative luminance;
`source/contrast.mjs`). Lowest text pair per variant:

- v1: white on blue button 5.17:1; all other pairs >= 6.09:1.
- v2: muted text on tinted band 6.26:1; all other pairs >= 6.79:1.
- v3 family: accent on plate ground 5.55:1; muted notes 6.46:1; body 15.15:1.
- v4: pale on clay band 5.91:1; pale on moss 6.71:1; other bands >= 9.85:1.
  (An earlier 4.07:1 pair was found and fixed, see above.)

Limits of these checks: the 200 % test set the root font size to 200 %,
which does not trigger rem-based media queries the way browser zoom does, so
it is a harsher case than zoom; zoom itself was not tested. Contrast was
computed for declared colour pairs, not sampled from pixels. No screen reader
was used. Only Chromium was rendered. Non-text contrast of hairline rules
(for example the blank rules in the v3 set-piece, colour #cbc3ae on #f3efe4)
is below 3:1 by design; they are decorative within a `role="img"`.

## Ablation diffs

### v5-ablation-signature vs v3-concept-a

- Removed: the `div.erosion` element (9 paragraphs) from the hero section.
- Removed: the set-piece CSS block (`.erosion`, `.er-*` rules); the one
  sheet-layout rule that positions `.erosion` remains but matches nothing.
- Everything else is byte-identical (same generator template with one flag).
- Side effects: the hero is shorter; the strings "Held in memory" and
  "Written record" appear once (insight diagram) instead of twice; the h1
  sentence is no longer repeated in the DOM text.

### v5-ablation-composition vs v3-concept-a

- Document structure: replaced by the v2-refined structure (top bar with
  bordered booking button, centred hero, `ul.cards`, `ul.stats`, `ol.steps`,
  insight split, centred booking band, footer strip). The erosion element is
  kept, placed under the hero call to action.
- Layout CSS: v3's sheet layout stylesheet removed; v2's conventional layout
  stylesheet used unchanged.
- Kept byte-identical from v3: token/typography/colour/diagram stylesheet
  (paper, ink, oxide; serif + mono voice; button and link treatments; diagram
  styling) and the set-piece stylesheet.
- Added: a short adapter skin mapping v3's rules, sizes and colours onto the
  conventional class names (cards with ink top rule, stats with left rule,
  steps with tick marks, plate-style figure, ink booking band).
- Side effects that could not be avoided: margin entry numbers 01-05 and
  service row numbers 1.1-1.4 are gone (step numbers 3.1-3.4 remain); the
  services intro and evidence disclaimer sit under headings, not in a margin;
  section headings become large italic h2s instead of small side-heads; the
  call-to-action arrow is absent; the header becomes sticky on wide screens;
  the set-piece is narrower and its month labels sit in a 2.75rem column.

## Known weaknesses (summary; full lists in each `variant.json`)

- All: system fonts only; no essay destination; booking ends at mailto/tel.
- v3 family: set-piece wraps at 390 px and loses column alignment; margin
  notes are quiet; hero call to action sits far right; glyphs are small.
- v4: fixed rail in stitched captures; metaphor is visual only; heavy type
  may be louder than the brief's register; staircase only at >= 1280 px;
  uneven headline break at 390 px.
- Ablations: each confounds its target ingredient with the side effects
  listed above.
