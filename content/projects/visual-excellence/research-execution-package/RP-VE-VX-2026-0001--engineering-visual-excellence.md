---
id: RP-VE-VX-2026-0001
identifier: RP-VE-VX-2026-0001
title: Engineering visual excellence — research execution package, first run
project: visual-excellence
document_type: research-execution-package
research_area: visual-excellence
discipline: [visual-design, perception, evaluation-methodology]
author_agent: Anthropic Claude (lead, with AI subagent teams)
version: 0.1.0
status: draft
confidence:
  label: low
  estimate: 0.3
  rationale: Literature findings are mostly sourced; every experimental result is AI-judged, small-N and unreplicated; no human evidence.
completion:
  state: partial
  estimate: 0.35
priority: high
work_item: WI-0024
related_projects: [forma, forma-studio]
related_documents:
  - content/projects/visual-excellence/research-journal/JR-VE-VX-2026-0001--visual-excellence-research-journal.md
  - content/projects/visual-excellence/decision-record/DF-VE-VX-2026-0001--responses-to-red-team-and-experiment-results.md
supersedes: []
superseded_by: []
tags: [rep, visual-excellence]
keywords: [award, art direction, blind evaluation, acceptance gates]
created: 2026-12-19
updated: 2026-12-19
canonical: false
purposes: [orient, integrate, verify]
audiences: [researcher, practitioner, contributor]
---

# Engineering visual excellence — research execution package, first run

# Research State Snapshot

- Theory Version: none (no theory record created).
- Knowledge Base Version: not established.
- Highest Confidence Areas: what award bodies publish about judging and fees; what Forma and Forma Studio can and cannot do today; that popular "first impression" statistics are poorly sourced.
- Lowest Confidence Areas: whether concept-led design is preferred by people; whether any of it pays; whether AI evaluation tracks human judgment.
- Largest Remaining Unknown: do humans prefer the concept-led pages, and does that preference change any outcome a client cares about?
- Active Research Streams: none running at hand-off except as listed in Handoff Instructions.
- Recently Invalidated Ideas: the seven-agent creative pipeline as a quality improver; AI evaluation as a proxy for quality; unscrolled stills as a valid capture of award sites.
- Priority Changes: human validation and capture validity now come before any tooling work in Forma Studio.

# Executive Summary

The programme asked whether "award-level visual excellence" can be
engineered and what Forma would need. In one session, AI teams produced a
sourced evidence base, a 49-site corpus pilot, two controlled experiments
with original stimuli, an independent gate runner, and an adversarial
review.

Decision-relevant result: **the mandate's acceptance test is not met.**
There is no evidence here of reproducibly improved design without
degradation of independent gates. AI evaluators strongly prefer concept-led
pages over refined conventional ones (23 of 24 judgments), but those pages
are the only ones that fail gates (3 of 6 against 0 of 6), and the
multi-agent pipeline built to produce such work lost to a single prompt in
every comparison (0 of 16).

Confidence is low. Largest caveat: every judgment of quality is AI
judgment from one model family, which also made the stimuli, and which was
shown to choose unanimously between two identical images.

**Update 2026-12-22 (WI-0025, `RR-VE-VX-2026-0F04`).** Two free follow-up
experiments weakened the one positive result. A fresh agent asked only for
the best conventional page beat the earlier refined page in 48 of 48 AI
judgments, and without a rubric it beat the concept-led page in 18 of 24.
The preference for concept-led work appears only under the novelty-weighted
rubric. Items 2 and 3 of Recommended Next Research are done; item 1 (human
study) should now compare concept-led with effort-matched conventional
pages and ask both "stronger design" and "better serves the client".

# Original Objective

Determine what distinguishes award-recognised web design from competent
design, whether it can be measured, produced on purpose by an agent
workflow, and supported by Forma and Forma Studio; and produce
implementation-ready requirements.

## Success Criterion

From the mandate: "evidence of reproducibly improved original design
without degradation of independent acceptance gates, not volume of
documents. If such evidence is absent, say so and specify the next
discriminating experiment." **Absent.** The next experiment is in
Recommended Next Research.

# Scope

## Included

Award intelligence; commercial evidence; perception literature;
cross-disciplinary principles; motion and feasibility; Forma ecosystem gap
analysis; corpus pilot with deterministic features; controlled lab (3 briefs
× 6 levels); blind AI evaluation with a label-bias arm; pipeline experiment
(3 arms × 2); agent specifications; red team.

## Excluded

Human participants, award submissions, purchases, production changes,
private repositories, logins or paywalls — all unauthorised or out of
bounds. Anything requiring the .NET SDK (not installed).

## Scope Changes

Corpus reduced from 500 sites to a 58-candidate pilot. Forensic case
studies, annotation reliability and the quantified Excellence Gap model
were not started. Pipeline replicates reduced to the design minimum of two.

