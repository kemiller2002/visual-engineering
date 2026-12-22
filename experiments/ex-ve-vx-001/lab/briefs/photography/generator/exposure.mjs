// v4-concept-b "Long exposure".
import { esc, FONTS, page, navList, paras } from './lib.mjs';
import { photo } from './photos.mjs';

const FIRST = 2014;
const YEARS = 11; // 2014..2024 inclusive

const css = `
:root{--bg:#0b0c0d;--fg:#ece9e2;--mute:#aaa79f;--line:#2b2d2f;--amber:#f0b24a;--m:clamp(1.125rem,4vw,3.5rem)}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%;overflow-x:clip}
body{margin:0;background:var(--bg);color:var(--fg);font-family:${FONTS.sans};font-size:1.0625rem;line-height:1.55;overflow-x:clip;-webkit-font-smoothing:antialiased}
.wrap{padding:0 var(--m)}
.skip{position:absolute;left:var(--m);top:-5rem;z-index:30;background:var(--amber);color:#0b0c0d;padding:.8rem 1.1rem;font-weight:700;text-decoration:none}
.skip:focus{top:.6rem}
a{color:inherit}
a:focus-visible{outline:2px solid var(--amber);outline-offset:3px}
[id]{scroll-margin-top:4.5rem}
.photo{display:block;width:100%;height:100%}
.bar{position:sticky;top:0;z-index:20;background:rgba(11,12,13,.9);border-bottom:1px solid var(--line)}
.bar .wrap{display:flex;justify-content:space-between;align-items:center;gap:.25rem 2rem;min-height:3.5rem}
.brand{font-weight:800;letter-spacing:-.02em;font-size:1.0625rem;text-decoration:none}
.bar nav ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:0 1.75rem}
.bar nav a{display:inline-block;padding:.8rem 0;font-size:.9375rem;font-weight:600;color:var(--mute);text-decoration:none;transition:color .2s}
.bar nav a:hover{color:var(--amber)}
.bar nav a:active{color:var(--fg)}
.slits ul{list-style:none;margin:0;padding:0;display:flex;gap:2px;height:clamp(19rem,60vh,40rem)}
.slits li{flex:1 1 0;min-width:0;transition:flex-grow .7s cubic-bezier(.2,.7,.1,1)}
.slits li:hover,.slits li:focus-within{flex-grow:3.6}
.slits a{display:block;position:relative;height:100%;overflow:hidden;text-decoration:none}
.slits a::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,var(--bg) 0,var(--bg) 16%,rgba(11,12,13,0) 50%);pointer-events:none}
.slits .photo{position:absolute;inset:0}
.slits a:focus-visible{outline-offset:-4px}
.tab{position:absolute;z-index:1;left:0;top:0;writing-mode:vertical-rl;background:var(--bg);color:var(--fg);padding:.9rem .4rem 1rem;font-size:.78rem;font-weight:650;letter-spacing:.05em;line-height:1.3;white-space:nowrap;transition:color .2s}
.slits a:hover .tab,.slits a:focus-visible .tab{color:var(--amber)}
.hero-text{position:relative;z-index:2}
h1{margin:-.42em 0 0;font-size:min(14.6vw,19rem);font-weight:800;letter-spacing:-.06em;line-height:.84;text-align:right}
.aside{display:grid;grid-template-columns:7fr 5fr;gap:1.5rem 4vw;align-items:start;margin-top:clamp(2rem,4.5vw,4rem)}
.tagline{margin:0;font-size:clamp(1.35rem,2.5vw,2.25rem);font-weight:700;letter-spacing:-.03em;line-height:1.1;max-width:18em}
.intro{margin:0 0 1.5rem;color:var(--mute);max-width:26em}
.actions{margin:0}
.cta{display:inline-block;background:var(--amber);color:#0b0c0d;padding:1rem 1.5rem;font-weight:800;letter-spacing:-.01em;text-decoration:none;transition:background-color .2s,transform .1s}
.cta:hover{background:var(--fg)}
.cta:active{transform:scale(.97)}
.cta:focus-visible{outline-color:var(--fg)}
.label{margin:0;font-size:.875rem;font-weight:700;letter-spacing:.05em;color:var(--mute);display:flex;align-items:center;gap:.9rem}
.label::before{content:"";width:2.5rem;border-top:2px solid var(--amber)}
#series{padding-top:clamp(5rem,11vw,10rem)}
#series>.wrap{margin-bottom:1.5rem}
.chapter{margin-bottom:clamp(4.5rem,11vw,10rem)}
.chapter:last-child{margin-bottom:0}
.scene{position:relative;height:min(78vh,62vw);min-height:16rem}
.scene::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,var(--bg) 0,var(--bg) 6%,rgba(11,12,13,0) 42%);pointer-events:none}
.scene .photo{position:absolute;inset:0}
.years{position:relative;z-index:1;margin:-.44em 0 0;font-size:min(15.2vw,15rem);font-weight:800;letter-spacing:-.065em;line-height:.82;font-variant-numeric:lining-nums}
.chapter:nth-child(odd) .years{text-align:right}
.ruler{position:relative;height:1.25rem;margin:clamp(1.25rem,2.5vw,2.25rem) 0 clamp(1.25rem,2.2vw,2rem);border-bottom:1px solid var(--line);background:repeating-linear-gradient(to right,#55585b 0,#55585b 1px,transparent 1px,transparent calc(100%/${YEARS}));border-right:1px solid #55585b}
.ruler span{position:absolute;bottom:-1px;height:.5rem;background:var(--amber);left:calc(var(--a)/${YEARS}*100%);width:calc(var(--n)/${YEARS}*100%)}
.facts{display:grid;grid-template-columns:7fr 5fr;gap:1rem 4vw;align-items:start}
h3{margin:0 0 .4rem;font-size:clamp(2rem,5.2vw,4.75rem);font-weight:800;letter-spacing:-.045em;line-height:.95}
.place{margin:0;font-size:.875rem;font-weight:600;letter-spacing:.04em;color:var(--mute)}
.caption{margin:.35rem 0 0;font-family:${FONTS.serif};font-style:italic;font-size:clamp(1.2rem,1.7vw,1.55rem);line-height:1.35;max-width:22em}
.block{padding-top:clamp(5rem,12vw,11rem)}
.lead{margin:1.5rem 0 0;font-size:clamp(1.75rem,4.7vw,4.4rem);font-weight:750;letter-spacing:-.04em;line-height:1.03;max-width:21em;text-wrap:balance}
.two{display:grid;grid-template-columns:1fr 1fr;gap:1rem 4vw;margin:clamp(2rem,4vw,3.5rem) 0 0;padding-left:calc(100%/12*5)}
.two p{margin:0;max-width:30em}
.bio{display:grid;grid-template-columns:5fr 7fr;gap:1.5rem 4vw;align-items:start}
.bio .label{margin-top:.45rem}
.bio p{margin:0 0 1.1rem;font-size:clamp(1.125rem,1.5vw,1.375rem);line-height:1.45;max-width:31em}
.offer{margin-top:clamp(5rem,12vw,11rem);background:var(--amber);color:#0b0c0d;padding:clamp(3rem,7vw,6.5rem) 0}
.offer h2{margin:0;font-size:clamp(2.3rem,8vw,7.5rem);font-weight:800;letter-spacing:-.055em;line-height:.9;max-width:9em}
.offer .cols{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem 4vw;margin-top:clamp(2rem,4vw,3.5rem);align-items:end}
.offer p{margin:0 0 1rem;max-width:30em;font-weight:500}
.mail{margin:0 0 1.25rem!important}
.mail a{font-size:clamp(1.3rem,2.1vw,2rem);font-weight:800;letter-spacing:-.035em;line-height:1.1;overflow-wrap:anywhere;text-decoration-thickness:.08em;text-underline-offset:.14em}
.mail a:hover{text-decoration-thickness:.16em}
.offer a:focus-visible{outline-color:#0b0c0d}
.small{font-size:.9375rem;font-weight:600!important;margin-bottom:.15rem!important}
.foot{padding:1.5rem 0 2.5rem;font-size:.8125rem;color:var(--mute)}
.foot p{margin:0}
@media (max-width:56rem){
h1{font-size:17.4vw;margin-top:-.4em}
h1 span{display:block}
h1 span:first-child{text-align:left}
.aside,.facts,.bio,.offer .cols{grid-template-columns:1fr}
.two{grid-template-columns:1fr;padding-left:0}
}
@media (max-width:40rem){
.bar{position:static}
.bar .wrap{flex-direction:column;align-items:flex-start;gap:0;padding-top:.9rem}
[id]{scroll-margin-top:1rem}
.slits ul{height:clamp(17rem,48vh,24rem)}
.scene{height:74vw}
.slits li:hover,.slits li:focus-within{flex-grow:2.4}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important}.slits li:hover,.slits li:focus-within{flex-grow:1}}
`;

