---
id: RR-VE-VX-2026-0C03
title: Echelon website baseline audit
project: visual-excellence
document_type: research-report
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: medium
canonical: false
author_agent: Anthropic Claude (subagent, team K)
purposes: [verify, apply]
audiences: [researcher, practitioner]
---

# Echelon website baseline audit

This is the baseline for the "Echelon website challenge" in mandate section
29. It describes four candidate repositories from their source, records which
could be rendered here, and gives located critiques. **No production change
was made and no inspected repository was modified.**

**Every critique in this document is an AI critique** (`evaluator: ai`). It is
one model's reading of screenshots and source. It is not human perception,
recall, preference or behaviour, and no visitor was observed.

## 1. Summary

| Site | What it is | Uses Forma markup | Rendered here | Challenge suitability |
| --- | --- | --- | --- | --- |
| Echelon Foundry | Consulting and research home, five pages plus four case studies | No | Yes, built with Node | Strong: clear purpose, no imagery, long page, room for a concept |
| Helix Note | One-page product site | No | Yes, static | Strong as the conventional baseline: it reads as a generic dark product template |
| Aevor | Tabletop game site, 20 pages | Yes, Forma 1.6.0 | No: build needs .NET. Repository screenshots used | Best as the internal benchmark; a redesign there competes with active owner-directed work |
| Photography | Two Markdown review documents | Not a site | Nothing to render | Greenfield: suits the laboratory's photography brief, not a redesign |

The clearest finding: the two renderable sites have **no images at all above
or below the fold on their home pages** except a logo, and **no motion**
beyond three colour transitions and a header shadow. Their identity is carried
by typeface, colour and copy alone.

## 2. Method

- **Source reading** of each repository at the commits listed in
  `RR-VE-VX-2026-0C01`.
- **Local render** where a build needed only Node or nothing. Captured with
  Playwright Chromium 158.0.8127.88 at 1440 × 900 and 390 × 844, device scale
  1, in default and `prefers-reduced-motion: reduce` states, with an
  above-fold and a full-page image (height capped at 12 000 px) per the
  protocol's capture contract.
- **Live capture** of four public addresses on 2026-12-19 at about 20:04 UTC,
  one load per state, to compare with the local builds.
- **Measurements** by `getComputedStyle` and stylesheet text counts in the
  page: DOM nodes, heading size, type ratio, distinct font sizes, fonts
  loaded, images, running animations, overflow.
- **Scratch outputs, not committed.** Capture script:
  `/tmp/claude-0/s/387517298436/scratchpad/teamK/capture.mjs`. Local captures
  and results JSON: `/tmp/claude-0/s/387517298436/scratchpad/teamK/shots/`.
  Live captures: `/tmp/claude-0/s/387517298436/scratchpad/teamK/shots-live/`.

**Limits.** One browser engine. No real device. No screen reader. No
performance trace beyond a load timer on localhost, which says nothing about
real network performance. Contrast was not measured. Accessibility was not
audited; that belongs to the acceptance gates, not to this baseline.

## 3. Echelon Foundry

Repository `kemiller2002/echelon-foundry` at `6391ae4`. Live at
`https://echelonfoundry.com/`.

### 3.1 What it is, from source

- **Structure.** A Node script (`build.js`) fills three templates with page
  fragments and case-study data. Pages: Home, About, Research, HelixNote,
  Contact, and four case studies.
- **Technology.** Static HTML, one stylesheet of 220 lines
  (`assets/css/style.css`), one small contact script. No Forma class appears
  in the markup. `@echelon-foundry/design-system` 0.2.0 is a development
  dependency and is not linked from the layout template.
- **Typography.** Newsreader for display, Manrope for text, IBM Plex Mono for
  labels, loaded from Google Fonts. `h1` is `clamp(2.5rem, 8vw, 7.4rem)` with
  a 12ch maximum width, line height 0.98 and tracking −0.035em.
- **Imagery.** None on the home page: 0 `img`, `picture`, `video`, `canvas` or
  `svg` elements. The mark is the letters "EF" in a dark square. A 48 px
  drafting grid is drawn as a CSS background.
- **Motion.** 0 keyframes, 3 transition declarations, 0 running animations.
  Reduced motion removes transitions.
- **Identity.** Warm paper ground, charcoal ink, one bronze accent, green mono
  eyebrows. Forma's marketing requirement names this site "the visual
  reference" for the shared marketing layer.

### 3.2 Renderability and measurements

`node build.js` ran in a scratch copy and produced 23 files. All five captured
routes returned 200 with no failed requests. The live home page matched the
local build in page height at both viewports.

