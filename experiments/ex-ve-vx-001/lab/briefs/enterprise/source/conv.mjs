import { T, services, proofs, steps, mark, glyphs, diagram, navLinks, telHref, mailHref } from './content.mjs';

export const convBody = ({ signature = '' } = {}) => `<a class="skip" href="#main">${T.skip}</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="#top">${mark}<span>${T.brand}</span></a>
    <nav class="nav" aria-label="Primary"><ul>${navLinks()}</ul></nav>
    <a class="btn btn-small" href="#book">${T.cta}</a>
  </div>
</header>
<main id="main">
  <section class="hero" id="top">
    <div class="wrap">
      <p class="eyebrow">${T.descriptor}</p>
      <h1>${T.h1}</h1>
      <p class="lede">${T.lede}</p>
      <p class="hero-actions"><a class="btn" data-cta="primary" href="#book">${T.cta}</a></p>
      ${signature}
    </div>
  </section>
  <section class="services" id="services" aria-labelledby="services-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="services-h">${T.servicesH}</h2>
        <p>${T.servicesIntro}</p>
      </div>
      <ul class="cards">
        ${services.map((s, i) => `<li class="card">${glyphs[i]}<h3>${s.name}</h3><p>${s.text}</p></li>`).join('\n        ')}
      </ul>
    </div>
  </section>
  <section class="evidence" id="evidence" aria-labelledby="evidence-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="evidence-h">${T.evidenceH}</h2>
        <p>${T.evidenceNote}</p>
      </div>
      <ul class="stats">
        ${proofs.map((p) => `<li class="stat"><strong>${p.figure}</strong><p>${p.text}</p></li>`).join('\n        ')}
      </ul>
    </div>
  </section>
  <section class="method" id="method" aria-labelledby="method-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="method-h">${T.methodH}</h2>
      </div>
      <ol class="steps">
        ${steps.map((s, i) => `<li class="step"><span class="step-no" aria-hidden="true">${i + 1}</span><h3>${s.name}</h3><p>${s.text}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>
  <section class="insight" id="insight" aria-labelledby="insight-h">
    <div class="wrap insight-grid">
      <div class="insight-copy">
        <p class="eyebrow">${T.insightK}</p>
        <h2 id="insight-h">${T.insightH}</h2>
        <p>${T.insightP}</p>
        <p class="meta">${T.insightMeta}</p>
      </div>
      <figure class="insight-figure">${diagram}</figure>
    </div>
  </section>
  <section class="book" id="book" aria-labelledby="book-h">
    <div class="wrap">
      <div class="book-band">
        <h2 id="book-h">${T.cta}</h2>
        <p>${T.bookP}</p>
        <div class="contact" id="contact">
          <h3>${T.contactH}</h3>
          <p><a href="${mailHref}">${T.email}</a></p>
          <p><a href="${telHref}">${T.phone}</a></p>
        </div>
      </div>
    </div>
  </section>
</main>
<footer class="site-footer">
  <div class="wrap foot">
    <span class="brand">${mark}<span>${T.brand}</span></span>
    <p>${T.footer}</p>
  </div>
