# Art direction: Hobnail — "The day, to scale" (B-r2, concept C1)

You are building one self-contained `index.html` from this file, the brief
and `content.json`. The stimulus contract (single file, no network, system
fonts, original CSS/inline SVG only, 390 px, 200 % text, keyboard, reduced
motion, AA contrast, readable without JS) applies in full. Where this file
and the contract disagree, the contract wins — and note the conflict.

Pixel figures below are arithmetic at a 16 px root, not measurements.
Verify by rendering.

## 1. Concept and intent

**Concept.** One ordinary Tuesday is printed to scale — each stint a block
of solid ink as tall as the time it took, the unrecorded hours between left
as bare paper — and that printed day is the page's only picture, so the
visitor sees exactly what Hobnail measures and that it has nothing to say
about the rest.

**Intent.** A visitor should understand, before scrolling, that Hobnail
turns a working day into four plain lines and a total, and does nothing
else. They should feel the small relief of seeing a day recorded without
being judged: the two hours between "Answer the email" and "Cut boards for
the Dutch order" are simply blank, and nobody asks about them. They should
remember a bookbinder's Tuesday that came to five hours, a price said once
in words — nineteen pounds — and two people at Two Kettles Workshop who
told them, levelly, what they will not be adding.

Consequences to hold on to while building:

- The page has **one picture** (the day) and **one coloured, rounded
  thing** (the button). Everything else is ink type on paper.
- The page must not do what the product refuses to do: nothing animates in,
  nothing is scored, labelled as good or bad, or repeated to persuade.

## 2. The day stack (the central graphic)

It is not a separate illustration. It **is** the five receipt lines from
`content.json`, under the heading "A Tuesday, for example", styled so that
vertical size equals time.

### 2.1 Scale

One custom property, `--min`, is the height of one minute.

- Viewports ≥ 900 px wide: `--min: 0.085rem`.
- Narrower: `--min: 0.075rem`.

The day runs 09:12 to 16:45 (453 minutes). Seven segments, in order:

| # | Segment | Minutes | Height | ≥ 900 px | < 900 px |
| --- | --- | --- | --- | --- | --- |
| 1 | Stint "09:12 Rebind the atlas 1 h 40" | 100 | `calc(100 * var(--min))` | 8.5rem (136 px) | 7.5rem (120 px) |
| 2 | Blank | 13 | `calc(13 * var(--min))` | 1.105rem (18 px) | 0.975rem (16 px) |
| 3 | Stint "11:05 Answer the email 0 h 25" | 25 | `calc(25 * var(--min))` | 2.125rem (34 px) | 1.875rem (30 px) |
| 4 | Blank | 120 | `calc(120 * var(--min))` | 10.2rem (163 px) | 9rem (144 px) |
| 5 | Stint "13:30 Cut boards for the Dutch order 2 h 10" | 130 | `calc(130 * var(--min))` | 11.05rem (177 px) | 9.75rem (156 px) |
| 6 | Blank | 20 | `calc(20 * var(--min))` | 1.7rem (27 px) | 1.5rem (24 px) |
| 7 | Stint "16:00 Invoices 0 h 45" | 45 | `calc(45 * var(--min))` | 3.825rem (61 px) | 3.375rem (54 px) |
| | Whole day | 453 | | 38.5rem (616 px) | 34rem (544 px) |

Blanks are produced by margins between the stint elements (no empty
elements, no text). Because everything is in `rem`, the stack scales with
text size.

### 2.2 Drawing

- **Stints**: rectangles of solid ink (`#16140F`), square corners, no
  border, no shadow, no gradient. Text inside is paper colour
  (`#F4F1EA`), mono, top-aligned with `0.4rem` top padding and `0.875rem`
  side padding. Three parts on one line where they fit: time at the left
  (fixed width about `5.5ch`), description (flexible), duration at the
  right (right-aligned, `white-space: nowrap`). Text content order within a
  line must read time → description → duration.
- Stint heights are set with **`min-height`**, never `height`, and nothing
  clips. If text needs more room (200 % text, narrow width) the block grows
  and that block is off scale; this is accepted. Below about 20rem of
  available block width you may let the description drop to its own line
  under the time and duration.
