# Art direction: Hobnail — "Tuesday to scale" (B-r1, concept C2)

You build from this file, `brief.md` and `content.json` only. Where this
file is silent, choose the plainer option. Section 9 lists what you may
not change.

## 1. Concept and intent

**Concept.** A working day is a few measured lengths with gaps between
them, so the page draws the example Tuesday to scale, four stints as solid
ink and the unworked hours as bare paper, and sets everything else as
plain notes beside that one measurement.

**Intent.** A visitor should understand that Hobnail is one button that
turns a working day into a short, plain receipt, and nothing more. They
should feel the relief of a tool that asks for no attention: no streaks,
no scores, no “Hey”. They should trust it because everything on the page
is a checkable particular: a Tuesday of four stints adding up to 5 h 00,
nineteen pounds once, two people, six years, one file in a folder they
choose. They should remember the Tuesday itself: an atlas rebound, boards
cut for the Dutch order, and the hours between left alone.

Three consequences run through every decision below:

- **One drawing.** The day track is the only graphic on the page.
- **One button.** The download control is the only accent-coloured and
  the only filled, button-shaped thing on the page.
- **Blank means left alone.** Empty paper is used on purpose: in the
  track's gaps, under the left half of the first view, and around the
  refusal paragraph. Do not fill it.

## 2. Layout per viewport

### 2.1 Grid

- Desktop (viewport ≥ 860 px): content width `min(1200px, 100vw - 2 * margin)`,
  margin `clamp(32px, 8.33vw, 120px)`, 12 columns, 24 px gutter.
- Phone (< 860 px): one column, 16 px side margins.
- No element has rounded corners or a shadow. No section sits in a box or
  on a tinted panel. The whole page is one paper ground.

### 2.2 Desktop first view, 1440 × 900, as a picture

A sheet of warm paper. Across the top, a 64 px strip holding four small
underlined text links, left-aligned from column 1, and nothing else; no
logo, no rule beneath.

Below it the view splits in two.

**Left, columns 1–6.** Top-aligned with the top of the track opposite:
the name "Hobnail" in a heavy serif about 104 px high; 24 px beneath it
the opening line in the same serif at 32 px, wrapping to about three
lines within roughly 22 em; 40 px beneath that the one button,
oxide red, square-cornered, sized to its label. Under the button the left
half is empty paper to the bottom of the view, roughly 300 px of it.
Leave it empty.

**Right, columns 8–12** (column 7 is empty). A small heading "A Tuesday,
for example". Under it, a vertical track exactly 600 px tall representing
09:00 at the top to 17:00 at the bottom (1.25 px per minute). The track is
a thin vertical line with nine short hour ticks on its left side. On the
line sit four solid blue-black bars, 20 px wide, of visibly different
lengths (125, 31.25, 162.5 and 56.25 px), separated by paper. The long
blank between the second and third bar (150 px) is the most noticeable
thing after the bars. To the right of each bar, starting level with the
bar's top edge, is that stint's receipt line: time in monospace, the
description in serif, the duration in monospace flush right at the column
edge. Under the track, a 2 px ink rule across the text part of the column,
then "Total" at left and "5 h 00" flush right, in bold monospace, larger
than the lines above.

Vertical budget: 64 strip + 48 space + ~28 heading + 16 + 600 track + 16
+ 2 rule + ~40 total ≈ 814 px. All of it must be visible at 900 px high
without scrolling.

### 2.3 Full-page sequence (desktop)

After the first view every section uses two zones: the heading (`h2`) in
columns 1–3, top-aligned with the first line of the text; the text in
columns 5–11 with a maximum measure of 34 rem. Space between sections
96 px unless stated.

1. **First view** (above). Contains the `h1`, the opening line, the
   primary action, "A Tuesday, for example" and the five receipt lines.
2. **How it works** (`id="how"`). Heading in the margin; the two
   paragraphs at 1.25 rem. No emphasis on "That is the whole product."
   It is funnier unmarked.
