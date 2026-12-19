# Implementation notes — round 0

Renders: `renders/impl-1`, `impl-2`, `impl-3` (3 iterations). Self-check: all pass in each.

## Fixed decisions

| # | Decision | Status | Evidence |
| --- | --- | --- | --- |
| 1 | Day drawn to true scale, horizontal wide / vertical narrow, gaps empty | achieved | `impl-3/desktop-fold.png`; measured bars 250, 62, 325, 113 px = 100 : 25 : 130 : 45 at x = 150, 433, 795, 1170 on a 1200 px scale from x = 120; `impl-3/mobile-fold.png` vertical at 0.06rem per minute |
| 2 | Receipt lines hang from their bars; day in the opening view before "How it works" | achieved | same renders |
| 3 | No numerals, words or colour coding added | achieved | source |
| 4 | Accent once, on the button; no second button shape | achieved | `desktop-full.png` |
| 5 | Three items as ruled rows; no cards, shadows, radii | achieved (only radius is the round hour studs) | `desktop-full.png` |
| 6 | One inverted band | achieved | `desktop-full.png` |
| 7 | Headings are small monospace labels | achieved | |
| 8 | No motion but the pressed state | achieved; transition removed under reduced motion | source |
| 9 | Four links visible at 390 px, no menu | achieved, as a two-by-two block | `mobile-fold.png` |

Signature acceptance test: 1440×900 passes (description, one orange button, heading, four bars, four receipt lines and the total all above y = 780). 390×844 passes (first two bars and receipt lines complete, third beginning).

## Departures from the specification

- Accent is `#e9602b`, not `#e2531f`: the specified value gave ink-on-accent 4.60:1, too close to the limit; the lighter value gives 5.17:1.
- Container max-width is 81rem including padding (75rem of content), as specified in effect.
- Mobile receipt lines: the spec asks for one line each; "Cut boards for the Dutch order" wraps to two lines at 390 px with the duration kept at the right. At 200 % text each line becomes three rows (time / description / duration) and the grid rows grow, so the bars are no longer exactly to scale against the labels at that size. Honest closest version.
- The first and last hour studs are centred on the ends of the rule and so overhang the container edge by 4 px.
- `content.json` item ids `does-1…3` are used as ids of the three rows.

## Contrast (computed, WCAG relative luminance)

| Pair | Ratio |
| --- | --- |
| ink `#1a1916` on paper `#f2eee4` | 15.17 |
| quiet `#57534a` on paper | 6.61 |
| paper on ink | 15.17 |
| quiet-on-ink `#b9b3a4` on ink | 8.41 |
| ink on accent `#e9602b` | 5.17 |

## Known weaknesses at round 0

- Without hour numerals the rule with nine studs may not be read as hours.
- The lower half of the page (download, makers) is plain and carries nothing of the day idea.
- `#download` has no control of its own (the copy provides none); the button scrolls to a paragraph.
- Left label column is mostly empty on desktop.
- Not tested: real devices, screen readers, fonts other than the ones installed here (the stack resolved to the local sans and Liberation Mono).
