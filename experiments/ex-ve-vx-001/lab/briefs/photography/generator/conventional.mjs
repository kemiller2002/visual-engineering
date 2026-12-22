// v1-baseline and v2-refined: one conventional DOM, two stylesheets.
import { esc, FONTS, page, navList, paras } from './lib.mjs';
import { photo } from './photos.mjs';

const card = (s) => `<article class="card" id="${s.id}">
<div class="thumb">${photo(s.id, `c-${s.id}`)}</div>
<div class="card-body">
<h3>${esc(s.title)}</h3>
<p class="meta"><span class="years">${esc(s.years)}</span> <span class="place">${esc(s.place)}</span></p>
<p class="caption">${esc(s.caption)}</p>
</div>
</article>`;

const body = (c) => `<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
<div class="wrap bar">
<a class="brand" href="#main">${esc(c.name)}</a>
<nav aria-label="Primary">${navList(c)}</nav>
</div>
</header>
<main id="main">
<section class="hero">
<div class="wrap hero-grid">
<div class="hero-text">
<h1>${esc(c.name)}</h1>
<p class="tagline">${esc(c.tagline)}</p>
<p class="intro">${esc(c.intro)}</p>
<p class="actions"><a class="btn" data-cta="primary" href="#${c.cta.anchor_id}">${esc(c.cta.label)}</a></p>
</div>
<figure class="hero-fig">${photo('the-long-dusk', 'hero')}</figure>
</div>
</section>
<section class="section" id="series">
<div class="wrap">
<h2>${esc(c.headings.series)}</h2>
<div class="grid">
${c.items.map(card).join('\n')}
</div>
</div>
</section>
<section class="section split" id="statement">
<div class="wrap">
<h2>${esc(c.headings.statement)}</h2>
<div class="prose">
${paras(c.statement, 'lead')}
</div>
</div>
</section>
<section class="section split" id="about">
<div class="wrap">
<h2>${esc(c.headings.about)}</h2>
<div class="prose">
${paras(c.about)}
</div>
</div>
</section>
<section class="section" id="enquire">
<div class="wrap">
<div class="panel">
<h2>${esc(c.headings.enquire)}</h2>
<div class="prose">
${paras(c.enquire)}
<p class="contact"><a href="mailto:${c.email}">${esc(c.email)}</a></p>
<p class="address">${esc(c.address)}</p>
<p class="visits">${esc(c.visits)}</p>
</div>
</div>
</div>
</section>
</main>
<footer class="site-footer">
<div class="wrap"><p>${esc(c.footer)}</p></div>
</footer>`;