3. **Three things it does.** Heading in the margin. In the text zone, a
   list of three rows separated by 1 px hairlines (one above the first
   row, one below the last). Each row is a three-part line that echoes a
   receipt line: the label ("One") in monospace muted at the left in a
   fixed 5 rem column; the title as an `h3` in bold serif 1.375 rem; the
   teaser beneath the title at body size. No icons, no boxes, not three
   columns.
4. **What it won't do** (`id="wont"`). The page's one large, slow moment.
   160 px of empty paper above and below. Heading in the margin as usual.
   The paragraph spans columns 3–11 in serif at up to 2.75 rem, regular
   weight, ink on paper, no rule, no band, no graphic. Its loudness is
   size and space only.
5. **Quotation.** No heading. In the text zone: the quotation as a
   `blockquote` in italic serif 1.5 rem; attribution beneath in monospace
   0.875 rem, muted. No quotation-mark ornament, no box.
6. **Price** (`id="price"`). A 2 px ink rule across columns 1–11 above
   the section, the same weight as the receipt's total rule; this is the
   only heavy rule outside the receipt. Heading in the margin. First
   paragraph ("Nineteen pounds, once. …") at 1.5 rem; the trial paragraph
   at body size beneath.
7. **Get Hobnail** (`id="download"`). Heading "Get Hobnail" in the margin.
   Platforms sentence at body size; "Version 2.3" beneath in monospace
   0.875 rem, muted. **No second button here** (see 9).
8. **The makers** (`id="makers"`). Heading in the margin. The makers
   paragraph at body size. Then "Write to us" as a small bold serif label
   (an `h3`) and the address in monospace as a `mailto:` link.
9. **Footer.** 96 px above. One muted line at 0.875 rem, left-aligned at
   column 1. The page ends there; no closing repeat of the ask, no
   ornament.

### 2.4 Phone first view, 390 × 844, recomposed

The track is not shrunk and stacked; it is **turned through ninety
degrees and run from one edge of the screen to the other**.

Top to bottom:

- The four links on one line at 0.875 rem (they may wrap to two lines;
  they are never hidden behind a control). About 44 px.
- "Hobnail" at about 3.25 rem, left-aligned.
- The opening line at 1.375 rem, about three or four lines.
- The button, full content width (358 px), at least 52 px high.
- The heading "A Tuesday, for example".
- **The strip**: a horizontal band 40 px high running the full 390 px,
  ignoring the side margins. 09:00 is the left edge of the screen and
  17:00 the right edge. A 1 px line along its bottom with nine hour ticks
  hanging beneath it; four ink bars standing on the line at left offsets
  2.5 %, 26.0417 %, 56.25 %, 87.5 % and widths 20.8333 %, 5.2083 %,
  27.0833 %, 9.375 % of the strip. The wide blank in the middle is lunch.
- The five receipt lines as rows inside the normal margins: time,
  description, duration; then the 2 px rule and the total.

The name, the opening line, the button, the whole strip and at least the
first three receipt lines must be visible at 844 px high without
scrolling.

Below, every section is heading-then-text in one column. Section spacing
64 px; the refusal paragraph keeps its privilege with 96 px above and
below and a size of about 1.5 rem. The price rule runs the content width.

### 2.5 Intermediate widths and enlarged text

- 860–1100 px: keep the split; left columns 1–6, right 7–12; the name
  scales down by its clamp.
- Use the phone composition whenever the viewport is under 860 px wide.
  At 200 % browser zoom on a desktop this is what the visitor gets, which
  is intended.
- If the desktop viewport is shorter than about 860 px, the track may
  scale down to no less than 0.9 px per minute (for example
  `--min: clamp(0.9px, calc((100vh - 300px) / 480), 1.25px)`).
- With enlarged text only (no zoom), a receipt line may become taller than
  its bar. The row then grows and pushes later rows down. Bars keep their
  true length; labels never overlap; nothing scrolls sideways.

## 3. Type

System fonts only. Two voices with fixed roles.

