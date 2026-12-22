---
id: RR-VE-VX-2026-0E03
title: Signature moments and craftsmanship — definitions, criteria, ablation design and a checkable craft catalogue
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
audiences: [researcher, practitioner, contributor]
---

# Signature moments and craftsmanship

## Executive summary

- A **signature moment** is defined operationally so that it can be removed
  in an ablation: a bounded, original element whose removal leaves content,
  function and navigation intact. Six types are distinguished. The claim
  that signature moments disproportionately drive memorability is **H**; no
  source retrieved by this team tested it on web pages, and human recall
  data are required to test it.
- A purposeful-vs-gimmick rubric of seven criteria is proposed (D). Its
  inter-rater reliability is unknown.
- The claim "static work can excel" is restated as a testable prediction:
  three of the six signature types need no motion, and a static-signature
  variant should not be recalled less than a motion-signature variant when
  both are original and on-concept.
- The craft catalogue has **26 items** (machine-readable copy:
  `machine-readable/craft-checklist-v0-1.json`). 14 inspections are
  machine-computable, 11 partly, 1 not. For 23 of 26 the expected marginal
  benefit is grade **H**; 2 rest on a retrieved accessibility standard
  (benefit to affected users, not an aesthetic benefit); 1 is recalled
  only. Nine items overlap acceptance gates and are therefore not optional
  polish.
- A single rule separates optical exception from mechanical inconsistency:
  an exception recurs, improves the perceived relation while breaking the
  box relation, and can be stated as a rule.

Evidence records `EV-VE-VX-2026-E001`–`E014` are defined in
`RR-VE-VX-2026-0E01`. Records E030–E033 are defined in section 7.

## Part A — Signature moments

### A1. Definition (D)

A signature moment is an element of a page or flow that satisfies all of:

1. **Bounded** — it occupies an identifiable region or interval (one
   composition, one transition, one sequence).
2. **Original** — it is not a stock component or a recognisable borrowing
   from an identifiable work (see anti-imitation rules, RR-0E04).
3. **Concept-bearing** — it expresses the page's stated creative concept;
   a one-sentence account of what it says about the subject can be written.
4. **Ablatable** — it can be replaced by a competent conventional
   equivalent without removing content, function or navigation.
5. **Singular or few** — at most a small number per experience; frequency
   destroys the property (see TP-E07 dynamic range budget).

Criterion 4 is what makes the construct testable: if removal changes
content or function, the comparison is confounded and the element is a
feature, not a signature.

### A2. Taxonomy

| Type | What is distinctive | Needs motion? | Typical conventional replacement in an ablation |
| --- | --- | --- | --- |
| S1 Opening composition | The first-viewport arrangement of type, image and space | No | Centred headline, sub-line, button, generic image |
| S2 Image sequence | A set of images whose order and relation carry meaning | No | The same images in a uniform grid |
| S3 Transition | The way one state or section becomes another | Yes | Instant change or a default cross-fade |
| S4 Demonstration | The subject shown doing what it does (a working model, a live sample) | Sometimes | A static screenshot plus description |
| S5 Reveal | Withheld content disclosed at a chosen point | Sometimes (a static reveal can be a page-turn or a scroll boundary) | The same content shown immediately |
| S6 Type treatment | Lettering or typographic arrangement specific to this content | No | The same words in the standard heading style |

S1, S2 and S6 are fully static; S4 and S5 have static forms. This is the
structural basis for the claim that static work can excel.

### A3. Purposeful versus gimmick — rubric (D)

Score each criterion 0 (fails), 1 (partly), 2 (meets). A signature is
treated as purposeful only if criteria P1–P3 each score 2 and no gate
criterion (P6, P7) scores 0. The thresholds are a design choice.

| # | Criterion | Question | Evidence to record |
| --- | --- | --- | --- |
| P1 | Concept link | Can a reviewer who has not seen the brief state what the moment says about the subject, and does it match the brief? | Blind paraphrase vs brief |
| P2 | Transfer failure | Would the moment make equal sense on an unrelated subject? If yes, it is decoration. | Substitution thought-test, written |
| P3 | Content survives | With the moment removed, are all content and tasks still available? (Otherwise it is a feature.) | Ablation build passes function tests |
| P4 | Repeat exposure | Is it tolerable on the fifth visit, or skippable? | Skip/short path exists; duration |
| P5 | Economy | Is it the only maximal-emphasis event (or one of very few)? | Count of maximal events |
| P6 | Access gate | Is the meaning available with reduced motion, keyboard only, screen reader, 200 % text and a 390 px viewport? | Gate results |
| P7 | Cost gate | Does it stay within the performance budget and not delay the primary task? | Load and interaction timings |