- **Blanks**: bare paper. No label, no tint, no hatch, no icon. Fixed.
- **Day rule**: a 2 px ink line down the left edge of the stack, running
  continuously from the top of the first stint to the bottom of the last,
  so the blanks read as time passing, not as page margin. Draw it as a
  left border or pseudo-element on the list. Decorative (CSS only, nothing
  for assistive technology). Stints are flush against it.
- **Total**: after the last stint, `1rem` of space, then a double rule
  (`border-top: 4px double #16140F`) across the full stack width, then
  "Total" at the left and "5 h 00" at the right on paper, mono, bold. It is
  the fifth line of the same group, not a block.
- **No** axis, hour ticks, grid lines, legend, percentages, colour coding,
  hover states or tooltips. It is a printed record, not a chart. Fixed.

### 2.3 Semantics

A `section` with an `h2` "A Tuesday, for example" and an ordered list (or a
table) of five items; each of the first four items has three child
elements (time, description, duration), the fifth has two ("Total",
"5 h 00"). All real text; no `role="img"` is needed because nothing is
conveyed by the graphic that the durations do not already state in text.

## 3. Layout

### 3.1 Desktop, 1440 × 900 — the first view as a picture

Paper-coloured page. Content area 1296 px wide (72 px side margins), a
12-column grid with 24 px gutters. Above 1440 px keep the content area at a
maximum of 81rem, centred.

- **Top strip** (about 32–76 px from the top): the four navigation links in
  a row, left-aligned at column 1, sans, modest size, ink, underlined on
  hover/focus only. Nothing else in the strip; no logo, no button, no
  background, no bottom border.
- **Left, columns 1–6**: starting about 150 px from the top, the name
  "Hobnail" (the `h1`) very large and heavy; under it the description
  sentence "A work timer with one button and no opinions about your morning
  routine." in three or four lines of medium-large regular type; under that
  the button "Download Hobnail". The stack of these three ends around
  480–520 px from the top. **Everything below it in the left half is empty
  paper** to the bottom of the view. Do not fill it.
- **Column 7**: empty.
- **Right, columns 8–12** (about 526 px wide): the heading "A Tuesday, for
  example" as a small label whose baseline sits just above the first
  stint; the first stint's top edge is level with the top of the "Hobnail"
  letters (about 150 px from the top). The whole day (616 px) and the Total
  line finish at roughly 830 px — inside the view, with paper beneath.

What the eye should get: a heavy word at upper left, and at the right a
tall column of four black blocks — tall, thin, gap, very tall, small — with
a long white interval in the middle.

### 3.2 Desktop — full-page sequence

All sections after the first view use the same two-track structure: a
**label track** (columns 1–4) holding the section's `h2` as a modest label,
and a **content track** (columns 6–12, text limited to its measure). This
is the receipt line's own structure (a short left field, then the entry).
No section has a background colour, box, border radius or shadow. Sections
are separated by space only, except where a rule is specified.

1. **First view** — as above. `main` starts at the `h1`.
2. **How it works** (`id="how"`). Top padding about 7rem. Label: "How it
   works". Content: "Press the button when you start something…" set as the
   lead paragraph (larger than body); then "At the end of the day Hobnail
   prints a receipt…" at body size. Then, after 3.5rem, an `h3` "Three
   things it does" (label style, in the content track) and the three items
   as a ruled list: each item is one row with a 1 px ink rule above it (and
   one below the last), three fields across — the counter ("One", "Two",
   "Three") in mono at the left in a field the same width as the receipt's
   time field region (about 6rem), the item title in bold sans (about
   14rem), the teaser in regular sans filling the rest. Row padding
   1.25rem top and bottom. No icons, no boxes, no numerals added.
3. **What it won't do** (`id="wont"`). **The barest stretch of the page.**
   Padding above and below equal to the long blank in the day:
   `calc(120 * var(--min))` (10.2rem), in addition to normal section
   spacing of 4rem. Label: "What it won't do". Content: the paragraph
   "Hobnail will not score your focus…" in the statement size (see §4),
   semibold, in columns 6–12, at a measure of about 30 characters per line;
   if that yields more than nine lines at 1440 px, widen to 34.
   **Nothing is drawn in this section.** Fixed.
