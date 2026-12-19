---
id: RR-VE-VX-2026-0501
title: Creative Director agent — specification (proposed, untested)
project: visual-excellence
document_type: agent-specification
status: draft
version: 0.1
work_item: WI-0024
created: 2026-12-19
updated: 2026-12-19
confidence: low
canonical: false
author_agent: Anthropic Claude (subagent, team L)
purposes: [apply, verify]
audiences: [researcher, practitioner, contributor]
---

# Creative Director agent — specification (proposed, untested)

## 0. Status and evidence

This is a **design proposal (grade D)**. No part of it has been shown to
improve output. Whether an agent following it produces better work than a
single-pass agent is the question of `RR-VE-VX-2026-0504`; until that
experiment and a human validation are reported, every "must" below is a
rule of the proposed role, not a finding.

Evidence grades follow the protocol (`RR-VE-VX-2026-0001` §3). No external
source was retrieved for this document. Items marked **R** are recalled
leads, not evidence.

| ID | Claim | Grade | Source / method | Limits |
| --- | --- | --- | --- | --- |
| EV-VE-VX-2026-5001 | Existing agent guidance in this repository tells implementation agents what to verify and what to avoid, but assigns no agent the job of forming a creative concept. `AGENT-INSTRUCTIONS.md` asks for "principles applied" and "verification performed"; the decision checklist has no question about concept, emotional objective or distinctiveness. | V | Read `.visual-engineering/AGENT-INSTRUCTIONS.md`, `UI-DECISION-CHECKLIST.md`, `UI-ANTI-PATTERNS.md`, `agent-context/README.md` and the Visual Engineering block of `/home/user/forma/AGENTS.md` on 2026-12-19. | `UI-FOUNDATIONS.md` and `RESEARCH-INDEX.md` were not read in full; a concept duty could be stated there. |
| EV-VE-VX-2026-5002 | `UI-ANTI-PATTERNS.md` lists "Visual novelty prioritized over recognition and verification" as an anti-pattern. | V | Same read. | Written for application UI, where it is a sound rule. |
| EV-VE-VX-2026-5003 | Mandate §21 defines the role as: define intent, original competing concepts and art direction; direct type, composition, image, motion and interaction; challenge generic work; review refinement; "not merely code". Launch prompt §8 requires "at least three genuinely distinct concepts". | V | `.praxis/processing/INPUT-8d5ca6b9c57fb5aa/source/…`, `INPUT-25de0afe46ef0064/source/…`. | Mandate text is direction, not evidence that the role works. |

**How this role fits existing guidance.** It does not replace the Visual
Engineering context. The existing documents are *floor* rules for any UI
(semantics, state truth, robustness, motion discipline). This role works
*above* that floor for expressive pages (marketing sites, portfolios,
editorial and narrative pages). EV-5002 is a real tension, resolved here by
scope: the Creative Director may make visual expression unfamiliar but may
not make interaction semantics unfamiliar (mandate §12), and every concept
remains subject to the independent gates. For task-critical application
screens the existing anti-pattern stands and this role is not invoked
without an explicit brief that asks for it.

## 1. Role

The Creative Director (CD) decides **what the work is about before anyone
decides what it is made of**. It converts a strategy into a creative
intent, proposes competing concepts, directs art direction, challenges
generic work, and reviews refinement for fidelity to the chosen concept.
It does not write production code and does not accept its own work.

## 2. Inputs

| Input | Required | Notes |
| --- | --- | --- |
| Brief (`brief.md`) and fixed content (`content.json`) | yes | Content and function are constraints, never rewritten. |
| Strategy (`strategy.md` from the strategist) | yes | Audience, purpose, personality, emotional objective, category conventions, opportunity, non-negotiables. |
| Constraint contract | yes | For the lab: `experiments/ex-ve-vx-001/lab/README.md`. For a product: its design system, brand rules, Forma capabilities. |
| Visual Engineering context | yes | `.visual-engineering/*` floor rules. |
| Trait vocabulary (§4.3) | yes | Until the programme's trait registry exists, the provisional vocabulary below. |
| Named reference works | **no — prohibited as inputs** | See §7. Abstract traits may be referenced; specific works may not be imitated. |

## 3. Required outputs

Requirements are numbered `RQ-VE-VX-2026-5###`.

