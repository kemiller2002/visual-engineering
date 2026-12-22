# Art direction: Hobnail — "The slip on the bench"

## 1. Concept and intent

**Concept.** Hobnail is shown by the one thing it leaves behind: the Tuesday receipt, a real slip of paper hanging into the opening view where a picture of the application would normally go, with every later section set out the way a receipt line is, as a label, a plain statement and nothing else.

**Intent.** A visitor should understand that Hobnail is one button and, at the end of the day, one slip of paper with the hours on it; feel that this page, like the timer, asks for one thing once and then leaves them alone; and remember the Tuesday itself: the atlas rebound, the boards cut for the Dutch order, five hours exactly. The proof is the receipt, not a claim about it. Everything else on the page is written the way the receipt is: label, plain statement, nothing owed.

## 2. Layout per viewport

Content frame: max-width 75rem, centred, side padding 3rem (1.25rem on phones).

### Desktop 1440×900, first view, as a picture

A warm near-black window. Top left, small: the hobnail mark; to its right, in one line of small monospace, the four navigation labels. That line occupies only the left two thirds.

At the right, a cream paper slip about 26rem wide **starts at the very top edge of the window** (no gap above it: it hangs in from outside) and runs down to roughly three quarters of the height. Its right edge is the content frame's right edge. Its lower edge is pinked (small even teeth). On it, in monospace ink: the heading "A Tuesday, for example", a rule, four lines (time at left, description, duration at right), a double rule, and the total, heavier. The slip is the brightest and largest thing in the window.

