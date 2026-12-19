---
id: GV-VE-2026-4899
project: visual-engineering
purposes:
  - plan
  - reference
audiences:
  - contributor
  - researcher
provenance:
  contributions:
    EXE-20261219T135653023Z-686f3223:
      operations: [created]
      at: 2026-12-19T13:57:56.992Z
      actor:
        kind: agent
        id: anthropic/claude-code
        provider: anthropic
        model: unknown
        runtime: claude-code
      reason: "Curated persistent research backlog"
---

# Visual Engineering Research Backlog

Last curated: 2026-12-19 (work item WI-0025).

This is the ranked, human-readable view of open Visual Engineering work. It exists so that an agent or person starting a session can pick the next thing to do without reading the whole repository or any conversation.

## How this fits with the other records

| Record | Role | Authority |
| --- | --- | --- |
| `./praxis work ready` and `.ros/work/queue.md` | The machine-readable queue. Every item below has a work item there | Authoritative for state |
| This file | Ranking, rationale, blockers, and the first step for each item | Authoritative for priority and context |
| `research/frontier/` | 520 generated candidate questions from the corpus | Raw material; not curated, last generated 2026-07-29 |
| GitHub issues | Where cross-repository work and owner discussion happen | Authoritative for discussion |
| `HANDOFF.md` | Session-by-session narrative | History |

If this file and the Praxis queue disagree about state, the queue is right and this file needs an edit.

## Starting a session

1. Run `./praxis sync check --start` and `./praxis status`.
2. Read this file, then `./praxis work ready`.
3. Take the highest-ranked item in "Ready for an agent" that you can finish or meaningfully advance. Start it with `./praxis work start --id WI-NNNN --occurred-at <now>`.
4. Follow `AGENTS.md` for commits, checkpoints, and completion.
5. Before you finish, update this file: remove what you completed, add what you discovered with `./praxis add "..."`, and re-rank if your findings change the order. Then add a dated section to `HANDOFF.md`.

Rules that past sessions established and that still hold:

- Never record a result that was not observed. `UNKNOWN` is a valid and frequent answer.
- A standard or policy written by an agent is `proposed` until the owner accepts it.
- Work that needs participants, devices, a named reviewer, or an owner decision goes under "Blocked on people", with the exact thing needed. Do not simulate it.
- Requirements for another repository go to that repository's own tracker, citing the record here that they come from. Do not edit another repository's standards from here.

## Ready for an agent

Ranked. Each can be advanced without a person.

