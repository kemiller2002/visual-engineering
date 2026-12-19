---
id: RR-VE-VX-2026-0E04
title: Design Genetics trait registry (experimental metaphor) and original pattern library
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
purposes: [apply, reference, verify]
audiences: [researcher, practitioner, contributor]
---

# Design Genetics trait registry and original pattern library

## Executive summary

- **Design Genetics is a proposed research construct, not a proven
  system.** "Allele" is a metaphor for a categorical value on a design
  dimension. No inheritance, fitness or causal effect is claimed. Every
  recombination and every pattern below is grade **H**.
- The registry (`machine-readable/design-genetics-trait-registry-v0-1.json`)
  defines **13 dimensions and 80 allele-like values**, registration,
  recombination and anti-imitation rules, and **11 original cross-domain
  recombinations**. A pure validator implementing the machine-checkable
  rules was run in the authoring session: all 11 pass and a deliberately
  single-domain negative control fails on two rules (EV-E040, V for the
  rule check only).
- The central anti-imitation device is **under-determination plus
  k-anonymity**: traits are coarse categories with no measurements,
  colours, typefaces, assets or named works, and a trait is registrable
  only if at least three unrelated works or traditions exemplify it.
  This lowers, and cannot eliminate, the risk of resemblance.
- The pattern library contains **16 original abstract patterns**, each
  with intent, mechanism, sketch, accessibility notes, contraindications
  and a falsifying test. None depicts an existing site.
- What is not shown: that annotators can assign alleles reliably, that the
  alleles are exhaustive or exclusive, that any recombination produces
  better work than unconstrained design, or that the patterns have any
  effect on people.

Relationship to existing work: `composition-science/canonical/composition-genome-v1.md`
is a *research map* of composition topics; `product-genome` layers
industrial-design knowledge. Neither defines recombinable trait values or
anti-imitation rules. This registry is deliberately narrower: a vocabulary
for stating and varying art-direction decisions in controlled experiments.

Evidence records E001–E014 are in `RR-VE-VX-2026-0E01`; transfer
principles `TP-E01`–`TP-E17` are defined there.

## Part A — Design Genetics

### A1. Why use the metaphor at all, and where it breaks

Useful part: it forces art direction to be written as a set of
independent, nameable choices that can be held constant or varied one at a
time — which is what ablation experiments need — and it gives a search
space for deliberately non-obvious combinations.

Where it breaks, stated so it is not over-read:

| Genetic idea | Design analogue | Why the analogy fails |
| --- | --- | --- |
| Gene / locus | Dimension | Dimensions were chosen by the author; they are not discovered units and are not independent. |
| Allele | Categorical value | Real designs sit between categories; values interact strongly (epistasis is the rule, not the exception). |
| Genotype → phenotype | Trait set → rendered design | The trait set under-determines the design; most of the quality is in what the traits do not specify. |
| Recombination | Combining traits from different domains | No mechanism guarantees viable offspring; most combinations are likely poor. |
| Fitness | Quality | There is no single fitness function; the programme forbids a universal beauty score. |
| Inheritance | Reuse | Reuse of a full trait set from one work is imitation, which the rules forbid. |

### A2. Schema

```text
dimension { id, question, alleles[] }
allele    { id = "<dimension>.<value>", label, definition, source_domains[] }
genotype  { id, name, brief_kind, traits[], lead_domain_by_trait{},
            abstract_description, gate_risks[], falsifying_test,
            evidence_grade }
```

A genotype chooses **at most one** allele per dimension and need not fill
every dimension. `lead_domain_by_trait` records which of the allele's
source domains the designer is drawing on; it must be one of the allele's
listed domains.

### A3. Dimensions and values (summary; definitions in the JSON)

| Dimension | Allele-like values |
| --- | --- |
| composition | axial · field-and-figure · modular-grid · layered · marginal · processional · strip |
| symmetry | bilateral · radial · stable-asymmetry · dynamic-asymmetry · broken |
| density | sparse · measured · dense-ordered · dense-layered · alternating |
| contrast | low-key · high-key · full-range · local-accent · tonal-steps |
| type | single-voice · dual-voice · label-register · display-led · data-register · annotated |
| colour | monochrome · neutral-plus-accent · analogous · complementary-tension · encoded · material-derived |
| materiality | paper · flat-digital · luminous · relief · translucent · raw-structure |
| imagery | object-isolated · documentary · diagrammatic · abstract-generated · close-material · none |
| rhythm | even · alternating · ramp · arc · compress-release · episodic-rest |
| motion | none · state-only · ambient · scroll-linked · direct · set-piece |
| narrative | overview-first · withheld · argument · catalogue · journey · demonstration |
| emotion | the eleven objectives of RR-0E02 (untested targets, not properties) |
| convention | conventional · one-departure · hybrid · novel-structure · experimental |