# Repository Context

Work item WI-0024 on branch `claude/gallant-curie-esxesu`, draft pull
request 54. Mandate documents under `.praxis/processed/`.
All outputs under `content/projects/visual-excellence/` and
`experiments/ex-ve-vx-001/`. Forma 1.6.0 and twelve other public Echelon
repositories were read, not changed.

# Current Understanding

1. Awards are not one construct. Four judging architectures exist; only
   one body publishes weights. "Award-calibre" is not a measurable target.
   (Medium confidence; sourced.)
2. The commercial case is thin. Aesthetics has a small measured effect on
   performance and none shown on purchase or retention; no study links web
   awards to outcomes. (Medium; sourced, with gaps.)
3. Simple image features do not separate awarded from control sites, and
   static capture misrepresents award sites. (Low–medium; one award body,
   49 sites.)
4. Within one model family, "concept-led" is recognisable and preferred,
   and a signature element carries most of that preference. (Low; AI only.)
5. Concept-led generation breaks gates that conventional generation
   passes, and creators do not notice. (Low–medium; 18 pages, automated.)
6. More agents did not make better pages. Independent runs converge on the
   same idea whatever the process. (Low; N = 2, one brief.)
7. Forma's gap is real and verified in code — few art-direction primitives,
   no lab features in Forma Studio — but no remedy has been shown to
   improve anything.

# Key Discoveries

| # | Discovery | Evidence | Hypothesis |
| --- | --- | --- | --- |
| 1 | Concept-led pages preferred by AI evaluators, 23 of 24 | EV-VE-VX-2026-F101 | HY-…-F002 supported (AI only) |
| 2 | Only concept-led pages fail gates | EV-…-F102 | HY-…-F006 contradicted |
| 3 | Evaluators agree on originality (α 0.91), not craftsmanship (α 0.26) | EV-…-F103 | — |
| 4 | Fabricated award label: +0.11 on overall only | EV-…-F104 | HY-…-F007 weakly supported |
| 5 | Multi-pass pipeline chosen 0 of 16 against single pass | EV-…-5101 | HY-…-5001 contradicted |
| 6 | Unanimous AI preference between identical images | EV-…-5102 | — |
| 7 | Replicates converge on one idea | EV-…-5103, EV-…-6002 | — |
| 8 | No out-of-sample feature separation, awarded vs control (0.52 vs 0.50) | EV-…-B001–B006 | HY-…-B001–B004 |
| 9 | Award sites: blank or preloader first frames, WebGL in 62 % | same | — |
| 10 | Popular first-impression statistics trace to tiny or missing sources | `0901`, `0D01` | — |
| 11 | Creator self-checks miss gate failures | EV-…-6015, EV-…-F102 | — |

# Evidence Registry

No project-wide registry file was created. Evidence records live in the
team documents, each with grade and source:

| Block | Document | Records |
| --- | --- | --- |
| EV-…-9xxx | `0901` and `commercial-evidence-v0-1.json` | 58 |
| EV-…-Axxx | `0A01`, `award-registry-v0-1.json` | 33 (A013, A014 withdrawn) |
| EV-…-Dxxx | `0D01` | 102 (78 read at abstract depth only) |
| EV-…-Exxx | `0E01`–`0E04` | 28 |
| EV-…-Bxxx | `0B01` | 6 |
| EV-…-Cxxx, 8xxx | `0C01`–`0C03`, `0801`–`0802` | in documents |
| EV-…-6xxx | `0601` | 15 |
| EV-…-F1xx, 51xx | `0F02`, `0505` | 7 |

# Hypothesis Registry

Tested this run:

| ID | Statement (short) | Disposition |
| --- | --- | --- |
| HY-VE-VX-2026-F001 | refined > baseline | supported, AI only |
| F002 | concept-led > refined | supported, AI only; rubric circularity |
| F003 | signature removal lowers preference | supported, AI only |
| F004 | signature carries impact, not craft | supported, AI only |
| F005 | second ingredient matters | mixed |
| F006 | no gate degradation | **contradicted** |
| F007 | award label raises AI ratings | weak support, one of five measures |
| F008 | features do not reproduce ordering | supported by a weak rule |
| HY-VE-VX-2026-5001 | pipeline > single pass | **contradicted**, AI only, N = 2 |
| B001–B004 | corpus feature separation | no separation shown |

Untested: about 80 further hypotheses in `0901` (9), `0A01` (7, A006 now
untested), `0E01`–`0E04` (38), `0D02` (15), `0601` (5) and others. Count
not re-derived; see each document.

# Failed Assumptions

- That specialised roles and blind critique improve output. Not here.
- That a creator can certify its own page. Three failures were missed.
- That AI ratings have enough signal for close comparisons. They chose
  between identical images.