- **Serif — the makers speaking.**
  `Charter, "Bitstream Charter", "Iowan Old Style", "Sitka Text", Cambria, Georgia, serif`
- **Mono — anything Hobnail would print.**
  `ui-monospace, "SF Mono", "Cascadia Mono", "Segoe UI Mono", Menlo, Consolas, "Liberation Mono", monospace`
  with `font-variant-numeric: tabular-nums`.

Root size 100 % (do not set a px root). Body 1.125 rem.

| Role | Face | Size | Weight | Line-height | Other |
| --- | --- | --- | --- | --- | --- |
| Name (`h1`) | serif | `clamp(3.25rem, 7.2vw, 6.5rem)` | 700 | 0.95 | letter-spacing −0.02em |
| Opening line | serif | `clamp(1.375rem, 2.2vw, 2rem)` | 400 | 1.25 | max-width 22em |
| Refusal paragraph | serif | `clamp(1.5rem, 3.1vw, 2.75rem)` | 400 | 1.22 | letter-spacing −0.005em; max-width 26em |
| Price first paragraph, quotation | serif | 1.5 rem (1.25 rem on phone) | 400; quotation italic | 1.35 | max-width 34rem |
| How-it-works paragraphs | serif | 1.25 rem (1.125 rem on phone) | 400 | 1.5 | max-width 34rem |
| Body | serif | 1.125 rem | 400 | 1.55 | max-width 34rem |
| Section heading (`h2`) | serif | 1.125 rem | 700 | 1.3 | sentence case as given; not uppercase, not letter-spaced |
| Item title, "Write to us" (`h3`) | serif | 1.375 rem / 1.125 rem | 700 | 1.25 | |
| Receipt time and duration | mono | 1 rem | 400 | 1.5 | tabular |
| Receipt description | serif | 1.125 rem | 400 | 1.4 | |
| Total | mono | 1.5 rem | 700 | 1.2 | tabular |
| Labels One/Two/Three, attribution, version, address | mono | 0.875 rem | 400 | 1.5 | muted, except the address (ink, underlined) |
| Navigation links | serif | 1 rem (0.875 rem on phone) | 400 | 1.4 | underlined, 1 px, offset 0.2em |
| Button label | serif | 1.125 rem | 700 | 1 | padding 1rem 1.75rem |
| Footer | serif | 0.875 rem | 400 | 1.5 | muted |

Largest to body is about 5.8 : 1. Hierarchy comes from size, face and
position. Do not use grey to demote primary content, do not use bold or
italic inside any paragraph, and do not use uppercase anywhere.

## 4. Colour

| Token | Hex | Role |
| --- | --- | --- |
| paper | `#F1EEE6` | the only background |
| ink | `#1B1D1F` | text, bars, heavy rules, focus outline |
| ink-muted | `#5A5F63` | labels, attribution, version, footer |
| line | `#8A857A` | track line and ticks (graphic, not text) |
| hairline | `#C9C4B8` | 1 px separators in "Three things it does" (decorative) |
| accent | `#B3361B` | the button's fill, and nothing else |
| accent-pressed | `#8F2A14` | the button's hover and active fill |

Text and background pairs in use, each intended to meet WCAG 2.2 AA; my
computed ratios are given, and **you must verify them by computation**:

- ink on paper — 14.58 : 1
- ink-muted on paper — 5.57 : 1
- paper on accent (button label) — 5.23 : 1
- paper on accent-pressed — 7.22 : 1
- line on paper — 3.17 : 1 (graphic)

Focus: `outline: 3px solid` ink with `outline-offset: 3px` on every
focusable element, including the button. Links are ink, underlined, and
on hover the underline thickens to 2 px; they never take the accent.
There is no dark mode variant and no gradient.

## 5. Graphics

There is one graphic, in two orientations. It contains no text. It adds
no information that the receipt lines do not state, so mark every part of
it `aria-hidden="true"`; the five receipt lines are its text alternative
and must remain real text in the document.

Data, in minutes from 09:00 (total span 480):

