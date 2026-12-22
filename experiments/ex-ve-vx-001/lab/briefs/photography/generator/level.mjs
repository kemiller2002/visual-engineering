// v3-concept-a "Level" and its two ablations.
// options: { signature: boolean, type: 'concept' | 'conventional' }
import { esc, FONTS, page, navList, paras } from './lib.mjs';
import { photo, horizonIn } from './photos.mjs';
import { V2_TYPE } from './conventional.mjs';

// Hanging plan: crop (viewBox), desktop width in cqw; horizon fraction is derived, never guessed.
const HANG = Object.freeze({
  'salt-roads': { crop: [0, 170, 1200, 460], w: 42, row: 0 },
  'the-long-dusk': { crop: [260, 0, 700, 800], w: 22, row: 0 },
  'ferrymen': { crop: [150, 120, 900, 600], w: 30, row: 0 },
  'burn-scar': { crop: [330, 0, 560, 800], w: 20, row: 1 },
  'quiet-machinery': { crop: [0, 250, 1200, 500], w: 40, row: 1 },
  'snow-fences': { crop: [300, 120, 700, 680], w: 28, row: 1 },
});
const r4 = (v) => Math.round(v * 10000) / 10000;
const geometry = (id) => {
  const { crop, w } = HANG[id];
  const ar = crop[3] / crop[2];
  const hz = horizonIn(id, crop);
  return { crop, w, ar: r4(ar), hz: r4(hz), rise: w * ar * hz };
};
const rowDatum = (items, row) => r4(Math.max(...items.filter((s) => HANG[s.id].row === row).map((s) => geometry(s.id).rise)));

const DISPLAY = Object.freeze({
  concept: `--d-font:${FONTS.serif};--d-h1:calc(8.6cqw + .6rem);--d-h1-m:calc(12.4cqw + .5rem);--d-h1-weight:400;--d-h1-track:-.025em;--d-h2:clamp(2rem,1.1rem + 3.2cqw,3.75rem);--d-h2-weight:400;--d-h2-track:-.02em;--d-h3:clamp(1.5rem,1.15rem + 1cqw,2rem);--d-h3-weight:400;--d-h3-style:italic;--d-h3-track:-.01em;--d-lead:clamp(1.5rem,1rem + 1.8cqw,2.5rem);--d-lead-weight:400;--d-lead-lh:1.2;--d-lead-track:-.015em;--d-mail:clamp(1.3rem,1rem + 1.5cqw,2.25rem)`,
  conventional: `--d-font:${V2_TYPE.font};--d-h1:${V2_TYPE.h1};--d-h1-m:${V2_TYPE.h1};--d-h1-weight:${V2_TYPE.h1Weight};--d-h1-track:${V2_TYPE.h1Track};--d-h2:${V2_TYPE.h2};--d-h2-weight:${V2_TYPE.h2Weight};--d-h2-track:${V2_TYPE.h2Track};--d-h3:${V2_TYPE.h3};--d-h3-weight:${V2_TYPE.h3Weight};--d-h3-style:normal;--d-h3-track:${V2_TYPE.h3Track};--d-lead:${V2_TYPE.lead};--d-lead-weight:${V2_TYPE.leadWeight};--d-lead-lh:${V2_TYPE.leadLh};--d-lead-track:${V2_TYPE.leadTrack};--d-mail:1.25rem`,
});

const SIGNATURE_CSS = `
.datum{position:absolute;left:-100vw;right:-100vw;height:0;border-top:1px solid var(--datum);z-index:1;pointer-events:none}
.sight .datum{top:0}
.plate .datum{top:calc(var(--w)*var(--ar)*var(--hz)*1cqw)}
.hook{flex:0 0 0;width:0;height:0;position:relative;z-index:3}
.vial{position:absolute;left:.15rem;top:0;width:5.25rem;height:1.625rem;overflow:visible}
.vial .bubble{animation:settle 2.8s cubic-bezier(.3,.1,.3,1) .5s both}
@keyframes settle{0%{transform:translateX(-22px)}34%{transform:translateX(10px)}58%{transform:translateX(-5px)}78%{transform:translateX(2px)}100%{transform:translateX(0)}}
@media (prefers-reduced-motion:reduce){.vial .bubble{animation:none}}
`;