- That unscrolled stills capture a page. They miss most scroll-revealed
  content, and award sites most of all.
- That award sites differ in measurable surface features. Not shown.
- That one call to action per page is a safe contract rule. It produced a
  dead end.

# Open Questions

1. Do humans prefer the concept-led variants? (Decides everything else.)
2. Does that preference move trust, comprehension or recall?
3. Answered in part: three failing concept pages were repaired to pass all
   ten automated gates with the first view unchanged within frame noise
   (EV-VE-VX-2026-F105). Open: whether gates inside the creator's loop
   prevent the failures, and what the removed continuous motion was worth.
4. What makes independent runs produce different ideas?
5. Why did the reflow gate pass a page an evaluator saw as clipped?
6. Is concept-led work right for an enterprise buyer at all?

# Recommended Next Research

1. **Human forced choice on the existing 45 lab pairs** (needs owner
   authorisation; protocol `0D03`). Stop test: below 65 % for v3 over v2,
   stop engineering for "excellence" and keep only accessibility and
   hygiene requirements.
2. **Effort-matched baselines** (free): fresh creators, conventional
   structure, same iteration budget as concept variants.
3. **Evaluator noise floor and rubric swap** (free): duplicates in the
   blind set, ids re-randomised per evaluator, no rubric.
4. **Scrolled, readiness-based capture** on the pilot corpus before any
   scale-up; second award body.
5. **Best-of-N single pass against the pipeline** on three briefs.

# Research Backlog

Ordered: gate-inside-the-loop generation; second model family as
evaluator; forensic case studies with annotation reliability; VEI v0.2;
brand-distinctness test on Echelon sites; critique specificity scoring;
500-site corpus (only if capture validity and a second award source are
solved); Forma requirements in the "ready" tier, proposed to their owners.

# Suggested Specialized Research Agents

- Capture engineer: readiness detection, scroll sequences, robots.txt
  enforced in code. Input: `experiments/ex-ve-vx-001/tools/`.
- Human-study coordinator: only after authorisation; input `0D03`.
- Independent gate auditor: resolve gate-versus-evaluator disagreements
  and validate thresholds against WCAG sources.
- No further creative-pipeline agents until Open Question 4 has an answer.

# Parallel Research Opportunities

Items 2, 3 and 4 of Recommended Next Research are independent of each
other and of the human study. Item 5 depends on item 3 (evaluator fixes).

# Risks

- Epistemic: AI judging AI; results read as stronger than they are.
- Operational: container restarts; token accounting lost; no .NET.
- Ethical and legal: three robots.txt lapses (disclosed, `DF-…-0001` D6);
  fabricated award labels exist only inside the experiment files and must
  never be shown as real.
- Adoption: building lab UI in Forma Studio for an unvalidated score.
- Safety: concept-led motion without pause controls reached "done".

# Cross-Discipline Opportunities

Psychophysics (paired comparison, noise floors), survey methodology
(pre-registration with hashes), editorial design and cinema (rhythm and
signature moments — all transfer claims remain grade H).

# Knowledge Relationships

`0F01` (pre-registration) → `0F02` (results) → `DF-…-0001` D3, D4.
`0504` (design) → `0505` (results) → D2. `0601` (red team) → D1, D5.
`0C01` (gaps) → `0C02` (requirements) → re-tiered by D1.
`0801` (reveal probe) → capture-validity finding in `0B01`.

# Theory Impact Assessment

- Affected Theory Records: none exist for this project.
- Affected Engineering Principles: "creator self-check is sufficient" — weakened.
- New Principle Candidates: gates outside the creative loop; no requirement
  may rest on an AI rating (RQ-VE-VX-2026-6001); blind paths carry no
  condition tokens (RQ-VE-VX-2026-6002); robots.txt enforced in code.
- Deprecated Principles: none formally.
- Confidence Changes: "multi-agent critique improves design" from assumed to contradicted-at-AI-level.
- Predictions Created: humans prefer v3 to v2 at ≥ 65 % (untested); best-of-three single pass beats the pipeline (untested).
- Predictions Invalidated: pipeline preferred to single pass; concept variants pass the same gates as baselines.
- Required Theory Registry Updates: none; no registry exists and none was created to satisfy this template.

# Research Quality Metrics

| Metric | Value | Method/Limit |
| --- | --- | --- |
| Primary Sources | not counted exactly | Hundreds of records; 78 of 102 perception records read at abstract depth only |
| Independent Sources | not measured | — |
| Counterexamples Reviewed | yes, not counted | Each literature report has a counter-evidence section |
| Competing Viewpoints Reviewed | 1 adversarial review | 40 claims audited, 33 sources attempted, 32 reached |
| Hypotheses Tested | 13 | F001–F008, 5001, B001–B004 |
| Failed Hypotheses | 2 contradicted, 1 mixed, 4 no separation | — |
| Research Completeness | about 35 % | Lead's judgment against the mandate's 32 items |
| Confidence Gain | negative on tooling, positive on what not to build | Judgment |
| Open Questions Reduced | not measured | More were opened than closed |

