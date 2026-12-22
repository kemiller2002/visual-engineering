import { T, services, proofs, steps, mark, glyphs, diagram, navLinks, telHref, mailHref } from './content.mjs';

// Deterministic pseudo-random sequence (pure): returns n values in [0,1) from a seed.
const lcg = (seed, n) =>
  Array.from({ length: n }).reduce(
    (acc) => {
      const next = (acc.s * 1664525 + 1013904223) % 4294967296;
      return { s: next, out: [...acc.out, next / 4294967296] };
    },
    { s: seed, out: [] },
  ).out;
const r1 = (n) => Math.round(n * 10) / 10;

// A smooth wavy line across a 1200-wide box, as an SVG path fragment starting with M.
const wave = (seed, baseY, amp, segs = 8) => {
  const rs = lcg(seed, segs + 1);
  const pts = rs.map((r, i) => [(1200 * i) / segs, baseY + (r - 0.5) * 2 * amp]);
  const dx = 1200 / segs / 2;
  return pts
    .map(([x, y], i) => (i === 0 ? `M${r1(x)} ${r1(y)}` : `C${r1(pts[i - 1][0] + dx)} ${r1(pts[i - 1][1])} ${r1(x - dx)} ${r1(y)} ${r1(x)} ${r1(y)}`))
    .join('');
};

// Seam between two bands: filled with the colour of the band above, plus two faint contour lines.
const seam = (seed, cls) => `<svg class="seam ${cls}" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
<path class="seam-fill" d="${wave(seed, 30, 16)}V0H0Z"/>
<path class="seam-line" d="${wave(seed + 7, 44, 8)}" fill="none" vector-effect="non-scaling-stroke"/>
<path class="seam-line" d="${wave(seed + 13, 54, 5)}" fill="none" vector-effect="non-scaling-stroke"/>
</svg>`;

// Hero set-piece: loose, broken marks at the surface consolidating into continuous strata.
const N = 15;
const consolidation = `<svg class="consolidate" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true" focusable="false">
${Array.from({ length: N }, (_, i) => {
  const k = i / (N - 1);
  const y = 14 + 262 * (1 - Math.pow(1 - k, 1.7));
  const amp = 13 * (1 - k) + 1.5;
  const loose = k < 0.55;
  const rs = lcg(900 + i * 31, 6).map((r) => Math.round(4 + r * (loose ? 60 * (1 - k) + 8 : 0)));
  const dash = loose ? ` stroke-dasharray="${Math.round(6 + k * 140)} ${rs[0]} ${Math.round(2 + k * 80)} ${rs[1]} ${Math.round(10 + k * 200)} ${rs[2]}"` : '';
  return `<path class="st ${loose ? 'st-loose' : 'st-set'}" style="--i:${i}" d="${wave(300 + i * 17, y, amp, 6)}" fill="none" stroke-width="${r1(0.8 + k * 2.4)}"${dash} vector-effect="non-scaling-stroke"/>`;
}).join('\n')}
<path class="st-bed" d="${wave(555, 296, 7, 6)}V320H0Z"/>
</svg>`;