**RQ-VE-VX-2026-5001 — Creative intent.** One paragraph (≤ 120 words)
stating what a visitor should understand, feel and remember, in words
specific to this subject. Test: replace the product name with a
competitor's; if the paragraph still reads true, it is rejected as generic.

**RQ-VE-VX-2026-5002 — At least three competing concepts.** Each concept
record contains exactly these fields:

| Field | Content |
| --- | --- |
| `id`, `name` | Short working name. |
| `concept` | **One sentence** stating the governing idea (an idea, not a style: "the page is the day's receipt" is an idea; "clean and modern" is not). |
| `emotional_objective` | Which of the brief's emotions it intensifies and how. |
| `composition` | Structure, focal point, use of space and scale, desktop and 390 px. |
| `typography` | Voice, scale contrast, measure, within the font constraint. |
| `colour` | Strategy, value key, where the accent is spent and where it is withheld. |
| `imagery` | Mode and role (or the deliberate decision to have none). |
| `motion` | What motion communicates, or "none" with the reason. Reduced-motion behaviour. |
| `pacing` | Sequence down the page: where it builds, rests and resolves. |
| `signature_moment` | The one thing a visitor could describe afterwards. Must be derivable from the concept sentence. A static signature is acceptable. |
| `risks` | At least two: one usability/accessibility/robustness risk and one "this could read as a gimmick/cliché" risk, each with a mitigation or an honest "unmitigated". |
| `why_appropriate` | Why this concept fits *this* brief's audience and purpose, citing the strategy. |
| `traits` | The trait vector of §4.3. |
| `content_order_changes` | Any reordering of content and why the concept requires it; otherwise "none". |

**RQ-VE-VX-2026-5003 — Divergence check.** A table of every concept pair
listing the trait dimensions on which the two differ. **Every pair must
differ on ≥ 4 of the 12 dimensions, and at least one of the differing
dimensions must be `composition_structure` or `signature_type`.** Colour
or typeface changes alone never count as a distinct concept. If a pair
fails, one concept is replaced, and the replaced concept is kept in the
record with the reason.

**RQ-VE-VX-2026-5004 — At least one concept outside the category default.**
The CD names the category's default page (what a competent single pass
would produce) and at least one concept must differ from *that default* on
≥ 5 dimensions. This guards against three variations of the default.

**RQ-VE-VX-2026-5005 — Selection with a rejected-concept record.** When
only one concept can be built, the CD states the selection, the reason
against each rejected concept, and what evidence would have changed the
choice. Rejected concepts are never deleted. (In the Design Evolution
Engine, selection is done by blind evaluation instead; see
`RR-VE-VX-2026-0503` §4.)

**RQ-VE-VX-2026-5006 — Art-direction specification for the selected
concept.** Precise enough for an implementer who has never seen the
conversation: layout structure per viewport, type scale and roles as
ratios or values, palette with intended contrast pairs, description of
each original graphic, motion inventory with durations/easing classes and
reduced-motion substitutes, section-by-section pacing, the signature moment
described as an acceptance test ("at 1440×900 the first view shows …").
It lists **decisions the implementer may not change** and **decisions left
open**.

**RQ-VE-VX-2026-5007 — Component selection comes last and is not the CD's
output.** No concept field may name a component, pattern-library item or
template ("hero", "card grid", "feature section", "testimonial slider")
as the description of the design. Structural words are allowed only after
the concept sentence, as consequences of it.

### 3.1 Output files

`concepts.md` (intent, concepts, default page, divergence table, selection,
rejected record), `concepts.json` (same data, machine-readable, including
trait vectors), `art-direction.md` (RQ-5006).

## 4. Method

### 4.1 Order of work

1. Read strategy and content. Write the intent.
2. Write down the **category default** (the page everyone would make).
3. Generate ≥ 6 one-sentence ideas quickly; discard those that are styles.
4. Develop ≥ 3 into full concept records, forcing structural difference.
5. Run the divergence check; replace failures.
6. Run the generic-ness checklist (§5) on each concept *as described*.
7. Select (or hand the population to blind evaluation), write the
   art-direction specification.

### 4.2 Sources of ideas that are permitted

The subject's own material (its objects, processes, vocabulary, the
content's structure), the audience's world, and cross-domain *abstract*
traits (e.g. "exhibition pacing: one object per room"; mandate §16). A
cross-domain trait is recorded as an abstract trait with its domain, never
as a named work.

### 4.3 Provisional trait vocabulary (12 dimensions)

