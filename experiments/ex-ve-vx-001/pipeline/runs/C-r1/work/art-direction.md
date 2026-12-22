# Art direction — Hobnail, "Tuesday to scale"

## 1. Concept and intent

**Concept:** Hobnail only records what happened, so the page draws one ordinary Tuesday at its true length — four solid stints on a measured line, the gaps left blank — and prints the receipt directly beneath the day it came from.

**Intent:** A visitor should understand that Hobnail does one thing: it writes down, in order, the stints of work in an ordinary day and adds them up. They should feel the relief of a tool that records and never comments — the gaps in the Tuesday are simply left blank — and should remember one picture: a working day laid out at its true length with four pieces of work on it, and one button. The refusals should land as flat statements from two people who price it at nineteen pounds, once.

## 2. Layout per viewport

Content container: max 75rem, side padding 1.5rem (390) to 3rem (desktop).

### Desktop 1440×900, first view (as a picture)

- Top line: "Hobnail" (bold, small) at the left edge; the four links at the right edge, plain underlined-on-hover text. No button up here.
- Below, flush left and running nearly the whole container width: the one-line description in very large heavy type, three lines.
- Beneath it, left: the one button, "Download Hobnail". Nothing beside it.
- Lower third of the view, across the full container width: a small monospace heading "A Tuesday, for example", then **the day**. The day is a horizontal scale from 09:00 at the left edge to 17:00 at the right edge. On it sit four solid ink bars, each starting at its stint's start time and as long as its duration: 09:12 for 1 h 40, 11:05 for 0 h 25, 13:30 for 2 h 10, 16:00 for 0 h 45. Under the bars a thin ink rule with nine small round studs, one per hour. Under the rule, hanging from the left end of each bar, that stint's receipt line stacked in three short rows: time, description, duration. At the far right under a dashed rule: "Total 5 h 00". The spaces between bars are empty paper.
- Right of the button and above the day there is deliberate empty paper.

### Full-page sequence

All later sections use a two-part row: a narrow left column (about a quarter) holding the section heading as a small monospace label, and a wide right column holding the text. A 2px ink rule opens each section.

1. Header and opening (above).
2. `#how` — label "How it works". "Press the button…" at a larger reading size; "At the end of the day…" at body size. Then "Three things it does" as a small label and the three items as **three ruled rows, not boxes**: counter (One/Two/Three, monospace) · title (bold) · teaser. Rows separated by thin rules.
3. `#wont` — the only inverted band: full-bleed ink ground, paper text. Label "What it won’t do"; the refusal paragraph in large heavy type across the wide column. This is the loudest text after the opening.
4. The customer's words — back on paper, no label; the sentence at the larger reading size in the wide column, attribution in monospace beneath. A rest.
5. `#price` — label "Price". The first three words "Nineteen pounds, once." at the same size as the opening description, on their own line; the remainder of that paragraph at body size beneath. The trial paragraph beside or beneath at body size.
6. `#download` — label "Get Hobnail". Platforms sentence at the larger reading size; "Version 2.3" in monospace. No second button.
7. `#makers` — label "The makers". Paragraph at body size; "Write to us" and the address as one monospace line, the address a link.
8. Footer — one small line.

### Mobile 390×844, first view (recomposed)

- Top: "Hobnail" left; the four links wrap beneath or beside it as plain text, all visible (no menu).
- The description in heavy type, 4–6 lines, full width.
- The button, left aligned.
- "A Tuesday, for example", then the day **turned vertical**: the scale runs down the left edge at a constant length per minute. The bars become a narrow ink strip of segments at the left; the hour rule with its studs runs beside them; each receipt line sits to the right, level with the top of its bar, on one line (time, description, duration). At least the first stint and the gap after it are inside the first view.
- The day continues below the fold to 17:00, then the dashed rule and total.
- Later sections: label above text, single column. The inverted band is full width.

## 3. Type

- Sans: `"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif`.
- Mono: `ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", "DejaVu Sans Mono", monospace`.
- Display (description; "Nineteen pounds, once."): sans 700, `clamp(2.25rem, 1.1rem + 5.2vw, 5.75rem)`, line-height 1.0–1.05, letter-spacing −0.03em.
- Refusal: sans 700, `clamp(1.5rem, 1rem + 2.2vw, 2.75rem)`, line-height 1.15, letter-spacing −0.015em.
- Larger reading size: sans 400, `clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)`, line-height 1.35.
- Body: sans 400, 1.125rem, line-height 1.55, measure ≤ 34rem.
- Labels (section headings, counters, times, durations, attribution, version, address): mono 0.875rem, line-height 1.4; section labels may be uppercase by CSS with 0.06em tracking.
- Item titles: sans 700, 1.25rem.
- Largest/body ≈ 5.1.

