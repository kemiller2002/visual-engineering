# Brief: enterprise (EX-VE-VX-001 lab)

Stimulus brief for the Engineering Visual Excellence laboratory (WI-0024).
Creator: team I. Created 2026-12-19. The creator does not evaluate these stimuli.

## Business purpose

A marketing and information site for **Keelson Works**, a FICTIONAL
professional-services firm ("engineering knowledge and research operations")
that helps engineering organisations make their knowledge durable: decision
records, research operations, knowledge architecture and continuity audits.
The site must explain what the firm does, let a visitor find a relevant
service, give enough evidence-style reassurance to justify a conversation,
and convert interest into a booked ninety-minute working session.

Everything about the firm is invented for this study. The proof-point figures
are fictional and are labelled as illustrative in the page copy itself. The
footer states that the firm is fictional. No real company names, logos or
client data are used.

## Audience

Senior engineering leaders: VP / director of engineering, heads of platform
or research, principal engineers and chiefs of staff. They are time-poor,
sceptical of consultancy language, comfortable with diagrams and dense
information, and are usually reading on a laptop between meetings or on a
phone.

## Ordinary visitor tasks

1. **Understand what the firm does** within the first screen (value
   proposition and descriptor).
2. **Find a service** that matches a current problem and read its two-sentence
   description (four service lines).
3. **Book a working session**: follow the primary call to action to the
   booking section and find the contact route (email, telephone).

Secondary: check what kind of results are claimed (and see that the figures
are illustrative), understand the four-step method, notice the insight essay.

## Emotional objective

Confidence, trust, intellectual engagement. This brief is the restrained,
functional counterpart to the other lab briefs: excellence here may be quiet,
editorial and information-led. The page should feel like it was made by
people who keep careful records.

## Fixed content and function

- `content.json` holds every string each variant must present verbatim
  (382 words), the navigation destinations and the primary call to action.
- Section ids used by every variant: `top`, `services`, `evidence`, `method`,
  `insight`, `book`, `contact` (the contact block sits inside the booking
  section).
- Primary call to action: the hero link "Book a working session",
  `data-cta="primary"`, pointing at `#book`.
- Shared asset set (identical SVG markup in every variant, recoloured through
  CSS only): brand mark, four service glyphs, the decay diagram. Diagram
  labels are listed in `content.json` under `diagram_labels`.

## Constraints

- Lab stimulus contract (`lab/README.md`): one self-contained `index.html`,
  no network requests, system font stacks, original assets, one `h1`,
  landmarks, skip link, 390 px without horizontal scroll, 200 % text,
  keyboard focus visible, reduced motion respected, WCAG 2.2 AA contrast.
- No JavaScript is used in any variant of this brief.
- Contact details use `example.com` and a UK drama-reserved telephone range.

## Limitations

- **Typeface choice is constrained** to system stacks for every variant
  equally. In the creator environment the stacks resolved to Inter / Inter
  Display, Bitstream Charter and JetBrains Mono; other machines substitute.
- **Single page, no destination pages**: the insight teaser has no essay
  behind it and booking ends at mailto / tel links, so task completion can
  only be judged up to those points.
- **Copy was written by the same agent that designed the variants**, so
  copy and design are not independent; the copy is fixed across variants.
- **One creator, one session**: all six variants share one author's habits.
  The "baseline" is a deliberate construction of what a single competent
  pass produces, not an independently sampled baseline.
- **Ablations are not perfectly clean**: removing the signature changes hero
  height; replacing the composition changes numbering, note placement and
  heading scale. Each `variant.json` lists the side effects.
- Level labels are design intentions, not results.