Source-domain tags used: architecture, cartography, editorial, exhibition,
film, game, industrial, music, photography, scientific, theatre, and
`cross-domain` for emotion and convention.

Known weaknesses of the taxonomy (D, unvalidated):

- Values within a dimension are not proven mutually exclusive
  (`alternating` density and `alternating` rhythm overlap by construction).
- Domain attributions are the author's judgement; many values belong to
  several traditions, which is why each lists more than one.
- `emotion` is an intent, not an observable trait, and is included only
  because the mandate lists it. It is excluded from the domain-mixing
  rules.
- The `rhythm` values map onto the measurable descriptors in RR-0E01 §5
  only loosely; the mapping has not been tested on any capture.

### A4. Rules

**Registration**

| ID | Rule | Check |
| --- | --- | --- |
| GR-01 | A trait is an abstract categorical value: no measurements, colour values, typeface names, asset references, brand or site names, URLs or named works. | pattern scan + human |
| GR-02 | **k-anonymity**: registrable only if at least three unrelated works or traditions exemplify it. A trait diagnostic of one identifiable work is not registrable. | human; justification recorded without naming works in the public registry |
| GR-03 | Each trait lists its source domains. | machine |
| GR-04 | Traits carry no effect claims; effects live in hypothesis records. | human |

**Permitted recombination**

| ID | Rule | Check |
| --- | --- | --- |
| RC-01 | At most one allele per dimension; dimensions may be left open. | machine |
| RC-02 | Stylistic alleles (all but emotion and convention) come from at least two lead domains. | machine |
| RC-03 | No lead domain supplies more than four stylistic alleles. | machine |
| RC-04 | The content brief is stated first; traits serve the brief. | human |
| RC-05 | At least one stylistic dimension is left unspecified, to be designed from the brief rather than inherited. | machine |
| RC-06 | Accessibility, function, navigation and performance gates are outside the genotype and cannot be traded. | gate tooling |

**Anti-imitation**

| ID | Rule | Check |
| --- | --- | --- |
| AI-01 | No genotype may be read off one identifiable work. Observation-derived genotypes merge at least three unrelated works. | process record |
| AI-02 | No pointer from a trait or genotype to a third-party site; no third-party screenshots. | machine (no URLs) |
| AI-03 | A critic who did not create the output reviews it for resemblance to known works; a named resemblance blocks release. | human or AI critic (labelled AI) |
| AI-04 | Assets are always original; traits never import assets. | provenance record |

Honest limits: RC-02/RC-03 thresholds are arbitrary and can be satisfied by
relabelling domains; no rule can prove non-resemblance; a critic can only
recognise works it knows. The rules make imitation harder to do by
accident and easier to audit. They do not make it impossible.

**Reconstruction argument.** A genotype has at most 13 categorical
choices. The space is about 7·5·5·5·6·6·6·6·6·6·6·11·5 ≈ 1.3 × 10¹⁰
combinations if every dimension is filled, which sounds large but each
combination is compatible with an unbounded number of distinct designs,
because none fixes a typeface, a colour, a proportion, an image or a word.
Under-determination — not the size of the space — is what prevents a trait
set from reconstructing a work. Conversely, adding precise values to
traits (exact ratios, palettes, named faces) would move the registry
toward a fingerprint and is prohibited by GR-01.

### A5. Reference validator (functional)

