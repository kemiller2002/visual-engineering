# Implementation notes: B-r1, round 0

Built from `art-direction.md`, `brief.md`, `content.json`. Three
render-then-look iterations (`renders/impl-1`, `impl-2`, `impl-3`); the
final file is what `impl-3` shows. No JavaScript.

## Fixed decisions

| Fixed decision | Status | Evidence |
| --- | --- | --- |
| Split desktop first view, track on the right | achieved | `renders/impl-3/desktop-fold.png` |
| Horizontal edge-to-edge strip on phone | achieved; strip measured at x=0, width 390 | `renders/impl-3/mobile-fold.png` |
| True scale | achieved. Measured at 1440x900: bar heights 125 / 31.25 / 162.5 / 56.25 px, tops at 15 / 156.25 / 337.5 / 525 px from the rail top, rail 600 px. Phone bars 81.23 / 20.3 / 105.61 / 36.56 px at lefts 9.75 / 101.56 / 219.38 / 341.25 px of 390 | measured with a Playwright script on the impl-2 build (track CSS unchanged after) |
| Track is the only graphic, no text in it | achieved; all parts `aria-hidden` | source, renders |
| Accent on the one button only; one "Download Hobnail", `data-cta="primary"`, `href="#download"`; no second button | achieved; the accent tokens are referenced only by the button rule | source grep; `desktop-full.png` |
| Serif / mono roles, no third face, no uppercase, no emphasis in paragraphs | achieved | renders |
| One paper ground; no band, panel, box, radius, shadow, gradient | achieved | `desktop-full.png`, `mobile-full.png` |
| Refusal paragraph largest sentence text, most space, no other treatment | achieved: 44 px at 1440 with 160 px above and below; 24 px with 96 px on phone | `desktop-full.png`, `mobile-full.png` |
| No motion; no JS-dependent reading | achieved; no script, no transition, no smooth scroll; reduced-motion guard rule present | `desktop-reduced-motion-fold.png` identical to `desktop-fold.png` |
| Four always-visible text links, fixed order, not sticky | achieved | both folds; `mobile-text200-fold.png` (wraps to three lines) |
| Content order of section 10, strings verbatim | achieved; self-check `all_texts_present` passes with and without JS | `renders/impl-3/self-check.json` |
| Stimulus contract | self-check `all_pass: true` (13 checks). Contrast and focus checked separately below | `self-check.json`, `impl-2/focus-nav.png`, `impl-2/focus-btn.png` |

Signature acceptance test, 1440x900: items 1-5 visible in
`impl-3/desktop-fold.png`; total row bottom at 806 px. 390x844: links,
name, opening line, full-width button (358 px wide, about 52.7 px high),
strip and all five receipt lines visible in `impl-3/mobile-fold.png`;
`scrollWidth` equals the viewport at 390, 390 with 200 % text, and 320.

## Departures from the specification

1. **Name size has an extra upper bound.** `font-size: min(clamp(3.25rem,
   7.2vw, 6.5rem), 18vw)`. Reason: at 390 px with 200 % text the specified
   minimum (3.25 rem = 104 px) risks the word overflowing 358 px and
   causing horizontal scroll. No effect at default text size (52 px at
   390, 103.7 px at 1440).
2. **Opening line wraps to two lines at 1440, not about three.** The
   specified size (32 px) and column (1-6, 588 px) produce two lines. I
   did not narrow the measure artificially.
3. **Button line-height 1.15, not 1**, padding 1rem 1.75rem. Reason: at
   200 % text the label wraps to two lines on phone and line-height 1
   made them touch. Height at default size: about 52.7 px.
4. **Receipt text is shifted up 0.4 rem on desktop** so the capitals of
   each line sit level with its bar's top edge rather than a half-leading
   below it. This serves acceptance item 2; it is a mechanism, not a
   visual change of intent.
5. **Refusal section heading occupies columns 1-2**, not 1-3, because the
   paragraph is specified to start at column 3.
6. **Section headings are baseline-aligned** with the first line of their
   text (specification says top-aligned). With an 18 px heading beside 44 px
   or 24 px text, baseline alignment is what reads as aligned.
7. **Price rule spacing**: 96 px above the rule, 48 px between rule and
   content (desktop); 64 / 32 px on phone. The specification gives the rule
   but not the gap beneath it.
8. **Phone item titles are 1.125 rem** (the table's "1.375 rem / 1.125
   rem" read as desktop / phone); "Write to us" is 1.125 rem at both.
9. **Quotation wrapper is `figure` / `figcaption`** around the
   `blockquote`; no visual consequence.
10. Navigation links have 0.3 rem vertical padding so each target is at
    least 24 px tall (29 px measured on phone).

## Contrast (computed, WCAG relative luminance)

| Pair | Ratio | Use |
| --- | --- | --- |
| ink #1B1D1F on paper #F1EEE6 | 14.58 | all primary text |
| ink-muted #5A5F63 on paper | 5.57 | labels, attribution, version, footer (0.875 rem) |
| paper on accent #B3361B | 5.23 | button label |
| paper on accent-pressed #8F2A14 | 7.22 | button label, hover/active |
| line #8A857A on paper | 3.17 | track line and ticks (graphic) |
| hairline #C9C4B8 on paper | 1.50 | decorative separators only, no text |

All text pairs meet AA. The director's figures were reproduced exactly.

## Other checks made

- Keyboard: skip link is the first focusable element and becomes visible
  on focus; every link shows a 3 px ink outline at 3 px offset
  (`impl-2/focus-nav.png`, `impl-2/focus-btn.png`).
- Desktop with 200 % text (`impl-2/desktop-text200.png`): descriptions
  wrap, rows grow, nothing overlaps, no horizontal scroll.
- 900x700 (`impl-2/v-900x700.png`): split kept (track in columns 7-12),
  track at the 0.9 px-per-minute floor, total row bottom at 642 px.
  1024x768: total row bottom at 676 px.

## Known weaknesses

- The opening line is two lines, so the left column is lighter than the
  picture in 2.2 and the empty area under the button is nearer 400 px
  than 300 px.
- With enlarged text on desktop, later bars drift below their true rail
  positions (lengths stay true). This is the degradation the
  specification accepts.
- On phone the strip sits above the receipt lines with no adjacency
  between a bar and its line; reading the bars as the day relies on the
  heading and order.
- Rendering used the fonts on the build machine (Charter present; the
  monospace resolved to a Liberation/Courier-like face). Other systems
  will differ.
- "Get Hobnail" has no control (specification section 11).
- Not tested: real screen readers, Firefox/Safari, forced-colours mode.