4. **The customer** (no id, no heading). Directly after, 5rem lower, in the
   content track: the quotation "I stopped tracking my time…" as a
   `figure`/`blockquote` in lead-paragraph size, regular weight, upright
   (not italic), no ornamental quotation mark, no box; then "Mara Oyelaran,
   bookbinder" as `figcaption` in mono, small, secondary ink. A 1 px ink
   rule, 6rem wide, sits above the quotation at its left edge (decorative).
5. **Price** (`id="price"`). Top padding 7rem. The section opens with the
   same double rule as the Total line (`4px double`), spanning the content
   track only — the visual word for "what it comes to". Label: "Price".
   Content: "Nineteen pounds, once. No subscription…" as lead paragraph;
   "Try it for thirty days first…" at body size directly beneath, so price
   and trial terms are read together.
6. **Get Hobnail** (`id="download"`). Top padding 5rem. Label track: `h2`
   "Get Hobnail". Content: "For Mac, Windows and Linux…" at body size;
   "Version 2.3" in mono, small, secondary ink, beneath. No second button:
   the page has exactly one. Give the section `scroll-margin-top` so the
   heading is not flush with the top after the jump.
7. **The makers** (`id="makers"`). Top padding 5rem. Label: "The makers".
   Content: "Hobnail is made by Two Kettles Workshop…" at body size; then
   "Write to us" as a small bold label and "hello@example.com" in mono as a
   `mailto:` link, ink, underlined.
8. **Footer**. 6rem below, a 1 px ink rule across the content area, then
   the notice "© 2026 Two Kettles Workshop. Hobnail is a fictional product
   made for a design study." small, secondary ink, 2rem of padding above
   and 3rem below. The page ends there.

Each `id` target gets `scroll-margin-top: 1.5rem`.

### 3.3 Mobile, 390 × 844 — recomposed, not stacked

Side margins 16 px. `--min: 0.075rem`.

First view, top to bottom:

- Navigation: the four links in one row if they fit at 0.875rem with 12 px
  gaps, otherwise wrapping to two rows; each link at least 44 px tall. Left
  aligned.
- "Hobnail" (`h1`), heavy, about 3.25rem.
- The description sentence, about 1.25rem, four lines.
- The button, left-aligned, not full width, at least 48 px tall.
- "A Tuesday, for example" label.
- **The day stack changes shape here**: its left edge (with the day rule)
  stays on the 16 px margin, but the blocks **run off the right edge of the
  screen** (no right margin; `margin-right: -16px` or equivalent, with no
  horizontal page scroll). Text inside keeps 16 px of right padding so the
  duration is not at the glass edge. The stack is now the spine of the
  page rather than a column beside the text.
- By arithmetic the stack begins about 390 px down: the first stint
  (120 px), the 16 px blank, the second stint (30 px) and the long blank
  (144 px) fall inside the first view, and the third stint is cut by the
  bottom of the screen — showing that the day continues. Keep the header
  material compact enough that this is true.

Below the first view on mobile:

- The label track goes above the content track (label, then 0.75rem, then
  content); labels keep their style.
- "Three things it does": each item keeps its top rule; the counter sits on
  its own line in mono, the title beneath in bold, the teaser beneath that.
- "What it won't do": keep the `calc(120 * var(--min))` padding (9rem)
  above and below. Statement size drops per the clamp.
- Price keeps its double rule, full content width.
- No element becomes a box or gains a background at this width.

Intermediate widths: switch from the mobile arrangement to the two-column
first view at about 900 px. Between 900 and 1200 px the left block may take
columns 1–6 and the stack columns 8–12 as specified; if the description
needs more than five lines, reduce its size before narrowing the stack.

## 4. Type

System fonts only.

- **Sans** (everything the makers say):
  `system-ui, -apple-system, "Segoe UI", "Helvetica Neue", Arial, "Liberation Sans", sans-serif`
- **Mono** (everything the product prints or stamps: receipt lines, Total,
  counters One/Two/Three, "Version 2.3", the customer attribution, the
  e-mail address):
  `ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, "Liberation Mono", "DejaVu Sans Mono", monospace`

The design must hold with the last-named fallbacks; do not depend on a
weight finer than 400 or heavier than 800 being available.