```js
const meta = new Set(['emotion', 'convention']);
const count = (xs) => xs.reduce((m, x) => ({ ...m, [x]: (m[x] || 0) + 1 }), {});
export const validateGenotype = (dimensions) => {
  const index = Object.fromEntries(dimensions.flatMap((d) =>
    d.alleles.map((x) => [x.id, { dim: d.id, domains: x.source_domains }])));
  const stylisticDims = dimensions.filter((d) => !meta.has(d.id)).length;
  return (gt) => {
    const known = gt.traits.filter((t) => index[t]);
    const stylistic = known.filter((t) => !meta.has(index[t].dim));
    const leads = count(stylistic.map((t) => gt.lead_domain_by_trait[t]));
    const dupDims = Object.entries(count(known.map((t) => index[t].dim)))
      .filter(([, n]) => n > 1).map(([d]) => d);
    return [
      ...gt.traits.filter((t) => !index[t]).map((t) => `unknown trait ${t}`),
      ...dupDims.map((d) => `RC-01 more than one allele in ${d}`),
      ...stylistic.filter((t) => !index[t].domains.includes(gt.lead_domain_by_trait[t]))
        .map((t) => `lead domain not listed for ${t}`),
      ...(Object.keys(leads).length < 2 ? ['RC-02 fewer than two lead domains'] : []),
      ...Object.entries(leads).filter(([, n]) => n > 4).map(([d, n]) => `RC-03 ${d} supplies ${n}`),
      ...(new Set(stylistic.map((t) => index[t].dim)).size >= stylisticDims
        ? ['RC-05 no stylistic dimension left open'] : []),
      ...(/https?:|www\./.test(JSON.stringify(gt)) ? ['AI-02 URL present'] : []),
    ];
  };
};
```

Run result (EV-E040): the 11 registry genotypes return no errors. A
negative control built from seven exhibition-led traits returns
`RC-02 fewer than two lead domains` and `RC-03 exhibition supplies 7`.
The validator checks rule conformance only; it says nothing about quality
or originality of any rendered design.

### A6. Original cross-domain recombinations

All grade **H**. Descriptions are abstract; no asset, proportion or
typeface is specified. Trait lists are in the JSON.

| ID | Name | Cross | Abstract description | Main gate risk | Falsifying test |
| --- | --- | --- | --- | --- | --- |
| GX-VE-VX-E01 | Gallery walk | museum-label typography × architectural procession | One object per "room"; constant small caption block; a tight passage before each larger room. | Small label text; room-per-viewport at 200 % text | No gain in attention per object or rated quality over a uniform grid. |
| GX-VE-VX-E02 | Plate sequence | scientific-figure clarity × cinematic scale ladder | Numbered plates from whole system to single detail, consistent colour encoding. | Colour as sole encoding | Comprehension equal to prose-plus-screenshot control. |
| GX-VE-VX-E03 | Assay | luxury material photography × laboratory data register | Material close-ups paired with measured specification tables instead of adjectives. | Low-key images under text; tables on mobile | No difference in trust or perceived value versus lifestyle copy. |
| GX-VE-VX-E04 | Theme and variations | musical motif/variation × modular grid | One generated figure recurs with one parameter changed per module; the last module breaks the grid once. | Decorative figures exposed to assistive tech | Motif identified at chance. |
| GX-VE-VX-E05 | Stage directions | theatrical reveal × editorial marginalia | Margin notes cue what will be shown; one lit area opens once on user action. | Reveal for keyboard, screen reader, reduced motion | Delayed recall equal when shown immediately. |
| GX-VE-VX-E06 | Beacon essay | game landmark × long-form editorial | A persistent emblem of the conclusion resolves as the reader advances down a plain column. | Persistent element obscuring focus | "What is this leading to?" accuracy equal to control. |
| GX-VE-VX-E07 | Reading room | exhibition rest × dense data presentation | Dense aligned panels in threes, each followed by a sparse band with one plain-language finding. | Longer task paths | Lookup time worsens, or headline recall does not improve. |
| GX-VE-VX-E08 | Workshop note | industrial exposed structure × intimate letter | Faint construction lines remain; unretouched process images; personal voice alternating with terse specification voice. | Structural lines mimicking controls | Intimacy labelled at chance. |
| GX-VE-VX-E09 | Night inventory | photographic low-key isolation × catalogue order | Every item side-lit in a dark field, numbered, in deliberately even rhythm. | Dark-theme contrast and focus | Evenness lowers attention per item with no coherence gain. |
| GX-VE-VX-E10 | Survey route | cartographic encoding × architectural journey | One continuous route strip with stations opening into episodes; tonal steps encode one variable. | Strip needs a list equivalent | Station order reconstructed no better than from a sectioned list. |
| GX-VE-VX-E11 | Continuity form | film cut-on-action × industrial state-only motion | Each form step keeps the next field where the last control was; one axis; nothing else moves. | Focus management | No improvement in completion time or errors. |

