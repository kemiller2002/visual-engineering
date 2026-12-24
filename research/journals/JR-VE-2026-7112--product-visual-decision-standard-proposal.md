---
id: JR-VE-2026-7112
title: Product Visual Decision standard proposal (VE-COLOR-001)
research_area: color
author_agent: Anthropic Claude
created: 2026-12-19
related_mission:
related_package:
evidence_ids: []
hypothesis_ids: []
theory_ids: []
tags: [color, standards, visual-decision, evidence]
provenance:
  contributions:
    EXE-20261219T134452184Z-671d7e9c:
      operations: [created]
      at: 2026-12-19T13:52:03.072Z
      actor:
        kind: agent
        id: anthropic/claude-code
        provider: anthropic
        model: unknown
        runtime: claude-code
      reason: "Journal for the VE-COLOR-001 standard proposal"
---

# Research Journal Entry

## Objective

Process the VE-COLOR-001 intake (GitHub issue #49), which had waited in the Praxis inbox since 2026-10-14, and produce the part of it that Visual Engineering owns: the normative standard, the review record, and the evaluation criteria.

## Starting state

- The intake was unprocessed. No requirement record, standard, schema, or adoption matrix existed.
- Downstream had moved. Forma closed #159 and #160 and now ships `forma.color-contract/1.0.0` (design system 1.6.0) with a validator. Summa closed #110 with owner approval and ad hoc evidence under `docs/measurement/color-evidence/GH-110`.
- Ordo #92, Dokimos #41, Praxis #270, Signal #125, and Percepta #36 were open with no comments. Each depends on this standard.

## Actions taken

1. Claimed the intake as `INPUT-d8296ed525c061a0` and derived `RQ-VE-2026-EDC1`, preserving the six requirements and four acceptance criteria verbatim.
2. Wrote `framework/standards/PRODUCT-VISUAL-DECISION.md` at 0.1.0, status proposed.
3. Wrote `ve.visual-decision/0.1` and `ve.visual-review/0.1` schemas and `scripts/visual-review.mjs`.
4. Wrote four synthetic example records and twelve tests.
5. Wrote the rollout protocol and an adoption matrix of 40 repositories.

## Observations

- Summa's existing evidence would not satisfy the proposed matrix. It has nine captures: no 320, 390, or 768 px capture, no empty, error, or unknown state, and its 200% zoom capture is a 640 px reflow proxy. Under PVD-V04 its accessibility and hierarchy dimensions would be `UNKNOWN`, not `PASS`. This is a finding about coverage, not about Summa's design.
- The contrast ratios quoted in summa#110 reproduce exactly: `#0b5cad` on `#171a18` is 2.63:1 and `#b42318` on `#171a18` is 2.67:1.
- A palette built only from valid Forma 1.6.0 roles can pass every contrast pair (lowest 6.09:1) while inverting a declared hierarchy. The validator cannot detect the inversion; it can only refuse a hierarchy `PASS` that lacks an independent passing observation or contradicts a recorded `FAIL`.

## Evidence collected

Computed only. No browser was run and no person reviewed anything. The examples are labelled synthetic.

## Hypotheses considered

None were tested. The claim that a decision-before-coding rule reduces defects and rework is the subject of percepta#36 and remains untested.

## Attempts to falsify

Each machine-checkable rule has a test that mutates a valid record into a violating one and asserts the specific rule fires: forged ratio, relabelled failing pair, missing dark-mode captures, self-review, agent acceptance, agent approval, color-only critical state, unowned exception, wrong decision digest.

## Decisions and rationale

- **Status proposed, version 0.1.0.** The charter excludes autonomous acceptance of policy. The owner accepts and raises it to 1.0.0, preferably after the pilots report.
- **Covering set instead of a cross product.** The full product of modes, viewports, states, and conditions for one five-state surface is several hundred captures. The covering set is 22 and exercises every axis.
- **Reflow proxy is not zoom (PVD-E05).** They exercise different browser behavior. Recorded as an open question because it contradicts what Summa did.
- **Hierarchy is judged by a person on first or changed decisions (PVD-V08).** An independent agent may re-accept an unchanged approved decision, which keeps regression review automatable.
- **Node, not F#.** No .NET runtime was available in the session, and the neighbouring validators (`layout-catalog.mjs`) are Node. The validator reuses that file's schema-subset checker.

## Failures and dead ends

None material. One test expectation was wrong: accepting the wrong-hierarchy review trips PVD-V08 as well as PVD-V06, which is correct behavior.

## Confidence changes

None to existing claims.

## Files changed

See the commit for WI-0024.

## Highest-value next step

Run the Signal pilot (signal#125): it has no palette decision at all, so it tests the `unknown` and `provisional` paths that Summa cannot.
