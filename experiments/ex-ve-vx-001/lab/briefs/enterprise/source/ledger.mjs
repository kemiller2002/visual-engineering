import { T, services, proofs, steps, mark, glyphs, diagram, navLinks, telHref, mailHref, erosion } from './content.mjs';

const no = (n) => `<span class="no" aria-hidden="true">${String(n).padStart(2, '0')}</span>`;

export const ledgerBody = ({ signature = true } = {}) => `<a class="skip" href="#main">${T.skip}</a>
<div class="sheet">
<header class="masthead">
  <a class="brand" href="#top">${mark}<span>${T.brand}</span></a>
  <nav class="nav" aria-label="Primary"><ul>${navLinks()}</ul></nav>
  <a class="head-cta" href="#book">${T.cta}</a>
</header>
<main id="main">
  <section class="entry hero" id="top">
    <div class="side">
      <p class="descriptor">${T.descriptor}</p>
    </div>
    <div class="body">
      <h1>${T.h1}</h1>
      <div class="hero-foot">
        <p class="lede">${T.lede}</p>
        <p class="hero-actions"><a class="btn" data-cta="primary" href="#book">${T.cta}<span class="arrow" aria-hidden="true"></span></a></p>
      </div>
    </div>
    ${signature ? erosion : ''}
  </section>
  <section class="entry" id="services" aria-labelledby="services-h">
    <div class="side">
      ${no(1)}
      <h2 id="services-h">${T.servicesH}</h2>
      <p class="note">${T.servicesIntro}</p>
    </div>
    <div class="body">
      <ol class="ledger">
        ${services.map((s, i) => `<li><span class="row-no" aria-hidden="true">1.${i + 1}</span>${glyphs[i]}<div class="row-text"><h3>${s.name}</h3><p>${s.text}</p></div></li>`).join('\n        ')}
      </ol>
    </div>
  </section>
  <section class="entry" id="evidence" aria-labelledby="evidence-h">
    <div class="side">
      ${no(2)}
      <h2 id="evidence-h">${T.evidenceH}</h2>
      <p class="note">${T.evidenceNote}</p>
    </div>
    <div class="body">
      <ul class="figures">
        ${proofs.map((p) => `<li><strong>${p.figure}</strong><p>${p.text}</p></li>`).join('\n        ')}
      </ul>
    </div>
  </section>
  <section class="entry" id="method" aria-labelledby="method-h">
    <div class="side">
      ${no(3)}
      <h2 id="method-h">${T.methodH}</h2>
    </div>
    <div class="body">
      <ol class="track">
        ${steps.map((s, i) => `<li><span class="row-no" aria-hidden="true">3.${i + 1}</span><h3>${s.name}</h3><p>${s.text}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>
  <section class="entry" id="insight" aria-labelledby="insight-h">
    <div class="side">
      ${no(4)}
      <p class="side-head">${T.insightK}</p>
      <p class="note meta">${T.insightMeta}</p>
    </div>
    <div class="body essay">
      <div class="essay-copy">
        <h2 id="insight-h">${T.insightH}</h2>
        <p>${T.insightP}</p>
      </div>
      <figure class="plate">${diagram}</figure>
    </div>
  </section>
  <section class="entry book" id="book" aria-labelledby="book-h">
    <div class="side" id="contact">
      ${no(5)}
      <h3 class="side-head">${T.contactH}</h3>
      <p><a href="${mailHref}">${T.email}</a></p>
      <p><a href="${telHref}">${T.phone}</a></p>
    </div>
    <div class="body">
      <h2 id="book-h">${T.cta}</h2>
      <p>${T.bookP}</p>
    </div>
  </section>
</main>
<footer class="colophon">
  <span class="brand">${mark}<span>${T.brand}</span></span>
  <p>${T.footer}</p>
