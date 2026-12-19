# Brief: occult — "The Hollow Almanac"

Lab stimulus brief for EX-VE-VX-001 (WI-0024). Creator: team I. Created 2026-12-19.
Everything here is invented for the lab; no real franchise, deck, order or organisation is referenced.

## Purpose

A landing site for a fictional serialized dark-fantasy / esoteric narrative
project. The site has to make a stranger understand the premise in under a
minute, show that the serial is made of five named chapters ("artefacts"),
and get them to start reading or leave an address for new chapters.

## The fiction (fixed content, see `content.json`)

- World: the tidal city of Orrery-under-Salt, where the year has thirteen months and nobody remembers the last.
- Centre: the Custodians of the Hollow Almanac, an archive of objects that each hold one lost night.
- Five artefacts / chapters: The Salt Lantern, The Cartographer's Tooth, The Bell Without a Tongue, The Borrowed Constellation, The Thirteenth Month (two open, two "unsealing soon", one "withheld").
- Lore passage: article nine of the Custodians' rule.
- Authors: the fictional Nightwatch Collective. Contact: letters@example.com.

## Audience

Adult readers of literary fantasy, weird fiction and serial fiction
newsletters; people who like puzzles, archives and invented reference
books. Arriving from a recommendation or a shared link, on a phone as
often as a desktop, with no prior knowledge.

## Three ordinary visitor tasks

1. **Understand the premise**: say in a sentence what the serial is about (a calendar with a missing month; an archive that keeps lost nights).
2. **Find a chapter**: locate a named artefact (e.g. "The Bell Without a Tongue") and tell whether it can be read yet.
3. **Start reading / subscribe**: reach the "Begin reading" section and the email field from anywhere on the page.

## Emotional objective

Mystery, anticipation and intellectual engagement: the feeling of being
handed a catalogue with one entry missing and wanting to work out why.
Not horror, gore, menace or shock.

## Constraints

- Lab stimulus contract (`../../README.md`): single self-contained `index.html`, no network requests, system font stacks, original inline SVG/CSS only, constant content and anchors (`premise`, `artefacts`, `lore`, `collective`, `begin`), primary CTA `data-cta="primary"` → `#begin`, one `h1`, landmarks, skip link, usable at 390 px, at 200 % text, by keyboard, and under reduced motion; AA contrast.
- No imitation of existing franchises, tarot artwork or real occult organisations' marks. Symbols are invented geometric marks (wheel glyphs, five sigils, order mark).
- No page text may reveal the variant or its level.
- No JavaScript is used in any variant.

## Shared asset set (`src/assets.mjs`)

Calendar wheel (thirteen divisions, twelve with invented glyphs, the
thirteenth open); five artefact sigils; order mark (thirteen ticks, one
absent, thin moon). Variant-specific treatments, declared in each
`variant.json`: lamp beam and counting rules (v3 and its ablations), tally
redrawing of the calendar and paper grain (v4), grain (v3).

## Limitation notes

- Typeface choice is limited to system stacks. In the lab's Chromium/Linux render environment the serif stack resolves to Liberation Serif, the sans to Inter and the mono to JetBrains Mono (checked with `fc-match` and by inspecting renders); other machines will differ.
- The signup form is static: no backend, no validation feedback beyond the browser's.
- Chapters are not separate pages; "find a chapter" ends at the artefact's entry on the landing page.
- Variants are generated from `src/build.mjs` + `src/styles.mjs` + `src/assets.mjs` (`node src/build.mjs`), which guarantees identical copy; the generator is part of the stimulus record, not something evaluators see.
- "200 % text" was checked by doubling the root font size at a 390 px viewport (stricter than browser zoom); checked for horizontal overflow and by looking at v3/v4 renders, not exhaustively for every variant.
- Creator checks are functional self-checks only. No quality judgment of any variant is made here.