const css = ({ signature, type }) => `
:root{--paper:#e6e8e3;--ink:#14181a;--mute:#454d50;--rule:#b1b7b1;--datum:#c4391c;--m:clamp(1.25rem,4.4vw,4rem);${DISPLAY[type]}}
*{box-sizing:border-box}
html{scroll-behavior:smooth;overflow-x:clip;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font-family:${FONTS.sans};font-size:1.0625rem;line-height:1.6;overflow-x:clip;-webkit-font-smoothing:antialiased}
.sheet{max-width:90rem;margin:0 auto;padding:0 var(--m)}
.cq{container-type:inline-size}
.skip{position:absolute;left:var(--m);top:-5rem;z-index:20;background:var(--ink);color:var(--paper);padding:.7rem 1rem;font:500 .8rem/1 ${FONTS.mono};text-decoration:none}
.skip:focus{top:.75rem}
a{color:inherit}
a:focus-visible{outline:2px solid var(--ink);outline-offset:4px}
[id]{scroll-margin-top:1.5rem}
.photo{display:block;width:100%;height:100%}
.anno{font:400 .75rem/1.45 ${FONTS.mono};letter-spacing:.04em;color:var(--mute)}
.top .sheet{padding-top:1.25rem;padding-bottom:.25rem}
nav ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:0 2.25rem}
nav a{display:inline-block;padding:.7rem 0 .45rem;font:500 .78rem/1.3 ${FONTS.mono};letter-spacing:.06em;text-decoration:none;border-bottom:1px solid transparent;transition:border-color .2s}
nav a:hover{border-bottom-color:var(--ink)}
nav a:active{color:var(--datum)}
.hero-cq{--pw:56;--par:.6667;--phz:.5}
.level{display:flex;align-items:baseline;position:relative;padding-top:max(1rem,calc(var(--pw)*var(--par)*var(--phz)*1cqw - var(--d-h1)*.74 + 1.25rem))}
h1{margin:0;font-family:var(--d-font);font-size:var(--d-h1);font-weight:var(--d-h1-weight);letter-spacing:var(--d-h1-track);line-height:1;position:relative;z-index:2;flex:0 1 auto}
.sight{flex:1 0 0;min-width:0;height:0;position:relative}
.hero-plate{position:absolute;right:0;margin:0;width:calc(var(--pw)*1cqw);height:calc(var(--pw)*var(--par)*1cqw);top:calc(var(--pw)*var(--par)*var(--phz)*-1cqw);z-index:0}
.below{position:relative;z-index:2;width:min(38cqw,29rem);padding-top:clamp(3rem,5.2cqw,4.75rem);min-height:calc(var(--pw)*var(--par)*(1 - var(--phz))*1cqw + 1rem)}
.tagline{margin:0 0 .6rem;font-size:1.1875rem;line-height:1.4;font-weight:500;letter-spacing:-.005em}
.intro{margin:0 0 1.75rem;color:var(--mute)}
.actions{margin:0}
.cta{display:inline-block;padding:.85rem 1.25rem;border:1px solid var(--ink);font-weight:600;font-size:1rem;line-height:1.2;text-decoration:none;transition:background-color .2s,color .2s}
.cta::after{content:"\\2192";display:inline-block;margin-left:.7em;transition:transform .2s}
.cta:hover{background:var(--ink);color:var(--paper)}
.cta:hover::after{transform:translateX(.25em)}
.cta:active{background:var(--datum);border-color:var(--datum);color:#fff}
main{overflow-x:clip}
main>.sheet+.sheet{padding-top:clamp(4.5rem,9vw,8.5rem)}
h2{margin:0;font-family:var(--d-font);font-size:var(--d-h2);font-weight:var(--d-h2-weight);letter-spacing:var(--d-h2-track);line-height:1.05}
.series-head{border-top:1px solid var(--rule);padding-top:1.1rem}
.row{display:flex;align-items:flex-start;gap:3cqw;margin-top:clamp(2.5rem,4.5cqw,4rem)}
.row+.row{padding-left:6cqw;margin-top:clamp(3.5rem,7cqw,6.5rem)}
.plate{--w:var(--wd);position:relative;flex:0 0 auto;width:calc(var(--w)*1cqw);margin-top:calc((var(--D) - var(--w)*var(--ar)*var(--hz))*1cqw)}
.frame{height:calc(var(--w)*var(--ar)*1cqw);background:var(--rule)}
.cap{padding-top:.8rem}
.cap .anno{margin:0 0 .4rem}
.cap .place::before{content:"/ "}
h3{margin:0 0 .5rem;font-family:var(--d-font);font-size:var(--d-h3);font-weight:var(--d-h3-weight);font-style:var(--d-h3-style);letter-spacing:var(--d-h3-track);line-height:1.1}
.caption{margin:0;font-size:.9375rem;line-height:1.5;color:var(--mute);max-width:27em}
.cols{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:2cqw;border-top:1px solid var(--rule);padding-top:1.1rem}
.cols>h2{grid-column:1/5}
.cols>.body{grid-column:5/12}
.body p{margin:0 0 1.1rem}
.lead{font-family:var(--d-font);font-size:var(--d-lead);font-weight:var(--d-lead-weight);line-height:var(--d-lead-lh);letter-spacing:var(--d-lead-track);margin:0 0 2rem!important;text-wrap:balance}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:0 3cqw}
.pair p{max-width:31em}
.mail{margin:1.75rem 0 1.25rem!important}
.mail a{font-family:var(--d-font);font-size:var(--d-mail);font-weight:var(--d-h2-weight);letter-spacing:var(--d-h3-track);line-height:1.2;overflow-wrap:anywhere;text-decoration-thickness:1px;text-underline-offset:.18em;transition:color .2s}
.mail a:hover{color:var(--datum)}
.body p.anno{margin:0}
.foot{margin-top:clamp(4.5rem,9vw,8.5rem)}
.foot .sheet>div{border-top:1px solid var(--rule);padding:1.1rem 0 2.5rem}
.foot p{margin:0}
${signature ? SIGNATURE_CSS.trim() : ''}
@media (max-width:62.5rem){
.hero-cq{--pw:100}
h1{font-size:var(--d-h1-m)}
.level{padding-top:max(1rem,calc(var(--pw)*var(--par)*var(--phz)*1cqw - var(--d-h1-m)*.74 + .5rem))}
.below{width:auto;max-width:34rem;min-height:0;padding-top:calc(var(--pw)*var(--par)*(1 - var(--phz))*1cqw + 2.25rem)}
.row,.row+.row{display:block;padding-left:0;margin-top:0}
.plate{--w:100;margin-top:3rem}
.cols{display:block}
.cols>h2{margin-bottom:1.5rem}
.pair{display:block}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important}}
`;