</footer>
</div>`;

// Tokens, type voice, colour and diagram treatment shared by v3 and both ablations.
export const v3TokensCss = `
:root{--paper:#f3efe4;--paper-2:#ebe5d6;--ink:#1b1a17;--muted:#5a5549;--rule:#cbc3ae;--accent:#9b3a16;--accent-dark:#7c2d10;
--serif:"Iowan Old Style",Charter,"Bitstream Charter","Sitka Text",Cambria,Georgia,serif;
--mono:ui-monospace,"SF Mono","JetBrains Mono","Cascadia Mono",Menlo,Consolas,monospace}
body{overflow-wrap:break-word;background:var(--paper);color:var(--ink);font-family:var(--serif);font-size:1.125rem;line-height:1.55;text-rendering:optimizeLegibility;font-variant-numeric:oldstyle-nums}
a{color:inherit;text-decoration-thickness:1px;text-underline-offset:.22em}
:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
.skip{background:var(--ink);color:var(--paper);font-family:var(--mono);font-size:.8125rem}
.brand{font-size:1.1875rem;font-weight:600;letter-spacing:.005em;color:var(--ink);text-decoration:none}
.mark{color:var(--accent)}
.nav a{font-family:var(--mono);font-size:.78125rem;letter-spacing:.06em;text-transform:uppercase;color:var(--ink);text-decoration:none;background:linear-gradient(var(--accent),var(--accent)) 0 85%/0 1px no-repeat;transition:background-size .2s ease,color .2s ease}
.nav a:hover{background-size:100% 1px;color:var(--accent)}
.nav a:active{color:var(--accent-dark)}
h1{text-wrap:pretty;font-weight:400;font-size:clamp(2.625rem,6.6vw,5.875rem);line-height:1;letter-spacing:-.022em;font-variant-numeric:normal}
.lede{font-size:clamp(1.1875rem,1.7vw,1.4375rem);line-height:1.45}
.btn{font-family:var(--mono);font-size:.84375rem;font-weight:500;letter-spacing:.05em;text-transform:uppercase;text-decoration:none;color:var(--paper);background:var(--ink);border:1px solid var(--ink);transition:background-color .2s ease,border-color .2s ease}
.btn:hover{background:var(--accent);border-color:var(--accent)}
.btn:active{background:var(--accent-dark);border-color:var(--accent-dark)}
.glyph{color:var(--ink)}
.glyph .gl-accent{color:var(--accent)}
.decay{font-family:var(--mono)}
.dg-axis{stroke:var(--ink);stroke-width:1}
.dg-grid{stroke:var(--muted);stroke-width:1;stroke-dasharray:1 4}
.dg-memory{stroke:var(--ink);stroke-width:1.25;stroke-dasharray:5 3}
.dg-record{stroke:var(--accent);stroke-width:2.25}
.dg-dot{fill:var(--paper);stroke:var(--accent);stroke-width:1.75}
.dg-label{font-size:11px;letter-spacing:.04em;text-transform:uppercase;fill:var(--ink)}
.dg-strong{fill:var(--accent);font-weight:600}
.dg-small{font-size:10.5px;fill:var(--muted)}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`;

// The signature set-piece (present in v3 and the composition ablation, absent in the signature ablation).
export const erosionCss = `
.erosion{font-family:var(--mono);font-size:clamp(.8125rem,1.7vw,1.5rem);line-height:1.5;font-variant-numeric:normal}
.erosion p{margin:0;display:grid;grid-template-columns:var(--er-lab,2.75rem) minmax(0,1fr);column-gap:var(--er-gap,.75rem);align-items:baseline}
.er-lab{font-size:.6875rem;letter-spacing:.08em;color:var(--muted)}
.er-cap{font-size:.6875rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);padding-bottom:.5rem}
.er-cap2{color:var(--accent);margin-top:.875rem!important;padding-top:.75rem}
.er-cap2>span:last-child,.er-kept .er-line{position:relative}
.er-cap2>span:last-child::before{content:"";position:absolute;left:0;right:0;top:-.75rem;border-top:1px solid var(--accent)}
.er-line{color:var(--ink);word-spacing:-.05em}
.er-line .gone{color:transparent;box-shadow:inset 0 -1px 0 var(--rule);user-select:none}
.er-kept .er-line{color:var(--accent);font-weight:600}
.er-kept .er-lab{color:var(--accent)}
`;

// v3 composition: the margin-and-entry sheet.
export const ledgerLayoutCss = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0}
h1,h2,h3,p,figure{margin:0}h1,h2,h3,[href^="mailto"],[href^="tel"]{overflow-wrap:anywhere;max-width:100%}
.skip{position:absolute;left:1rem;top:-5rem;z-index:30;padding:.625rem 1rem}
.skip:focus{top:1rem}
.sheet{--margin:13rem;--gut:clamp(1.25rem,3.4vw,3.25rem);max-width:82rem;margin-inline:auto;padding-inline:var(--gut)}
[id]{scroll-margin-top:1rem}
.masthead{display:flex;flex-wrap:wrap;align-items:baseline;gap:.25rem 2rem;padding-block:1.375rem 1rem;border-bottom:3px double var(--ink)}
.brand{display:inline-flex;align-items:center;gap:.625rem;margin-right:auto}
.mark{width:1.375rem;height:1.375rem;flex:none;align-self:center}
.nav ul{display:flex;flex-wrap:wrap;gap:0 1.625rem;list-style:none;margin:0;padding:0}
.nav a{display:inline-block;padding-block:.625rem}
.head-cta{font-family:var(--mono);font-size:.78125rem;letter-spacing:.06em;text-transform:uppercase;color:var(--accent);padding-block:.625rem;text-decoration:underline;text-decoration-thickness:1px;transition:color .2s ease}
.head-cta:hover{color:var(--ink)}
.entry{display:grid;grid-template-columns:var(--margin) minmax(0,1fr);column-gap:var(--gut);border-top:1px solid var(--ink);padding-block:1.125rem clamp(4rem,8vw,7rem)}
.entry.hero{border-top:0;padding-block:clamp(2.5rem,6vw,5rem) clamp(3.5rem,7vw,6rem);row-gap:clamp(3rem,6vw,5rem)}
.side{font-size:.9375rem;line-height:1.5}
.side>*+*{margin-top:.75rem}
.no,.row-no{font-family:var(--mono);font-size:.75rem;letter-spacing:.08em;color:var(--accent);font-variant-numeric:normal}
.no{display:block}
.side h2,.side-head{font-size:1.3125rem;line-height:1.2;font-weight:600;font-style:italic;letter-spacing:0}
.note{color:var(--muted);font-style:italic;max-width:20rem}
.note.meta{font-family:var(--mono);font-style:normal;font-size:.75rem;letter-spacing:.06em;text-transform:uppercase}
.descriptor{font-family:var(--mono);font-size:.75rem;line-height:1.6;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);padding-top:.875rem;max-width:11rem}
.hero h1{max-width:none}
.hero-foot{display:flex;flex-wrap:wrap;gap:1.75rem 3rem;align-items:flex-end;justify-content:space-between;margin-top:clamp(2rem,4vw,3.25rem)}
.hero-foot .lede{flex:1 1 22rem;max-width:34rem}
.btn{display:inline-flex;align-items:center;gap:.875rem;padding:1rem 1.375rem}
.arrow{display:inline-block;width:1.75rem;height:1px;background:currentColor;position:relative;transition:width .2s ease}
.arrow::after{content:"";position:absolute;right:0;top:-3px;width:7px;height:7px;border-top:1px solid currentColor;border-right:1px solid currentColor;transform:rotate(45deg);transform-origin:top right;translate:0 3.5px}
.btn:hover .arrow{width:2.5rem}
.erosion{grid-column:1/-1;--er-lab:var(--margin);--er-gap:var(--gut);border-top:1px solid var(--rule);padding-top:1rem}
.ledger,.figures,.track{list-style:none;margin:0;padding:0}
.ledger li{display:grid;grid-template-columns:2.75rem 3.25rem minmax(0,1fr);column-gap:1.5rem;align-items:start;padding-block:1.625rem;border-top:1px solid var(--rule)}
.ledger li:first-child{border-top:0;padding-top:.5rem}
.ledger .row-no{padding-top:.5rem}
.ledger .glyph{width:2.75rem;height:2.75rem;margin-top:-.125rem}
.ledger h3{font-size:1.625rem;line-height:1.15;font-weight:400;letter-spacing:-.008em}
.row-text{display:flex;flex-wrap:wrap;gap:.5rem 1.5rem}
.ledger h3{flex:1 1 13rem}
.ledger p{flex:1.7 1 20rem;max-width:36rem}
.figures{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:var(--gut)}
.figures li{border-left:1px solid var(--ink);padding-left:1.25rem;padding-bottom:.25rem}
.figures li:nth-child(2){margin-top:3rem}
.figures li:nth-child(3){margin-top:6rem}
.figures strong{display:block;font-weight:400;font-size:clamp(3.25rem,6.6vw,5.875rem);line-height:.95;letter-spacing:-.03em;font-variant-numeric:lining-nums;white-space:nowrap}
.figures p{margin-top:1rem;max-width:17rem;font-size:1.0625rem}
.track{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,11.5rem),1fr));row-gap:2.5rem;margin-top:.5rem}
.track li{position:relative;padding:1.5rem 1.5rem 0 0;border-top:1px solid var(--ink)}
.track li::before{content:"";position:absolute;left:0;top:-5px;width:9px;height:9px;background:var(--accent)}
.track li:last-child::before{background:var(--ink)}
.track h3{font-size:1.625rem;line-height:1.15;font-weight:400;font-style:italic;margin-top:.375rem}
.track p{margin-top:.625rem;font-size:1.0625rem;max-width:16rem}
.essay{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr));gap:var(--gut);align-items:start}
.essay h2{font-weight:400;font-style:italic;font-size:clamp(2.125rem,4.4vw,3.75rem);line-height:1.02;letter-spacing:-.018em;max-width:11ch}
.essay-copy p{margin-top:1.5rem;max-width:30rem;font-size:1.1875rem}
.essay-copy p::first-line{font-variant-caps:small-caps;letter-spacing:.03em}
.plate{border:1px solid var(--ink);padding:clamp(.875rem,2vw,1.5rem);background:var(--paper-2)}
.decay{display:block;width:100%;height:auto}
.entry.book{background:var(--ink);color:var(--paper);border-top:0;padding:clamp(1.5rem,3vw,2.25rem) var(--gut) clamp(3rem,6vw,5rem);margin-inline:calc(var(--gut)*-1)}
.book .no{color:#e9a06f}
.book .side a{display:inline-block;padding-block:.25rem;font-family:var(--mono);font-size:.875rem;letter-spacing:.02em;font-variant-numeric:normal;text-decoration-color:#e9a06f;transition:color .2s ease}
.book .side a:hover{color:#f3b78c}
.book .side p{margin-top:.25rem}
.book .side .side-head+p{margin-top:.75rem}
.book :focus-visible{outline-color:#f3b78c}
.book h2{font-weight:400;font-size:clamp(2.375rem,5.6vw,4.75rem);line-height:1;letter-spacing:-.022em}
.book .body p{margin-top:1.5rem;max-width:34rem;font-size:1.1875rem;color:#e6e0d1}
.colophon{display:flex;flex-wrap:wrap;gap:.5rem 2rem;justify-content:space-between;align-items:baseline;padding-block:1.5rem 2.5rem;font-size:.9375rem;color:var(--muted)}
.colophon .brand{margin-right:0;font-size:1rem}
@media (min-width:52rem) and (max-width:74.99rem){.track{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:51.99rem){
  .sheet{--margin:2.25rem;--gut:1.25rem}
  .entry{grid-template-columns:minmax(0,1fr);row-gap:1.75rem;padding-block:1rem 3.5rem}
  .entry.hero{padding-top:2.25rem}
  .side{display:grid;grid-template-columns:var(--margin) minmax(0,1fr);column-gap:.75rem;align-items:baseline}
  .side>*{grid-column:2;margin-top:0}
  .side>*+*{margin-top:.5rem}
  .side>.no{grid-column:1;grid-row:1}
  .side>.no+*{grid-row:1}
  .hero .side{display:block}
  .descriptor{max-width:none;padding-top:0}
  .note{max-width:none}
  .erosion{--er-gap:.25rem;grid-column:auto}
  .ledger li{grid-template-columns:2.25rem minmax(0,1fr) 2.5rem;column-gap:.75rem}
  .ledger .glyph{grid-column:3;grid-row:1;width:2.25rem;height:2.25rem}
  .row-text{grid-column:2;grid-row:1}
  .ledger h3{font-size:1.4375rem}
  .figures{grid-template-columns:1fr;row-gap:2.25rem}
  .figures li:nth-child(n){margin-top:0}
  .figures li:nth-child(2){margin-left:1.5rem}
  .figures li:nth-child(3){margin-left:3rem}
  .track{grid-template-columns:1fr;row-gap:0;border-left:1px solid var(--ink);margin-left:4px}
  .track li{border-top:0;padding:0 0 1.75rem 1.5rem}
  .track li:last-child{padding-bottom:0}
  .track li::before{left:-5px;top:.375rem}
  .track p{max-width:none}
  .masthead .head-cta{display:none}
  .book .side{order:2}
}
`;