Gimmick indicators (any one is a warning): it would work unchanged for a
competitor; it delays the first meaningful content; it requires
instructions; it is the only thing reviewers mention **and** they cannot
say what the site is for; it disappears on mobile with nothing in its place.

Counter-position to record: "gimmick" is partly a judgement of taste and
period. Devices condemned as gimmicks in one decade become conventions and
then clichés. The rubric tests purpose and cost, not taste, and will pass
some work that critics dislike.

### A4. Mechanism candidates and their evidence

| Candidate mechanism | Statement | Evidence | Caveat |
| --- | --- | --- | --- |
| Distinctiveness | An item unlike its neighbours is recalled better. | **R** (isolation / von Restorff effect; not retrieved here) | Predicts recall of the moment, not of the brand or message. |
| Peak weighting | Retrospective evaluation over-weights the most intense point. | EV-E011 (S) | Weak for long, multidimensional episodes. |
| Interest appraisal | Novel but comprehensible things hold attention. | EV-E010 (S, secondary) | A novel but incomprehensible moment should backfire. |
| Value ratio | A moment raises benefit; if it raises effort more, attention drops. | EV-E009 (S) | Museum setting. |
| Signal of care | An expensive, well-resolved moment signals investment. | EV-E00D (S, normative only) | Whether users infer care is H. |

A competing account must be kept in view: **vividness without linkage**.
A striking moment may be remembered while the organisation, product or
message is not, or may be misattributed. Any memorability test therefore
needs separate measures for (a) recognising the moment, (b) recalling what
the site was for, and (c) attributing it to the right source.

### A5. Ablation test design

Unit: one lab brief with fixed content, function and navigation.

| Arm | Description |
| --- | --- |
| A0 | Refined conventional variant, no signature (control) |
| A1 | A0 + static signature (S1, S2 or S6) |
| A2 | A0 + motion signature (S3 or S5) of comparable build effort |
| A3 | A1 with the signature replaced by an equally large, equally salient but **off-concept** element (placebo for sheer salience) |
| A4 | A1 with content order shuffled around the signature (tests position rather than the element) |

Controls and measurements:

- Match total image area, largest type size and page weight between A1 and
  A3 so that A1 − A3 isolates concept linkage from salience.
- Gates (accessibility, function, performance) are run on every arm; a
  failed gate removes the arm from aesthetic comparison and is reported.
- Human outcomes (pending authorisation; none collected): free recall of
  page content at a short and a long delay; recognition of the signature
  among foils; recall of site purpose; source attribution; rated quality.
  Between-subjects assignment, since recall cannot be un-exposed.
- AI outcomes (exploratory only, labelled `evaluator: ai`): blind critic
  descriptions of "what stood out" and whether the stated concept is
  recovered. These measure describability by a model, not memory.
- Pre-stated interpretation: the signature hypothesis needs A1 > A0 **and**
  A1 > A3 on purpose-recall or attribution, not merely on recognition of
  the moment. A1 ≈ A3 means salience, not signature. A2 > A1 on every
  measure would contradict "static can excel" for that brief; A1 ≥ A2
  supports it.

### A6. Hypotheses

