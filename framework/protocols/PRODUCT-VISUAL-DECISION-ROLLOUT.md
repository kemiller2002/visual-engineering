---
id: GV-VE-2026-9E43
---

# Product Visual Decision: Cross-Repository Rollout

Status: staged adoption. No application has a record in the standard's form yet.  
Normative rule source: [Product Visual Decision and Rendered Acceptance](../standards/PRODUCT-VISUAL-DECISION.md)  
Requirement: VE-COLOR-001.6 in [RQ-VE-2026-EDC1](../../research/requirements/RQ-VE-2026-EDC1--product-visual-decision-and-rendered-acceptance.md)

## Scope

Summa and Signal are the pilots. Every other maintained Echelon application or site whose interface carries color, brand, or status meaning follows. The candidate list is taken from the UI conformance inventory and is a starting register, not an exhaustive list and not evidence of anything.

This rollout does not choose a palette for any product, and it does not ask for restyling. It asks each product to record the decision it has made or has not made, and to evidence it.

## Adoption matrix

`framework/rollouts/product-visual-decision/adoption.csv` has one row per repository:

| Column | Meaning |
| --- | --- |
| `wave` | 1 pilots; 2 to 4 follow the UI conformance waves 1 to 3 |
| `decision_status` | `approved`, `provisional`, `unknown`, or `not-applicable`, as recorded in the product's decision record. `unknown` until a record exists |
| `review_record` | Path and commit of the latest `ve.visual-review` record, or `none` |
| `token_validity`, `accessibility_semantics`, `hierarchy_coherence` | The three verdicts from that record. `UNKNOWN` until a record exists |
| `tracking` | The product-owned issue or work item |
| `notes` | Exceptions, blockers, and what the row is based on |

A row changes only when the product's own record changes. Visual Engineering does not mark a product as passing on its behalf.

## Stages

### Stage 0: contract

1. The standard, schemas, and validator are published at a pinned version (this repository).
2. Forma publishes the color contract and validator for each release (done: `forma.color-contract/1.0.0`).
3. Ordo defines the typed visual-intent decision that will carry the fields of `ve.visual-decision` (kemiller2002/ordo#92).

### Stage 1: pilots (Summa, Signal)

For each pilot, in a product-owned change:

1. Write the decision record. If the palette has not been decided by a person, record it as `provisional` or `unknown`. Do not back-fill an approval.
2. Declare the critical surfaces, their states, and the states in which color carries a category. In the decision, declare every color source: the design system contract, any brand or theme package at its pinned version, and application-owned variables.
3. Capture the evidence matrix with a real browser at the product's pinned design system version.
4. Have a reviewer independent of the implementation judge hierarchy against the decision. A first review needs a person.
5. Write the review record and validate both records with `scripts/visual-review.mjs` at the pinned standard version, with the screenshots in place so that their digests are verified. State the scope of the contrast measurement and list what could not be measured. Signal's `tests/visual/pvd/` (signal pull request 151) is a working capture and measurement to adapt.
6. Include two negative cases as regression fixtures: a palette that passes contrast but inverts the declared hierarchy, and a dark-mode pair below threshold. Both must be refused.
7. Report missing captures as `UNKNOWN` with the reason.

The pilots also test the standard. Record every rule that proved ambiguous, unmeasurable, or too costly, and send it back as an issue on this repository before the standard is raised to 1.0.0.

### Stage 2: independent checks and gate

1. Dokimos produces token and fallback findings that feed `tokenValidity` (kemiller2002/dokimos#41).
2. Praxis requires a valid review record bound to the commit under acceptance at work-package boundaries (kemiller2002/praxis#270). It gates acceptance and integration, not every edit.

### Stage 3: remaining applications

Adopt in the order of the matrix. A repository with no color, brand, or status meaning records `not-applicable` with the reason.

### Stage 4: remove repeated defects upstream

When the same finding appears in two or more products, raise it against the shared owner (Forma for roles and pairings, this standard for an unclear rule) before patching each product. Record the upstream reference in the `notes` column.

## Per-repository checklist

- [ ] Standard version pinned; design system version and color contract format recorded
- [ ] Decision record present, with a truthful status and, if approved, a citable approval by a person or an owner-approved policy
- [ ] Task hierarchy ranked for each critical surface; every critical and important state has a non-color cue
- [ ] Critical surfaces and states declared; evidence matrix captured, with missing captures listed
- [ ] Contrast pairs measured from computed colors in every supported mode
- [ ] Token validity checked by the design system validator and, where available, independently
- [ ] Hierarchy judged by an independent reviewer; a person for a first or changed decision
- [ ] Both negative fixtures refused
- [ ] Review record validates; verdicts recorded separately; unknowns listed
- [ ] Adoption matrix row updated from the product's own record

## Exceptions

An exception names the rule, scope, reason, owner, and re-review trigger, and is recorded in the product's decision or review record. There are no repository-wide exceptions. If several products need the same exception, the rule or the shared primitive is probably wrong; raise it upstream.

## Completion

The rollout is complete when every maintained UI in scope has a current decision record and a valid review record at its released commit, each dimension is `PASS`, `NOT_APPLICABLE`, or an owned exception, and a gate prevents regression. Publishing this document, opening issues, or filing records with `UNKNOWN` verdicts is not completion.