| Role | Family | Size | Weight | Line-height | Letter-spacing | Measure |
| --- | --- | --- | --- | --- | --- | --- |
| Name (`h1`) | sans | `clamp(3.25rem, 7vw, 6.25rem)` | 800 | 0.95 | -0.03em | — |
| Description sentence | sans | `clamp(1.25rem, 2.1vw, 1.875rem)` | 400 | 1.3 | -0.005em | about 34 characters per line at desktop |
| Statement (refusal paragraph) | sans | `clamp(1.5rem, 2.6vw, 2.25rem)` | 600 | 1.25 | -0.01em | 30–34 characters |
| Lead paragraph (first "How" paragraph, quotation, price) | sans | `clamp(1.1875rem, 1.5vw, 1.4375rem)` | 400 | 1.45 | 0 | ≤ 46 characters |
| Body | sans | 1.0625rem | 400 | 1.6 | 0 | ≤ 62 characters |
| Section label (`h2`, and `h3` "Three things it does", "Write to us") | sans | 1rem | 700 | 1.3 | 0 | — |
| Item title | sans | 1.0625rem | 700 | 1.4 | 0 | — |
| Receipt lines | mono | 0.9375rem (0.875rem below 900 px) | 400 | 1.3 | 0 | — |
| Total | mono | 1.0625rem | 700 | 1.3 | 0 | — |
| Counter, version, attribution, e-mail | mono | 0.875rem | 400 | 1.4 | 0.02em | — |
| Navigation | sans | 0.9375rem (0.875rem at 390 px) | 500 | 1 | 0 | — |
| Footer notice | sans | 0.875rem | 400 | 1.5 | 0 | ≤ 62 characters |

Rules: sentence case everywhere as supplied — no forced capitals, no
letter-spaced capitals. No italics. Hierarchy comes from size, weight and
position; grey is used only for the three "quiet" items named in §5. Use
`font-variant-numeric: tabular-nums` in mono contexts. Largest/body ratio
is about 5.9 at 1440 px (medium contrast, at the top of the band).

## 5. Colour

| Name | Hex | Role |
| --- | --- | --- |
| Paper | `#F4F1EA` | Page background; text on ink; text on the button |
| Ink | `#16140F` | All text, stints, rules, focus ring |
| Quiet ink | `#55504A` | Only: "Version 2.3", "Mara Oyelaran, bookbinder", footer notice |
| Oxide | `#B3391B` | Only: the button background |
| Oxide pressed | `#8F2C14` | Button background on hover/active |

Text/background pairs in use, each **intended** to meet WCAG 2.2 AA; the
implementer must verify every one by computation and adjust the darker
value if any fails:

| Text | Background | Use | Estimated ratio |
| --- | --- | --- | --- |
| Ink `#16140F` | Paper `#F4F1EA` | all body, headings, links | about 16:1 |
| Paper `#F4F1EA` | Ink `#16140F` | receipt lines inside stints | about 16:1 |
| Quiet ink `#55504A` | Paper `#F4F1EA` | quiet items | about 7:1 |
| Paper `#F4F1EA` | Oxide `#B3391B` | button label | about 5.3:1 |
| Paper `#F4F1EA` | Oxide pressed `#8F2C14` | button label, hover | higher than 5.3:1 |

Where the accent is spent and withheld: oxide appears on **one element on
the whole page** — the button — because the product has one button. Links
are ink with an underline, never oxide. No tints, gradients or coloured
section grounds. The darkest masses on the page are the four stints and
nothing else. The choice of an iron-oxide red rather than another hue is my
judgment (warm against the paper, clearly distinct from the ink, not a
signal red); it is not derived from the brief.

## 6. Graphics

| Graphic | How to draw | Meaningful or decorative |
| --- | --- | --- |
| Day stack | §2: CSS on real list/table markup; no SVG needed | Meaningful, but carried entirely by its own text; no extra label |
| Day rule | 2 px ink left border / pseudo-element along the stack | Decorative; CSS only |
| Double rules (Total, Price) | `border-top: 4px double` in ink | Decorative; CSS only |
| Single rules (item list, quotation mark-off, footer) | 1 px ink borders | Decorative; CSS only |
| Button | A pill: `border-radius: 999px`, oxide ground, paper label in sans 1.0625rem weight 600, padding about 0.8rem 1.5rem, min-height 3rem. The only rounded shape on the page | It is the control itself |