# Research Debt

## Missing Evidence

Human judgment of any stimulus; outcome data for any site; a second award
body in the corpus; judged-version archives (archive host blocked).

## Missing Experiments

Human forced choice; effort-matched baselines; noise floor; rubric swap;
second model family; scrolled capture; critique specificity scoring.

## Missing Disciplines

Practising art directors and award jurors (no human input at all);
accessibility specialists for manual review.

## Weak Areas

All cross-disciplinary transfer claims (grade H); emotional art direction
framework (0 of 110 cells verified); Design Genetics registry (untested).

## Replication Needed

Both experiments, with more replicates, more briefs and fixed blinding.

## Tool Limitations

No .NET SDK; Chromium only; proxy blocks several award and archive hosts;
token usage not exposed to agents; context resets lose unrecorded figures.

## Assumptions Awaiting Evidence

Gate thresholds (DOM budget, motion heuristic) are the runner author's
choices; WCAG thresholds were recalled, not retrieved.

# Repository Updates

Added under `content/projects/visual-excellence/`: 1 plan, 12 research
reports, 4 experiment reports, 3 experiment specifications, 3 agent
specifications, 1 requirements document, 2 registries, 1 decision record,
1 journal, this package, 11 machine-readable files. Added under
`experiments/ex-ve-vx-001/`: lab (stimuli, runner, captures, results),
pipeline (prompts, runs, results), analysis, corpus tools, feasibility
probes. `build-reports/content-inventory.*` regenerated by the validator.
Not changed: any other repository; `.visual-engineering/UI-ANTI-PATTERNS.md`;
Forma or Forma Studio issue trackers.

# Website Updates

Deferred. Documents are `status: draft`, `canonical: false`; no site build
or publication was run.

# AI Consumption Notes

- Reliable: award fees and published criteria (with the `0A01` erratum);
  Forma capability map; gate results; counts in the experiment reports.
- Caveats: every "preferred" or "rated" figure is AI judgment. EV-A013 and
  EV-A014 are withdrawn. The red team's count of four failing variants
  refers to an earlier gate file; the final count is three.
- Retrieval terms: excellence gap, signature moment, concept-led, VEI,
  acceptance gates, label bias, pipeline versus single pass.
- Misuse risks: quoting 23 of 24 as evidence that concept-led design is
  better; treating VEI scores as quality; treating the fabricated award
  labels as real.

# Handoff Instructions

- Resume on branch `claude/gallant-curie-esxesu`, work item WI-0024.
- Run `./praxis sync check --start`, then `npm ci --ignore-scripts`.
- Checks: `npm run research:validate`; `npm run research:ids -- --check`;
  `node --test experiments/ex-ve-vx-001/analysis/tests/*.test.mjs`;
  `node --test experiments/ex-ve-vx-001/lab/runner/tests/*.test.mjs`;
  `node --test experiments/ex-ve-vx-001/tools/tests/*.test.mjs`.
- Re-run gates: `node experiments/ex-ve-vx-001/lab/runner/run-lab.mjs`.
- Next action that needs no authorisation: Recommended Next Research 2 and
  3. Next action that does: item 1 (owner decision on human participants).
- Third-party screenshots are not in the repository and were lost with the
  session scratch area; re-capture with `experiments/ex-ve-vx-001/tools/capture.mjs`.

# Research Journal

`JR-VE-VX-2026-0001` — full timeline, changes of mind, abandoned work and
process failures.

# Appendix

Methods and extended tables are in the experiment reports and their
`analysis.json` files. Unreachable sources: awwwards.com, web.archive.org,
cssdesignawards.com, siteinspire.com, behance.net, clutch.co.

# Completion Checklist

- [x] Metadata is complete and internally consistent. (Validator passes.)
- [x] Research State Snapshot is complete.
- [x] All mandatory sections exist; non-applicable sections explain why.
- [x] Important claims trace to evidence and relevant hypotheses.
- [x] Contradictory evidence and failed assumptions are preserved.
- [x] Theory impact and required registry changes are explicit (none).
- [x] Quality metrics state their method or limitation.
- [x] Research debt is prioritized (by order within each heading).
- [x] Partial status has recovery instructions (Handoff Instructions).
- [ ] Repository and website updates are accurate — website deferred.
- [x] Handoff permits continuation without conversation history.
- [x] Links and identifiers validate (`research:ids -- --check`).
- [ ] Another capable agent can satisfy the success criterion — not without
      human participants, which need authorisation.
