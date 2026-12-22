---
id: RR-VE-VX-2026-0F04
title: Follow-up results — effort-matched baselines, rubric swap and evaluator noise floor
project: visual-excellence
document_type: experiment-report
status: draft
version: 0.1
work_item: WI-0025
created: 2026-12-22
updated: 2026-12-22
confidence: low
canonical: false
author_agent: Anthropic Claude (lead)
purposes: [verify, reference]
audiences: [researcher, contributor]
---

# Follow-up results — effort-matched baselines, rubric swap and evaluator noise floor

Results of the pre-registered follow-up `RR-VE-VX-2026-0F03`. **No human
took part.** Creators and evaluators are AI agents of one model family
(three models). All numbers are grade **V**, computed from
`experiments/ex-ve-vx-001/lab/results/followup/`.

## 1. Headline

The "excellence gap" reported in `RR-VE-VX-2026-0F02` does not survive
these controls.

| Hypothesis | Outcome | Counts (pooled; photography / fiction serial / enterprise) |
| --- | --- | --- |
| F009 concept-led > effort-matched conventional, with rubric | **mixed** | 20 of 24 (4 of 8 / 8 of 8 / 8 of 8) |
| F010 effort-matched > earlier refined page, with rubric | **supported** | 24 of 24 |
| F011 concept-led > refined, without rubric | **mixed** | 40 of 48 (8 of 16 / 16 of 16 / 16 of 16) |
| F012 concept-led > effort-matched, without rubric | **contradicted** | 6 of 24 (0 of 8 / 0 of 8 / 6 of 8) |

Reading, under the rules fixed in advance:

- **Effort explains much of the gap.** A fresh agent told only to make the
  best conventional page beat the earlier "refined" page in every one of
  48 judgments across both arms. The earlier refined pages were weak
  comparators.
- **The rubric explains much of the rest.** With the VEI rubric, evaluators
  chose the concept-led page over the effort-matched one in 20 of 24
  judgments. With no rubric and the question "which page would better serve
  this client?", they chose the **conventional** one in 18 of 24.
- The red team's two predictions (effort confound, rubric circularity) both
  hold.

Without a rubric, mean 0–10 ratings: effort-matched 8.0 / 8.75 / 7.75;
concept-led 6.25 / 7.75 / 8.0; refined 6.0 / 6.5 / 6.5; baseline 4.5 / 4.75
/ 4.75. Enterprise is the one brief where the concept-led page holds up
without the rubric.

With the rubric, the concept-led pages still lead on `originality`
(4.0–4.25 against 2.5–3.0) and `distinctiveness`, while the effort-matched
pages equal or beat them on `craftsmanship` (3.25–3.75 against 2.5–3.75).
So the rubric arm's preference tracks the novelty dimensions, as designed
into its anchors.

## 2. Gates

Independent runner on the three effort-matched pages: photography and
enterprise pass all ten gates. The fiction-serial page **fails
motion-safety** (20 continuous animations, no pause control), although its
creator was asked only for a conventional structure. Gate failure in this
lab therefore follows ambition and effort, not concept-led design as such.
This weakens the reading of F006 in `0F02` ("only concept-led pages fail").

## 3. Noise floor: the measurement was defeated

Each set hid six byte-identical duplicates. **All eight evaluators found
them**, at least five by hashing the files, and then gave duplicates
identical ratings on purpose and marked their forced choices as arbitrary.

- Duplicate rating difference: 0 on all 312 comparisons — by the
  evaluators' deliberate choice, so this is **not** a noise estimate.
- Choices between identical pages: left side in 46 of 48. Evaluators said
  so themselves. When forced to choose between equals, these agents pick
  "left"; any small left-side excess in close comparisons should be read
  with that in mind.
- Consistency across ids (same comparison under two ids): 120 of 120
  groups — again not informative, because the evaluators knew which ids
  were the same page.

What was learned instead: AI evaluators with file access inspect files, not
only pictures. Exact duplicates cannot measure their noise. A valid test
needs re-captured or imperceptibly re-encoded copies, or evaluators with no
shell. In the earlier pipeline evaluation no evaluator reported detecting
the identical pair, which is why the unanimous choice there looked like a
judgment.

## 4. Departures from the pre-registration

- Two of three effort-matched creators stopped after 3 of 5 allowed cycles
  (photography used 5). Effort was offered equally, not spent equally.
- The creator task kept the phrase "order may change only where the concept
  requires", a small wording leak from the lab contract.
- Evaluators were not told to avoid file inspection.
- One evaluator in the no-rubric arm made pair choices from memory of the
  first viewing without reopening the images.
- "First-rated" share on identical pairs was 0.63–0.67; with left share at
  0.92–1.0 the tie-break is positional.

## 5. What this changes

1. `0F02` finding "concept-led preferred to refined conventional" is
   downgraded: it holds only against under-developed comparators or under a
   rubric that rewards novelty. Decision `DF-VE-VX-2026-0001` D4 stands and
   is strengthened.
2. On the question a client would ask, a well-made conventional page won
   two briefs of three. This is in line with the commercial review's
   default of "refined conventional" (`RR-VE-VX-2026-0901`) and with the
   lab's enterprise exception pointing the other way; three briefs cannot
   settle which kinds of client benefit.
3. The mandate's acceptance test remains **not met**, now with a second
   reason: the improvement itself is not robust to how the question is
   asked.

## 6. Next discriminating experiment

Unchanged in kind, sharper in content: a human forced choice (needs
authorisation) on **concept-led versus effort-matched conventional**, asked
both ways ("stronger design" and "better serves this client"). The AI
result predicts the two questions give opposite answers. If people show
the same split, "visual excellence" and "client value" are different
targets and Forma must choose which it serves.

Free work still open: effort-matched pages with gates inside the creator's
loop; duplicates that survive hashing; a second model family.

## Records

- EV-VE-VX-2026-F201 (V): effort-matched conventional chosen over earlier refined page in 48 of 48 judgments.
- EV-VE-VX-2026-F202 (V): without a rubric, effort-matched conventional chosen over concept-led in 18 of 24; with the rubric, concept-led chosen in 20 of 24.
- EV-VE-VX-2026-F203 (V): all eight AI evaluators detected hidden byte-identical duplicates; forced choices between identical pages went left in 46 of 48.
- EV-VE-VX-2026-F204 (V): an effort-matched conventional page failed the motion-safety gate.
- RQ-VE-VX-2026-F201: do human judges split the same way between "stronger design" and "better serves the client"?