There are no other graphics: no icons, no logo mark, no illustration, no
texture, no torn or perforated edges, no drop shadows. If you find yourself
adding inline SVG, stop — nothing in this design needs it.

## 7. Motion inventory

| Motion | Communicates | Duration / easing | Reduced-motion substitute |
| --- | --- | --- | --- |
| Button hover/focus: ground changes oxide → oxide pressed | It is pressable | 120 ms, ease-out | Instant change |
| Button active: moves down 1 px | It has been pressed | 80 ms, ease-out | No movement; colour change only |
| Link hover/focus: underline appears or thickens to 2 px | It is a link | none (instant) | Same |

Nothing else moves. No entrance or scroll-linked animation, no smooth
scrolling, no animated drawing of the stack. The product does not perform;
the page does not either. No JavaScript is required and none is
recommended.

Focus: every link and the button show a 3 px ink outline with a 3 px
offset on `:focus-visible`. The skip link "Skip to content" is the first
focusable element, visually hidden until focused, then shown at top left as
ink text on paper with the same outline; it targets `main`.

## 8. Pacing

- **Loud** once: the first view, by mass of ink (the stack) and one heavy
  word.
- **Plain and explanatory**: "How it works" and the ruled three-item list —
  moderate density, the most text per screen.
- **Bare**: "What it won't do". The largest running type after the name,
  the most empty paper, and no drawing. The emphasis here is space, not
  ink.
- **Descending**: quotation, price, download, makers — each shorter and
  plainer than the last, same two tracks, no new devices apart from the
  price's double rule.
- **End**: one hairline and one small line of text. No closing flourish,
  no repeated ask.

## 9. Signature moment as an acceptance test

Checkable from screenshots:

- **At 1440 × 900** the first view shows, in the right-hand five columns,
  four solid near-black rectangles stacked vertically with visibly unequal
  heights in the order tall, short, tallest, medium-short, separated by
  three unlabelled paper-coloured gaps of which the middle one is by far
  the longest (roughly as tall as the tallest rectangle), followed by a
  double rule and the line "Total … 5 h 00", all fully inside the view. To
  the left, the word "Hobnail", the description sentence and one
  red-oxide pill button are inside the view, and the lower-left third of
  the view is empty. The first rectangle's top edge is within about 16 px
  of the top of the letters of "Hobnail".
- **At 390 × 844** the first view shows "Hobnail", the description
  sentence, the pill button, the label "A Tuesday, for example", the first
  two black rectangles complete, and at least part of the long gap that
  follows the second; the rectangles touch the right edge of the screen and
  there is no horizontal page scroll.
- **Proportion check (either width, 100 % text)**: the rendered heights of
  the four rectangles are in the ratio 100 : 25 : 130 : 45 within ± 10 %,
  and the three gaps in the ratio 13 : 120 : 20 within ± 15 %.
- **Whole page**: exactly one element has a red-oxide background and
  exactly one element has rounded corners, and it is the same element.

## 10. Decisions

### Fixed (implementer and refiner may not change)

1. The day stack is the receipt content itself, to scale, with the minute
   values in §2.1; blanks are unlabelled bare paper; no axis, ticks,
   legend, colour coding or interactivity.
2. The stack is in the first view at both 1440 × 900 and 390 × 844.
3. One accent colour on one element (the button); one rounded shape (the
   same element); exactly one element with `data-cta="primary"`, linking
   to `#download`.
4. No imagery other than §6. Nothing drawn in "What it won't do".
5. No section backgrounds, boxes, shadows or radii.
6. No motion beyond §7.
7. Two type voices with the division of labour in §4 (sans = what the
   makers say; mono = what the product prints).
8. Sentence case as supplied; no italics; no added readable copy.
9. The content order in §11.
10. The lower left of the desktop first view stays empty.
11. On mobile the stack runs to the right screen edge.

### Open (implementer decides)

- Exact margins, gutters and paddings within ± 25 % of the figures given,
  and the exact breakpoint (800–960 px).
- List versus table markup for the receipt; `ol` versus `ul` for the three
  items (they must be a group under their heading).
