---
id: RR-VE-VX-2026-0E02
title: Emotional Art Direction Framework (hypothesis-generating, not validated)
project: visual-excellence
document_type: research-report
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team E)
purposes: [verify, apply]
audiences: [researcher, practitioner]
---

# Emotional Art Direction Framework

## Status statement

**This framework generates hypotheses. It is not validated.** No cell in
the tables below has been tested on web pages with human participants in
this programme. Most cells are grade **H** (hypothesis) or **D** (design
convention chosen for the laboratory); a few lean on a retrieved source
(**S**) for a *component mechanism* measured in a different setting (colour
patches, landscapes, music, museums). An S in a cell means "a related
mechanism has a retrieved source", never "this lever produces this emotion
on a web page". Any AI assessment of emotional fit is an AI assessment and
must be labelled `evaluator: ai`; it is not evidence that people feel
anything.

Evidence records `EV-VE-VX-2026-E0xx` are defined in
`RR-VE-VX-2026-0E01`. Additional records used only here are in section 6.

## 1. Why a table, and what is wrong with tables like this

The mandate asks for a framework connecting intended emotion to
composition, palette, imagery, type, motion, scale, depth, timing,
interaction and narrative. A lever table is the obvious form. Its known
weaknesses, stated first:

1. **Emotions are not produced by levers independently.** Appraisal
   accounts (EV-E00F, EV-E010) locate emotion in the viewer's appraisal of
   meaning relative to goals. Content, brand knowledge and task state
   plausibly dominate any stylistic lever. The table isolates what is
   easiest to manipulate, not what matters most.
2. **Convention is doing most of the work.** "Luxury = dark ground, wide
   tracking, sparse layout" is a learned category code. It signals the
   category; whether it produces the feeling is a separate question, and
   codes drift and differ between markets (EV-E012 shows preference
   variation by country, gender and education for colourfulness and
   complexity).
3. **Rows are not independent.** Calm and luxury share levers; wonder and
   mystery share levers; trust and confidence are near-synonyms in
   practice. A discriminant test (section 5) is needed before treating
   them as separate targets.
4. **Evidence asymmetry.** Colour has the most retrievable literature, so
   colour cells look better supported than they are relative to others.
   That reflects what was studied, not what is effective.
5. **Risk of sameness.** Applied mechanically, the table reproduces
   category clichés — the opposite of the programme's aim. Section 4
   addresses this with a "decode, then depart" rule.

## 2. Component mechanisms with a retrieved source

| Code | Mechanism | Evidence | Limit |
| --- | --- | --- | --- |
| M1 | Saturation raises arousal; brightness raises pleasure; hue matters less than either. | EV-E00E (S) | Context-free colour patches; Western samples. |
| M2 | Awe prototype = perceived vastness + need for accommodation; may be negative. | EV-E00F (S) | Conceptual account. |
| M3 | Interest = novelty/complexity appraised as comprehensible. | EV-E010 (S, secondary) | Primary paper not retrieved. |
| M4 | Expectation: accurate prediction is rewarded; uncertainty produces tension. | EV-E004 (S) | Music; transfer is H. |
| M5 | Partially hidden information ("mystery") relates modestly to preference; reproducibility disputed. | EV-E008 (S) | Landscapes; disputed. |
| M6 | Attention is allocated by value = benefit ÷ cost. | EV-E009 (S) | Museums. |
| M7 | Retrospective evaluation over-weights peak and end in short episodes. | EV-E011 (S) | Weak for long, multidimensional episodes. |
| M8 | Visual-appeal preferences for colourfulness and complexity differ by demographic group. | EV-E012 (S) | Appeal, not specific emotions. |
| M9 | Complexity–liking relation is not a settled inverted U; depends on the hedonic measure. | EV-E005 (S) | Mostly music. |

Recalled-only leads (**R**): preference for curved over sharp contours;
processing fluency raising liking and judged truth; rapid (sub-second)
formation of visual-appeal judgements; trust models that separate
ability, benevolence and integrity; cross-cultural colour-association
surveys. Team D's registry is the authority for whether these were
retrieved; they are not relied on here.

## 3. The framework

Cell format: lever setting — **grade** (mechanism code if any). Grades: S =
a component mechanism has a retrieved source in another setting; H =
hypothesis; D = design convention. Every cell is, as a claim about web
pages, untested.

### 3.1 Composition, palette, imagery, type, scale

