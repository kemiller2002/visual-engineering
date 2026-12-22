# Brief: photography portfolio (EX-VE-VX-001 lab)

Work item WI-0024. Creator: Team I (AI: Anthropic Claude subagent). Created 2026-12-19.
Everything in this brief is fictional. The photographer, places, books and contact
details are invented for the lab; contact details use `example.com`.

## Business purpose

A single-page portfolio for **Ilse Varkonen**, a fictional landscape and documentary
photographer. The site has two jobs: present six bodies of work credibly enough that
a curator, editor or collector takes them seriously, and convert that interest into
a print-sales or commission enquiry by e-mail.

## Audience

- Picture editors and commissioning editors looking for a photographer for a slow, place-based story.
- Collectors and private buyers considering a signed print.
- Curators and festival programmers checking the range and seriousness of the work.

All are visually literate, short of time, and likely to arrive on a phone from a link.

## The three ordinary tasks

1. **Find a series**: locate a named series (for example "Ferrymen") and read its years, place and caption. Each series is an element whose `id` is the item's `anchor_id`.
2. **Read the statement**: reach `#statement` and read the three-paragraph artist statement.
3. **Start an enquiry**: use the primary call to action (`data-cta="primary"`, label "Start an enquiry", target `#enquire`) and find the e-mail link `mailto:studio@varkonen.example.com`.

## Emotional objective

Stillness, patience, attentiveness, quiet gravity. The visitor should slow down and
feel that these pictures took a long time to make, without the site becoming solemn
or precious. (Design intention only; whether any variant achieves it is what the
experiment tests.)

## Fixed content and function

`content.json` is the parity contract: 44 text strings (about 350 words), four
navigation destinations (`series`, `statement`, `about`, `enquire`), six items, one
primary call to action. Every variant presents the series in the same (chronological) order.

## Constraints

- Lab stimulus contract (`../../README.md`): one self-contained `index.html`, no network requests, system font stacks, original assets only, semantic landmarks, 390 px / 200 % text / keyboard / reduced-motion robustness, no variant labels in the page.
- No JavaScript is used in any variant.
- No real people, brands or third-party imagery.

## Limitation notes

- **The "photographs" are not photographs.** The lab forbids external assets, so each image is an original generative inline SVG (gradients, generated silhouettes, `feTurbulence` grain, fog and ripple filters) authored for this brief in `generator/photos.mjs`. They stand in for photographs; a real portfolio would be judged largely on real pictures, so results from this brief say little about pages carried by photographic quality. All variants use the same six SVG sources; crop and scale differ where a concept requires it, as recorded in each `variant.json` (`image_treatment`).
- **Typeface choice is restricted** to system font stacks for every variant equally, and the face that renders depends on the capture machine.
- **Single page**: there are no series detail views, so "find a series" is an in-page task.
- **Text-transform is avoided** on content strings so that `innerText` equals the content verbatim; uppercase label styles were therefore not available to any variant.
- The variants were generated from one functional-style generator (`generator/`, entry `node generator/build.mjs`) so that shared content and the ablations stay exact. `generator/self-check.mjs` is the creator's own pre-flight check (it expects `playwright` to be resolvable); it is not the lab's acceptance gate.
- Variant levels are intentions. The creator made no quality evaluation of the variants.