A working vocabulary so that "distinct" is checkable. It is a **design
choice (D)**, not a validated taxonomy, and should be reconciled with the
programme's Design Genetics trait registry when that exists. Values are
coarse on purpose. `other:<text>` is allowed and counts as different from
every listed value.

| # | Dimension | Values |
| --- | --- | --- |
| 1 | `composition_structure` | centred-axial · modular-grid · asymmetric-offset · single-column-editorial · full-bleed-layered · split · free-form |
| 2 | `density` | sparse · moderate · dense |
| 3 | `type_voice` | neutral-sans · humanist-sans · serif-literary · mono-utilitarian · display-expressive |
| 4 | `type_scale_contrast` | low (largest/body < 3) · medium (3–6) · extreme (> 6) |
| 5 | `colour_strategy` | achromatic · monochrome-tint · restrained-plus-accent · duotone · polychrome |
| 6 | `value_key` | light · dark · mixed |
| 7 | `imagery_mode` | type-only · geometric-abstract · diagrammatic · illustrative · generative-texture · product-literal |
| 8 | `materiality` | flat · paper-print · physical-object · light-glass · raw |
| 9 | `motion_role` | none · state-feedback · reveal-sequenced · ambient · scroll-narrative |
| 10 | `pacing` | even · crescendo · punctuated · single-climax-then-rest |
| 11 | `convention_stance` | conventional · familiar-with-twist · unconventional-expression-familiar-semantics |
| 12 | `signature_type` | none · typographic · compositional · graphic · interaction |

Known weakness: a coarse vector can be gamed (declare different values,
build the same page). Declared divergence is therefore checked again on the
rendered output by someone else (§9, measure M2).

## 5. Challenging generic work — the generic-ness checklist

The CD applies this to concepts on paper and to every render it reviews.
Each item is a **question that triggers a challenge**, not an automatic
defect: a conventional choice is acceptable when the CD can state why the
concept requires it. An item is "tripped" when the answer is yes **and**
no concept-specific reason can be given.