| Emotion | Composition | Palette | Imagery | Type | Scale |
| --- | --- | --- | --- | --- | --- |
| Wonder | One dominant field; small human-scale reference against a large form — **H** (M2) | Wide luminance range, restrained hue count — **H** | Subjects implying physical vastness or fine intricacy — **H** (M2) | Quiet, small labels that do not compete — **D** | Extreme ratio between largest and smallest element — **H** (M2) |
| Curiosity | Deliberately incomplete arrangement; visible continuation off-edge — **H** (M3, M5) | Mostly neutral with one unexplained accent — **H** | Partial views, cross-sections, unfamiliar-but-parsable objects — **H** (M3) | Questions and labels as wayfinding; annotation register — **D** | Mixed scales inviting inspection — **H** |
| Excitement | Diagonals, overlap, broken alignment within a stable frame — **D** | High saturation, high contrast — **S→H** (M1: arousal) | Action, blur, cropped-in subjects — **D** | Heavy, condensed or large display; tight leading — **D** | Large, abrupt scale jumps — **H** |
| Confidence | Clear axis, few elements, decisive alignment — **D** | Limited palette, strong value contrast — **D** | Direct, front-on, unembellished depiction — **D** | One family, assertive weight, no hedging in copy — **D** | Large headline, generous margins — **D** |
| Trust | Predictable structure, conventional placement — **H** (fluency, R) | Moderate saturation, high legibility contrast — **H** | Verifiable specifics (real people, real artefacts, data) rather than stock — **H** | Highly legible text faces; visible provenance, dates and sources — **H** | Moderate; nothing oversized — **D** |
| Calm | Symmetry or stable asymmetry; large uninterrupted areas — **H** | Low saturation, mid-to-high brightness — **S→H** (M1) | Low spatial frequency, horizon-like structure — **H** | Open leading, moderate measure, light-to-regular weight — **D** | Narrow range of sizes — **H** |
| Luxury | Sparse; single object per field; wide margins — **D** | Dark or very light ground, low hue count, small metallic or deep accent — **D** | Material close-ups, controlled single-source light — **D** | High-contrast serif or refined grotesque, wide tracking on capitals — **D** | Small type relative to field (costly use of space) — **H** (signalling) |
| Mystery | Occlusion, deep shadow areas, off-centre subject — **H** (M5) | Low key, low saturation, one local light — **H** | Withheld faces, fog, partial objects — **H** (M5) | Sparse text, fragments, delayed labels — **D** | Small focal elements in large dark fields — **H** |
| Intimacy | Close framing, narrow column, short line length — **H** | Warm, low-contrast neighbours; skin and paper tones — **D** | Close-up, shallow depth, hands, handwriting — **D** | Humanist or literary serif, first-person copy, modest size — **D** | Small overall; one-to-one address — **D** |
| Anticipation | Directional composition pointing beyond the frame; visible next-step edge — **H** (M4) | Gradient toward a brighter or warmer target — **H** | Sequences mid-action; before-states — **H** | Countdowns, ellipsis, serial numbering — **D** | Progressive enlargement across sections — **H** (M4) |
| Intellectual engagement | Dense but ordered; multi-column with marginalia — **H** (M3) | Functional colour encoding; mostly neutral — **D** | Diagrams, evidence, primary material — **H** | Text faces with complete sets (small caps, figures); footnotes — **D** | Small-to-moderate; high information per area — **H** |

### 3.2 Motion, depth, timing, interaction, narrative