## 4. Colour

| Role | Hex |
| --- | --- |
| Paper (ground) | `#f2eee4` |
| Ink (text, bars, rules, inverted ground) | `#1a1916` |
| Quiet text on paper | `#57534a` |
| Hairline on paper (non-text) | `#c9c2b2` |
| Quiet text on ink | `#b9b3a4` |
| Accent (button fill only) | `#e2531f` |

Text pairs: ink on paper; quiet on paper; paper on ink; quiet-on-ink on ink; ink on accent (button label). Each is intended to meet AA; the implementer must verify by computation and adjust the quiet tones or accent if not. **The accent appears exactly once on the page: the button.** Focus rings are ink on paper and paper on ink.

## 5. Graphics

One graphic, the day, built in HTML/CSS (no icon set, no illustration):

- Bars: solid ink rectangles, about 1.75rem high (desktop) / 0.9rem wide (mobile), square corners. Positions are minutes from 09:00 over a 480-minute scale: start 12, length 100; start 125, length 25; start 270, length 130; start 420, length 45. Decorative (`aria-hidden`): the same information is in the receipt text.
- Hour rule: 2px ink line the full length of the scale with nine round ink studs about 0.5rem across at 0, 60, … 480 minutes. Decorative. **No numerals or words on the axis.**
- Total rule: a dashed ink line.

No other imagery. No picture of the app.

## 6. Motion inventory

- Button pressed state: the button sits on a 4px ink under-edge and moves down 2–3px on `:active` (it is a button being pressed). 80 ms, linear. Reduced motion: no transition (instant state change).
- Nothing else moves. No scroll effects, no smooth scrolling.

## 7. Pacing

Loud: opening (description + day). Quiet: how it works and the three rows. Loud: inverted refusal. Rest: the customer's words. Loud: "Nineteen pounds, once." Quiet: download, makers, footer. It ends plainly, without a closing appeal.

## 8. Signature moment — acceptance test

- At 1440×900 the first view shows, in full: the description, exactly one accent-coloured button, the heading "A Tuesday, for example", four ink bars of visibly different lengths (in the proportions 100 : 25 : 130 : 45) on one horizontal line with unequal empty gaps between them, and all four receipt lines beneath their bars.
- At 390×844 the first view shows the description, the button, and the top of a vertical day with at least the first bar and its receipt line beside it.

## 9. Fixed and open decisions

**Fixed** (may not be changed by implementer or refiner):

1. The day is drawn to true scale from the receipt's own times, horizontal on wide screens and vertical on narrow ones, with gaps left empty.
2. The receipt lines hang from / sit beside their own bars; the day is in the opening view, before "How it works".
3. No numerals, words or colour coding added to the diagram.
4. The accent is used once, on the one button; there is no second button-shaped element.
5. The three items are ruled rows, not boxes; no cards, shadows or rounded panels anywhere.
6. Exactly one inverted band, for the refusals.
7. Section headings are small monospace labels; the loud type is the copy itself (description, refusal, "Nineteen pounds, once.").
8. No motion other than the button's pressed state.
9. All four links visible as text at 390 px; no menu control.

**Open:** exact spacing; breakpoint for turning the day; whether the trial paragraph sits beside or beneath the price; stud size; hover treatments; how the header wraps on mobile; whether labels are uppercased.

## 10. Content mapping

| Content | Place |
| --- | --- |
| "Skip to content" | first link, visible on focus |
| "Hobnail" | header, the `h1` |
| Four navigation labels | header `nav`; the same four strings serve as the labels of `#how`, `#wont`, `#price`, `#makers` |
| One-line description | opening, display size |
| "Download Hobnail" | opening, the one button → `#download` |
| "A Tuesday, for example", five receipt lines | opening, the day |
| "Press the button…", "At the end of the day…" | `#how` |
| "Three things it does", One/Two/Three items | `#how`, ruled rows |
| Refusal paragraph | `#wont`, inverted band |
| Customer's words, "Mara Oyelaran, bookbinder" | between `#wont` and `#price` |
| Price paragraph, trial paragraph | `#price` |
| "Get Hobnail", platforms sentence, "Version 2.3" | `#download` |
| Makers paragraph, "Write to us", "hello@example.com" | `#makers` |
| Copyright line | footer |

Order change from `content.json`: the Tuesday and receipt lines move ahead of "How it works" and "Press the button…" moves into `#how`; required by the concept (output first).