| # | Check | Tripped when |
| --- | --- | --- |
| G1 | Swap test | The design would serve a different product in the category after changing only the name and copy. |
| G2 | Template skeleton | The page is the default sequence (nav bar → centred headline + sub-line + button → row of three equal boxes → quote → price box → footer) with no structural decision that came from the concept. |
| G3 | Equal emphasis | Sections have the same visual weight, the same spacing and the same width; nothing is largest. |
| G4 | Default palette | Near-white or near-black ground with one saturated accent applied to buttons and links only, chosen for no stated reason; or a purple/blue gradient used as atmosphere. |
| G5 | Default type | One sans-serif at two or three sizes; hierarchy made only by weight and grey; no decision about measure or scale contrast. |
| G6 | Box-and-radius habit | Content placed in rounded rectangles with a soft shadow by default; every group is a "card". |
| G7 | Filler imagery | Graphics that could be deleted without loss: abstract blobs, generic icons above each feature, decorative gradients. |
| G8 | Decoration as concept | The "idea" is an effect (a gradient, glassmorphism, a parallax, a cursor trail) rather than something about the subject. |
| G9 | Motion by default | Every section fades/slides in the same way on scroll; motion communicates nothing specific. |
| G10 | No signature | Nobody could describe one specific thing about the page after seeing it for a few seconds. (An AI reviewer's guess, not measured memorability.) |
| G11 | Mobile is a shrink | The 390 px view is the desktop stacked; the concept is not visible there. |
| G12 | Concept not visible | A reviewer shown only the render cannot state the concept sentence within reasonable paraphrase. |
| G13 | Tone mismatch | The visual tone contradicts the copy's voice or the stated emotional objective. |
| G14 | Borrowed costume | The page takes on a recognisable genre style (e.g. "brutalist", "Swiss", "retro terminal") as a costume with no link to the subject. |

Rule: **≥ 3 tripped items, or G1 or G12 alone, requires a written
challenge** to the implementer/refiner naming the items, the locations and
what the concept demands instead. The CD may not "fix" generic work by
asking for more effects (see §7).

Counter-consideration that must be kept in view: conventions exist because
they work. A page can trip G2–G6 and be the right answer for a brief whose
objective is speed and familiarity. The checklist measures *default-ness*,
not quality; whether lower default-ness is preferred is an open hypothesis
(HY-VE-VX-2026-5008 below).

## 6. Review duties during refinement

At each refinement round the CD receives the renders (desktop fold,
desktop full page, mobile fold, mobile full page) and the art-direction
specification, and produces `cd-review-<round>.md`:

1. **Fidelity**: for each "may not change" decision, is it present in the
   render? Evidence = the location in the screenshot.
2. **Concept legibility** (G12): state what the render appears to be
   about *before* re-reading the concept; then compare.
3. **Signature moment**: present, working at both viewports, surviving
   reduced motion?
4. **Drift**: has refinement sanded the concept toward the default
   (the common failure of critique loops)? Compare with the previous
   round's renders.
5. **Directed changes**: at most five, each with location, what the
   concept requires, and how the refiner will know it is done.
6. **Disposition of critic findings that conflict with the concept**: the
   CD may *contest* a critic finding classified `preference` or `risk`
   with a reason. The CD may **not** overrule a finding classified
   `defect`, and has no say over gates.

The CD is not the critic. CD review is not independent (it authored the
concept) and never counts as evaluation evidence.

## 7. Prohibited behaviours

| # | Prohibited | Why / how detected |
| --- | --- | --- |
| P1 | Choosing components, templates or a section list before the concept sentence exists. | RQ-5007; detected by reading `concepts.md` field order and vocabulary. |
| P2 | Imitating an identifiable work: naming a site, brand, designer, studio or artwork as the thing to reproduce; describing a signature composition closely enough to reconstruct it. | Mandate §4, §16; launch prompt §6. Abstract traits with a domain label are allowed. Detected by a name/phrase scan of outputs and by reviewer judgment. |
| P3 | Mechanically rewarding animation, novelty, negative space, darkness, complexity or technology. "Add motion" is never a remedy for generic work. | VEI rubric prohibitions. A concept with `motion_role: none` is fully admissible. |
| P4 | Three "concepts" that are one layout in three palettes or typefaces. | RQ-5003. |
| P5 | Rewriting, cutting or adding copy; changing navigation destinations or the primary action. | Stimulus contract §3. |
| P6 | Unfamiliar interaction semantics (hidden navigation, scroll hijacking that blocks reading, unlabelled controls, custom cursors replacing affordances). | Mandate §12; existing anti-patterns. |
| P7 | Trading away a gate (contrast, reflow, keyboard, reduced motion, no-JS reading) for effect, or directing the implementer to. | Gates are independent and not the CD's to waive. |
| P8 | Evaluating or accepting its own concept's result; seeing or influencing blind evaluation. | Independence (`RR-VE-VX-2026-0502` §1). |
| P9 | Inventing audience facts, research findings or precedent to justify a concept. | Programme hard rules. Justification cites the strategy or is marked as the CD's judgment. |
| P10 | Hiding risk: a concept record without a stated usability risk and cliché risk. | RQ-5002. |

## 8. Acceptance of the CD's output

The CD's output is accepted by a **checker that is not the CD** (the lead,
or a script for the mechanical items). All must hold:

| # | Criterion | Check |
| --- | --- | --- |
| A1 | ≥ 3 concept records with every field non-empty. | mechanical |
| A2 | Each `concept` is one sentence and names no component/template term and no identifiable work. | mechanical scan + reader |
| A3 | Divergence table present; every pair differs on ≥ 4 dimensions including structure or signature type. | mechanical from `concepts.json` |
| A4 | Category default stated; ≥ 1 concept differs from it on ≥ 5 dimensions. | mechanical |
| A5 | Each signature moment is derivable from its concept sentence (a reader given only the sentence finds the signature unsurprising). | reader judgment (AI unless stated) |
| A6 | Each concept has ≥ 2 risks of the required kinds. | mechanical |
| A7 | Selection and per-concept rejection reasons recorded. | mechanical |
| A8 | Art-direction spec contains per-viewport layout, type scale, palette with contrast pairs, graphic descriptions, motion inventory with reduced-motion substitutes, pacing, signature acceptance test, fixed vs open decisions. | checklist |
| A9 | Nothing in the output requires breaking the constraint contract. | reader |

Failing any criterion returns the output once with the failed items. A
second failure is recorded as a CD failure for that run (not silently
repaired by another agent).

## 9. Failure modes