| Emotion | Motion | Depth | Timing | Interaction | Narrative |
| --- | --- | --- | --- | --- | --- |
| Wonder | Slow, large-amplitude, few moving parts — **H** | Strong depth layering; atmospheric perspective — **H** (M2) | Long holds before change — **H** | Direct manipulation of a large object — **H** | Reveal of scale late (TP-E14) — **H** |
| Curiosity | Small responsive hints on approach — **H** | Layers that part to show more — **H** (M5) | Short delay between action and partial answer — **H** | Explorable, low-cost probing; reversible — **H** (M6) | Questions posed before answers (TP-E05) — **H** (M4) |
| Excitement | Fast, overshooting, frequent — **D** | Rapid parallax or z-movement — **D** | Short durations, quick cuts — **D** | Immediate, exaggerated feedback — **D** | Escalation to a single climax — **H** (M7) |
| Confidence | Minimal, decisive, no bounce — **D** | Flat or one clear elevation — **D** | Fast and consistent — **D** | Predictable; one primary action — **H** | Claim → proof → action — **D** |
| Trust | Functional only; nothing that obscures content — **H** | Flat; no visual trickery — **D** | Stable; no surprise changes — **H** | Reversible actions, visible state, honest affordances (TP-E17) — **H** | Evidence before request; disclosed limits — **H** |
| Calm | Slow, low amplitude, or none — **H** | Shallow, soft gradients — **D** | Long durations, gentle easing — **D** | Low demand; nothing time-limited — **H** | Even pacing; high rest share (RR-0E01 §5) — **H** |
| Luxury | Slow, restrained, exact — **D** | Subtle material depth; soft specular detail — **D** | Unhurried; deliberate delay tolerated — **D** | Few, precise interactions; generous hit areas — **D** | Provenance and making — **D** |
| Mystery | Slow drift, partial occlusion changes — **H** | Deep, obscured layers — **H** (M5) | Withheld beats; irregular intervals — **H** (M4) | Discovery by exploration; not everything labelled — **H** | Non-linear or withheld exposition — **H** |
| Intimacy | Small, near-still; breathing-scale changes — **H** | Shallow, close — **D** | Human tempo; no rush — **D** | One-to-one responses; remembered choices — **H** | First-person, single voice — **D** |
| Anticipation | Progress toward a visible goal — **H** (M4) | Destination visible in the distance (TP-E15) — **H** | Accelerating cadence — **H** | Stepwise commitment; preview of next state — **H** | Set-up with promised pay-off — **H** (M4) |
| Intellectual engagement | Explanatory transitions only (state A to B) — **H** | Layered detail on demand — **H** | Reader-controlled — **H** | Manipulable models; adjustable parameters — **H** (M3) | Argument structure: claim, evidence, objection — **D** |

Grade census for the 110 cells: 2 marked **S→H** (a retrieved
colour–emotion mechanism applied by hypothesis), 64 **H**, 44 **D**. None
is V. None is S as a web claim.

### 3.3 Counterexamples and cultural caveats (one per emotion, more where known)

| Emotion | Counterexample or caveat |
| --- | --- |
| Wonder | Awe can be negative or threatening (EV-E00F); vast imagery is also a stock cliché, and scale on a 390 px screen is nominal. Wonder at intricacy needs no vastness. |
| Curiosity | Incompleteness is appraised as interesting only if it seems resolvable (EV-E010); otherwise it reads as broken or evasive. Curiosity devices raise task cost (EV-E009). |
| Excitement | High arousal is not valenced: the same levers produce anxiety or irritation. Saturation preferences vary by gender and education (EV-E012). Fast motion is an accessibility hazard. |
| Confidence | Assertive minimalism reads as arrogance or emptiness when claims lack proof; confident typography cannot substitute for evidence. |
| Trust | Conventionality aids trust only where the convention is trusted; in categories with a history of slick fraud, polish can lower trust (H). Trust signals are strongly content-based (who, proof, policies), so visual levers may be marginal. Colour meanings for "trustworthy" are not cross-culturally fixed (R). |
| Calm | Low-saturation, low-contrast palettes fail contrast gates; "calm" achieved by removing information frustrates task users. The arousal findings are for isolated colours (EV-E00E). |
| Luxury | The sparse/dark code is a Western late-20th-century convention; other markets associate luxury with abundance, ornament, red or gold (R — a cultural lead, not retrieved). Overuse by mass brands erodes the signal. Small low-contrast type is an accessibility failure. |
| Mystery | Preference for mystery in landscapes is disputed and sometimes negative (EV-E008). Obscurity is hostile to low-vision users and to anyone needing information quickly. |
| Intimacy | Simulated intimacy from an organisation can read as manipulative; norms of interpersonal distance and directness differ by culture (R). Personalisation raises privacy concerns. |
| Anticipation | Anticipation is delay; if the pay-off is weak the net effect is negative (EV-E004 on unresolved tension). Countdown devices are also a manipulative-pattern risk. |
| Intellectual engagement | Density rated appealing by some groups is rated unappealing by others (EV-E012); complexity–liking relations are unsettled (EV-E005). Marginalia collapse on mobile. |

## 4. How the framework may be used (D)

1. **State the emotional objective as a falsifiable target**: "after 10 s,
   at least X of N participants choose 'calm' among the eleven terms for
   variant A more often than for baseline" — not "make it feel calm".
2. **Decode, then depart.** Use the row to identify the category code.
   Keep at most two conventional levers so the intent is legible; choose
   the remaining levers from *outside* the row's cliché, guided by the
   mechanism column in section 2 rather than by the conventional setting.
   This is a design rule (D) aimed at the sameness risk; whether it
   preserves emotional legibility is HY-E023.
3. **Check conflicts with gates first.** Any lever that reduces contrast,
   hides content, adds motion or delays tasks is checked against the
   accessibility, function and performance gates before aesthetics.
4. **Never score emotion with a model and report it as felt.**

### Lever interactions that the table hides

