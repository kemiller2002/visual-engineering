# Implementation notes (round 0)

Iterations (render then look): 3 (`renders/impl-1`, `impl-2`, `impl-3`).

## Fixed decisions

| | Decision | Status | Evidence |
| --- | --- | --- | --- |
| F1 | Slip is real text on paper, hangs from the top edge at ≥ 900 px, total inside the 1440×900 first view | achieved | `impl-3/desktop-fold.png` (same as impl-2): slip from y=0 to about y=590, "Total 5 h 00" at y≈527 |
| F2 | Brass on button and focus ring only | achieved | `impl-3/desktop-full.png`; source: `--brass` used by `.press` and `a:focus-visible` only |
| F3 | Two type voices | achieved | serif stack and mono stack only |
| F4 | Label rail + statement rows; three things as rows | achieved | `impl-3/desktop-full.png` |
| F5 | Paper exactly twice | achieved | Tuesday slip, download slip |
| F6 | No motion | achieved | no animation or transition declared; 1px active offset on the button removed under reduced motion |
| F7 | Refusal is the largest text after the name | achieved | 2.5rem at 1440; shares that size with "Nineteen pounds, once." as specified |
| F8 | Dark ground throughout | achieved | |

Acceptance test, 390×844 (`impl-3/mobile-fold.png`): name, full sentence, full-width brass button and the whole slip including the total are in the first view (exceeds the minimum of heading plus two lines).

## Departures from the specification

1. Name size: specification `clamp(4.25rem, 11.5vw, 10.5rem)`; built `clamp(4.25rem, 12.5vw, 12rem)` on desktop because at 10.5rem the name looked small against the slip and left the left column underfilled (impl-1). On phones `min(5.25rem, 21vw)` so that the name spans the width and cannot overflow at 200 % text.
2. Slip type on desktop is 1.1875rem rather than 1.0625rem, with taller rows, so the slip reaches about two thirds of the window height (specification: roughly three quarters). At 1.0625rem it ended at 57 % (impl-1).
3. Dotted leaders within lines were replaced by a dotted rule under each line (leader style was an open decision): leaders broke when a description wrapped.
4. Slip lines use a wrapping flex layout rather than fixed columns so that at 200 % text the description can drop under the time instead of overflowing.
5. On phones the whole slip, not only its top, fits in the first view.
6. The 1px active offset on the button is the only movement; it is state feedback and is removed under reduced motion.

## Contrast (computed, WCAG relative luminance)

| Pair | Ratio |
| --- | --- |
| text `#ece5d8` on bench `#1c1a17` | 13.86 |
| muted `#b0a798` on bench | 7.30 |
| ink `#1c1a17` on paper `#f2ecdf` | 14.75 |
| muted ink `#5a5348` on paper | 6.45 |
| ink on brass `#e2ab33` | 8.36 |
| ink on hover brass `#cf9a24` | 6.86 |
| brass focus ring on bench (non-text) | 8.36 |
| skip link: ink on `#ece5d8` | 13.86 |

Non-text: hairline `#3d3832` on bench 1.5 (decorative separators); dotted rule on paper 3.26 (decorative).

## Self-check

`impl-3/self-check.json`: all pass. (impl-2 failed `no_horizontal_scroll_390_text200` because navigation labels were set not to wrap; removed.)

## Known weaknesses

- Empty label rail beside the download slip on desktop.
- Quiet rows are alike; little happens between the opening and the refusal.
- At 200 % text on a phone the navigation fills the top of the first view.
- Focus indicator not yet inspected in a render.