| Rank | Work item | What | Why now | First step |
| --- | --- | --- | --- | --- |
| 1 | WI-0043 | Revise `PRODUCT-VISUAL-DECISION` to 0.2.0 from the Signal pilot | The pilot found ten points of friction (JR-VE-2026-8379). F1 (theme variables), F2 (screening pinned to the default state) and F3 (digests never checked) each let an adopter record a PASS that means little | Read the journal's friction table; change the rules, schemas, validator, and tests together; keep 0.1.0 records readable or say how to migrate. Still **proposed**; do not self-accept |
| 2 | WI-0028 | Summa pilot: re-express the GH-110 evidence as records and close matrix gaps | Summa has owner approval and nine captures, but no 320, 390, or 768 px capture and no empty, error, or unknown state. Prefer to run it against 0.2.0 (WI-0043). Signal's `tests/visual/pvd/` (signal PR 151) is a working capture to adapt | In `kemiller2002/summa`: write the decision record citing the owner approval on summa PR #111; capture the missing cells; validate with `npm run visual:review` |
| 3 | WI-0035 | Corpus semantic integrity gates with mutants (issue #43) | The corpus is large and its checks are structural. Stale or superseded claims can publish as current | Inventory which references (`EV-`, `HY-`, `EX-`, `DF-`) fail to resolve today; write the resolver as a pure function with mutant fixtures |
| 4 | WI-0032 | Build reference REF-06 (kanban board) with documented Forma APIs | Every certification value is `unknown`. One built reference shows what "representable" costs and whether the taxonomy holds | Read Forma `LAY-BOARD` and its patterns; build in a Forma example or fixture; record evidence in the implementing repository |
| 5 | WI-0033 | Inspect Folio for a paged-media contract | Five references and prevention class PRV-14 rest on no observation | Attach `kemiller2002/folio`; read its contracts and tests; update `prevention-coverage.json` |
| 6 | WI-0037 | UI conformance evidence schema 1.1.0 (left and right edge relations) | Reported as a gap by the rollout on 2026-11-30; adopters work around it | Read the 2026-11-30 comment on issue #47; add the relations as a minor version with tests |
| 7 | WI-0030 | Ship the Product Visual Decision standard in the installed UI context | Agents in other repositories read `.visual-engineering/`, not this repository | Add to `agent-context/` and the decision checklist; `npm run context:build`; follow `docs/releasing.md`. Wait for owner acceptance before a release that presents it as canonical |
| 8 | WI-0038 | Theme catalog: perceptual near-duplicate detection and CVD separation metrics | The computational half of issues #13 and #14; the catalog README names it as missing | Extend `tools/theme-measure` (F#, needs .NET) or add a Node measurement beside it; OKLab distance and simulated pairwise separation for status roles |
| 9 | WI-0039 | Itten EX-ITTEN-008: DeltaE00, CAM16-UCS, Jzazbz with unit tests | The only Itten next step that needs no participants or devices | `scripts/itten-color/`; test against published reference pairs |
| 10 | WI-0036 | Regenerate the frontier and fix its ranking | It predates four months of work and its top 20 all score 493 | `npm run research:frontier`; then make the score separate records |
| 11 | WI-0003 | Back-fill Forma-verified `LAY-*` families into `content/layouts` | Forma lists 33 families, this catalog one. Needs per-family research; a past session declined to do it mechanically | Start with the families the certification suite maps to |

## Blocked on people

| Work item | What | Exactly what is needed |
| --- | --- | --- |
| WI-0024 follow-up (issue #49) | Accept or amend `PRODUCT-VISUAL-DECISION` 0.1.0 | Owner review of the pull request; a named reviewer for hierarchy judgments; whether a standing policy lets products inherit the default palette |
| WI-0027 follow-up (signal#125, signal PR 151) | Finish the Signal pilot | (1) The owner decides SIGNAL-VIS-001.1: inherit the Echelon brand or choose another, and whether following the system color scheme is intended. (2) A named person reviews hierarchy from the 62 captures. (3) Signal's owner decides whether the console's unreachable-store status lines are a defect. Until then Signal stays `provisional` with hierarchy `UNKNOWN` |
| WI-0029 | Propose the standard at 1.0.0 | Signal pilot feedback is in (JR-VE-2026-8379); still needs WI-0043, the Summa pilot (WI-0028), then owner acceptance |
| WI-0044 | Phase II "Engineering Visual Excellence" intake | Two documents arrived in `.praxis/inbox/documents/` on `main` on 2026-12-19 (`2026-12-19-engineering-visual-excellence.md` and its launch prompt). The prompt says "launch this prompt intentionally". They are unclaimed and unprocessed. The owner decides when to launch; the first step is then `./praxis inbox claim` and a protocol with a 40 to 60 site feasibility pilot. No fees, submissions, or participant recruitment without authorization |
| WI-0031 | Agree the Design by Construction taxonomy | Decision by the Forma, Forma Studio, Folio, and Ordo contract owners; and which reading of "representable via documented APIs" applies |
| WI-0034 | Preregister the agent-effort and escaped-defect comparison | An owner decision on the smallest effect worth detecting and on budget; coordinate with percepta#36 |
| WI-0040 | Refresh the charter and current-state documents | The charter's intended users, first bounded outcome, owners, and decision authority are blank and are the owner's to state |
| WI-0041 | PR #34 and issue #33 (Praxis CI batching) | Owner decision: rebase and merge, or close. Open and conflicting since 2026-09-29 |
| WI-0021 | Propose `GV` and `RR` prefixes upstream to Praxis | An upstream change in `kemiller2002/praxis`. Note that this repository now also uses `RQ` records, which Praxis supports but the local `IDENTIFIERS.md` does not list |
| (no item) EX-VE-TCG-2026-319C | Focus order and narrow-screen user tests | Participants in strata T, N, and S, consent and approval route, a session researcher. Forgone on 2026-09-28; machinery stays runnable |
| (no item) EX-ITTEN-001 to 007 | Empirical Itten studies | Participants, calibrated displays and photometric instruments, cultural partners; see `content/projects/itten-color-contrasts/machine-readable/experiment-status.json` |
| (no item) Perceptual Envelope experiments | EX-VE-TYP-001, TYP-002, COL-006, X-002 | Participants. Check each specification for its current state before planning |
| Issue #47 | Three conformance PRs in private repositories | GitHub Actions billing on private repositories, as reported 2026-11-30. Not re-verified since |

## Waiting on other repositories

Requirements that originate here and are implemented elsewhere. Linking is not evidence of implementation. Every message sent to another repository is logged in `framework/rollouts/requirement-distribution.csv` with the record and requirement it traces to; add a row whenever you send one.

| Origin | Repository and issue | Consumes | State on 2026-12-19 |
| --- | --- | --- | --- |
| RQ-VE-2026-EDC1 | ordo#92 ORDO-VIS-001 | Fields and statuses of `ve.visual-decision` | Open |
| RQ-VE-2026-EDC1 | dokimos#41 DOKIMOS-COLOR-001 | `tokenValidity` and the `tokenUsage` evidence shape | Open |
| RQ-VE-2026-EDC1 | praxis#270 PRX-VIS-001 | `ve.visual-review`, commit and decision binding, verdict rules | Open |
| RQ-VE-2026-EDC1 | signal#125 SIGNAL-VIS-001 | The whole standard (pilot) | Pilot evidence in signal PR 151 (draft, not merged): tokens UNKNOWN, accessibility PASS, hierarchy UNKNOWN |
| RQ-VE-2026-EDC1 | percepta#36 PERCEPTA-VIS-001 | The standard as treatment-arm guidance | Open |
| RQ-VE-2026-EDC1 | forma#159, forma#160 | Provide `forma.color-contract/1.0.0` | Closed; contract shipped in design system 1.6.0 |
| RQ-VE-2026-EDC1 | summa#110 | Pilot | Closed before the standard existed; see WI-0028 |
| RQ-VE-2026-E604 | forma PR #232 (inbox document, VE-DBC-FORMA-1 to 5) | Taxonomy agreement, meaning of "representable", contracts beyond forms, family mappings, first reference | Draft pull request; not merged, not ingested |
| Issue #47 | research-publisher, Forma, Folio, forma-conformance | Upstream defects listed in the 2026-11-30 update | Not re-verified |

## Open research questions worth a research execution package

These are larger than a work item. None has a package yet.

1. **Does a decision-before-coding rule reduce defects and rework?** The Product Visual Decision standard assumes it. percepta#36 is the preregistered test. Until it reports, the standard is a control on known failures, not a demonstrated improvement.
2. **Can hierarchy be judged reliably?** `hierarchyCoherence` rests on one independent reviewer. Agreement between reviewers, and between a person and an agent evaluator, is unmeasured.
3. **How much invalid design can be prevented structurally?** Five of fifteen defect classes are prevented today, all for forms. Which of the other layout models admit a structural contract at all?
4. **Shared measurement calibration.** The frontier's standing recommendation: constructs and measures are not comparable across projects, which blocks replication and synthesis.
5. **Independent validation of the highest-confidence synthesis claims**, the frontier's top-ranked category. No independent replication exists in the corpus.

## Recently completed

| Date | Work item | Result |
| --- | --- | --- |
| 2026-12-19 | WI-0024 | VE-COLOR-001 ingested; `PRODUCT-VISUAL-DECISION` 0.1.0 proposed with schemas, validator, examples, rollout protocol |
| 2026-12-19 | WI-0026 | Design by Construction ingested; 22-reference certification suite and prevention taxonomy proposed |
| 2026-12-19 | WI-0025 | This backlog |
| 2026-12-19 | WI-0027 | Signal pilot stage 1 run: provisional decision, 62 captures, 326 contrast pairs, review record and negative fixtures in signal PR 151; friction F1 to F10 in JR-VE-2026-8379. Not accepted; waits on people (see above) |
| 2026-12-19 | WI-0042 | Requirements sent to ordo, dokimos, praxis, signal, percepta, and forma, logged in `framework/rollouts/requirement-distribution.csv` |

Older history is in `HANDOFF.md` and `.ros/work/queue.md`.