Left of it: the name "Hobnail" in a bold literary serif, very large (cap height comparable to the slip's four lines), its baseline slightly below the vertical middle. Under it the one sentence at about 1.6 times body size, measure no wider than the name. Under that, alone, the single brass button. Nothing else: the area under the button and under the slip is empty dark ground to the bottom of the window.

### Full-page sequence (desktop)

Every section after the first view is a row on a two-column grid: a **label rail** (about 13rem, monospace, small, the section heading) and a **statement column** (up to 38rem measure). A hairline rule runs across the full frame above each row. This is the receipt's own structure (time column, description) used as the page's structure.

1. **Opening** — as above. (`<h1>`, sentence, primary action, slip.)
2. **How it works** `#how` — rail: "How it works". Statement: the two paragraphs at body size; the first paragraph slightly larger (lead).
3. **Three things it does** — rail: "Three things it does". Statement column holds three *rows*, not boxes: each row has the label ("One", "Two", "Three") in monospace at the left of the row (a 5rem sub-column), then the title in bold serif with the teaser under it. Hairline between rows.
4. **What it won't do** `#wont` — the loud moment. Rail: "What it won't do". The refusal paragraph is set large (about 2.1 times body) and spans beyond the normal measure (up to 50rem). Below it, at body size, the customer's sentence in italic serif, with the attribution in monospace under it, both in the statement column.
5. **Price** `#price` — rail: "Price". The first sentence "Nineteen pounds, once." is set at the same large size as the refusal, on its own line; the rest of that paragraph at body size; then the trial paragraph at body size.
6. **Get Hobnail** `#download` — the paper returns once: a second cream slip, same width and same pinked lower edge as the first, placed in the statement column (not full width), containing "Get Hobnail" as its heading, the platforms line, a rule, and "Version 2.3" in monospace. No button here: this is where the one button leads.
7. **The makers** `#makers` — rail: "The makers". Statement: the paragraph; then "Write to us" (monospace label) and the address as a link.
8. **Footer** — one small line, muted, under a rule.

Vertical spacing: 7rem between rows on desktop, except 10rem before and after the refusal row.

### Phone 390×844, first view (recomposed, not stacked)

Mark at top left; the navigation as a two-by-two block of monospace labels to its right or beneath it. The name spans nearly the full width. The sentence under it. The brass button at full width. Then the slip **becomes a full-width sheet** (edge to edge within the side padding, no longer hanging from the top) whose top, heading and at least the first two lines are inside the first view; it continues below the fold. In later sections the rail label sits above its statement; the three rows keep their label at the left in a narrow sub-column. The download slip is full width.

Between 390 and 900 px the slip is in the flow under the button; at 900 px and wider it hangs at the right.

## 3. Type

- **Serif (the makers' voice):** `Charter, "Bitstream Charter", "Iowan Old Style", "Sitka Text", Cambria, Georgia, serif`.
- **Monospace (what the machine prints):** `ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, "DejaVu Sans Mono", "Liberation Mono", monospace`.
- Root 100 %; body 1.1875rem / 1.6 serif.
- Name (`h1`): serif, weight 700, `clamp(4.25rem, 11.5vw, 10.5rem)`, line-height 0.9, letter-spacing -0.03em.
- Opening sentence: serif, `clamp(1.375rem, 2.1vw, 1.875rem)`, line-height 1.3.
- Large statements (refusal; "Nineteen pounds, once."): serif, weight 400, `clamp(1.625rem, 3vw, 2.5rem)`, line-height 1.25, letter-spacing -0.01em.
- Rail labels and navigation: monospace, 0.875rem, letter-spacing 0.02em, no capitals transformation.
- Section headings are the rail labels (real `h2`), not large headings.
- Row titles (three things): serif 700, 1.375rem.
- Slip: monospace, 1.0625rem / 1.5; heading 0.9375rem; total weight 700. Numerals tabular.
- Measure: statement paragraphs max 38rem; large statements max 50rem.

## 4. Colour

| Role | Hex |
| --- | --- |
| Bench (page ground) | `#1c1a17` |
| Text on bench | `#ece5d8` |
| Muted text on bench (labels, footer, attribution) | `#b0a798` |
| Hairline on bench | `#3d3832` |
| Paper (both slips) | `#f2ecdf` |
| Ink on paper | `#1c1a17` |
| Muted ink on paper | `#5a5348` |
| Rule on paper | `#1c1a17` at 1px, dotted leaders `#8a8174` (non-text) |
| Brass (button fill, focus ring) | `#e2ab33` |
| Button text | `#1c1a17` |

Pairs in use, each intended to meet AA (implementer must verify by computation): text/bench; muted/bench; ink/paper; muted ink/paper; button text/brass; brass focus ring against bench (3:1 non-text) and a dark ring against paper.

Brass appears on the button and the focus ring only. Links other than the button are text-coloured and underlined.

## 5. Graphics

1. **The slip** (meaningful, real text, not an image). A block in paper colour. Lower edge pinked: even triangular teeth about 0.75rem wide and 0.4rem deep, made with CSS (mask, clip-path or a repeating gradient). No shadow beyond a very soft one to lift it from the bench; no tilt; no barcode, holes or faux print faults. Each line: time in a fixed column, description, a dotted leader (decorative, CSS), duration right-aligned. Double rule above the total.
2. **Hobnail mark** (decorative, `aria-hidden`). Inline SVG about 1.75rem: a nail head seen from above: a circle outline with a four-sided pyramid inside (a square rotated 45° with both diagonals drawn), in text colour, 1.5px strokes.

Nothing else. No icons on the three rows.

## 6. Motion inventory

None. Hover, focus and active are instant state changes (button darkens slightly on hover; moves 1px down on active). Reduced motion: identical, plus `scroll-behavior` left at auto.

## 7. Pacing

Loud: the opening (name and slip). Quiet: how it works, three things. Loud: the refusal, by size alone. Quiet: the quote, the price detail. A second, smaller paper moment: the download slip. Quiet close: makers, footer. The page ends without a second request.

## 8. Signature moment as an acceptance test

- **At 1440×900** the first view shows: a cream paper slip touching the top edge of the window at the right, with "A Tuesday, for example", all four stint lines and "Total 5 h 00" fully visible; the name "Hobnail" as the largest text, to its left; the sentence; exactly one brass element, the button; and no other coloured element.
- **At 390×844** the first view shows: the name, the full sentence, the brass button at full width, and below it the top of the paper slip with its heading and at least the first two stint lines.

## 9. Fixed and open decisions

**Fixed** (implementer and refiner may not change):

- F1 The slip is real text on paper colour, hangs from the top edge at ≥ 900 px, and its total is inside the 1440×900 first view.
- F2 Brass is used for the button and focus ring only.
- F3 Two type voices only: serif for the makers, monospace for the machine and labels.
- F4 Sections are label rail + statement rows; the three things are rows, not boxes.
- F5 Paper appears exactly twice: the Tuesday slip and the download slip.
- F6 No motion.
- F7 The refusal paragraph is the largest text after the name.
- F8 Dark bench ground throughout.

**Open:** exact spacing values; rule weights; how the pinked edge is drawn; nav wrapping on phones; leader style; whether the mark sits beside or above the navigation on phones; hover treatment of text links; exact slip width (24–28rem).

## 10. Content mapping

| Content | Place |
| --- | --- |
| "Skip to content" | first link, visible on focus |
| Navigation labels | header, monospace |
| "Hobnail" | `h1`, opening |
| "A work timer with one button…" | opening, under the name |
| "Download Hobnail" | opening, the one button → `#download` |
| "A Tuesday, for example" + five lines | the slip, opening (**moved up** from after the How it works paragraphs) |
| "How it works" + two paragraphs | row 2, `#how` |
| "Three things it does" + One/Two/Three items | row 3 |
| "What it won't do" + refusal paragraph | row 4, `#wont` |
| Quote + "Mara Oyelaran, bookbinder" | row 4, under the refusal |
| "Price" + two paragraphs | row 5, `#price` |
| "Get Hobnail", platforms line, "Version 2.3" | download slip, `#download` (between Price and The makers) |
| "The makers" + paragraph, "Write to us", address | row 7, `#makers` |
| Footer line | footer |

The rail labels "How it works", "What it won't do", "Price" and "The makers" are the same strings as the navigation labels and serve as the section headings.