const cssV1 = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:${FONTS.sans};font-size:16px;line-height:1.5;color:#222;background:#fff}
.wrap{max-width:1100px;margin:0 auto;padding:0 20px}
.skip{position:absolute;left:-9999px;top:0;background:#fff;color:#222;padding:8px 12px}
.skip:focus{left:8px;top:8px;z-index:10}
a{color:#1a4f8b}
a:focus-visible{outline:2px solid #1a4f8b;outline-offset:2px}
.site-header{border-bottom:1px solid #ddd}
.bar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px 24px;padding-top:16px;padding-bottom:16px}
.brand{font-weight:bold;font-size:18px;color:#222;text-decoration:none}
nav ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px 20px}
nav a{color:#222;text-decoration:none;padding:4px 0;display:inline-block}
nav a:hover{text-decoration:underline}
.hero{padding:48px 0;text-align:center}
h1{font-size:40px;margin:0 0 8px}
.tagline{font-size:20px;margin:0 0 8px}
.intro{margin:0 auto 20px;max-width:600px;color:#555}
.btn{display:inline-block;background:#222;color:#fff;text-decoration:none;padding:12px 24px;border-radius:4px}
.btn:hover{background:#444}
.hero-fig{margin:32px 0 0;aspect-ratio:3/2;max-height:520px;width:100%}
.photo{display:block;width:100%;height:100%}
.section{padding:40px 0}
h2{font-size:28px;margin:0 0 20px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.thumb{aspect-ratio:3/2}
h3{font-size:20px;margin:12px 0 4px}
.meta{margin:0 0 6px;font-size:14px;color:#666}
.years::after{content:" ·"}
.caption{margin:0}
.prose{max-width:700px}
.prose p{margin:0 0 16px}
.panel{background:#f4f4f4;padding:32px;border-radius:4px}
.contact{font-weight:bold}
.contact a{display:inline-block;padding:4px 0}
.address,.visits{margin-bottom:4px!important}
.site-footer{border-top:1px solid #ddd;padding:20px 0;font-size:14px;color:#666;text-align:center}
@media (max-width:900px){.grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:600px){.grid{grid-template-columns:1fr}h1{font-size:32px}.hero{padding:32px 0}.panel{padding:20px}.contact a{overflow-wrap:anywhere}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`;

const cssV2 = `
:root{--bg:#f6f4ef;--ink:#1b1a18;--mute:#5c5953;--line:#d9d5cb;--panel:#ebe7dd;--accent:#27433f}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;font-family:${FONTS.sans};font-size:1.0625rem;line-height:1.6;color:var(--ink);background:var(--bg);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.wrap{max-width:76rem;margin:0 auto;padding:0 clamp(1.25rem,4vw,3rem)}
.skip{position:absolute;left:1rem;top:-4rem;background:var(--ink);color:var(--bg);padding:.75rem 1rem;font-weight:600;text-decoration:none;z-index:20}
.skip:focus{top:1rem}
a{color:var(--accent);text-underline-offset:.2em;text-decoration-thickness:1px}
a:focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:1px}
[id]{scroll-margin-top:5.5rem}
.site-header{position:sticky;top:0;z-index:10;background:rgba(246,244,239,.94);border-bottom:1px solid var(--line)}
.bar{display:flex;justify-content:space-between;align-items:center;gap:.5rem 2rem;min-height:4rem}
.brand{font-weight:650;font-size:1.0625rem;letter-spacing:-.01em;color:var(--ink);text-decoration:none}
.brand:hover{color:var(--accent)}
nav ul{list-style:none;margin:0;padding:0;display:flex;gap:.25rem 1.75rem}
nav a{display:inline-block;padding:.75rem 0;font-size:.9375rem;color:var(--mute);text-decoration:none;background:linear-gradient(currentColor,currentColor) 0 calc(100% - .55rem)/0 1px no-repeat;transition:color .2s,background-size .25s}
nav a:hover{color:var(--ink);background-size:100% 1px}
nav a:active{color:var(--accent)}
.hero{padding:clamp(3rem,8vw,6rem) 0 clamp(3rem,6vw,4.5rem)}
.hero-grid{display:grid;grid-template-columns:5fr 7fr;gap:clamp(2rem,5vw,4.5rem);align-items:center}
h1{font-size:clamp(2.5rem,5vw,4rem);font-weight:650;letter-spacing:-.03em;line-height:1.04;margin:0 0 1.5rem;overflow-wrap:anywhere}
.tagline{font-size:1.25rem;line-height:1.4;font-weight:500;letter-spacing:-.005em;margin:0 0 .75rem;max-width:24rem}
.intro{margin:0 0 2rem;color:var(--mute);max-width:26rem}
.actions{margin:0}
.btn{display:inline-block;background:var(--ink);color:var(--bg);text-decoration:none;font-weight:600;font-size:1rem;padding:.9rem 1.5rem;border-radius:2px;transition:background-color .2s,transform .1s}
.btn:hover{background:var(--accent)}
.btn:active{transform:translateY(1px)}
.btn:focus-visible{outline-offset:3px}
.hero-fig{margin:0;aspect-ratio:3/2;border-radius:2px;overflow:hidden;box-shadow:0 1px 2px rgba(27,26,24,.08),0 18px 40px -18px rgba(27,26,24,.35)}
.photo{display:block;width:100%;height:100%}
.section{padding:clamp(3rem,7vw,5.5rem) 0}
.section>.wrap>h2,.panel>h2{font-size:1.75rem;font-weight:650;letter-spacing:-.02em;line-height:1.15;margin:0}
#series h2{padding-top:1.5rem;border-top:1px solid var(--line);margin-bottom:2.5rem}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3rem 2rem}
.thumb{aspect-ratio:3/2;overflow:hidden;border-radius:2px;background:var(--panel)}
.thumb .photo{transition:transform .6s cubic-bezier(.2,.6,.2,1)}
.card:hover .thumb .photo{transform:scale(1.03)}
h3{font-size:1.25rem;font-weight:600;letter-spacing:-.015em;line-height:1.25;margin:1.25rem 0 .25rem}
.meta{margin:0 0 .5rem;font-size:.8125rem;letter-spacing:.02em;color:var(--mute);font-variant-numeric:tabular-nums}
.years::after{content:"  ·  ";white-space:pre}
.caption{margin:0;font-size:.96875rem;line-height:1.55;color:var(--mute);max-width:30em}
.split>.wrap{display:grid;grid-template-columns:4fr 8fr;gap:1.5rem 2rem;padding-top:1.5rem;position:relative}
.split>.wrap::before{content:"";position:absolute;top:0;left:clamp(1.25rem,4vw,3rem);right:clamp(1.25rem,4vw,3rem);border-top:1px solid var(--line)}
.split{padding-top:0}
.prose{max-width:40rem}
.prose p{margin:0 0 1.25rem}
.prose p:last-child{margin-bottom:0}
.lead{font-size:1.5rem;line-height:1.4;font-weight:500;letter-spacing:-.012em}
.panel{background:var(--panel);border-radius:2px;padding:clamp(1.75rem,5vw,3.5rem);display:grid;grid-template-columns:4fr 8fr;gap:1.5rem 2rem}
.contact{margin-top:2rem!important}
.contact a{font-size:1.25rem;font-weight:600;letter-spacing:-.01em;overflow-wrap:anywhere;transition:color .2s}
.contact a:hover{color:var(--ink)}
.address,.visits{font-size:.9375rem;color:var(--mute);margin-bottom:.25rem!important}
.site-footer{border-top:1px solid var(--line);padding:2rem 0 3rem;font-size:.8125rem;color:var(--mute)}
.site-footer p{margin:0}
@media (max-width:60rem){.grid{grid-template-columns:repeat(2,1fr)}.hero-grid{grid-template-columns:1fr}.hero-fig{order:-1}.split>.wrap,.panel{grid-template-columns:minmax(0,1fr)}h2{overflow-wrap:anywhere}}
@media (max-width:38rem){.site-header{position:static}.bar{flex-direction:column;align-items:flex-start;padding-top:1rem;padding-bottom:.25rem;gap:0}nav ul{flex-wrap:wrap}.grid{grid-template-columns:1fr;gap:2.5rem}[id]{scroll-margin-top:1rem}.lead{font-size:1.3125rem}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important;animation:none!important}.card:hover .thumb .photo{transform:none}}
`;

export const v1 = (c) => page({ lang: c.lang, title: c.title, css: cssV1, body: body(c) });
export const v2 = (c) => page({ lang: c.lang, title: c.title, css: cssV2, body: body(c) });
// Shared with the typography ablation of v3: v2's conventional heading treatment.
export const V2_TYPE = Object.freeze({ font: FONTS.sans, h1: 'clamp(2.5rem,5vw,4rem)', h1Weight: 650, h1Track: '-.03em', h2: '1.75rem', h2Weight: 650, h2Track: '-.02em', h3: '1.25rem', h3Weight: 600, h3Track: '-.015em', lead: '1.5rem', leadWeight: 500, leadLh: 1.4, leadTrack: '-.012em' });