const slit = (s) => `<li><a href="#${s.id}">${photo(s.id, `s-${s.id}`, { decorative: true })}<span class="tab">${esc(s.title)}</span></a></li>`;

const chapter = (s) => `<article class="chapter" id="${s.id}">
<div class="scene">${photo(s.id, `c-${s.id}`)}</div>
<div class="wrap">
<p class="years">${esc(s.years)}</p>
<div class="ruler" aria-hidden="true" style="--a:${s.span[0] - FIRST};--n:${s.span[1] - s.span[0] + 1}"><span></span></div>
<div class="facts">
<div>
<h3>${esc(s.title)}</h3>
<p class="place">${esc(s.place)}</p>
</div>
<p class="caption">${esc(s.caption)}</p>
</div>
</div>
</article>`;

const body = (c) => {
  const [first, ...rest] = c.name.split(' ');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="bar">
<div class="wrap">
<a class="brand" href="#main">${esc(c.name)}</a>
<nav aria-label="Primary">${navList(c)}</nav>
</div>
</header>
<main id="main">
<section class="hero">
<nav class="slits" aria-label="Series index">
<ul>
${c.items.map(slit).join('\n')}
</ul>
</nav>
<div class="hero-text wrap">
<h1><span>${esc(first)}</span> <span>${esc(rest.join(' '))}</span></h1>
<div class="aside">
<p class="tagline">${esc(c.tagline)}</p>
<div>
<p class="intro">${esc(c.intro)}</p>
<p class="actions"><a class="cta" data-cta="primary" href="#${c.cta.anchor_id}">${esc(c.cta.label)}</a></p>
</div>
</div>
</div>
</section>
<section id="series">
<div class="wrap"><h2 class="label">${esc(c.headings.series)}</h2></div>
${c.items.map(chapter).join('\n')}
</section>
<section class="block wrap" id="statement">
<h2 class="label">${esc(c.headings.statement)}</h2>
<p class="lead">${esc(c.statement[0])}</p>
<div class="two">
${paras(c.statement.slice(1))}
</div>
</section>
<section class="block wrap" id="about">
<div class="bio">
<h2 class="label">${esc(c.headings.about)}</h2>
<div>
${paras(c.about)}
</div>
</div>
</section>
<section class="offer" id="enquire">
<div class="wrap">
<h2>${esc(c.headings.enquire)}</h2>
<div class="cols">
<div>
${paras(c.enquire)}
</div>
<div>
<p class="mail"><a href="mailto:${c.email}">${esc(c.email)}</a></p>
<p class="small">${esc(c.address)}</p>
<p class="small">${esc(c.visits)}</p>
</div>
</div>
</div>
</section>
</main>
<footer class="foot">
<div class="wrap"><p>${esc(c.footer)}</p></div>
</footer>`;
};

export const exposure = (c) => page({ lang: c.lang, title: c.title, css, body: body(c) });