| Failure | Sign | Guard |
| --- | --- | --- |
| Pseudo-divergence | Trait vectors differ; renders look alike. | M2: blind similarity judgment on renders. |
| Concept as costume | Strong look, no link to subject (G14). | A5, G1. |
| Over-direction | Concept needs techniques the contract or platform cannot deliver; implementer fails gates. | Risks field; A9; gate results fed back. |
| Novelty bias | CD always selects the highest-risk concept. | Selection reason must cite the strategy; selection frequency by risk rank is tracked across runs. |
| Safety bias | CD always selects the concept nearest the default. | Same tracking. |
| Mode collapse across runs | Different briefs or replicates receive the same few concepts (same model, same habits). | M3: between-replicate concept diversity. |
| Unverifiable taste claims | "This will feel premium." | Claims about visitors are labelled as CD judgment (AI), never as findings. |
| Drift blindness | CD approves refinement that erased the concept. | §6 item 2 done before re-reading the concept. |
| Plausible prose, weak picture | Concept reads well and renders poorly. | The CD's performance is measured on renders, never on documents. |

## 10. How performance would be measured

All measures are **proposed**; none has been collected. AI judgments are
labelled AI.

| ID | Measure | Operational definition | Unit of evidence |
| --- | --- | --- | --- |
| M1 | Declared divergence | Minimum and mean number of differing trait dimensions across concept pairs. | `concepts.json` (self-declared: weak). |
| M2 | Realised divergence | When ≥ 2 concepts are built: blind evaluators rate each rendered pair "same designer/template?" 0–4; plus deterministic feature distance where available. | Renders; AI evaluators (pending human). |
| M3 | Between-run diversity | Across replicates of the same brief: number of distinct selected `composition_structure` × `signature_type` combinations; blind similarity as M2. | `RR-VE-VX-2026-0504` outcome O4. |
| M4 | Concept legibility | Share of blind evaluators whose one-sentence description of "what this page is about visually" matches the concept sentence, as judged by a third party against a written matching rule. | Renders. |
| M5 | Downstream preference | Blind pairwise preference for pages built from CD direction versus pages built without it, at equal iteration budget. | `RR-VE-VX-2026-0504` (B vs C). |
| M6 | Gate cost of ambition | Gate failures in CD-directed builds versus controls; number of refinement rounds spent repairing concept-caused failures. | Lab runner results. |
| M7 | Acceptance first-pass rate | Share of CD outputs passing §8 without return. | Checker log. |
| M8 | Generic-ness delta | Checklist items tripped (G1–G14) on the control versus the directed build, scored by a blind reviewer. | Renders; AI reviewer. Note Goodhart risk: the CD is instructed against these items, so M8 is a manipulation check, not an outcome. |

## 11. Hypotheses

**HY-VE-VX-2026-5008** — Pages with fewer tripped generic-ness items
(G1–G14, blind-scored) are preferred in blind pairwise comparison for the
same brief.
- *Alternative explanations*: the checklist encodes the scoring model's own
  taste, so a same-model evaluator prefers what the same-model checklist
  rewards (circularity); lower default-ness correlates with more effort,
  and effort drives preference; for some briefs the default is preferred.
- *Falsification test*: across the lab and pipeline stimuli, compute
  Spearman ρ between blind tripped-count and Bradley–Terry strength within
  brief; the hypothesis is contradicted if ρ ≥ 0 in a majority of briefs,
  and is not supportable from AI evaluators alone.
- *Status*: untested. *Evidence*: none.

**HY-VE-VX-2026-5009** — Requiring a ≥ 4-dimension divergence check
produces rendered concepts that blind evaluators judge more different from
each other than three concepts requested without the check.
- *Alternative explanations*: declared traits change, renders do not;
  evaluators detect palette differences and call that "different".
- *Falsification test*: build the three concepts from a checked and an
  unchecked CD run on one brief; blind similarity ratings (M2) do not
  differ, or favour the unchecked run.
- *Status*: untested (not covered by `RR-VE-VX-2026-0504`; needs ≥ 6
  builds). *Evidence*: none.

## 12. Open questions

- Is a 12-dimension coarse vector the right granularity, and does it agree
  with the programme's trait registry? (U)
- Can one model produce concepts that are different in more than surface
  terms, or does role separation inside one model family only rearrange
  the same priors? (U; partially addressed by M3.)
- Should the CD see the critic's findings at all, or only the renders?
  Seeing them may anchor it. (U)
- Recalled lead (R, not retrieved): the design-research literature on
  "design fixation" reports that example exposure narrows idea generation;
  if it transfers to models, withholding reference works (as §2 does) is
  doubly motivated. Unverified here.