- Whether the navigation fits one row at 390 px.
- Fine values of `--min` between 0.08 and 0.09rem (desktop) and 0.07 and
  0.08rem (mobile), provided the acceptance tests in §9 hold.
- How receipt-line text recomposes inside a block when it does not fit on
  one line.
- The exact quiet-ink and oxide values, if computation shows a contrast
  failure — darken, do not lighten.
- Behaviour above 1440 px within the 81rem maximum.

## 11. Content mapping

DOM order, top to bottom. Every string from `content.json` `texts` appears
once unless noted, unchanged.

| # | Location | Strings |
| --- | --- | --- |
| 0 | First focusable element | "Skip to content" |
| 1 | `header` › `nav` (labelled navigation) | "How it works" → `#how`; "What it won’t do" → `#wont`; "Price" → `#price`; "The makers" → `#makers` |
| 2 | `main`, opening block | `h1` "Hobnail"; "A work timer with one button and no opinions about your morning routine."; link styled as the button, `data-cta="primary"`, `href="#download"`: "Download Hobnail" |
| 3 | Section, the day stack | `h2` "A Tuesday, for example"; "09:12 Rebind the atlas 1 h 40"; "11:05 Answer the email 0 h 25"; "13:30 Cut boards for the Dutch order 2 h 10"; "16:00 Invoices 0 h 45"; "Total 5 h 00" |
| 4 | Section `id="how"` | `h2` "How it works"; "Press the button when you start something…"; "At the end of the day Hobnail prints a receipt…"; `h3` "Three things it does"; item `does-1`: "One" / "One thing at a time" / "Starting a new stint ends the last one…"; item `does-2`: "Two" / "The daily receipt" / "A plain list you can read in ten seconds…"; item `does-3`: "Three" / "It stays on your machine" / "No account, no sync, no cloud…" |
| 5 | Section `id="wont"` | `h2` "What it won’t do"; "Hobnail will not score your focus…" |
| 6 | `figure` after it | "I stopped tracking my time to feel productive…"; "Mara Oyelaran, bookbinder" |
| 7 | Section `id="price"` | `h2` "Price"; "Nineteen pounds, once…"; "Try it for thirty days first…" |
| 8 | Section `id="download"` | `h2` "Get Hobnail"; "For Mac, Windows and Linux…"; "Version 2.3" |
| 9 | Section `id="makers"` | `h2` "The makers"; "Hobnail is made by Two Kettles Workshop…"; "Write to us"; "hello@example.com" (`mailto:`) |
| 10 | `footer` | "© 2026 Two Kettles Workshop. Hobnail is a fictional product made for a design study." |

Notes:

- The four navigation labels each appear twice (link and section heading);
  that is the same string serving as destination name, not added copy.
- **Order change** (the only one): "A Tuesday, for example" and its five
  lines come before the two "How it works" paragraphs rather than after
  them. Reason: the concept needs the day in the opening view, and the
  sentence "At the end of the day Hobnail prints a receipt…" then describes
  something the visitor has already seen. Record this in `variant.json` if
  one is written.
- `<title>` is "Hobnail". `lang="en-GB"` (pounds, British spelling in the
  copy; my judgment).
- The day stack sits outside `#how`. If a later reviewer finds that
  visitors who follow "How it works" miss the example, the remedy is to
  move the `id="how"` anchor up to the stack's section, not to duplicate
  the stack.

## 12. Known weaknesses handed on

- Not rendered. The first-view arithmetic (§3.1, §3.3) leaves about 70 px
  of slack at 1440 × 900 and very little at 390 × 844; a taller navigation
  or a five-line description breaks the mobile acceptance test.
- At 200 % text the 25-minute and 45-minute blocks will probably exceed
  their scale on narrow screens. Accepted; do not fix by clipping or
  shrinking text.
- The stack may be read as a chart. The prohibitions in §2.2 are the only
  defence.
- One button, at the top only: a visitor who decides at the price has to
  go back up or use the browser. This follows from the fixed decision to
  spend the accent once and is the first thing to reconsider if usability
  evidence goes against it.
- The typeface is whatever the system supplies; on a machine with only the
  Liberation/DejaVu families the heavy name will be plainer than intended.