| Measure (home page) | 1440 × 900 | 390 × 844 |
| --- | --- | --- |
| Page height | 10 958 px | 16 293 px (capture capped at 12 000) |
| `h1` computed size | 115.2 px | 40 px |
| `h1` to body ratio | 4.65 | 2.17 |
| Distinct font sizes | 14 | 15 |
| DOM nodes | 277 | 277 |
| Images or SVG | 0 | 0 |
| Running animations | 0 | 0 |
| Horizontal overflow | none | none |
| Fonts loaded | Newsreader 500; Manrope 400, 600, 700; IBM Plex Mono 400, 500 | same |

Baseline images: `echelon-foundry--desktop--default--fold.png`,
`echelon-foundry--mobile--default--fold.png`, the matching `--full.png` files,
and six scroll positions `echelon-foundry--desktop--scroll-<y>.png`, all in the
`shots` directory above. SHA-256 of the desktop fold image begins
`736c16804bbd6a47`.

### 3.3 Located critique (AI)

| # | Location | Issue | Principle | Consequence |
| --- | --- | --- | --- | --- |
| EF-1 | Home, first screen, 1440 × 900 | The six-line headline runs past the fold; the last line "trustworthy." is cut at the bottom edge. | A first screen should hold its complete primary statement. | The promise is read as incomplete. The word that carries the claim is the one hidden. |
| EF-2 | Home, first screen, right column | The aside paragraph is set in the display serif at about 35 px beside a 115 px headline, both dark on the same ground. | One dominant element per region; a second large text block competes. | Two starting points for the eye, and no clear second step. |
| EF-3 | Home, whole page | Ten sections repeat one template: mono eyebrow, large serif heading, grey paragraph, rule, grey card panel. | Rhythm needs variation in scale and density as well as repetition. | By the third section the page reads as a list. At 10 958 px on desktop and over 16 000 px on a phone, nothing marks progress or a high point. |
| EF-4 | Home, every section | No image, diagram or drawn element anywhere. Subjects include concrete forensics and foodservice operations, which are physical. | Imagery carries concreteness and memory that prose labels do not. | Hypothesis, untested here: little for a visitor to remember apart from the headline. |
| EF-5 | Section headings at 1440 px | Each heading is held to about half the width, with an empty right half, in every section. | Negative space should be placed with intent. | The first time, the empty half reads as composure. Repeated ten times with nothing ever entering it, it reads as an unused column. |
| EF-6 | Card panels, "Applied diagnostics" and service cards | Tags in 10 px mono sit at slightly different baselines in a row (visible at scroll 6 400). | Baseline alignment within a row. | A small craft defect that undermines the "engineered" identity the page claims. |
| EF-7 | Home at 390 px | Headline drops to 40 px, ratio 2.17 to body. Navigation wraps to a second row beneath the mark. | Responsive art direction recomposes; it does not only shrink. | The phone page keeps the content and loses the scale contrast that is the desktop page's one strong gesture. |
| EF-8 | Type system | 14 distinct computed sizes on one page, four of them between 10.1 and 11.5 px. | A scale should have few, clearly separated steps. | Small labels differ by fractions of a pixel, which looks accidental. |
| EF-9 | Motion | None beyond hover colour. | Static work can excel; this is an observation, not a defect. | No signature moment exists. One considered moment would be the cheapest experiment. |
| EF-10 | Copy, "Forma provides reusable interactive web components" (scroll 2 600) | Forma's own README describes it as zero-runtime HTML and CSS with no component JavaScript. | Claims on a brand site should match the product. | A factual mismatch on the page that sells engineering rigour. This is a content finding for Communication Engineering. |

**What already works (AI).** The headline's scale and the serif give the first
screen a recognisable voice. The palette is restrained and consistent. The
page has no layout failures at either width.

### 3.4 Suitability and backlog

**Suitability: strong.** The purpose is clear, the content is real, and the
present design is competent and conventional in structure, so an improvement
would be visible. The site does not use Forma's marketing markup, so a
challenge variant can also test whether Forma can carry it.

Improvement backlog, none of it done:

1. Fit the complete headline in the first screen at 1440 × 900 and 390 × 844
   (EF-1, EF-7).
2. Give the first screen one dominant element and one clear second step
   (EF-2).
3. Re-pace the page: vary section scale and density, and cut or merge
   sections so the phone page is not 19 screens (EF-3).
4. Commission or draw original imagery for at least the casework and culinary
   sections (EF-4).
5. Reduce the type scale to a small set of steps (EF-8); fix tag baselines
   (EF-6).