const VIAL = `<span class="hook" aria-hidden="true"><svg class="vial" viewBox="0 0 84 26" focusable="false"><path d="M14 0v7M70 0v7" stroke="#14181a" stroke-width="1.2" fill="none"/><rect x="2.6" y="7" width="78.8" height="16" rx="8" fill="#f1f2ee" stroke="#14181a" stroke-width="1.2"/><path d="M33 7v16M51 7v16" stroke="#14181a" stroke-width="1"/><ellipse class="bubble" cx="42" cy="15" rx="7" ry="4.6" fill="#c4391c"/></svg></span>`;

const plate = (signature, D) => (s) => {
  const g = geometry(s.id);
  return `<article class="plate" id="${s.id}" style="--wd:${g.w};--ar:${g.ar};--hz:${g.hz};--D:${D[HANG[s.id].row]}">
<div class="frame">${photo(s.id, `p-${s.id}`, { crop: g.crop })}</div>${signature ? '\n<span class="datum" aria-hidden="true"></span>' : ''}
<div class="cap">
<p class="anno"><span class="years">${esc(s.years)}</span> <span class="place">${esc(s.place)}</span></p>
<h3>${esc(s.title)}</h3>
<p class="caption">${esc(s.caption)}</p>
</div>
</article>`;
};

const body = (c, { signature }) => {
  const D = [rowDatum(c.items, 0), rowDatum(c.items, 1)];
  const row = (n) => `<div class="row">\n${c.items.filter((s) => HANG[s.id].row === n).map(plate(signature, D)).join('\n')}\n</div>`;
  return `<a class="skip" href="#main">Skip to content</a>
<header class="top">
<div class="sheet">
<nav aria-label="Primary">${navList(c)}</nav>
</div>
</header>
<main id="main">
<section class="hero sheet">
<div class="cq hero-cq">
<div class="level">
${signature ? `${VIAL}\n` : ''}<h1>${esc(c.name)}</h1>
<div class="sight">${signature ? '<span class="datum" aria-hidden="true"></span>' : ''}<figure class="hero-plate">${photo('salt-roads', 'hero')}</figure></div>
</div>
<div class="below">
<p class="tagline">${esc(c.tagline)}</p>
<p class="intro">${esc(c.intro)}</p>
<p class="actions"><a class="cta" data-cta="primary" href="#${c.cta.anchor_id}">${esc(c.cta.label)}</a></p>
</div>
</div>
</section>
<section class="sheet" id="series">
<div class="cq">
<div class="series-head"><h2>${esc(c.headings.series)}</h2></div>
${row(0)}
${row(1)}
</div>
</section>
<section class="sheet" id="statement">
<div class="cq"><div class="cols">
<h2>${esc(c.headings.statement)}</h2>
<div class="body">
<p class="lead">${esc(c.statement[0])}</p>
<div class="pair">
${paras(c.statement.slice(1))}
</div>
</div>
</div></div>
</section>
<section class="sheet" id="about">
<div class="cq"><div class="cols">
<h2>${esc(c.headings.about)}</h2>
<div class="body">
<div class="pair">
${paras(c.about)}
</div>
</div>
</div></div>
</section>
<section class="sheet" id="enquire">
<div class="cq"><div class="cols">
<h2>${esc(c.headings.enquire)}</h2>
<div class="body">
<div class="pair">
${paras(c.enquire)}
</div>
<p class="mail"><a href="mailto:${c.email}">${esc(c.email)}</a></p>
<p class="anno">${esc(c.address)}</p>
<p class="anno">${esc(c.visits)}</p>
</div>
</div></div>
</section>
</main>
<footer class="foot">
<div class="sheet"><div><p class="anno">${esc(c.footer)}</p></div></div>
</footer>`;
};

export const level = (c, options) => page({ lang: c.lang, title: c.title, css: css(options), body: body(c, options) });