### A7. Hypotheses

| ID | Statement | Alternative explanations | Falsification test | Status | Evidence |
| --- | --- | --- | --- | --- | --- |
| HY-VE-VX-2026-E040 | Two independent annotators assign the same allele on each dimension to lab variants at acceptable agreement. | Shared model family inflates agreement; variants built from the registry are trivially labelable. | Annotate variants **not** designed from the registry; kappa per dimension. Dimensions with low agreement are redefined or dropped. | untested | — |
| HY-VE-VX-2026-E041 | Briefing a generator with a rule-conforming cross-domain genotype yields outputs rated more original than an unconstrained brief, at equal gate pass rate. | Any structured brief helps; originality ratings track oddness. | Three arms: no genotype, single-domain genotype, cross-domain genotype; blind ratings; gates. | untested | — |
| HY-VE-VX-2026-E042 | Outputs from different genotypes are more mutually dissimilar (by feature distance and blind judgement) than outputs from repeated unconstrained prompts. | Dissimilarity without quality. | Pairwise distance on extracted features plus blind "same designer?" judgement. | untested | — |
| HY-VE-VX-2026-E043 | Most rule-conforming random genotypes produce designs rated worse than a refined conventional baseline (recombination is not sufficient for quality). | Poor execution rather than poor combination. | Sample random valid genotypes; build; compare with `v2-refined`. If most are better, contradicted — and the registry is more useful than expected. | untested | — |
| HY-VE-VX-2026-E044 | The anti-imitation rules reduce critic-reported resemblance to known works relative to briefs that reference inspiration sites. | Critics cannot recognise what they do not know. | Requires a reference-inspired arm, which this programme should not build from proprietary work; test only with original internal references. | untested | — |

## Part B — Original pattern library

Sixteen abstract patterns. Each is original to this programme, described
without reference to any existing site, and is a **hypothesis** about
effect. Sketches are schematic; `▓` dense, `░` light content, blank = rest.
"TP" references are transfer principles in RR-0E01.

### PL-E01 Scale ladder
- Intent: make importance ordering felt as approach. Mechanism: TP-E01.
```text
┌────────────┐ ┌────────────┐ ┌────────────┐
│     ·      │ │    ▓▓▓     │ │▓▓▓▓▓▓▓▓▓▓▓▓│
│   (wide)   │ │    ▓▓▓     │ │▓▓ (close) ▓│
└────────────┘ └────────────┘ └────────────┘
```
- Accessibility: headings carry the order; scale is supplementary.
- Do not use: no single subject; pages entered mid-way.
- Falsifier: constant-scale control with matched image area shows equal
  importance-ordering accuracy.

### PL-E02 Vestibule
- Intent: make an open composition feel larger. Mechanism: TP-E08.
```text
│  ░░ ░░ ░░ ░░ ░░  │  narrow, tight band
│                  │
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│  full-bleed, one line
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
```
- Accessibility: the tight band still meets spacing and target minima.
- Do not use: when the tight band holds task-critical content; on small
  screens where no contrast in enclosure is available.
- Falsifier: impact rating of the open band unchanged by the preceding band.

### PL-E03 Threshold rule
- Intent: mark a change of mode (reading → acting). Mechanism: TP-E09.
```text
  serif text on warm ground
══════════════════════════════  full-width rule + heading
  tabular sans on cool ground
```
- Accessibility: a real landmark and heading accompany the visual change.
- Do not use: more than once or twice per page.
- Falsifier: participants do not locate the mode change at the boundary.

### PL-E04 Emerging edge
- Intent: signal continuation and create mild anticipation. Mechanism: TP-E11.
```text
│  …end of section      │
│                       │
│▓▓▓▓▓▓▓ (top 12 % of next lead element)
└───────────────────────┘ viewport bottom
```
- Accessibility: must hold at any viewport height and zoom; never the only
  continuation cue.
- Do not use: uniform lists; when the crop looks like a rendering error.
- Falsifier: proportion scrolling past the boundary equals control.