6. Test one signature moment against a static control (EF-9).
7. Correct the Forma description (EF-10).

## 4. Helix Note

Repository `kemiller2002/helix-note-website` at `d6a3498`. Live at
`https://helixnote.com/`.

### 4.1 What it is, from source

- **Structure.** One page, seven sections: hero, platform features, who it is
  for (tabbed), how it works, privacy, FAQ, request a demo.
- **Technology.** Static `index.html` (491 lines), `styles.css` (483 lines),
  `script.js` (109 lines) for header elevation, the phone menu and tabs. No
  Forma class and no Forma dependency.
- **Typography.** System font stack only (`ui-sans-serif, system-ui, ...`).
  No web font is declared. `h1` is 54 px at 1440 px width.
- **Imagery.** Two image elements, both the logo. The hero's "Report Preview"
  is drawn in HTML and CSS with grey placeholder bars.
- **Motion.** 0 keyframes, 0 transitions counted in the stylesheet text, 0
  running animations.
- **Identity.** Dark navy ground, two radial gradient glows (violet top left,
  cyan top right), 12 to 14 px rounded cards with hairline borders, a violet
  primary button, pill tags with cyan dots.

### 4.2 Renderability and measurements

Static; served directly. Status 200, no failed requests. The live page
matched the local page in height at both viewports.

| Measure | 1440 × 900 | 390 × 844 |
| --- | --- | --- |
| Page height | 4 017 px | 7 325 px |
| `h1` computed size | 54 px | 34 px |
| `h1` to body ratio | 4.15 | 2.62 |
| Distinct font sizes | 11 | 11 |
| DOM nodes | 286 | 286 |
| Images | 2 (logo) | 2 |
| Web fonts loaded | none | none |
| Horizontal overflow | none | none |

Baseline images: `helix-note--desktop--default--fold.png`,
`helix-note--mobile--default--fold.png`, `--full.png` files and two scroll
positions. SHA-256 of the desktop fold image begins `3bc08b4c48e53a80`.

### 4.3 Located critique (AI)

| # | Location | Issue | Principle | Consequence |
| --- | --- | --- | --- | --- |
| HN-1 | Whole page | Dark navy, violet and cyan glows, rounded hairline cards, pill tags and a violet button. Each element is a common default of recent product templates. | Identity needs at least one element a visitor could not attribute to another product. | Hypothesis, untested: the page is not recognisable with the logo covered. This is the pattern Visual Engineering's research calls generic AI or template output. |
| HN-2 | Hero, right panel | The "Report Preview" shows five grey bars where report text would be, and four empty labelled boxes. | Show the product's real output; a demonstration persuades more than a skeleton. | The one place that could prove the product shows a loading state instead. |
| HN-3 | Typography | System sans throughout; headline, card titles and buttons differ only in size and weight. | Typeface is the cheapest carrier of voice. | The product's subject, careful clinical documentation, has no typographic expression. |
| HN-4 | "Platform features" (six cards, three per row at 1440 px) and "How it works" (four cards in a row) | Equal cards in rows, each with a bold title and two or three lines of grey text. | Equal emphasis across competing elements is a listed Visual Engineering anti-pattern. | Nothing in a row is more important than its neighbours, so nothing is read first. |
| HN-5 | "Who HelixNote is for", right column | A quotation attributed to "Caregiver, Indiana". | Testimonials need a traceable source. | The repository holds no record of the source. Whether it is a real statement is unknown here. It should be verified or removed; this is a content and marketing question, not a visual one. |
| HN-6 | Hero at 390 px | Three pill tags stack to three rows before the product panel; the panel starts near the bottom of the first screen. | The first screen on a phone should reach the proof. | The preview, already weak (HN-2), is pushed below the fold. |
| HN-7 | Relationship to parent brand | Nothing links the page visually to Echelon Foundry except a footer line in the preview panel. | The mandate asks that each product has its own identity. | This is acceptable under that rule. The problem is not that it differs from Echelon; it is that it does not differ from everything else. |

**What already works (AI).** The headline states the benefit plainly. The page
is short and the order of sections is sensible. Nothing overflows.

### 4.4 Suitability and backlog

**Suitability: strong, as the conventional control.** It is small, static and
self-contained, so matched variants are cheap. Its subject, turning messy
medical timelines into clear documents, suggests concrete visual material
that the present design does not use.

Improvement backlog, none of it done:

1. Replace the skeleton preview with a real, original, fictional report
   rendered at readable size (HN-2, HN-6).
