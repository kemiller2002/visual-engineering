#!/usr/bin/env node
// Generates the runner's self-test fixtures: one page that satisfies every gate and
// pages that each break exactly one gate on purpose. Pure builders; writes at the edge.
// Usage: node experiments/ex-ve-vx-001/lab/runner/fixtures/build-fixtures.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

export const content = Object.freeze({
  brief: 'fixture',
  title: 'Tidewater Field Notes',
  nav: [{ label: 'Method', anchor_id: 'method' }, { label: 'Entries', anchor_id: 'entries' }, { label: 'Contact', anchor_id: 'contact' }],
  cta: { label: 'Read the notes', anchor_id: 'entries' },
  texts: [
    'Tidewater Field Notes', 'Method', 'Entries', 'Contact', 'Read the notes', 'Skip to content',
    'A fixture page for the laboratory runner’s own tests.',
    'How the notes are kept',
    'Each entry records one tide, one place and one observation. Nothing here is real data.',
    'Recent entries', 'Low water', 'The sandbar showed for eleven minutes.',
    'High water', 'The harbour steps were covered to the seventh tread.',
    'Write to the keeper', 'keeper@example.com', '© 2026 Tidewater fixture. Invented content.',
  ],
});

const baseCss = `
:root{--ink:#1c2430;--paper:#fbfaf7;--accent:#0b5cad}
*{box-sizing:border-box}
html{font-size:100%}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--paper);line-height:1.5}
.skip{position:absolute;left:1rem;top:-4rem;background:#fff;color:#0b3d75;padding:.75rem 1rem;border:2px solid #0b3d75}
.skip:focus{top:1rem}
a{color:var(--accent)}
:focus-visible{outline:3px solid #0b3d75;outline-offset:3px}
header{display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;padding:1rem 1.5rem;border-bottom:1px solid #c9c4b8}
nav ul{display:flex;flex-wrap:wrap;gap:.5rem;list-style:none;margin:0;padding:0}
nav a{display:inline-block;padding:.5rem .75rem}
main{max-width:60rem;margin:0 auto;padding:1.5rem}
h1{font-size:2.75rem;line-height:1.1;margin:2rem 0 1rem}
h2{font-size:1.75rem;margin:2.5rem 0 .75rem}
h3{font-size:1.25rem;margin:1.5rem 0 .5rem}
.cta{display:inline-block;background:#0b3d75;color:#fff;padding:.9rem 1.4rem;text-decoration:none;border-radius:.25rem;font-weight:700}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:1rem}
.card{border:1px solid #c9c4b8;padding:1rem;background:#fff}
.mark{width:3rem;height:3rem}
footer{padding:2rem 1.5rem;border-top:1px solid #c9c4b8}
section{min-height:28rem}
`;

const page = ({ headExtra = '', css = '', title = content.title, lang = 'en', skip = true, h1 = `<h1>${content.title}</h1>`,
  hero = '', methodHeading = '<h2>How the notes are kept</h2>', entryHeadingTag = 'h3', methodExtra = '', bodyEnd = '',
  ctaClass = 'cta', navExtra = '', entriesId = 'entries', mark = '<svg class="mark" viewBox="0 0 10 10" role="img" aria-label="Tide gauge mark"><circle cx="5" cy="5" r="4" fill="#0b5cad"/></svg>',
  lowWater = 'The sandbar showed for eleven minutes.', footerExtra = '' } = {}) => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>${baseCss}${css}</style>
${headExtra}
</head>
<body>
${skip ? '<a class="skip" href="#main">Skip to content</a>' : ''}
<header>
  <a href="#main" aria-label="Tidewater Field Notes, top of page">${mark}</a>
  <nav aria-label="Primary"><ul>
    <li><a href="#method">Method</a></li>
    <li><a href="#entries">Entries</a></li>
    <li><a href="#contact">Contact</a></li>${navExtra}
  </ul></nav>
