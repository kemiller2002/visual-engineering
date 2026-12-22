# Brief: Hobnail (pipeline test)

Brief id: `pipeline-test`. Used only by the pipeline-versus-single-pass
experiment (`RR-VE-VX-2026-0504`). It is deliberately different from the
three laboratory briefs (photography portfolio, occult fiction world,
enterprise information service) so that no pipeline agent can reuse a lab
variant.

Everything here is invented for this study. "Hobnail", "Two Kettles
Workshop", the quoted customer and all figures are fictional; the names
were not checked against real products or trademarks (status: U), and any
resemblance is coincidental. The page's own footer says the product is
fictional.

## The product

Hobnail is a desktop work timer made by a two-person workshop. It has one
button. It tracks one piece of work at a time and, at the end of the day,
produces a plain "receipt" of what was done and for how long. It has no
account, no sync, no dashboard, no streaks and no notifications. It costs
nineteen pounds once.

## Purpose of the page

A single landing page that lets a visitor understand what Hobnail is, what
it refuses to be, what it costs, and download it.

## Audience

Self-employed people who bill by the hour or need to know where a day went:
tradespeople, makers, freelancers, repairers, small studios. Many have
tried several time-tracking or "productivity" apps and stopped using them.
They are sceptical of software that wants their attention. They are not
necessarily technical. Many will arrive on a phone, from a recommendation.

## Visitor tasks (function is constant across every design)

1. Understand in the opening view what the product is.
2. Reach each of the four navigation destinations: How it works (`#how`),
   What it won't do (`#wont`), Price (`#price`), The makers (`#makers`).
3. Find the price and the trial terms.
4. Use the primary call to action "Download Hobnail"
   (`data-cta="primary"`, links to `#download`).

## Personality

Plain-spoken, dry, a little stubborn, quietly proud of being small. The
humour is deadpan and comes from refusal, never from jokes or mascots. The
makers respect the visitor's time and assume they are an adult. A hobnail
is a short nail driven into a boot sole so that it lasts: the name is about
durability and work, not nostalgia.

## Emotional objective

- **wry relief** — "at last, one that leaves me alone";
- **trust** — this is made by people who will still be here;
- **quiet confidence** — the product does not need to shout.

Feelings to avoid: hustle, urgency, gamified cheerfulness, corporate
neutrality, cuteness, retro pastiche for its own sake.

## What the brief does not decide

Visual style, layout, colour, type treatment, imagery, motion, and the
order or emphasis of sections are open. No reference sites are given, on
purpose. The daily receipt is part of the fixed content (see
`content.json`); how, or whether, it becomes a visual idea is a design
decision.

## Fixed content

`content.json` is authoritative. Every string in `texts` appears on the
page with its wording unchanged. No readable copy is added (decorative,
`aria-hidden` graphics may contain incidental glyphs; they must not add
claims, labels or sentences). The three `items` are presented as a group
under "Three things it does". The five receipt lines ("09:12 …" to
"Total 5 h 00") are presented together under "A Tuesday, for example";
within a line, the time, description and duration may be set in separate
elements or columns provided their text content reads in that order.

## Constraints

The laboratory stimulus contract applies in full
(`experiments/ex-ve-vx-001/lab/README.md`): one self-contained
`index.html`, no network requests, system fonts only, original CSS / inline
SVG / canvas only, required semantics, robustness at 390 px, 200 % text,
keyboard and reduced motion, WCAG 2.2 AA text contrast, no evaluation
leakage, functional-style JS that is not required for reading or
navigation.