2. Choose a typographic voice suited to clinical documentation (HN-3).
3. Find one identity element specific to the product, for example the
   timeline itself as the organising visual (HN-1).
4. Break the equal-card rows with a clear order of importance (HN-4).
5. Verify or remove the testimonial (HN-5).

## 5. Aevor

Repository `kemiller2002/aevor` at `c3c4c16`, updated on the day of this
audit. Intended address `https://aevor.kevinmmiller.us/`.

### 5.1 What it is, from source

- **Structure.** 20 generated pages across Home, The World, The Game,
  Characters, Adventures and About, built by F# scripts from page fragments
  (`website/generate.fsx`, `build.sh`).
- **Technology.** Static HTML with no JavaScript on public pages except
  Forma's opt-in theme bootstrap. Forma 1.6.0 pinned by checksum in
  `forma.lock`. A brand manifest compiled by Forma's `BrandCompiler`. Four
  brand stylesheets totalling 1 781 lines.
- **Typography.** Self-hosted Cormorant Garamond (roman and italic variable
  weight) for display and Source Sans 3 for text, with OFL licences recorded.
- **Imagery.** Art slots in `art-slots.json`. A slot renders an approved image
  only when the asset is `publication_approved`; otherwise an original
  CSS-drawn scene renders. A slot may name a separate phone crop, emitted as
  `<picture>`.
- **Motion.** Not established here; the page could not be run.
- **Identity.** Two themes, Midnight (dark) and Archive (light). Italic serif
  display lines, a letterspaced wordmark, brass accent, drawn skyline, card
  and map motifs for a 1927 Chicago setting.
- **Process.** The repository holds a checkpoint history with before and
  after captures, a capability register, a defect list and an owner decision
  queue. Three competing compositions were prototyped (scholarly, atlas,
  occult) before one was chosen.

### 5.2 Renderability

**Not renderable here.** The build needs the .NET SDK 10.0.404 for the brand
compiler and the F# generator, and `dotnet` is not installed. The prototype
HTML files link to `../dist/assets/...`, which the same build produces.

The live address returned HTTP 404 with GitHub's "There isn't a GitHub Pages
site here" page at 2026-12-19T20:04Z. The repository's README says the site is
deployed there as a development preview. The cause of the 404 is unknown: it
may be the deployment, the domain or this environment's network path. It
should be checked by someone with access.

In place of a capture, this audit read the repository's own committed
checkpoint images, mainly
`docs/website/development/checkpoints/vp04/after/home--dark--1536x1024--view.png`,
`home--dark--1536x1024--full.png` and `home--light--390x844--view.png`, dated
2026-12-12. **These show a past state captured by the project, not the
current site, and were not produced by this programme.**

### 5.3 Located critique (AI, from repository checkpoint images)

| # | Location | Issue | Principle | Consequence |
| --- | --- | --- | --- | --- |
| AV-1 | Home, first screen, dark, 1536 × 1024 | The italic display line, drawn skyline and brass action form one composition with a clear first read. | — | This is a strength. It is the only inspected Echelon page with a concept visible in the first screen. |
| AV-2 | Home, hero body text | The grey paragraph under the lead is small and low in emphasis against the dark ground, and its right edge runs into the skyline's left edge. | Text over or beside imagery needs a clear boundary or scrim. | The paragraph is the weakest element of the first screen. Contrast was not measured here. |
| AV-3 | Home, three gateway cards | Each card pairs an illustration with a title and sentence, but the title sits at a different position in each (centre right, lower left, right). | Repeated elements should share alignment unless the variation is the point. | The row reads as slightly unsettled. The project's own notes record start-alignment work on these cards, so this may already be changed. |
| AV-4 | Home, lower half ("How a moment plays", "Made for campaigns") | Two consecutive sections share one layout: eyebrow, italic heading and paragraph left, supporting block right, on a flat ground with no imagery. | Pacing: the strongest visual material is all in the first 900 px. | After the hero and gateways the page turns into text in two columns, and the footer arrives after a large empty band. |
| AV-5 | Home at 390 px, light theme | The skyline becomes a short band above the eyebrow; the headline and both actions fit the first screen. | Responsive art direction. | A deliberate phone recomposition, measured by the project per viewport. This is the practice the other sites lack. |
| AV-6 | Header | A native select labelled "Theme" sits in the masthead beside the navigation. | Utility controls should not compete with identity. | A plain form control is the most visually foreign element on an otherwise art-directed first screen. |

### 5.4 Suitability and backlog

**Suitability: benchmark, not first redesign target.** Aevor is already under
active, owner-directed art direction with its own decision queue. A parallel
redesign here would compete with that work. Its value to the challenge is
threefold:

1. It is the internal example of concept-led work on Forma, with its process
   recorded.
2. Its 86 selector lines reaching `.forma-*` classes are the test material for
   HY-VE-VX-2026-C001 and C003.
3. Its checkpoint practice is a working model for the laboratory requirements
   (`RQ-VE-VX-2026-C019`, `C022`).

Backlog for others, none of it done: confirm the live address; build the site
in an environment with .NET and capture it under this programme's contract;
run Forma's site CSS policy on the brand CSS and classify the results.

## 6. Photography

Repository `kemiller2002/photography` at `0c22200`.

**There is no website.** The repository holds two Markdown files under
`reviews/`: a 133-line review of photographs as candidates for a 2027 state
fair entry, and a 23-line identification index. Ratings in the review are
described there as subjective and provisional, made from chat images. There
is no HTML, stylesheet or image file, so nothing can be rendered and no
critique of a design is possible.

**Suitability: greenfield.** It matches the laboratory's first brief
(photography portfolio) in subject. A challenge entry here would be a new
design with no baseline to beat, so "improvement over baseline" cannot be
shown; only comparison between variants can. The photographs themselves are
not in the repository, and any use needs the owner's files and consent.

## 7. Other Echelon surfaces seen

- **Forma Studio marketing site** (`https://forma-studio.echelonfoundry.com/`,
  captured live, status 200). Dark variant of the Echelon look: Newsreader
  display with an italic second sentence, Manrope text, mono eyebrow, grid
  backdrop. Its `h1` computes to 115.2 px at 1440 px, the same as Echelon
  Foundry's. Its markup carries no `forma-` class although it loads Forma's
  stylesheet and the Echelon theme. It is a reasonable third candidate and a
  useful pair with Echelon Foundry for testing brand sameness.
- **Textus** (`https://textus.echelonfoundry.com/`) answered 200 to a plain
  request. It is an application and was not captured.
- **Signal** is a survey application, not a brand site. The Echelon Design
  System holds an existing visual review of it.

## 8. Cross-site observations (AI)

1. **Imagery is the largest shared gap.** Echelon Foundry and Helix Note show
   no image beyond a logo. Aevor, the one site with drawn scenes and art
   slots, is the one that reads as distinct.
2. **Motion is absent, and that is not the problem.** No inspected page moves.
   The protocol and mandate both say static work can excel. Motion should be
   tested by ablation, not added by default.
3. **Phone layouts shrink rather than recompose,** except Aevor's. Echelon
   Foundry's type ratio falls from 4.65 to 2.17.
4. **Section templates repeat.** Both renderable sites build every section
   from one pattern, which flattens pacing.
5. **Only one of four sites uses Forma's marketing markup,** and it needed
   substantial local CSS to reach its identity (`RR-VE-VX-2026-0C01`,
   section 6).

Counter-observation: both renderable sites are free of layout failure at the
tested widths, load quickly from localhost, and state their purpose in the
first screen. They are competent. The gap this programme studies is between
competent and memorable, and nothing here measures memorability.

## 9. Recommendation for the challenge

Subject to the lead's and owner's decision:

1. **Echelon Foundry home page** as the primary redesign subject: real
   content, clear purpose, and the organisation's own face.
2. **Helix Note** as the matched conventional control and a second subject.
3. **Aevor** as the internal benchmark and source of process evidence, left
   to its owner-directed track.
4. **Photography** only as a greenfield brief once the owner supplies images.

All variants stay in the laboratory directories of this repository. Nothing
is pushed to a site repository without approval.

## 10. Evidence, failures and open questions

**Evidence grade.** Source descriptions and measurements are V (read or
computed here, reproducible from the commits and the capture script).
Critiques are AI judgement, not evidence of visitor response. Statements
marked "hypothesis, untested" are H.

**Failures and gaps.**

- Aevor could not be built (no .NET) and its live address returned 404.
- The Forma Studio marketing site was not built locally.
- No contrast, accessibility or real-network performance measurement was
  made for any site.
- Only the home page of Helix Note and five routes of Echelon Foundry were
  captured.
- Google Fonts loaded during the Echelon Foundry capture; a capture without
  network access would show fallback fonts and different metrics.

**Open questions.**

1. Is `aevor.kevinmmiller.us` currently deployed?
2. Is the Helix Note testimonial sourced?
3. Is Echelon Foundry meant to migrate to Forma's marketing layer, given that
   Forma treats it as the visual reference?
4. Who may approve a challenge variant moving from laboratory to production?