| Segment | Start | Length (min) | Desktop px at 1.25 | Phone left % | Phone width % |
| --- | --- | --- | --- | --- | --- |
| blank | 0 | 12 | 15 | | |
| stint 09:12 | 12 | 100 | 125 | 2.5 | 20.8333 |
| blank | 112 | 13 | 16.25 | | |
| stint 11:05 | 125 | 25 | 31.25 | 26.0417 | 5.2083 |
| blank | 150 | 120 | 150 | | |
| stint 13:30 | 270 | 130 | 162.5 | 56.25 | 27.0833 |
| blank | 400 | 20 | 25 | | |
| stint 16:00 | 420 | 45 | 56.25 | 87.5 | 9.375 |
| blank | 465 | 15 | 18.75 | | |

**Desktop, vertical.** A 1 px line in `line` colour, 600 px tall. Nine
ticks, 8 px long, 1 px thick, on its left at every 75 px (the hours 09 to
17), top and bottom ticks included. Bars: 20 px wide, `ink`, square
corners, their left edge on the line, extending to the right. 16 px gap
between bar and its receipt line. Suggested construction: the five lines
are a list; each stint row has a top margin equal to the blank before it
and a `min-height` equal to its length, both as `calc(var(--min) * n)`;
the bar is an `aria-hidden` child with a fixed height of its length. Any
construction is acceptable that keeps lengths true at default text size
and avoids overlap at enlarged text.

**Phone, horizontal.** The strip in 2.4: 40 px bars on a 1 px base line
with nine 6 px ticks beneath at 12.5 % intervals. It may be a separate
`aria-hidden` element shown only under 860 px, with the vertical bars
hidden there.

No other imagery: no logo mark, no nail, no boot, no kettle, no icons, no
product mock-up, no texture, no torn or perforated edges, no paper grain.

## 6. Motion inventory

None. The day shown is finished and the copy refuses to ask for
attention; nothing on the page moves, fades or reveals on load or on
scroll.

- Hover and focus changes are instant (no `transition`).
- In-page navigation jumps; do not set `scroll-behavior: smooth`.
- Reduced-motion substitute: identical, since there is nothing to remove.
  Still include a `prefers-reduced-motion: reduce` rule that sets
  `animation: none; transition: none` as a guard.

No JavaScript is needed or expected.

## 7. Pacing

- **Exact and full**: the first view. Dense on the right, deliberately
  empty lower left.
- **Quiet**: How it works; Three things it does. Small headings, steady
  reading.
- **Large and slow**: What it won't do. The biggest sentences, the most
  blank paper, no other device.
- **A voice from outside**: the quotation, italic, brief.
- **Settled**: Price, under the one heavy rule, as a total.
- **Trailing off**: Get Hobnail, the makers, an address, one muted line.
  The page ends without a flourish or a repeated ask.

## 8. Signature moment as an acceptance test

Checkable from screenshots.

**At 1440 × 900 the first view shows**, without scrolling:

1. on the right, one vertical track with exactly four solid dark bars and
   paper between them, the third bar the longest, the second the shortest,
   and the blank between the second and third bars longer than the second
   and fourth bars together;
2. each bar's top edge level with the first line of its receipt line, and
   bar lengths in the ratio 100 : 25 : 130 : 45 within 2 px;
3. "Total" and "5 h 00" under a heavy rule beneath the track;
4. on the left, "Hobnail", the opening line and one oxide-red button
   labelled "Download Hobnail";
5. no other filled rectangle of text-bearing size, no other accent-coloured
   pixel, no box, card, shadow, icon or picture.

**At 390 × 844 the first view shows**, without scrolling and with no
horizontal page scroll:

1. the four navigation links as visible text;
2. "Hobnail", the opening line and the full-width red button;
3. a horizontal strip touching both edges of the screen with the same four
   bars in the same order and proportions, the widest blank in the middle;
4. at least the first three receipt lines beneath it.

**On the whole page**: searching the rendered page for the accent colour
finds the one button only.

## 9. Fixed and open decisions

