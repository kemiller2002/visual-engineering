# Implementation notes — B-r2, round 0

Output: `output/index.html` (copy at `work/round-0/index.html`). No JavaScript, no SVG.
Renders: `work/renders/impl-1` … `impl-4` (4 renders). Render-then-look
iterations: 3 (impl-1, impl-3, impl-4 were opened and inspected; impl-2 was
rendered and measured by script only, not looked at). Extra shots in
`impl-4`: `mobile-text200-receipt.png`, `focus-skip.png`, `focus-button.png`.

Measurements below come from a Playwright script (`getBoundingClientRect`;
cap top of the name estimated from canvas `measureText`), Chromium, the
fonts on the render machine only.

## Fixed decisions

| # | Decision | Status | Evidence |
| --- | --- | --- | --- |
| 1 | Receipt to scale, unlabelled blanks, no axis/legend/interactivity | Achieved | impl-4 desktop-fold. Block heights 136 / 34 / 176.8 / 61.2 px (ratio 100 : 25 : 130 : 45); gaps 17.7 / 163.2 / 27.2 px (13 : 120 : 20). Mobile: 120 / 31 / 156 / 54 and 15.6 / 144 / 24 (second block 1 px over, +3 %, because its text plus padding needs 31 px) |
| 2 | Receipt in first view at both sizes | Achieved | Desktop: stack 150–766 px, Total line ends 818 px. Mobile: stack starts 342 px; blocks 1–3 and the long gap are complete inside 844 px, block 4 is cut by the screen bottom |
| 3 | One accent on one element; one rounded shape; one `data-cta="primary"` → `#download` | Achieved | Script found exactly one element with a border radius (the button); self-check `primary_cta_exactly_one`, `cta_targets_anchor` pass |
| 4 | No imagery beyond §6; nothing drawn in "What it won't do" | Achieved | desktop-full, mobile-full |
| 5 | No section backgrounds, boxes, shadows, radii | Achieved | desktop-full, mobile-full |
| 6 | No motion beyond §7 | Achieved (by source; hover/active states were not screenshotted) | Only transitions are on the button; removed under `prefers-reduced-motion`. desktop-reduced-motion-fold was rendered but not opened |
| 7 | Two type voices | Achieved | desktop-full |
| 8 | Sentence case, no italics, no added copy | Achieved | self-check `all_texts_present`; the only non-content text is `aria-label="Sections"` on the nav |
| 9 | Content order of §11 | Achieved | DOM order follows the table |
| 10 | Lower left of desktop first view empty | Achieved | Button ends at 456 px; nothing below it in columns 1–7 |
| 11 | Mobile stack runs to the right screen edge | Achieved | Stints span x = 16–390; scrollWidth 390 = clientWidth 390 |

Signature acceptance test (§9): first block top 150.4 px, estimated cap top
of "Hobnail" 151 px at 1440 (150 at 1024, 151 at 900) — within 16 px.

## Departures from the specification

1. **Description measure.** Spec: "about 34 characters per line", three or
   four lines. With the render machine's sans a 34-character measure
   produced two lines; I set `max-width: 15em`, which gives three lines at
   1440 and at 390 (about 26 characters per line). The left block ends at
   456 px, not 480–520 px.
2. **Mobile first view shows more than specified.** Spec arithmetic put the
   stack at about 390 px with the third block cut. It starts at 342 px, so
   the third block is complete and the fourth is cut. The §9 test still
   holds.
3. **Name size cap.** `font-size: min(clamp(3.25rem, 7vw, 6.25rem), 22vw)`.
   The extra `22vw` cap has no effect at 100 % text at any width; it was
   added because at 200 % text and 390 px "Hobnail" broke as "Hobnai / l"
   (impl-3 mobile-text200-fold). Consequence: the name grows about 1.65x,
   not 2x, in that case.
4. **Total line inset.** "Total" and "5 h 00" are inset 0.875rem so they
   line up with the time and duration columns inside the blocks, rather
   than flush with the ends of the double rule.
5. **Refusal measure.** `max-width: 13.5em` gives 8 lines at 1440 (spec
   limit: nine before widening). Not counted in characters.
6. **Mobile "How it works" top padding** is 5.25rem (the low end of the
   ±25 % allowance) rather than 7rem; desktop is 7rem.
7. **Mobile side margin** is `min(1rem, 4.1vw)`, i.e. 16 px at 390 px at
   any text size, so that 200 % text does not also double the margins.
8. **Refusal → quotation distance.** I read §3.2 items 3–4 literally:
   10.2rem bottom padding on the refusal section plus 5rem above the
   quotation (about 243 px at desktop plus line spacing). If "5rem lower"
   was meant to replace the bottom padding, this is too much.
9. **"Write to us"** is an `h3`; the spec did not name an element.
10. **Receipt recomposition when narrow** (open decision): flex-wrap. The
    description wraps first; if time + 10ch + duration cannot share a
    line, the duration drops to its own right-aligned line
    (impl-4 mobile-text200-receipt).
11. `--min` kept at the specified 0.085rem / 0.075rem; breakpoint 900 px.

## Contrast (WCAG relative luminance, computed)

| Text | Background | Ratio | Needed |
| --- | --- | --- | --- |
| #16140F | #F4F1EA | 16.32 | 4.5 |
| #F4F1EA | #16140F | 16.32 | 4.5 |
| #55504A | #F4F1EA | 7.07 | 4.5 |
| #F4F1EA | #B3391B (button) | 5.29 | 4.5 |
| #F4F1EA | #8F2C14 (button hover) | 7.33 | 4.5 |

No colour value was changed. Focus ring: 3 px #16140F, 3 px offset, on
paper (16.32:1); seen on the skip link and the button in impl-4
`focus-*.png`. Focus on the navigation and e-mail links uses the same rule
but was not screenshotted.

## Self-check

`impl-4/self-check.json`: `all_pass: true`, no failed checks (all four
renders passed). It does not cover contrast, focus or reduced motion.

## Not verified

- Hover and active states of the button and links (source only).
- Any font environment other than the render machine's; the cap-top
  alignment offset (`-0.105em`) is font-dependent.
- Widths other than 1440, 1024, 900 and 390 (1024 and 900 were measured by
  script, not looked at).
- 200 % text at desktop width.
- Screen-reader output.

## Known weaknesses

- One button at the top only (inherited from the specification).
- The stack may read as a chart (inherited).
- At 200 % text on 390 px every block is off scale and the receipt begins
  about 1025 px down, outside the first view; navigation wraps to three
  rows.
- The focused skip link sits over the first navigation link.
- Large empty stretch between the refusal and the quotation (departure 8).
- On mobile the description at 15em leaves the right 58 px of the text
  column unused; this is deliberate but could look narrow.