| ID | Statement | Alternative explanations | Falsification test | Status | Evidence |
| --- | --- | --- | --- | --- | --- |
| HY-VE-VX-2026-E030 | Adding one purposeful signature moment to a refined conventional page increases delayed recall of the site's purpose. | Extra exposure time; salience alone; novelty of any change. | A1 vs A0 and A1 vs A3 with exposure matched. | untested | EV-E011 |
| HY-VE-VX-2026-E031 | An on-concept signature outperforms an equally salient off-concept element on purpose-recall and attribution, though not necessarily on recognition of the element. | Off-concept placebo is simply worse-made. | A1 vs A3 with blind craft ratings as covariate. | untested | EV-E010 |
| HY-VE-VX-2026-E032 | Static signatures (S1, S2, S6) are not recalled less than motion signatures of comparable effort. | Effort matching is imperfect; motion draws attention at exposure but may impair content reading. | A1 vs A2; equivalence margin pre-stated. | untested | — |
| HY-VE-VX-2026-E033 | Beyond a small number, additional signature moments reduce recall of each (dilution). | Longer page; fatigue. | Dose arms with 1, 3 and 6 moments on equal page length. | untested | — |
| HY-VE-VX-2026-E034 | Reviewers applying the P1–P7 rubric independently reach acceptable agreement on purposeful vs gimmick. | Rubric wording too vague; reviewers share a model family (correlated error). | Two independent annotators on lab variants; weighted kappa. Low agreement means the rubric is not yet a measurement. | untested | — |
| HY-VE-VX-2026-E035 | Signature moments are recalled but the site is not correctly attributed in a non-trivial share of cases (vividness without linkage). | — | Attribution measure in the human protocol. If attribution tracks moment recall closely, contradicted. | untested | — |

## Part B — Craftsmanship

### B1. What "craft" is taken to mean (D)

Craft is the degree to which every visible decision is resolved at the
level of detail at which it will be perceived, including states and sizes
the author did not design first. Rams's formulation — "Nothing must be
arbitrary or left to chance" (EV-E00D) — is a norm, not evidence. Whether
users perceive resolved detail, and whether it changes any outcome, is the
open empirical question.

### B2. Optical exception versus mechanical inconsistency

A deviation from the regular (grid, scale, token) is an **optical
exception** only if all three hold:

1. **Recurrence** — it appears in every instance of the same situation;
2. **Direction** — it moves the *perceived* relation (ink edge, pixel
   centroid, apparent weight) closer to regular while the *box* relation
   departs from regular;