export const strataBody = () => `<a class="skip" href="#main">${T.skip}</a>
<header class="rail">
  <a class="brand" href="#top">${mark}<span>${T.brand}</span></a>
  <nav class="nav" aria-label="Primary"><ul>${navLinks()}</ul></nav>
  <a class="rail-cta" href="#book">${T.cta}</a>
  <div class="gauge" aria-hidden="true"><span class="plumb"></span></div>
</header>
<main id="main">
  <section class="band b-hero" id="top">
    <div class="inner">
      <p class="descriptor">${T.descriptor}</p>
      <h1>${T.h1}</h1>
      <div class="hero-foot">
        <p class="lede">${T.lede}</p>
        <p class="hero-actions"><a class="btn" data-cta="primary" href="#book">${T.cta}</a></p>
      </div>
    </div>
    ${consolidation}
  </section>
  <section class="band b-services" id="services" aria-labelledby="services-h">
    <div class="inner">
      <div class="head">
        <h2 id="services-h">${T.servicesH}</h2>
        <p>${T.servicesIntro}</p>
      </div>
      <ol class="layers">
        ${services.map((s, i) => `<li>${glyphs[i]}<h3>${s.name}</h3><p>${s.text}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>
  <section class="band b-evidence" id="evidence" aria-labelledby="evidence-h">
    ${seam(11, 'from-services')}
    <div class="inner">
      <div class="head">
        <h2 id="evidence-h">${T.evidenceH}</h2>
        <p>${T.evidenceNote}</p>
      </div>
      <ul class="cores">
        ${proofs.map((p) => `<li><strong>${p.figure}</strong><p>${p.text}</p></li>`).join('\n        ')}
      </ul>
    </div>
  </section>
  <section class="band b-method" id="method" aria-labelledby="method-h">
    ${seam(23, 'from-evidence')}
    <div class="inner">
      <div class="head">
        <h2 id="method-h">${T.methodH}</h2>
      </div>
      <ol class="descent">
        ${steps.map((s, i) => `<li><span class="step-no" aria-hidden="true">${i + 1}</span><h3>${s.name}</h3><p>${s.text}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>
  <section class="band b-insight" id="insight" aria-labelledby="insight-h">
    ${seam(37, 'from-method')}
    <div class="inner split">
      <div>
        <p class="kicker">${T.insightK}</p>
        <h2 id="insight-h">${T.insightH}</h2>
        <p class="teaser">${T.insightP}</p>
        <p class="meta">${T.insightMeta}</p>
      </div>
      <figure class="plate">${diagram}</figure>
    </div>
  </section>
  <section class="band b-book" id="book" aria-labelledby="book-h">
    ${seam(51, 'from-insight')}
    <div class="inner">
      <h2 id="book-h">${T.cta}</h2>
      <p class="book-p">${T.bookP}</p>
      <div class="contact" id="contact">
        <h3>${T.contactH}</h3>
        <p><a href="${mailHref}">${T.email}</a></p>
        <p><a href="${telHref}">${T.phone}</a></p>
      </div>
    </div>
    <footer class="bed">
      <span class="brand">${mark}<span>${T.brand}</span></span>
      <p>${T.footer}</p>
    </footer>
  </section>
</main>`;

export const v4Css = `
:root{--chalk:#efe8d8;--sand:#dbc9a2;--clay:#9a3f1a;--moss:#46574d;--slate:#253038;--bed:#111315;--ink:#1a1714;--pale:#f6efdf;--ochre:#e8b45c;
--sans:"Inter Display","Inter",system-ui,-apple-system,"Segoe UI","Helvetica Neue",Arial,sans-serif;
--mono:ui-monospace,"SF Mono","JetBrains Mono","Cascadia Mono",Menlo,Consolas,monospace;
--rail:13.5rem;--pad:clamp(1.25rem,5vw,5rem)}
*{box-sizing:border-box}
html{scroll-behavior:smooth;background:var(--bed)}
body{margin:0;overflow-wrap:break-word;background:var(--chalk);color:var(--ink);font-family:var(--sans);font-size:1.0625rem;line-height:1.5;-webkit-font-smoothing:antialiased}
h1,h2,h3,p,figure{margin:0}h1,h2,h3,[href^="mailto"],[href^="tel"]{overflow-wrap:anywhere;max-width:100%}
a{color:inherit;text-underline-offset:.2em}
:focus-visible{outline:3px solid currentColor;outline-offset:3px}
[id]{scroll-margin-top:1rem}
.skip{position:absolute;left:1rem;top:-5rem;z-index:40;padding:.625rem 1rem;background:var(--ochre);color:var(--bed);font-weight:700}
.skip:focus{top:1rem}

.rail{background:var(--bed);color:var(--pale);padding:1rem var(--pad);display:flex;flex-wrap:wrap;align-items:center;gap:.25rem 1.5rem}
.brand{display:inline-flex;align-items:center;gap:.625rem;font-weight:800;font-size:1.0625rem;letter-spacing:-.015em;text-decoration:none;margin-right:auto}
.mark{width:1.375rem;height:1.375rem;flex:none;color:var(--ochre)}
.nav ul{display:flex;flex-wrap:wrap;gap:0 1.25rem;list-style:none;margin:0;padding:0}
.nav a{display:inline-block;padding-block:.625rem;font-size:.9375rem;font-weight:600;text-decoration:none;color:var(--pale);transition:color .15s ease}
.nav a:hover{color:var(--ochre)}
.nav a:active{color:#fff}
.rail-cta{display:none;font-size:.875rem;font-weight:700;line-height:1.25;color:var(--ochre);text-decoration:underline;text-decoration-thickness:2px;transition:color .15s ease}
.rail-cta:hover{color:#fff}
.gauge{display:none}

.band{position:relative}
.inner{padding:clamp(4.5rem,10vw,8.5rem) var(--pad) clamp(3.5rem,8vw,6.5rem);max-width:78rem}
.seam{position:absolute;left:0;top:-1px;width:100%;height:clamp(1.75rem,5vw,3.75rem);display:block}
.seam-line{stroke:currentColor;stroke-width:1;opacity:.3}
.from-services .seam-fill{fill:var(--sand)}
.from-evidence .seam-fill{fill:var(--clay)}
.from-method .seam-fill{fill:var(--moss)}
.from-insight .seam-fill{fill:var(--slate)}

.b-hero{background:var(--chalk)}
.b-hero .inner{padding-top:clamp(2.5rem,6vw,5rem);padding-bottom:clamp(1.5rem,3vw,2.5rem)}
.descriptor{font-family:var(--mono);font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;margin-bottom:clamp(1.5rem,3vw,2.5rem)}
h1{font-weight:800;font-size:clamp(2.75rem,7.3vw,7.25rem);line-height:.93;letter-spacing:-.045em;max-width:16ch;text-wrap:balance}
.hero-foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1.5rem 3rem;margin-top:clamp(1.75rem,3.5vw,3rem);align-items:flex-end}
.lede{font-size:clamp(1.125rem,1.55vw,1.375rem);line-height:1.4;font-weight:500;flex:1 1 22rem;max-width:36rem;letter-spacing:-.01em}
.btn{display:inline-block;padding:1.0625rem 1.75rem;background:var(--ink);color:var(--pale);font-weight:700;font-size:1.0625rem;letter-spacing:-.01em;text-decoration:none;border-radius:999px;transition:background-color .15s ease,transform .15s ease}
.btn:hover{background:var(--clay)}
.btn:active{transform:translateY(1px);background:#7d3113}
.consolidate{display:block;width:100%;height:clamp(9rem,21vw,19rem);color:var(--ink)}
.st{stroke:currentColor}
.st-bed{fill:var(--sand)}

.b-services{background:var(--sand)}
.b-services .inner{padding-top:clamp(2.5rem,5vw,4rem)}
.head{display:grid;gap:1rem;margin-bottom:clamp(2rem,5vw,4rem);max-width:60rem}
h2{font-weight:800;font-size:clamp(2.25rem,5.2vw,4.5rem);line-height:.96;letter-spacing:-.04em;text-wrap:balance}
.head p{font-size:1.0625rem;font-weight:500;max-width:34rem}
.layers,.cores,.descent{list-style:none;margin:0;padding:0}
.layers li{display:grid;grid-template-columns:minmax(0,1fr);gap:.5rem 2rem;padding-block:1.5rem 1.75rem;border-top:2px solid var(--ink)}
.layers li:last-child{border-bottom:2px solid var(--ink)}
.glyph{width:3.25rem;height:3.25rem;display:block}
.glyph .gl-accent{color:var(--clay)}
.layers h3{font-weight:750;font-size:clamp(1.5rem,2.9vw,2.375rem);line-height:1.02;letter-spacing:-.035em}
.layers p{max-width:34rem}

.b-evidence{background:var(--clay);color:var(--pale)}
.cores li{display:grid;grid-template-columns:minmax(0,1fr);gap:.75rem 2rem;align-items:end;border-top:2px solid var(--pale);padding-block:1.25rem 1.75rem}
.cores strong{display:block;font-weight:800;font-size:clamp(4rem,9.2vw,8.75rem);line-height:.86;letter-spacing:-.06em;white-space:nowrap;font-variant-numeric:lining-nums}
.cores p{max-width:22rem;font-weight:500;padding-bottom:.5rem}

.b-method{background:var(--moss);color:var(--pale)}
.descent{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,12.5rem),1fr));gap:0 1.5rem;--stair:clamp(0rem,(100vw - 80rem)*999,3.25rem)}
.descent li{border-top:2px solid var(--pale);padding:1rem 1.25rem 1.75rem 0}
.step-no{font-family:var(--mono);font-size:.8125rem;color:var(--pale)}
.step-no::before{content:"0"}
.descent h3{font-weight:750;font-size:clamp(1.5rem,2.4vw,2rem);line-height:1.05;letter-spacing:-.035em;margin-top:.25rem}
.descent p{margin-top:.625rem;max-width:18rem}

.b-insight{background:var(--slate);color:var(--pale)}
.split{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr));gap:2.5rem clamp(2rem,5vw,4.5rem);align-items:end}
.kicker,.meta{font-family:var(--mono);font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;color:var(--ochre)}
.kicker{margin-bottom:1.25rem}
.b-insight h2{max-width:11ch}
.teaser{margin-top:1.5rem;max-width:32rem;font-size:1.125rem}
.meta{margin-top:1.5rem;color:var(--pale)}
.plate{border-top:2px solid var(--pale);padding-top:1.25rem}
.decay{display:block;width:100%;height:auto;font-family:var(--mono)}
.dg-axis{stroke:var(--pale);stroke-width:1;opacity:.75}
.dg-grid{stroke:var(--pale);stroke-width:1;stroke-dasharray:1 4}
.dg-memory{stroke:var(--pale);stroke-width:1.5;stroke-dasharray:4 4}
.dg-record{stroke:var(--ochre);stroke-width:3}
.dg-dot{fill:var(--ochre)}
.dg-label{font-size:11px;letter-spacing:.03em;fill:var(--pale)}
.dg-strong{fill:var(--ochre);font-weight:700}
.dg-small{font-size:10px}

.b-book{background:var(--bed);color:var(--pale)}
.b-book h2{font-size:clamp(2.75rem,8.4vw,8rem);line-height:.9;letter-spacing:-.05em;color:var(--ochre);max-width:10ch}
.book-p{margin-top:clamp(1.5rem,3vw,2.5rem);max-width:34rem;font-size:1.1875rem;font-weight:500}
.contact{margin-top:clamp(2rem,4vw,3rem);border-top:2px solid var(--pale);padding-top:1rem;display:flex;flex-wrap:wrap;gap:.25rem 3rem;align-items:baseline}
.contact h3{font-family:var(--mono);font-size:.75rem;font-weight:500;letter-spacing:.1em;text-transform:uppercase;flex:0 0 100%}
.contact a{display:inline-block;padding-block:.25rem;font-weight:750;font-size:clamp(1.25rem,2.6vw,2rem);letter-spacing:-.03em;text-decoration-thickness:2px;text-decoration-color:var(--ochre);transition:color .15s ease}
.contact a:hover{color:var(--ochre)}
.bed{display:flex;flex-wrap:wrap;gap:.5rem 2rem;justify-content:space-between;align-items:center;padding:1.5rem var(--pad) 2.5rem;font-size:.875rem;color:#c9c2b3}
.bed .brand{margin-right:0;color:var(--pale);font-size:.9375rem}

@media (min-width:44rem){
  .layers li{grid-template-columns:4.25rem minmax(0,1fr) minmax(0,1.15fr);align-items:start}
  .layers h3{padding-top:.25rem}
  .cores li{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}
  .contact h3{flex:0 0 8rem}
}
@media (min-width:44rem) and (max-width:79.99rem){.descent{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:64rem){
  body{padding-left:var(--rail);background:repeating-linear-gradient(to bottom,rgba(246,239,223,.4) 0 1px,transparent 1px .75rem) calc(var(--rail) - .875rem) 0/.875rem 100% no-repeat,linear-gradient(to right,var(--bed) var(--rail),var(--chalk) 0)}
  [id]{scroll-margin-top:0}
  .rail{position:fixed;inset:0 auto 0 0;width:var(--rail);flex-direction:column;flex-wrap:nowrap;align-items:flex-start;gap:0;padding:1.75rem 2.25rem 1.75rem 1.5rem;z-index:20}
  .brand{margin-right:0;font-size:1.125rem}
  .nav{margin-top:clamp(2rem,9vh,5rem);width:100%}
  .nav ul{flex-direction:column;gap:0}
  .nav li{border-top:1px solid rgba(246,239,223,.22)}
  .nav li:last-child{border-bottom:1px solid rgba(246,239,223,.22)}
  .nav a{display:block;padding-block:.8125rem;font-size:1rem}
  .rail-cta{display:block;margin-top:auto;padding-block:.5rem}
  .gauge{display:block;position:absolute;top:0;bottom:0;right:0;width:.875rem;background:repeating-linear-gradient(to bottom,rgba(246,239,223,.4) 0 1px,transparent 1px .75rem);border-left:1px solid rgba(246,239,223,.22)}
  .plumb{display:none;position:absolute;left:-.375rem;right:0;top:0;height:3px;background:var(--ochre)}
  .descent li:nth-child(2){margin-top:var(--stair)}
  .descent li:nth-child(3){margin-top:calc(var(--stair)*2)}
  .descent li:nth-child(4){margin-top:calc(var(--stair)*3)}
}
@media (prefers-reduced-motion:no-preference){
  .st-loose{animation:drift calc(70s + var(--i)*9s) linear infinite}
  @keyframes drift{to{stroke-dashoffset:-1200}}
  @supports (animation-timeline:scroll()){
    @media (min-width:44rem) and (max-width:79.99rem){.descent{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:64rem){
      .plumb{display:block;animation:sink linear both;animation-timeline:scroll(root)}
      @keyframes sink{from{top:0}to{top:calc(100% - 3px)}}
    }
  }
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important;animation:none!important}}
`;