</footer>`;

// ---------- v1: competent single pass ----------
export const v1Css = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;overflow-wrap:break-word;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;font-size:1rem;line-height:1.5;color:#111827;background:#fff}
a{color:#1d4ed8}
a:focus-visible{outline:3px solid #1d4ed8;outline-offset:2px}
h1,h2,h3,p{margin:0}h1,h2,h3,[href^="mailto"],[href^="tel"]{overflow-wrap:anywhere;max-width:100%}
.wrap{max-width:1152px;margin:0 auto;padding:0 24px}
.skip{position:absolute;left:16px;top:-64px;background:#111827;color:#fff;padding:8px 16px;border-radius:6px;z-index:20}
.skip:focus{top:16px}
.site-header{border-bottom:1px solid #e5e7eb;background:#fff}
.bar{display:flex;align-items:center;flex-wrap:wrap;gap:8px 32px;padding-top:16px;padding-bottom:16px}
.brand{display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:1.125rem;color:#111827;text-decoration:none;margin-right:auto}
.mark{color:#2563eb;width:1.5rem;height:1.5rem}
.nav ul{display:flex;flex-wrap:wrap;gap:4px 24px;list-style:none;margin:0;padding:0}
.nav a{display:inline-block;padding:8px 0;color:#374151;text-decoration:none;font-size:.9375rem}
.nav a:hover{color:#1d4ed8}
.btn{display:inline-block;background:#2563eb;color:#fff;text-decoration:none;font-weight:600;padding:12px 24px;border-radius:8px}
.btn:hover{background:#1d4ed8}
.btn-small{padding:8px 16px;font-size:.875rem}
section{padding:80px 0}
section[id],div[id]{scroll-margin-top:16px}
.hero{text-align:center;padding:96px 0}
.eyebrow{color:#1d4ed8;font-weight:600;font-size:.875rem;text-transform:uppercase;letter-spacing:.05em;margin-bottom:16px}
h1{font-size:3rem;line-height:1.1;font-weight:800;max-width:820px;margin:0 auto 24px}
.lede{font-size:1.25rem;color:#4b5563;max-width:680px;margin:0 auto 32px}
.section-head{text-align:center;max-width:680px;margin:0 auto 48px}
h2{font-size:2rem;line-height:1.2;font-weight:700;margin-bottom:12px}
.section-head p{color:#4b5563}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:24px;list-style:none;margin:0;padding:0}
.card{border:1px solid #e5e7eb;border-radius:12px;padding:24px;background:#fff}
.glyph{color:#2563eb;width:40px;height:40px;margin-bottom:16px;display:block}
h3{font-size:1.125rem;font-weight:600;margin-bottom:8px}
.card p,.step p,.stat p{color:#4b5563;font-size:.9375rem}
.evidence{background:#f3f4f6}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;list-style:none;margin:0;padding:0;text-align:center}
.stat strong{display:block;font-size:3rem;line-height:1.1;font-weight:800;color:#1d4ed8;margin-bottom:8px}
.stat p{max-width:280px;margin:0 auto}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:24px;list-style:none;margin:0;padding:0}
.step-no{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;background:#dbeafe;color:#1e40af;font-weight:700;margin-bottom:16px}
.insight{background:#f3f4f6}
.insight-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
.insight-copy p{color:#4b5563;margin-bottom:12px}
.insight-copy .eyebrow{color:#1d4ed8}
.insight-copy .meta{font-size:.875rem;font-weight:600;color:#374151}
.insight-figure{margin:0;background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:24px}
.decay{display:block;width:100%;height:auto;font-family:inherit}
.dg-axis{stroke:#9ca3af;stroke-width:1}
.dg-grid{stroke:#9ca3af;stroke-width:1;stroke-dasharray:3 4}
.dg-memory{stroke:#6b7280;stroke-width:2}
.dg-record{stroke:#2563eb;stroke-width:2.5}
.dg-dot{fill:#2563eb}
.dg-label{font-size:12px;fill:#4b5563}
.dg-strong{fill:#1d4ed8;font-weight:600}
.dg-small{font-size:11px}
.book-band{background:#1e3a8a;color:#fff;border-radius:16px;padding:64px 32px;text-align:center}
.book-band>p{max-width:620px;margin:0 auto 32px;color:#dbeafe;font-size:1.125rem}
.contact h3{font-size:.875rem;text-transform:uppercase;letter-spacing:.05em;color:#bfdbfe}
.contact p{font-size:1.125rem}
.contact a{color:#fff;display:inline-block;padding:4px 0}
.contact a:focus-visible{outline-color:#fff}
.site-footer{border-top:1px solid #e5e7eb;padding:32px 0;color:#4b5563;font-size:.875rem}
.foot{display:flex;flex-wrap:wrap;gap:12px 32px;align-items:center;justify-content:space-between}
.foot .brand{margin-right:0;font-size:1rem}
@media (max-width:960px){.cards,.steps{grid-template-columns:repeat(2,1fr)}}
@media (max-width:720px){
  h1{font-size:2.25rem}
  .lede{font-size:1.125rem}
  section{padding:56px 0}
  .hero{padding:64px 0}
  .cards,.steps,.stats,.insight-grid{grid-template-columns:1fr}
  .bar .btn-small{display:none}
  .book-band{padding:48px 20px}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`;