### PL-E05 Plinth
- Intent: give one object engagement-level attention. Mechanism: TP-E12, TP-E16.
```text
│                              │
│            ▓▓▓               │
│            ▓▓▓   ░ label     │
│        ───────────           │
```
- Accessibility: label is real text with adequate size and contrast.
- Do not use: for more than a few objects; for objects not central to purpose.
- Falsifier: dwell or recall for the object equal to grid placement.

### PL-E06 Rest band
- Intent: lower cost before demanding content; reduce satiation. Mechanism: TP-E12.
```text
│ ▓▓  ▓▓  ▓▓ │
│            │
│  one sentence in large type  │
│            │
│ ▓▓  ▓▓  ▓▓ │
```
- Accessibility: not an empty landmark; one short line on mobile.
- Do not use: task flows where length is cost.
- Falsifier: attention-by-position slope unchanged (per content item).

### PL-E07 Deferred answer
- Intent: build expectation that resolves in one figure. Mechanism: TP-E05.
```text
§1 text …            ? question a
§2 text …            ? question b
§3 text …            ? question c
§4 ┌───────────────────────────┐
   │ one figure answering a b c│
   └───────────────────────────┘
```
- Accessibility: questions and answers linked in text order; figure has a
  full text alternative.
- Do not use: when readers need the answer to act.
- Falsifier: recall of the figure equal when shown first.

### PL-E08 Motif drift
- Intent: cohesion with perceptible development. Mechanism: TP-E06.
```text
§1  /        §2  /        §3  |        (one line, angle stepping
    ╱            ╱ (steeper)   |         to vertical by the end)
```
- Accessibility: motif is decorative and hidden from assistive technology.
- Do not use: on controls or data marks.
- Falsifier: motif identified at chance among foils.

### PL-E09 Single fortissimo
- Intent: preserve the perceptibility of the maximum. Mechanism: TP-E07.
```text
level:  mf  p  mf  pp  ff  p  mf
                       ▲ only maximal event
```
- Accessibility: quiet sections remain fully legible; dynamics by scale and
  space, never by lowering text contrast.
- Do not use: pages of equal-priority items.
- Falsifier: intended peak not named more often than in an all-forte variant.

### PL-E10 Caption constant
- Intent: let objects vary while orientation stays fixed. Mechanism:
  label register (exhibition); predictable position lowers search cost (H).
```text
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│   ▓▓         │ │        ▓▓▓▓  │ │  ▓           │
│ ░ no. title  │ │ ░ no. title  │ │ ░ no. title  │  same place
└──────────────┘ └──────────────┘ └──────────────┘
```
- Accessibility: caption is programmatically associated with its object.
- Do not use: when captions vary greatly in length.
- Falsifier: time to find a named item equal to variable caption placement.

### PL-E11 Marginal voice
- Intent: carry a second register (comment, evidence, direction) without
  interrupting the main text. Mechanism: TP-E13.
```text
│ note ░ │ main text main text main text │
│        │ main text main text main text │
│ note ░ │ main text main text main text │
```
- Accessibility: notes follow their anchor in reading order; on one column
  they become inline asides, not hidden content.
- Do not use: on narrow screens as a true margin; for essential warnings.
- Falsifier: comprehension or rated authorship equal to inline notes.

### PL-E12 Aperture
- Intent: a single staged disclosure. Mechanism: TP-E14.
```text
before:  ████████  one line  ████████
after :  ██┌──────────────────────┐██
         ██│   composed scene     │██
         ██└──────────────────────┘██
```
- Accessibility: user-initiated; content present for keyboard and screen
  readers; reduced motion shows the end state; nothing task-critical inside.
- Do not use: for prices, terms, navigation; more than once.
- Falsifier: delayed recall equal with immediate display.

### PL-E13 Approaching beacon
- Intent: keep the destination in view. Mechanism: TP-E15.
```text
top    :  ·           (small emblem of the final section)
middle :  ●
near   :  ◉  → resolves into the final section's lead element
```
- Accessibility: also available as a normal link; does not obscure focus;
  static under reduced motion.
- Do not use: short pages; when the end is a generic call to action.
- Falsifier: mid-page "what is at the end?" accuracy equal to control.

### PL-E14 Lit object
- Intent: unambiguous subject. Mechanism: TP-E16.
```text
│░░░░▒▒▓▓██▓▓▒▒░░        │  luminance falls away from subject
│       subject          │
│              UI in the quieter two-thirds
```
- Accessibility: text never over the high-contrast region without a
  measured contrast check at each crop.