### Fixed (implementer and refiner may not change)

- The concept sentence, and the three consequences in section 1.
- Split first view on desktop with the track on the right; horizontal
  edge-to-edge strip on phone.
- True scale: bar lengths and positions from the table in section 5.
- The track is the only graphic. No text inside it.
- Accent on the one button only. One instance of "Download Hobnail", with
  `data-cta="primary"`, `href="#download"`, in the first view. No second
  button-shaped control anywhere.
- Serif for the makers, mono for what Hobnail prints; no third face; no
  uppercase; no emphasis inside paragraphs.
- One paper ground for the whole page; no dark band, panel, box, radius,
  shadow or gradient.
- The refusal paragraph is the largest sentence text and has the most
  surrounding space; it gets no other treatment.
- No motion. No JavaScript-dependent reading or navigation.
- Navigation is four always-visible text links in the fixed order; not
  sticky, not collapsed.
- Content order in section 10. Every string verbatim; no added readable
  copy.
- The stimulus contract in full: one self-contained `index.html`, no
  network requests, one `h1`, `header` / `nav` / `main` / `footer`, skip
  link, `lang`, `<title>`, 390 px, 200 % text, keyboard with visible
  focus, reduced motion, AA contrast, nothing that names a variant or
  level.

### Open (implementer decides)

- Exact spacing values within about ±25 % of those given, provided both
  first-view tests pass.
- How the track is constructed (grid rows, absolute positioning, inline
  SVG), and whether the track scales with viewport height.
- The breakpoint, within 800–900 px.
- Whether receipt descriptions drop onto their own line on phone at
  enlarged text.
- List element choices (`ol` or `ul`), heading placement mechanics, and
  the precise clamp midpoints.
- The `<title>` text, using only words from `content.json`.
- Skip-link appearance (visible on focus, ink on paper, same outline).

## 10. Content mapping

One order change: "A Tuesday, for example" and the five receipt lines
move ahead of "How it works". Record it in whatever variant metadata the
pipeline keeps. Everything else follows `content.json` order.

| Order | Content | Where |
| --- | --- | --- |
| 0 | "Skip to content" | first focusable element; targets `main` |
| 1 | Navigation labels ×4 | `header` > `nav`, links to `#how`, `#wont`, `#price`, `#makers` |
| 2 | "Hobnail" | `h1`, first view left |
| 3 | Opening line | paragraph under the `h1` |
| 4 | "Download Hobnail" | the one button, under the opening line |
| 5 | "A Tuesday, for example" | `h2`, first view right (phone: above the strip) |
| 6 | Five receipt lines | list beside/below the track; each line as time, description, duration in separate elements in that reading order; "Total" then "5 h 00" |
| 7 | "How it works" + two paragraphs | section `id="how"` |
| 8 | "Three things it does"; One/Two/Three with titles and teasers | section; one list of three rows, in order |
| 9 | "What it won’t do" + refusal paragraph | section `id="wont"` |
| 10 | Quotation; "Mara Oyelaran, bookbinder" | `blockquote` and attribution |
| 11 | "Price" + price paragraph + trial paragraph | section `id="price"` |
| 12 | "Get Hobnail"; platforms sentence; "Version 2.3" | section `id="download"` |
| 13 | "The makers" + makers paragraph; "Write to us"; "hello@example.com" | section `id="makers"` |
| 14 | Copyright and fictional-product line | `footer` |

The navigation labels "How it works", "What it won’t do", "Price" and
"The makers" each appear twice, as a link and as that section's heading.
That is repetition of fixed strings, not added copy.

## 11. Known tensions (for whoever evaluates, not to be solved by the build)

- A visitor who follows the button lands on "Get Hobnail", which has no
  control of its own, because the fixed content has one primary action and
  it points at this section. This is a property of the brief.
- Whether a stranger reads the four bars as a day is a judgment. If the
  first render does not make it obvious, the remedy is adjacency and
  proportion (bars touching their lines, true lengths), never motion,
  colour coding or added labels.
