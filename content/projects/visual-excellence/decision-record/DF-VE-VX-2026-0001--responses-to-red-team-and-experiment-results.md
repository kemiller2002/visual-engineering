---
id: DF-VE-VX-2026-0001
title: Decisions after the red-team review and the two experiments
project: visual-excellence
document_type: decision-record
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: medium
canonical: false
author_agent: Anthropic Claude (lead)
purposes: [decide, reference]
audiences: [researcher, contributor, practitioner]
---

# Decisions after the red-team review and the two experiments

Inputs: red-team review `RR-VE-VX-2026-0601`, lab results
`RR-VE-VX-2026-0F02`, pipeline results `RR-VE-VX-2026-0505`, corpus pilot
`RR-VE-VX-2026-0B01`. Each decision is the lead's; none was reviewed by a
human. "Accepted" means the criticism is taken as correct.

## D1. Requirements are re-tiered (accepted)

The 28 proposed Forma and Forma Studio requirements in
`RR-VE-VX-2026-0C02` are re-tiered as the red team proposes:

- **Ready to propose on engineering or accessibility grounds (8):** C001,
  C003, C004, C011, C012, C016, C026, C028.
- **Wording or low priority (3):** C007, C010, C015.
- **Experiment first / script first (13):** C014; the display-size and
  optical parts of C005; C013; C017–C025; C027.
- **Already conditional, stay conditional (4):** C002, C006, C008, C009.

Nothing has been filed in the Forma or Forma Studio repositories, and
nothing should be until a human owner reads this list.

Adopted as programme rules: RQ-VE-VX-2026-6001 (no requirement may cite an
AI rating as rationale until the instrument is compared with humans or a
second model family) and RQ-VE-VX-2026-6002 (blind paths and prompts carry
no condition tokens; filled prompts are recorded).

## D2. The seven-agent pipeline is not recommended (new, from results)

`RR-VE-VX-2026-0505`: multi-pass pages were chosen in 0 of 16 judgments
against single pass. The Creative Director, Visual Critic and Evolution
Engine specifications (`0501`–`0503`) stay as research constructs. Their
role requirements (RQ-5001–5006) are "experiment first".

## D3. Gates sit outside the creative loop (new, from results)

`RR-VE-VX-2026-0F02`: creators reported every variant clean; the
independent runner failed three, all concept-led. Any workflow must run
gates independently of the creating agent, and a concept-led page is not
"done" on the creator's word.

## D4. AI evaluation is a development signal only (accepted)

Reasons recorded in the two experiment reports: circular rubric, low
agreement on craftsmanship (α 0.26), unanimous preference between two
identical images, small label effect. VEI v0.1 is frozen as used; a v0.2
must remove or define the "award-calibre" anchor and let a refined
conventional page reach the top of at least some dimensions.

## D5. Corrections to team reports (accepted)

| Report | Problem | Action |
| --- | --- | --- |
| `0A01` finding 3 | "Accessibility is in no primary rubric" is wrong: the Webby criteria name disability inclusion under Visual Design (EV-VE-VX-2026-6008) | Erratum added at the top of `0A01`; HY-A006 is **untested** |
| `0A01` EV-A013, EV-A014 | FWA data came from `/api/` paths that the site's robots.txt disallows | **Withdrawn from use.** The numbers stay visible for the record with this note; no conclusion may rest on them. This includes the "AI critic scores did not separate winners" observation |
| `0C02` C014 | Named test cannot test the requirement | Demoted (D1) |
| `0C02` C017, C019, C022, C025 | Labelled P1 against the document's own "scripts first" | Demoted (D1) |
| `0901` vs `0C03` | Enterprise default "refined conventional" against choosing Echelon Foundry for concept-led redesign | Unresolved. The lab's enterprise brief gives one data point: concept B scored 2.25 on emotional fit against 4.0 for concept A. Left as an open question |
| `0901` | g = 0.29 for a 2026 meta-analysis could not be found on the cited page | Treat as unverified wherever used |
| Pipeline README | Said "designed, not run" | Corrected |
| Lab blind set | Seed shipped to evaluators | Removed before the evaluation ran |

## D6. Robots lapses (disclosed)

Three agents (teams A, B/G and M) requested `thefwa.com/api/...` before
reading the site's robots.txt, which disallows it. B/G deleted the
responses unused; M's two requests were verification only; A's are
withdrawn under D5. No login, paywall or anti-bot measure was bypassed.
Rule for future runs: fetch and parse robots.txt before the first request
to any host, in code, not by instruction.

## D7. Not done, by decision

- No human participants were recruited (not authorised).
- No award submission, purchase or production change.
- Private Echelon repositories were not accessed.
- The red team's free experiments 1–5 and 7 were not run before unsealing
  the results, against its advice; experiment 1's point (noise floor) was
  met by accident in the pipeline evaluation (identical captures, unanimous
  preference).

## D8. After the follow-up (2026-12-22, WI-0025)

`RR-VE-VX-2026-0F04`: an effort-matched conventional page beat the earlier
refined page in 48 of 48 AI judgments, and without a rubric it beat the
concept-led page in 18 of 24. Decisions:

- The lab finding "concept-led is preferred" is downgraded to "preferred
  under a novelty-weighted rubric". It may not be cited as support for any
  requirement.
- D3 is widened: gate failure followed ambition, not concept. Gates apply
  to every generated page.
- The noise-floor method (exact duplicates) is withdrawn; evaluators hash
  files. Future blind sets must use re-captured copies or evaluators
  without file tools.
- The human study, if authorised, compares concept-led against
  effort-matched conventional pages and asks both questions.
