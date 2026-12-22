// Fixed content for the "enterprise" brief. Pure data + pure fragment builders.
export const services = [
  { name: 'Knowledge architecture', text: 'We map where engineering knowledge is created, stored and lost across your organisation. Then we design a structure for it that matches how your teams already work.' },
  { name: 'Decision records', text: 'We establish a lightweight practice for recording why significant technical decisions were made. Future teams inherit the reasoning, not only the result.' },
  { name: 'Research operations', text: 'We set up the routines, registries and review points that keep experiments reproducible and findings citable. Research stops depending on who remembers it.' },
  { name: 'Continuity audits', text: 'We test what your organisation would still know if key people moved on tomorrow. You receive a ranked list of gaps and a plan to close them.' },
];
export const proofs = [
  { figure: '41%', text: 'less time spent rediscovering past decisions, in an illustrative platform group of 120 engineers.' },
  { figure: '9 days', text: 'median time for a new engineer to make a first informed change, down from an illustrative 23.' },
  { figure: '3 in 4', text: 'experiments reproducible from the written record alone, in an illustrative audit.' },
];
export const steps = [
  { name: 'Survey', text: 'We read what exists and interview the people who hold the context.' },
  { name: 'Structure', text: 'We agree a small set of record types, owners and review points.' },
  { name: 'Practise', text: 'We work alongside one team until the routine holds without us.' },
  { name: 'Hand over', text: 'We leave the system, the guide and the measures in your hands.' },
];
export const T = {
  title: 'Keelson Works — Engineering knowledge and research operations',
  skip: 'Skip to content',
  brand: 'Keelson Works',
  descriptor: 'Engineering knowledge and research operations',
  h1: 'Make engineering knowledge outlast the people who made it.',
  lede: 'Keelson Works helps engineering organisations turn decisions, experiments and hard-won context into a durable record that teams can find, trust and build on.',
  cta: 'Book a working session',
  servicesH: 'Four service lines',
  servicesIntro: 'Each engagement is scoped to a working system, not a slide deck.',
  evidenceH: 'Illustrative evidence',
  evidenceNote: 'The figures below are fictional and illustrative. They show the kind of outcome we measure, not results from real clients.',
  methodH: 'How an engagement runs',
  insightK: 'Insight',
  insightH: 'The half-life of a design decision',
  insightP: 'Most engineering decisions are well understood for about eighteen months. After that, the reasons fade faster than the code. A short essay on what to write down, and when.',
  insightMeta: 'Essay, 8 minute read',
  bookP: 'A working session is ninety minutes with two of our practitioners and your own material. You leave with a first map of where knowledge is at risk.',
  contactH: 'Contact',
  email: 'sessions@example.com',
  phone: '020 7946 0000',
  footer: 'Keelson Works is a fictional firm created for a design study.',
};
export const nav = [
  { label: 'Services', anchor_id: 'services' },
  { label: 'Evidence', anchor_id: 'evidence' },
  { label: 'Method', anchor_id: 'method' },
  { label: 'Insight', anchor_id: 'insight' },
  { label: 'Contact', anchor_id: 'contact' },
];
export const diagramLabels = ['Written record', 'Held in memory', '18 months', 'Months since decision'];
export const contentJson = {
  brief: 'enterprise',
  title: T.title,
  nav,
  cta: { label: T.cta, anchor_id: 'book' },
  texts: [
    T.skip, T.brand, T.descriptor, T.h1, T.lede, T.cta,
    T.servicesH, T.servicesIntro,
    ...services.flatMap((s) => [s.name, s.text]),
    T.evidenceH, T.evidenceNote,
    ...proofs.flatMap((p) => [p.figure, p.text]),
    T.methodH,
    ...steps.flatMap((s) => [s.name, s.text]),
    T.insightK, T.insightH, T.insightP, T.insightMeta,
    T.bookP, T.contactH, T.email, T.phone, T.footer,
    ...nav.map((n) => n.label),
  ],
  items: [
    ...services.map((s, i) => ({ kind: 'service', order: i + 1, name: s.name, description: s.text })),
    ...proofs.map((p, i) => ({ kind: 'proof_point', order: i + 1, figure: p.figure, description: p.text, fictional: true })),
    ...steps.map((s, i) => ({ kind: 'method_step', order: i + 1, name: s.name, description: s.text })),
    { kind: 'insight', name: T.insightH, description: T.insightP, meta: T.insightMeta },
  ],
  diagram_labels: diagramLabels,
  shared_assets: ['brand mark (svg)', 'four service glyphs (svg)', 'decay diagram (svg, labels listed in diagram_labels)'],
  notes: 'Section ids: top, services, evidence, method, insight, book, contact (contact sits inside the book section). The primary CTA is the hero link with data-cta="primary" pointing at #book. Diagram labels appear as SVG text in every variant. All firm details and figures are fictional.',
};

// ---------- shared SVG assets (identical markup in every variant; colour via CSS custom properties) ----------
export const mark = `<svg class="mark" viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" focusable="false"><path d="M3 23.5h22M6 23V6M12 23V11M18 23v-7.5M24 23v-3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/></svg>`;