// v3 skin applied to the conventional layout (composition ablation only).
export const v3ConvSkinCss = `
html{scroll-behavior:smooth}
.site-header{background:var(--paper);border-bottom:3px double var(--ink)}
.btn-small{font-size:.75rem;background:transparent;color:var(--accent);border-color:var(--accent)}
.btn-small:hover{background:var(--accent);color:var(--paper)}
.eyebrow{font-family:var(--mono);font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.hero h1{max-width:15ch}
h2{font-weight:400;font-style:italic;font-size:clamp(2rem,3.8vw,3rem);line-height:1.05;letter-spacing:-.015em}
h3{font-size:1.4375rem;line-height:1.15;font-weight:400;letter-spacing:-.008em}
.section-head p{color:var(--muted);font-style:italic}
.card{border:1px solid var(--rule);border-top:1px solid var(--ink)}
.card p,.step p,.stat p{font-size:1.0625rem}
.evidence{border-block:1px solid var(--ink);background:var(--paper-2)}
.stat{border-left:1px solid var(--ink);padding-left:1.25rem}
.stat strong{font-weight:400;font-size:clamp(3rem,5.6vw,4.5rem);line-height:.95;letter-spacing:-.03em;font-variant-numeric:lining-nums}
.step{border-top:1px solid var(--ink);position:relative}
.step::before{content:"";position:absolute;left:0;top:-5px;width:9px;height:9px;background:var(--accent)}
.step h3{font-style:italic}
.step-no{font-family:var(--mono);font-size:.75rem;letter-spacing:.08em;color:var(--accent);font-variant-numeric:normal}
.step-no::before{content:"3."}
.insight{border-top:1px solid var(--ink)}
.insight-copy p{max-width:32rem}
.insight-copy .meta{font-family:var(--mono);font-size:.75rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.insight-figure{border:1px solid var(--ink);background:var(--paper-2)}
.book-band{background:var(--ink);color:var(--paper)}
.book-band h2{font-style:normal}
.book-band>p{color:#e6e0d1;font-size:1.1875rem}
.contact{border-top:1px solid rgba(243,239,228,.3)}
.contact h3{font-size:1.125rem;font-style:italic;font-weight:600}
.contact a{font-family:var(--mono);font-size:.9375rem;font-variant-numeric:normal;text-decoration-color:#e9a06f;transition:color .2s ease}
.contact a:hover{color:#f3b78c}
.book-band :focus-visible{outline-color:#f3b78c}
.site-footer{border-top:1px solid var(--ink);color:var(--muted);font-size:.9375rem}
.foot .brand{font-size:1rem}
.erosion{max-width:56rem;margin:clamp(3rem,6vw,5rem) auto 0;text-align:left;border-top:1px solid var(--rule);padding-top:1rem;font-size:clamp(.8125rem,1.55vw,1.375rem)}
`;