- Do not use: context-is-the-subject images.
- Falsifier: saliency peak and human "what is this of?" agreement equal to
  evenly lit variant.

### PL-E15 Honest surface
- Intent: every visual property corresponds to a state or structural fact.
  Mechanism: TP-E17.
```text
elevation  ⇔ something overlaps
border     ⇔ two regions meet
colour     ⇔ state or category
motion     ⇔ state change
```
- Accessibility: affordances remain visible; flatness must not remove them.
- Do not use: as a pretext for removing cues novices need.
- Falsifier: trust/care ratings equal to a decorated variant; or task
  errors rise.

### PL-E16 Position-held transition
- Intent: continuity across a discrete state change. Mechanism: TP-E03.
```text
before:  [ row label ▸ ]          after:  [ Detail heading ]
          same screen position  ───────►   same screen position
```
- Accessibility: focus moves to the new heading; reduced motion swaps in
  place without travel.
- Do not use: when the user must notice that context changed (destructive
  or irreversible steps).
- Falsifier: reorientation time equal to displaced variant.

### B2. Pattern-to-trait index

| Pattern | Dimension.value most involved | Transfer principle |
| --- | --- | --- |
| PL-E01 | rhythm.ramp, narrative.overview-first | TP-E01 |
| PL-E02 | rhythm.compress-release | TP-E08 |
| PL-E03 | composition.processional | TP-E09 |
| PL-E04 | narrative.journey | TP-E11 |
| PL-E05 | composition.field-and-figure, imagery.object-isolated | TP-E12, TP-E16 |
| PL-E06 | rhythm.episodic-rest, density.alternating | TP-E12 |
| PL-E07 | narrative.withheld | TP-E05 |
| PL-E08 | symmetry.broken | TP-E06 |
| PL-E09 | contrast.local-accent | TP-E07 |
| PL-E10 | type.label-register | — |
| PL-E11 | type.annotated, composition.marginal | TP-E13 |
| PL-E12 | narrative.withheld, motion.set-piece | TP-E14 |
| PL-E13 | narrative.journey, motion.scroll-linked | TP-E15 |
| PL-E14 | contrast.low-key, imagery.object-isolated | TP-E16 |
| PL-E15 | materiality.flat-digital, motion.state-only | TP-E17 |
| PL-E16 | motion.state-only | TP-E03 |

### B3. Cautions for the library as a whole

- A pattern library is a route to sameness if patterns are applied as
  components. These are **demonstrations of mechanisms**; a design that
  uses five of them is not thereby good, and RR-0E03's dilution hypothesis
  (HY-E033) predicts it may be worse.
- Several patterns conflict (PL-E01/PL-E07 with overview-first; PL-E09
  with PL-E05 used repeatedly). The conflict table in RR-0E01 §3.10 applies.
- Every pattern that hides, delays or moves content is subordinate to the
  acceptance gates.
- None has been built or tested in this report. Building a subset as lab
  stimuli with matched controls is the next step (team I).

## 3. Evidence records specific to this report

| ID | Claim | Source | Grade | Method / limits |
| --- | --- | --- | --- | --- |
| EV-VE-VX-2026-E040 | The 11 registry genotypes satisfy RC-01, RC-02, RC-03, RC-05, AI-02 and lead-domain membership; a single-domain negative control fails RC-02 and RC-03. | `machine-readable/design-genetics-trait-registry-v0-1.json` (`validation.results`); validator in section A5 | V (rule conformance only) | The author wrote both rules and examples; conformance is not evidence of originality or quality. |
| EV-VE-VX-2026-E041 | Registry size: 13 dimensions, 80 values, 11 recombinations. | Same file (`counts`) | V (count) | — |

## 4. Unresolved questions

- Can alleles be annotated reliably on third-party work without the
  annotation itself becoming a fingerprint of that work? (GR-02 and AI-02
  restrict what may be stored; the tension is real.)
- Is there a principled way to choose dimensions, or is any taxonomy of
  this kind a convenience?
- Does recombination outperform a skilled unconstrained brief? HY-E043
  predicts usually not.
- How should resemblance be measured when a critic's knowledge of existing
  work is unknown?