// ---------- conventional layout (structure only) shared by v2 and the composition ablation ----------
export const convLayoutCss = `
*{box-sizing:border-box}
body{margin:0}
h1,h2,h3,p,figure{margin:0}h1,h2,h3,[href^="mailto"],[href^="tel"]{overflow-wrap:anywhere;max-width:100%}
.wrap{max-width:72rem;margin-inline:auto;padding-inline:clamp(1.25rem,4vw,2.5rem)}
.skip{position:absolute;left:1rem;top:-5rem;z-index:30;padding:.625rem 1rem}
.skip:focus{top:1rem}
.site-header{position:relative;z-index:10}
.bar{display:flex;align-items:center;flex-wrap:wrap;gap:.25rem 2.25rem;padding-block:.875rem}
.brand{display:inline-flex;align-items:center;gap:.625rem;margin-right:auto}
.mark{width:1.5rem;height:1.5rem;flex:none}
.nav ul{display:flex;flex-wrap:wrap;gap:0 1.75rem;list-style:none;margin:0;padding:0}
.nav a{display:inline-block;padding-block:.625rem}
.btn{display:inline-block;padding:.9375rem 1.625rem}
.btn-small{padding:.5625rem 1.125rem}
main>section{padding-block:clamp(3.5rem,8vw,6.5rem)}
[id]{scroll-margin-top:1.5rem}
.hero{text-align:center}
main>.hero{padding-block:clamp(4rem,10vw,8rem) clamp(3.5rem,8vw,6.5rem)}
.hero .eyebrow{margin-bottom:1.5rem}
.hero h1{max-width:17ch;margin-inline:auto}
.hero .lede{max-width:40rem;margin:1.75rem auto 0}
.hero-actions{margin-top:2.25rem}
.section-head{max-width:40rem;margin-bottom:clamp(2rem,4.5vw,3.25rem)}
.section-head p{margin-top:.875rem}
.cards,.stats,.steps{display:grid;grid-template-columns:1fr;gap:1.25rem;list-style:none;margin:0;padding:0}
.card{padding:1.75rem 1.5rem 2rem}
.glyph{display:block;width:2.75rem;height:2.75rem;margin-bottom:1.5rem}
.card h3,.step h3{margin-bottom:.625rem}
.stats{gap:2rem}
.stat strong{display:block;margin-bottom:.75rem}
.stat p{max-width:19rem}
.step{padding-top:1.25rem}
.step-no{display:block;margin-bottom:1rem}
.insight-grid{display:grid;grid-template-columns:1fr;gap:2.5rem;align-items:center}
.insight-copy .eyebrow{margin-bottom:1rem}
.insight-copy h2{margin-bottom:1.25rem}
.insight-copy .meta{margin-top:1.5rem}
.insight-figure{padding:clamp(1rem,3vw,2rem)}
.decay{display:block;width:100%;height:auto}
.book-band{text-align:center;padding:clamp(2.75rem,7vw,5rem) clamp(1.25rem,5vw,4rem)}
.book-band>p{max-width:36rem;margin:1.25rem auto 0}
.contact{margin-top:2.5rem;padding-top:2rem;display:flex;flex-wrap:wrap;justify-content:center;align-items:baseline;gap:.25rem 2.5rem}
.contact h3{flex-basis:100%;margin-bottom:.5rem}
.contact a{display:inline-block;padding-block:.375rem}
.site-footer{padding-block:2.25rem}
.foot{display:flex;flex-wrap:wrap;gap:.75rem 2rem;align-items:center;justify-content:space-between}
.foot .brand{margin-right:0}
@media (max-width:47.99rem){.bar .btn-small{display:none}}
@media (min-width:40rem){
  .cards,.steps{grid-template-columns:repeat(2,minmax(0,1fr))}
  .stats{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media (min-width:60rem){
  .site-header{position:sticky;top:0}
  [id]{scroll-margin-top:5.5rem}
  .cards,.steps{grid-template-columns:repeat(auto-fit,minmax(min(100%,13.5rem),1fr))}
  .insight-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(2.5rem,6vw,5rem)}
}
`;