- Palette × imagery: a calm palette around an arousing image yields the
  image's arousal (H).
- Motion × timing × task: the same slow easing is "luxurious" on a
  showcase and "sluggish" on a checkout (H; team H owns motion).
- Narrative × everything: copy tone can invert the reading of any visual
  lever (H; Writing Engineering owns expression).

## 5. Hypotheses and tests

| ID | Statement | Alternative explanations | Falsification test | Status | Evidence |
| --- | --- | --- | --- | --- | --- |
| HY-VE-VX-2026-E020 | For matched content, a variant built from one row's levers is labelled with that row's emotion by human raters above chance (1/11) and above the baseline variant. | Raters decode category convention rather than feel the emotion; copy cues leak intent. | Forced-choice labelling plus a separate self-report of felt state; copy held constant. Chance-level labelling falsifies the row. | untested | — |
| HY-VE-VX-2026-E021 | The eleven emotions are not discriminable from visual levers alone; raters reliably separate at most 4–6 clusters (e.g. calm/luxury/intimacy; wonder/mystery; excitement/anticipation; trust/confidence; curiosity/intellectual engagement). | Poor stimuli rather than true non-separability. | Confusion matrix over variants; if all eleven are separated above chance the hypothesis is contradicted and the full row set is justified. | untested | — |
| HY-VE-VX-2026-E022 | Content and copy explain more variance in emotion labels than all visual levers combined. | Lever manipulations too weak. | 2×2: neutral vs emotive copy × neutral vs art-directed visuals; compare effect sizes. If visuals dominate, contradicted. | untested | EV-E00F, EV-E010 |
| HY-VE-VX-2026-E023 | "Decode, then depart" (two conventional levers + non-conventional remainder) preserves emotion-label accuracy while raising rated originality relative to the full-convention variant. | Originality ratings track unfamiliarity only; label accuracy is carried by copy. | Three arms: full convention, decode-then-depart, no convention. Loss of label accuracy in the middle arm falsifies. | untested | — |
| HY-VE-VX-2026-E024 | Saturation raises rated arousal of full pages as it does for colour patches. | On pages, saturation co-varies with image content and perceived "cheapness". | Same layout, palette saturation scaled in three steps with lightness contrast held; arousal ratings. Flat response falsifies the transfer of M1. | untested | EV-E00E |
| HY-VE-VX-2026-E025 | Row effects differ across cultural groups by more than within-group rater noise for luxury, trust and intimacy. | Sampling artefacts; translation of emotion words. | Requires cross-cultural recruitment with translated, back-translated terms. Not possible in this programme. | untested | EV-E012 |
| HY-VE-VX-2026-E026 | AI evaluators assign row emotions to variants with high mutual agreement but agreement with human labels is unknown and may be low. | — | Compute AI–AI agreement now (possible, labelled AI); AI–human agreement only when human data exists. Until then AI labels are exploratory. | untested | — |

### Measurement notes

- Use both forced choice (which term) and dimensional ratings (valence,
  arousal) so that results connect to EV-E00E. Emotion words need
  definitions shown to raters; several of the eleven (luxury, intellectual
  engagement) are not emotions in the affective-science sense but
  evaluations or stances. The framework keeps the mandate's list but flags
  this as a construct-validity problem for team F.
- Exposure duration changes what is measured: first-impression appeal and
  felt emotion after exploration are different constructs.
- Minimum reporting: confusion matrix, per-row hit rate with interval,
  rater agreement, and the baseline variant's labels.

## 6. Evidence records specific to this report

| ID | Claim | Source | Grade | Method / limits |
| --- | --- | --- | --- | --- |
| EV-VE-VX-2026-E020 | Cell grade census: 110 cells; 2 S→H, 64 H, 44 D; 0 verified. | This document, counted by script over the two tables in this session | V (count) | A description of the framework's own evidential weakness, not a finding about emotion. |
| EV-VE-VX-2026-E021 | Several mandate "emotions" (luxury, intellectual engagement, trust, confidence) are evaluative stances rather than basic or appraisal-defined emotions. | Author's analysis against EV-E00F and EV-E010 | H | Needs review by team D/F; no taxonomy source was retrieved for this specific claim. |

## 7. Unresolved questions

- Is there any retrievable study that manipulates art-direction levers on
  realistic pages and measures discrete emotions? None was found in this
  team's searches; absence here is not evidence of absence.
- Which of the eleven terms survive a discriminant test?
- How large is the content/copy effect relative to visual levers?
- Which cultural groups are the Echelon products' audiences, and do the
  category codes in the luxury, trust and intimacy rows apply to them?