const g = (inner) => `<svg class="glyph" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
export const glyphs = [
  g(`<rect x="5" y="6" width="13" height="10"/><rect x="30" y="6" width="13" height="10"/><rect x="17.5" y="32" width="13" height="10"/><path d="M11.5 16v8h25v-8M24 24v8"/><circle class="gl-accent" cx="24" cy="24" r="2.2" fill="currentColor" stroke="none"/>`),
  g(`<path d="M5 24h13l9-11h14"/><path d="M18 24l9 11h14" stroke-dasharray="2.5 4"/><circle class="gl-accent" cx="41" cy="13" r="2.6" fill="currentColor" stroke="none"/><circle cx="18" cy="24" r="2.6"/><path d="M5 40h18M5 8h10" opacity=".55"/>`),
  g(`<path d="M38.5 24a14.5 14.5 0 1 1-4.3-10.3"/><path d="M34.5 6.5v7.5h-7.5"/><path d="M17 24h14M17 19h9M17 29h11"/><circle class="gl-accent" cx="38.5" cy="24" r="2.2" fill="currentColor" stroke="none"/>`),
  g(`<circle cx="8" cy="26" r="4"/><circle cx="40" cy="26" r="4"/><circle cx="24" cy="26" r="4" stroke-dasharray="2 2.7"/><path d="M12 26h8M28 26h8"/><path d="M8 16v-5h32v5" opacity=".55"/><path d="M5 38h38" opacity=".55"/><circle class="gl-accent" cx="24" cy="11" r="2.4" fill="currentColor" stroke="none"/>`),
];

const X = (t) => 36 + (304 * t) / 36;
const Y = (v) => 200 - 172 * v;
const memory = (t) => 0.96 / (1 + Math.exp((t - 20) / 3.6));
const r1 = (n) => Math.round(n * 10) / 10;
const memPath = Array.from({ length: 73 }, (_, i) => i / 2)
  .map((t, i) => `${i === 0 ? 'M' : 'L'}${r1(X(t))} ${r1(Y(memory(t)))}`).join('');
const recSteps = [[0, 0.86], [7, 0.9], [15, 0.94], [26, 0.97]];
const recPath = recSteps
  .map(([t, v], i) => (i === 0 ? `M${r1(X(t))} ${r1(Y(v))}` : `H${r1(X(t))}V${r1(Y(v))}`)).join('') + `H${X(36)}`;
export const diagram = `<svg class="decay" viewBox="0 0 360 240" role="img" aria-label="Illustrative diagram: context held in memory fades after about eighteen months, while the written record holds and grows.">
<path class="dg-axis" d="M36 24V200H340" fill="none"/>
<path class="dg-grid" d="M${X(18)} 24V200" fill="none"/>
<path class="dg-memory" d="${memPath}" fill="none"/>
<path class="dg-record" d="${recPath}" fill="none"/>
${recSteps.map(([t, v]) => `<circle class="dg-dot" cx="${r1(X(t))}" cy="${r1(Y(v))}" r="3"/>`).join('')}
<text class="dg-label dg-strong" x="340" y="52" text-anchor="end">Written record</text>
<text class="dg-label" x="340" y="146" text-anchor="end">Held in memory</text>
<text class="dg-label dg-small" x="${X(18)}" y="16" text-anchor="middle">18 months</text>
<text class="dg-label dg-small" x="36" y="216" text-anchor="middle">0</text>
<text class="dg-label dg-small" x="340" y="216" text-anchor="end">36</text>
<text class="dg-label dg-small" x="188" y="234" text-anchor="middle">Months since decision</text>
</svg>`;

export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const navLinks = () => nav.map((n) => `<li><a href="#${n.anchor_id}">${n.label}</a></li>`).join('');
export const telHref = 'tel:+442079460000';
export const mailHref = `mailto:${T.email}`;

// v3 signature: the headline sentence eroding over time, then restored by the record.
const words = T.h1.split(' ');
const erosionRows = [
  ['00', []], ['06', [5]], ['12', [1, 5, 7]], ['18', [1, 2, 4, 5, 7]], ['24', [0, 1, 2, 3, 4, 5, 7, 8]], ['36', [0, 1, 2, 3, 4, 5, 6, 7, 8]],
];
const row = (gone) => words.map((w, i) => (gone.includes(i) ? `<span class="gone">${w}</span>` : `<span>${w}</span>`)).join(' ');
export const erosion = `<div class="erosion" role="img" aria-label="Typographic diagram: held in memory, the headline sentence loses its words over thirty-six months; in the written record it stays whole.">
<p class="er-cap"><span class="er-lab"></span><span>Held in memory</span></p>
${erosionRows.map(([m, gone]) => `<p class="er-row"><span class="er-lab">${m}</span><span class="er-line">${row(gone)}</span></p>`).join('\n')}
<p class="er-cap er-cap2"><span class="er-lab"></span><span>Written record</span></p>
<p class="er-row er-kept"><span class="er-lab">36</span><span class="er-line">${row([])}</span></p>
</div>`;