// ---------- v2 skin: refined conventional ----------
export const v2SkinCss = `
:root{--bg:#fbfaf7;--surface:#f1f1ec;--ink:#15212b;--muted:#4c5a66;--line:#d9dcd6;--accent:#0e5a5a;--accent-dark:#0a4444;--on-accent:#ffffff;
--sans:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}
html{scroll-behavior:smooth}
body{overflow-wrap:break-word;background:var(--bg);color:var(--ink);font-family:var(--sans);font-size:1.0625rem;line-height:1.6;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
a{color:var(--accent);text-underline-offset:.2em}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px;border-radius:2px}
.skip{background:var(--ink);color:#fff;border-radius:.375rem}
.site-header{background:rgba(251,250,247,.94);border-bottom:1px solid var(--line)}
@supports (backdrop-filter:blur(8px)){.site-header{backdrop-filter:blur(8px)}}
.brand{font-weight:650;font-size:1.0625rem;letter-spacing:-.01em;color:var(--ink);text-decoration:none}
.mark{color:var(--accent)}
.nav a{color:var(--muted);text-decoration:none;font-size:.9375rem;font-weight:500;border-bottom:2px solid transparent;transition:color .15s ease,border-color .15s ease}
.nav a:hover{color:var(--ink);border-bottom-color:var(--line)}
.nav a:active{color:var(--accent)}
.btn{background:var(--accent);color:var(--on-accent);text-decoration:none;font-weight:600;font-size:1rem;letter-spacing:.005em;border-radius:.5rem;border:1px solid var(--accent);transition:background-color .15s ease,transform .15s ease,box-shadow .15s ease}
.btn:hover{background:var(--accent-dark);border-color:var(--accent-dark);box-shadow:0 6px 18px -8px rgba(14,90,90,.55)}
.btn:active{transform:translateY(1px);box-shadow:none}
.btn-small{font-size:.875rem;background:transparent;color:var(--accent)}
.btn-small:hover{background:var(--accent);color:var(--on-accent);box-shadow:none}
.eyebrow{font-size:.8125rem;font-weight:600;letter-spacing:.09em;text-transform:uppercase;color:var(--accent)}
h1{font-size:clamp(2.375rem,5.4vw,4rem);line-height:1.06;letter-spacing:-.028em;font-weight:700;text-wrap:balance}
.lede{font-size:clamp(1.125rem,1.6vw,1.3125rem);line-height:1.55;color:var(--muted);text-wrap:pretty}
h2{font-size:clamp(1.75rem,3.2vw,2.5rem);line-height:1.12;letter-spacing:-.02em;font-weight:700;text-wrap:balance}
h3{font-size:1.125rem;line-height:1.3;letter-spacing:-.005em;font-weight:650}
.section-head p{color:var(--muted)}
.card{background:#fff;border:1px solid var(--line);border-radius:.75rem;transition:border-color .2s ease,box-shadow .2s ease,transform .2s ease}
.card:hover{border-color:#b9c4c0;box-shadow:0 14px 30px -22px rgba(21,33,43,.45);transform:translateY(-2px)}
.glyph{color:var(--accent)}
.card p,.step p,.stat p{color:var(--muted);font-size:.96875rem;line-height:1.6}
.evidence{background:var(--surface);border-block:1px solid var(--line)}
.stat{border-top:2px solid var(--ink);padding-top:1.25rem}
.stat strong{font-size:clamp(2.75rem,5vw,3.75rem);line-height:1;letter-spacing:-.035em;font-weight:700;font-variant-numeric:tabular-nums}
.step{border-top:1px solid var(--line)}
.step-no{font-size:.8125rem;font-weight:700;letter-spacing:.09em;color:var(--accent);font-variant-numeric:tabular-nums}
.step-no::before{content:"0"}
.insight{border-top:1px solid var(--line)}
.insight-copy p{color:var(--muted);max-width:34rem}
.insight-copy .meta{font-size:.875rem;font-weight:600;color:var(--ink)}
.insight-figure{background:#fff;border:1px solid var(--line);border-radius:.75rem}
.decay{font-family:var(--sans)}
.dg-axis{stroke:#8a959c;stroke-width:1}
.dg-grid{stroke:#8a959c;stroke-width:1;stroke-dasharray:2 4}
.dg-memory{stroke:#6a7781;stroke-width:1.75}
.dg-record{stroke:var(--accent);stroke-width:2.5}
.dg-dot{fill:var(--accent)}
.dg-label{font-size:12px;fill:var(--muted)}
.dg-strong{fill:var(--accent);font-weight:650}
.dg-small{font-size:11px}
.book-band{background:var(--ink);color:#fff;border-radius:1rem}
.book-band>p{color:#cfd8de;font-size:1.125rem}
.contact{border-top:1px solid rgba(255,255,255,.2)}
.contact h3{font-size:.8125rem;letter-spacing:.09em;text-transform:uppercase;color:#a9c9c7}
.contact a{color:#fff;font-size:1.1875rem;font-weight:600;text-decoration-color:rgba(255,255,255,.45);transition:text-decoration-color .15s ease}
.contact a:hover{text-decoration-color:#fff}
.book-band :focus-visible{outline-color:#fff}
.site-footer{border-top:1px solid var(--line);color:var(--muted);font-size:.875rem}
.foot .brand{font-size:.9375rem}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important;animation:none!important}}
`;