3. **Statability** — it can be written as a rule ("triangular icons are
   shifted toward their point by a fixed fraction of their width").

A deviation that occurs once, differs between instances, or cannot be
stated is a **mechanical inconsistency**. This turns part of a taste
judgement into a check: a tool can list off-scale values and whether they
recur; a human or a declared rule decides direction.

Limit: recurrence can also be a consistently repeated mistake. Criterion 2
needs measurement of ink or centroid, not only box geometry.

### B3. Catalogue

`Machine` = whether the *inspection* is computable. `Benefit` and `Effort`
are the author's ordinal estimates. `Grade` grades the claim that fixing
the detail yields that benefit. Full per-item rules for defect versus
exception are in the JSON file.

| ID | Detail | How to inspect | Machine | Benefit (est.) | Effort (est.) | Grade | Gate |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CR-VE-VX-E01 | Baseline alignment across adjacent text blocks | Compare first-baseline positions of siblings | yes | low–medium | medium | H | — |
| CR-VE-VX-E02 | Optical edge alignment of large type | Compare ink edges at 400 % | partial | low | medium | H | — |
| CR-VE-VX-E03 | Icon optical centring | Pixel centroid vs container centre | partial | low | low | H | — |
| CR-VE-VX-E04 | Icon-to-text vertical alignment | Icon centre vs cap-height midpoint | partial | low–medium | low | H | — |
| CR-VE-VX-E05 | Crop quality | Human review per breakpoint, sets side by side | no | medium–high | medium | H | — |
| CR-VE-VX-E06 | Crop robustness across breakpoints | Annotated focal point inside visible region | partial | medium | medium | H | — |
| CR-VE-VX-E07 | Image rendering quality | Natural vs rendered size, aspect, layout shift | yes | medium | low | H | yes |
| CR-VE-VX-E08 | Letterspacing by size | Tabulate tracking vs size and case | yes | low–medium | low | H | — |
| CR-VE-VX-E09 | Hanging punctuation / optical margin | Blocks starting with quotes; ink edge | partial | low | low–medium | H | — |
| CR-VE-VX-E10 | Widows, orphans, short last lines | Last-line width from line boxes | yes | low–medium | low | H | — |
| CR-VE-VX-E11 | Measure and rag | Characters per line; rag review | yes | medium | low | H | — |
| CR-VE-VX-E12 | Micro-typography | Text scan; numeric features in tables | yes | low | low | H | — |
| CR-VE-VX-E13 | Border and divider subtlety | Border contrast; doubled borders | partial | low–medium | low | H | yes |
| CR-VE-VX-E14 | Spacing scale with optical exceptions | Histogram of spacing vs tokens | yes | medium | medium | H | — |
| CR-VE-VX-E15 | Radius consistency and nesting | Inner vs outer minus padding | yes | low | low | H | — |
| CR-VE-VX-E16 | Shadow and elevation consistency | Parse shadow values and directions | yes | low | low | H | — |
| CR-VE-VX-E17 | Neutral consistency and text contrast | OKLCH spread; contrast per pair | yes | low–medium | low | H | yes |
| CR-VE-VX-E18 | Interactive state completeness | Component × state matrix, forced states | yes | medium–high | medium | H | yes |
| CR-VE-VX-E19 | Focus indicator quality | Scripted tab traversal with captures | partial | high for keyboard users | low–medium | S | yes |
| CR-VE-VX-E20 | Content state completeness | Inject empty, slow, failed, long data | partial | medium–high | medium–high | H | yes |
| CR-VE-VX-E21 | Motion timing and easing consistency | Enumerate durations and easings | yes | low–medium | low–medium | H | — |
| CR-VE-VX-E22 | Reduced-motion equivalents | Capture under emulation; diff end states | partial | high for affected users | low–medium | S | yes |
| CR-VE-VX-E23 | Cursor behaviour | Computed cursor vs role; lag recording | partial | low | low | H | — |
| CR-VE-VX-E24 | Target size and hit area | Bounding boxes at mobile viewport | yes | medium | low | R | yes |
| CR-VE-VX-E25 | Responsive detail between breakpoints | Width sweep; overflow and overlap | yes | medium–high | medium | H | yes |
| CR-VE-VX-E26 | Edge chrome (selection, scrollbar, favicon, print, dark parity) | Manual checklist with emulation | partial | low | low | H | — |

Counts (computed from the JSON in this session): 26 items; inspection
machine-checkable yes 14, partial 11, no 1; grades H 23, S 2, R 1;
gate-related 9.

### B4. Honest reading of the catalogue

- **The benefit column is guesswork.** No retrieved study isolates the
  effect of, for example, hanging punctuation or nested radii on any user
  outcome. The plausible mechanisms are (a) fluency from regularity (R),
  (b) inference of care, (c) absence of distraction. None has been tested
  here.
- **Individual details are probably below threshold.** A reasonable prior
  (H) is that most single items are imperceptible to most users at normal
  viewing, and that any effect is cumulative and non-linear — which is
  what the mandate's "individually good elements may form an ordinary
  whole" would predict in reverse. This is HY-E037.
- **The highest-value items are the gate-related ones**, because their
  benefit does not depend on aesthetics: state completeness, focus,
  reduced motion, responsive integrity, content states, contrast. A
  programme that polishes hanging punctuation before these has its
  priorities inverted (D).
- **Machine-checkable inspection is not machine-checkable judgement.** For
  all 14 "yes" items the tool produces a list; classifying each entry as
  defect or exception needs the three-part rule and, for criterion 2,
  usually a human.
- **Craft can be gamed and can homogenise.** A checker that rewards zero
  off-scale values penalises legitimate optical exceptions; one that
  rewards many durations penalises restraint. No craft count should enter
  a score as "more is better".
- **Platform limits (EV-E031).** As retrieved (sources dated 2025),
  `hanging-punctuation` was not Baseline and `text-wrap: pretty` lacked
  Firefox support; current status in December 2026 was not re-verified.
  Some craft items therefore have real cross-browser cost.
- **Motion timing has no retrieved authoritative numbers.** The official
  Material Design 3 token page was not returned; a secondary source lists
  durations from 50 ms to 1000 ms (EV-E032, low quality). No specific
  duration is recommended in this report.

### B5. First-pass versus refined: marginal-benefit experiment

Design (uses the lab's `v1-baseline` → `v2-refined` structure):

1. Take a first-pass variant. Run the catalogue; record every finding.
2. Produce refinement passes that fix one **category** at a time
   (alignment, typography, imagery, surface, states, motion, responsive),
   logging effort (edits, lines changed, elapsed agent time) per category.
3. Evaluate each cumulative pass blind against the previous one:
   gates; AI critic pairwise preference (labelled AI); human pairwise
   preference when authorised.
4. Report a marginal curve: preference gain per unit effort by category,
   with order randomised across replicates, because the gain from a
   category depends on what was already fixed.

Pre-stated outcomes that would count against the craft thesis: no
detectable preference between first-pass and fully refined variants; or
the entire gain arriving from the gate-related categories alone.

### B6. Hypotheses

| ID | Statement | Alternative explanations | Falsification test | Status | Evidence |
| --- | --- | --- | --- | --- | --- |
| HY-VE-VX-2026-E036 | Fully refined variants are preferred to first-pass variants of the same design in blind pairwise comparison by humans. | Refinement also changed content emphasis; raters detect "newer". | B5 with content frozen and order randomised. Preference near 50 % falsifies. | untested | — |
| HY-VE-VX-2026-E037 | Single-category craft fixes are individually undetectable (pairwise preference near chance) while the full set is detectable — a cumulative, non-additive effect. | Insufficient power per category. | B5 marginal curve; if one or two categories carry the whole effect, the cumulative claim is contradicted. | untested | — |
| HY-VE-VX-2026-E038 | Gate-related craft categories (states, focus, responsive, content states) account for more of the preference gain per unit effort than optical categories (alignment, punctuation, radii). | Raters in a static-capture test cannot see states at all, biasing against them. | B5 with interactive evaluation, not screenshots only. | untested | — |
| HY-VE-VX-2026-E039 | The three-part exception rule yields acceptable inter-annotator agreement on "defect vs exception" for off-scale spacing values. | Annotators share training (correlated). | Two independent annotators on the off-scale list from a lab variant; kappa. | untested | — |
| HY-VE-VX-2026-E03A | The count of unclassified off-scale spacing and near-duplicate values (radii, shadows, durations) is lower in award cohort pages than controls. | Award sites use heavier bespoke CSS, which may raise counts; minified atomic CSS confounds extraction. | Corpus computation by the feature team; holdout reported. Either direction is informative. | untested | — |
| HY-VE-VX-2026-E03B | AI visual critics detect optical-alignment defects from screenshots less reliably than a DOM-based checker does. | Depends on resolution supplied to the critic. | Seed known defects (1–3 px) into lab variants; compare detection rates. Fully testable without humans. | untested | — |

## 7. Evidence records specific to this report

Retrieval date 2026-12-19.

| ID | Claim | Source | Grade | Method / limits |
| --- | --- | --- | --- | --- |
| EV-VE-VX-2026-E030 | WCAG 2.2: moving content that starts automatically and lasts over five seconds needs a pause/stop/hide mechanism (2.2.2, A); non-essential interaction-triggered motion can be disabled (2.3.3, AAA); focus appearance has minimum area and contrast (2.4.13, AAA). | https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide ; https://w3c.github.io/wcag/understanding/animation-from-interactions ; https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ | S (search summaries of W3C pages) | Normative text not read in full here; levels differ (A vs AAA) and must not be conflated. Team H / gates own the authoritative reading. |
| EV-VE-VX-2026-E031 | CSS `hanging-punctuation` is flagged not Baseline; `text-wrap: pretty` available in Chromium and Safari with Firefox missing as of the 2025 sources. | https://developer.mozilla.org/docs/Web/CSS/hanging-punctuation ; https://caniuse.com/css-hanging-punctuation ; https://caniuse.com/wf-text-wrap-pretty | S (search summaries; sources dated 2025) | Support tables change; not re-verified against December 2026 browsers. |
| EV-VE-VX-2026-E032 | A secondary reference lists Material 3 duration tokens ranging from 50 ms to 1000 ms. | https://skill-wiki.github.io/atom/android-compose/rule-motion-easing-tokens (via search) | S (low quality) | Official token page not retrieved; do not cite values as authoritative. |
| EV-VE-VX-2026-E033 | Craft catalogue census: 26 items; machine-checkable inspection yes 14 / partial 11 / no 1; grades H 23, S 2, R 1; gate-related 9. | `machine-readable/craft-checklist-v0-1.json` | V (count) | Describes the catalogue, not the world. |

## 8. Unresolved questions

- Is there any human evidence on web pages that a single distinctive
  moment improves recall of *purpose* rather than of the moment?
- What is the perceptual threshold for misalignment at common viewing
  distances and pixel densities? (Team D may hold vernier-acuity
  literature; none was retrieved here.)
- Does craft perception differ between designers and non-designers enough
  that award juries and users would disagree? Plausible, untested.
- Can the P1–P7 rubric and the exception rule reach usable agreement?