</header>
<main id="main" tabindex="-1">
  <section id="top">
    ${h1}
    <p class="lede">A fixture page for the laboratory runner’s own tests.</p>
    ${hero}
    <p><a class="${ctaClass}" data-cta="primary" href="#entries">Read the notes</a></p>
  </section>
  <section id="method">
    ${methodHeading}
    <p class="method-copy">Each entry records one tide, one place and one observation. Nothing here is real data.</p>
    ${methodExtra}
  </section>
  <section id="${entriesId}">
    <h2>Recent entries</h2>
    <div class="cards">
      <article class="card"><${entryHeadingTag}>Low water</${entryHeadingTag}><p class="low">${lowWater}</p></article>
      <article class="card"><${entryHeadingTag}>High water</${entryHeadingTag}><p>The harbour steps were covered to the seventh tread.</p></article>
    </div>
  </section>
  <section id="contact">
    <h2>Write to the keeper</h2>
    <p><a href="mailto:keeper@example.com">keeper@example.com</a></p>
  </section>
</main>
<footer><p>© 2026 Tidewater fixture. Invented content.</p>${skip ? '' : '<p>Skip to content</p>'}${footerExtra}</footer>
${bodyEnd}
</body>
</html>
`;

const variantJson = (variant, note) => ({
  brief: 'fixture', variant, level: variant === 'good' ? 'competent baseline' : 'fixture defect',
  concept: note, emotional_objective: [], traits: {}, ablation_of: null, ablated_ingredient: null,
  known_weaknesses: variant === 'good' ? [] : [note], creator: 'team I-runner (self-test fixture)', created: '2026-12-19',
});

export const fixtures = Object.freeze({
  good: { note: 'Satisfies every gate.', html: page() },
  'bad-contract': {
    note: 'Requests a remote stylesheet and image, and prints its variant name.',
    html: page({
      headExtra: '<link rel="stylesheet" href="https://fonts.example.invalid/css?family=Fixture">',
      hero: '<img src="https://images.example.invalid/hero.jpg" alt="Remote image that must be blocked" width="10" height="10">',
      footerExtra: '<p>Build: bad-contract variant</p>',
    }),
  },
  'bad-content': {
    note: 'Rewords one content string, drops the #entries anchor and relabels the call to action.',
    html: page({ lowWater: 'The sandbar was visible for a while.', entriesId: 'entries-renamed' })
      .replace('href="#entries">Read the notes</a>', 'href="#entries">Start here</a>'),
  },
  'bad-semantics': {
    note: 'Two h1, skipped heading level, missing lang, unnamed image and SVG, nameless button.',
    html: page({
      lang: '', methodHeading: '<h1>How the notes are kept</h1>', entryHeadingTag: 'h5',
      mark: '<svg class="mark" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="#0b5cad"/></svg>',
      methodExtra: '<button type="button"><svg width="24" height="24" viewBox="0 0 10 10" aria-hidden="true"><rect width="10" height="10" fill="#0b3d75"/></svg></button>',
    }).replace('<html lang="">', '<html>').replace('aria-label="Tidewater Field Notes, top of page"', ''),
  },
  'bad-contrast': {
    note: 'Light grey body copy on white (computed) and mid-grey text over a gradient (pixel-sampled).',
    html: page({
      css: '.method-copy{color:#9a9a9a;background:#fff}.wash{background:linear-gradient(90deg,#fff,#8a8a8a);color:#777;padding:1rem;font-size:1rem}',
      hero: '<p class="wash" aria-hidden="false">A fixture page for the laboratory runner’s own tests.</p>',
    }),
  },
  'bad-keyboard': {
    note: 'Focus indicators removed, one link taken out of the tab order, skip link removed.',
    html: page({
      skip: false,
      css: '*:focus,*:focus-visible{outline:none !important;box-shadow:none !important}',
      navExtra: '\n    <li><a href="#top" tabindex="-1">Method</a></li>',
    }),
  },
  'bad-reflow': {
    note: 'A fixed 900 px wide block and a nowrap line clipped by overflow:hidden.',
    html: page({
      css: '.wide{width:900px;background:#e8e4da;padding:1rem}.clip{width:12rem;overflow:hidden;white-space:nowrap}',
      hero: '<div class="wide"><p>Each entry records one tide, one place and one observation. Nothing here is real data.</p></div><p class="clip">The harbour steps were covered to the seventh tread.</p>',
    }),
  },
  'bad-text200': {
    note: 'Fixed-height boxes in px that clip and overlap enlarged text.',
    html: page({
      css: '.fixed{height:110px;overflow:hidden;width:18rem;font-size:1rem}.stack{position:relative;height:60px}.stack p{position:absolute;left:0;margin:0;font-size:1rem}.stack .one{top:0}.stack .two{top:12px}',
      hero: '<div class="fixed"><p>Each entry records one tide, one place and one observation. Nothing here is real data.</p></div><div class="stack"><p class="one">The sandbar showed for eleven minutes.</p><p class="two">The harbour steps were covered to the seventh tread.</p></div>',
    }),
  },
  'bad-reduced-motion': {
    note: 'Infinite animation that ignores the preference, and content that stays at opacity 0 unless JavaScript reveals it.',
    html: page({
      css: '@keyframes drift{from{transform:translateX(0)}to{transform:translateX(40px)}}.mark{animation:drift 2s ease-in-out infinite alternate}.paused .mark{animation-play-state:paused}.low{opacity:0}.low.shown{opacity:1}.pause{padding:.75rem 1rem;font:inherit}',
      methodExtra: '<p><button type="button" class="pause" id="pause">Pause motion</button></p>',
      bodyEnd: '<script>const show = (el) => el.classList.add("shown"); /* reveals only on a click that never comes */ document.querySelectorAll(".low").forEach((el) => el.addEventListener("click", () => show(el))); document.getElementById("pause").addEventListener("click", () => document.body.classList.toggle("paused"));</script>',
    }),
  },
  'bad-performance': {
    note: 'Very large DOM, a 400 ms synchronous task on every scroll event and a late layout shift.',
    html: page({
      css: '.late{height:0}.late.grown{height:700px}',
      hero: `<div class="late" id="late"></div><div aria-hidden="true" style="display:flex;flex-wrap:wrap">${'<span style="width:4px;height:4px;background:#ddd"></span>'.repeat(9000)}</div>`,
      bodyEnd: '<script>const burn = (ms) => { const end = performance.now() + ms; while (performance.now() < end) {} }; window.addEventListener("scroll", () => burn(120)); setTimeout(() => document.getElementById("late").classList.add("grown"), 400);</script>',
    }),
  },
  'bad-motion-safety': {
    note: 'A large block blinking five times per second, forever, with no pause control.',
    html: page({
      css: '@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}.blink{width:20rem;height:8rem;background:#b00020}@media (prefers-reduced-motion:no-preference){.blink{animation:blink 200ms steps(1) infinite}}',
      hero: '<div class="blink" aria-hidden="true"></div>',
    }),
  },
});

const main = async () => {
  const briefDir = join(here, 'briefs', 'fixture');
  await mkdir(briefDir, { recursive: true });
  await writeFile(join(briefDir, 'content.json'), `${JSON.stringify(content, null, 2)}\n`);
  await Promise.all(Object.entries(fixtures).map(async ([name, fixture]) => {
    const dir = join(briefDir, 'variants', name);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, 'index.html'), fixture.html);
    await writeFile(join(dir, 'variant.json'), `${JSON.stringify(variantJson(name, fixture.note), null, 2)}\n`);
  }));
  process.stdout.write(`Wrote ${Object.keys(fixtures).length} fixtures to ${briefDir}\n`);
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
