// Inline stylesheets for the six "occult" variants (plain strings).

const base = `*,*::before,*::after{box-sizing:border-box}
.foot a{display:inline-block;padding:.25rem 0}
html{-webkit-text-size-adjust:100%}
body{margin:0}
img,svg{max-width:100%}
h1,h2,h3,p,ol,ul,figure,blockquote{margin:0}
h1,h2,h3,p,a,label,button,figcaption{overflow-wrap:anywhere}
li,section,div{min-width:0}
ol,ul{padding:0;list-style:none}
.skip{position:absolute;left:1rem;top:-6rem;z-index:100;padding:.75rem 1rem;text-decoration:none}
.skip:focus{top:1rem}
#top{position:relative}
.grain{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:60}
[id]{scroll-margin-top:5rem}
`;

// ---------------------------------------------------------------- v1
export const cssV1 = `${base}
body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;background:#12131a;color:#e5e7eb;line-height:1.6}
a{color:#c4b5fd}
a:focus-visible,button:focus-visible,input:focus-visible{outline:3px solid #c4b5fd;outline-offset:2px}
.skip{background:#c4b5fd;color:#12131a}
.wrap{max-width:1100px;margin:0 auto;padding:0 24px}
.narrow{max-width:760px}
.site-header{border-bottom:1px solid #2a2d3a}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px;padding-top:16px;padding-bottom:16px}
.brand{display:flex;align-items:center;gap:10px;color:#e5e7eb;text-decoration:none;font-weight:700}
.mark{width:32px;height:32px;color:#c4b5fd}
nav ul{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px}
nav a{color:#e5e7eb;text-decoration:none;display:inline-block;padding:6px 0}
nav a:hover{text-decoration:underline}
.btn,button{display:inline-block;background:#a78bfa;color:#12131a;font:inherit;font-weight:600;padding:12px 24px;border:0;border-radius:8px;text-decoration:none;cursor:pointer}
.btn:hover,button:hover{background:#c4b5fd}
nav a.btn-small{padding:8px 16px;color:#12131a}
nav a.btn-small:hover{text-decoration:none}
.hero{padding:64px 0;text-align:center}
.hero-in{display:flex;flex-direction:column-reverse;align-items:center;gap:24px}
.hero-art{width:260px;max-width:70%;color:#9ca3af}
.wheel{display:block;width:100%;height:auto}
.wh-ticks{opacity:.6}.wh-ghost{opacity:.5}.wh-star{fill:currentColor;stroke:none}.wh-fill{fill:#c4b5fd;stroke:none}.wh-seven{stroke:#c4b5fd}
h1{font-size:2.75rem;line-height:1.15;margin-bottom:12px}
.tagline{font-size:1.25rem;color:#9ca3af;margin-bottom:24px}
.sec{padding:64px 0;border-top:1px solid #2a2d3a}
h2{font-size:1.75rem;line-height:1.25;margin-bottom:16px}
.lead{font-size:1.125rem}
.intro{color:#9ca3af;margin-bottom:32px;max-width:640px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px}
.card{background:#1b1d27;border:1px solid #2a2d3a;border-radius:12px;padding:24px}
.sigil{width:56px;height:56px;color:#c4b5fd;margin-bottom:12px}
.sg-fill,.sg-dot{fill:currentColor;stroke:none}
.label{font-size:.875rem;color:#9ca3af;text-transform:uppercase;letter-spacing:.05em}
h3{font-size:1.25rem;line-height:1.3;margin:4px 0 8px}
.teaser{color:#d1d5db}
.status{display:inline-block;margin-top:16px;font-size:.875rem;padding:2px 10px;border-radius:999px;border:1px solid #4b5063;color:#d1d5db}
.status[data-status=open]{border-color:#a78bfa;color:#c4b5fd}
.rule blockquote{border-left:4px solid #a78bfa;padding-left:20px;font-size:1.25rem;font-style:italic}
.rule figcaption{margin-top:12px;padding-left:24px;color:#9ca3af}
.cta-box{background:#1b1d27;border:1px solid #2a2d3a;border-radius:12px;padding:32px;text-align:center}
.signup{margin-top:24px}
.signup label{display:block;margin-bottom:8px;font-weight:600}
.field{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
input{font:inherit;color:#e5e7eb;background:#12131a;border:1px solid #6b7280;border-radius:8px;padding:12px 14px;min-width:0;flex:1 1 220px;max-width:320px}
.site-footer{border-top:1px solid #2a2d3a;padding:48px 0;color:#9ca3af}
.foot{display:grid;grid-template-columns:2fr 1fr;gap:32px}
.site-footer h2{font-size:1.125rem;color:#e5e7eb;margin-bottom:8px}
.legal{grid-column:1/-1;font-size:.875rem}
@media (max-width:640px){h1{font-size:2.125rem}.hero,.sec{padding:48px 0}.foot{grid-template-columns:1fr}.bar{flex-direction:column;align-items:flex-start}}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
`;

// ---------------------------------------------------------------- v2
export const cssV2 = `${base}
:root{--bg:#0d1018;--surface:#141927;--line:#283044;--text:#e9e4d8;--muted:#a9a495;--accent:#d9a441;--accent-hi:#ecc272;
--serif:"Iowan Old Style",Charter,"Bitstream Charter","Palatino Linotype",Palatino,Georgia,serif;
--sans:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
--s1:.5rem;--s2:1rem;--s3:1.5rem;--s4:2rem;--s5:3rem;--s6:4rem;--s7:6rem}
body{font-family:var(--sans);font-size:1.0625rem;line-height:1.65;background:var(--bg);color:var(--text);-webkit-font-smoothing:antialiased}
a{color:var(--accent-hi);text-underline-offset:.2em;text-decoration-thickness:1px}
a:hover{color:var(--text)}
a:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid var(--accent-hi);outline-offset:3px;border-radius:2px}
.skip{background:var(--accent);color:var(--bg);border-radius:4px;font-weight:600}
.wrap{max-width:72rem;margin:0 auto;padding:0 var(--s4)}
.narrow{max-width:46rem}
.site-header{position:sticky;top:0;z-index:20;background:rgba(13,16,24,.92);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--s1) var(--s4);padding-top:.75rem;padding-bottom:.75rem}
.brand{display:flex;align-items:center;gap:.75rem;color:var(--text);text-decoration:none;font-family:var(--serif);font-size:1.125rem;letter-spacing:.01em}
.mark{width:1.75rem;height:1.75rem;color:var(--accent)}.mk-dot{fill:currentColor;stroke:none}
nav ul{display:flex;flex-wrap:wrap;align-items:center;gap:.25rem var(--s3)}
nav a{display:inline-block;padding:.5rem 0;color:var(--muted);text-decoration:none;font-size:.9375rem;border-bottom:1px solid transparent}
nav a:hover{color:var(--text);border-bottom-color:var(--accent)}
nav a:active{color:var(--accent-hi)}
.btn,button{display:inline-block;background:var(--accent);color:#15110a;font:600 1rem/1.2 var(--sans);letter-spacing:.01em;padding:.9rem 1.6rem;border:1px solid var(--accent);border-radius:3px;text-decoration:none;cursor:pointer}
.btn:hover,button:hover{background:var(--accent-hi);border-color:var(--accent-hi);color:#15110a}
.btn:active,button:active{transform:translateY(1px);background:var(--accent)}
nav a.btn-small{padding:.5rem 1rem;font-size:.9375rem;color:var(--accent-hi);background:transparent;border:1px solid var(--accent)}
nav a.btn-small:hover{background:var(--accent);color:#15110a}
.hero{padding:var(--s7) 0}
.hero-in{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);align-items:center;gap:var(--s6)}
.hero-art{color:#7f8494;max-width:26rem;justify-self:end;width:100%}
.wheel{display:block;width:100%;height:auto}
.wh-ticks{opacity:.55}.wh-ghost{opacity:.6;stroke:var(--accent)}.wh-glyphs{stroke:#bdb8aa}.wh-star{fill:#bdb8aa;stroke:none}.wh-fill{fill:var(--accent);stroke:none}.wh-seven{stroke:var(--accent)}
h1,h2,h3{font-family:var(--serif);font-weight:400;letter-spacing:-.01em}
h1{font-size:clamp(2.5rem,5.4vw,4.25rem);line-height:1.05;margin-bottom:var(--s3)}
.tagline{font-size:1.3125rem;line-height:1.5;color:var(--muted);max-width:28rem;margin-bottom:var(--s4)}
.sec{padding:var(--s7) 0;border-top:1px solid var(--line)}
h2{font-size:clamp(1.75rem,3vw,2.4375rem);line-height:1.15;margin-bottom:var(--s3)}
.lead{font-family:var(--serif);font-size:1.3125rem;line-height:1.6}
.intro{color:var(--muted);max-width:38rem;margin-bottom:var(--s5)}
.cards{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:var(--s3)}
.card{grid-column:span 2;display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--line);border-radius:4px;padding:var(--s4)}
.card:nth-child(n+4){grid-column:span 3}
.card:hover{border-color:#4a5470;background:#171d2d}
.card:target{border-color:var(--accent)}
.sigil{width:3.5rem;height:3.5rem;color:var(--accent);margin-bottom:var(--s3)}
.sg-fill,.sg-dot{fill:currentColor;stroke:none}.sg-frame{opacity:.55}
.label{font-size:.8125rem;color:var(--muted);text-transform:uppercase;letter-spacing:.12em}
h3{font-size:1.5625rem;line-height:1.2;margin:var(--s1) 0 .75rem}
.teaser{color:#cfcabd;font-size:1rem;margin-bottom:var(--s3)}
.status{margin-top:auto;padding-top:var(--s2);border-top:1px solid var(--line);font-size:.8125rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.status[data-status=open]{color:var(--accent-hi)}
.status::before{content:"";display:inline-block;width:.5rem;height:.5rem;border-radius:50%;border:1px solid currentColor;margin-right:.6rem}
.status[data-status=open]::before{background:currentColor}
.rule blockquote{font-family:var(--serif);font-style:italic;font-size:1.5625rem;line-height:1.5;padding-left:var(--s4);border-left:1px solid var(--accent)}
.rule figcaption{margin-top:var(--s3);padding-left:var(--s4);font-size:.8125rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.cta-box{background:var(--surface);border:1px solid var(--line);border-radius:4px;padding:var(--s5)}
.cta-box p{color:#cfcabd}
.signup{margin-top:var(--s4)}
.signup label{display:block;margin-bottom:var(--s1);font-size:.8125rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.field{display:flex;flex-wrap:wrap;gap:.75rem}
input{font:inherit;color:var(--text);background:var(--bg);border:1px solid #6d7489;border-radius:3px;padding:.85rem 1rem;min-width:0;flex:1 1 14rem}
input:hover{border-color:var(--muted)}
input:focus{border-color:var(--accent-hi)}
.site-footer{border-top:1px solid var(--line);padding:var(--s6) 0 var(--s5);color:var(--muted);font-size:1rem}
.foot{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:var(--s5) var(--s6)}
.site-footer h2{font-size:1.25rem;color:var(--text);margin-bottom:.75rem}
.site-footer p{max-width:36rem}
.site-footer .legal{grid-column:1/-1;max-width:none;font-size:.875rem;padding-top:var(--s3);border-top:1px solid var(--line)}
@media (max-width:60rem){.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.card,.card:nth-child(n+4){grid-column:auto}.card:last-child{grid-column:1/-1}}
@media (max-width:46rem){.wrap{padding:0 1.25rem}.hero{padding:var(--s5) 0 var(--s6)}.hero-in{grid-template-columns:1fr;gap:var(--s4)}.hero-art{justify-self:start;max-width:15rem;order:-1}.sec{padding:var(--s6) 0}.cards{grid-template-columns:1fr}.card:last-child{grid-column:auto}.foot{grid-template-columns:1fr}.cta-box{padding:var(--s4) var(--s3)}.site-header{position:static}.field button{flex:1 1 100%}.rule blockquote{font-size:1.3125rem;padding-left:var(--s3)}.rule figcaption{padding-left:var(--s3)}}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}a,.btn,button,.card,input{transition:color .15s ease,background-color .15s ease,border-color .15s ease,transform .1s ease}}
`;

// ---------------------------------------------------------------- v3
export const cssV3 = `${base}
:root{--ink:#090c14;--ink2:#0f131e;--line:#262b3a;--bone:#ebe4d2;--soft:#c9c3b2;--dim:#a39d8e;--lamp:#e3a548;--lamp-hi:#f2c57c;
--serif:"Iowan Old Style",Charter,"Bitstream Charter","Palatino Linotype",Palatino,Georgia,serif}
body{font-family:var(--serif);font-size:1.125rem;line-height:1.6;background:var(--ink);color:var(--bone)}
a{color:var(--bone);text-decoration-color:var(--lamp);text-underline-offset:.25em;text-decoration-thickness:1px}
a:hover{color:var(--lamp-hi)}
a:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid var(--lamp-hi);outline-offset:4px}
.skip{background:var(--lamp);color:var(--ink)}
.wrap{max-width:78rem;margin:0 auto;padding:0 2.5rem;position:relative}
.caps,.brand,nav a,h2,.label,.status,.rule figcaption,.signup label,.btn,button,.legal{font-size:.8125rem;letter-spacing:.2em;text-transform:uppercase;font-weight:400;line-height:1.5}
.site-header{position:absolute;top:0;left:0;right:0;z-index:5}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem 2rem;padding-top:1.5rem;padding-bottom:1rem}
.brand{display:flex;align-items:center;gap:.8rem;text-decoration:none;color:var(--bone)}
.mark{width:1.75rem;height:1.75rem;color:var(--lamp)}.mk-dot{fill:currentColor;stroke:none}
nav ul{display:flex;flex-wrap:wrap;align-items:center;gap:.25rem 2.25rem}
nav a{display:inline-block;padding:.5rem 0;color:var(--soft);text-decoration:none;border-bottom:1px solid transparent}
nav a:hover{color:var(--bone);border-bottom-color:var(--dim)}
nav a.nav-cta{color:var(--lamp-hi);border-bottom-color:var(--lamp)}
nav a.nav-cta:hover{color:var(--bone)}
.hero{position:relative;overflow:hidden;display:grid;align-items:center;min-height:min(100vh,58rem);padding:8rem 0 5rem;border-bottom:1px solid var(--line)}
.hero-art{position:absolute;top:50%;right:-5rem;width:min(60vw,47rem);transform:translateY(-49%);color:var(--dim)}
.wheel{display:block;width:100%;height:auto;overflow:visible}
.wh-rings{stroke:#8f8b80}.wh-ticks{stroke:#6c6a66}.wh-ghost{stroke:var(--lamp)}.wh-glyphs{stroke:var(--bone)}
.wh-star{fill:var(--bone);stroke:none}.wh-core{stroke:#8f8b80}.wh-fill{fill:var(--lamp-hi);stroke:none}.wh-seven{stroke:var(--lamp)}
.hero-in{width:100%}
.hero-text{position:relative;z-index:2;max-width:38rem}
h1{font-weight:400;font-size:min(clamp(3.25rem,8.2vw,7.25rem),17vw);line-height:.92;letter-spacing:-.015em;margin-bottom:2rem}
h1 span{display:block}
h1 span+span{font-style:italic;padding-left:.9em}
.tagline{font-size:1.375rem;line-height:1.45;max-width:24rem;color:var(--bone);margin-bottom:2.5rem}
.btn,button{display:inline-block;font-family:var(--serif);background:var(--lamp);color:#140e04;padding:1.05rem 1.9rem;border:1px solid var(--lamp);border-radius:0;text-decoration:none;cursor:pointer}
.btn:hover,button:hover{background:var(--bone);border-color:var(--bone);color:#140e04}
.btn:active,button:active{transform:translateY(1px)}
.sec{padding:8rem 0}
.grid13{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));column-gap:1rem}
.sec-head{grid-column:1/span 4}
h2{color:var(--soft);margin-bottom:1rem}
.count{display:block;width:100%;max-width:13rem;height:auto;color:#5c6071}
.ct-gap{fill:var(--lamp);stroke:none}
.lead{grid-column:5/span 8;font-size:clamp(1.375rem,2.25vw,1.9375rem);line-height:1.45}
.artefacts{background:var(--ink2);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.intro{grid-column:5/span 6;color:var(--soft)}
.steps{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));column-gap:1rem;row-gap:1.5rem;margin-top:5rem;
background-image:linear-gradient(to right,#191e2c 1px,transparent 1px);background-size:calc((100% + 1rem)/13) 100%}
.step{grid-column:var(--c)/span 6;display:grid;grid-template-columns:5.5rem minmax(0,1fr);gap:1.75rem;align-items:start;padding:1.75rem 1.5rem 1.75rem 0}
.step-1{--c:1}.step-2{--c:3}.step-3{--c:5}.step-4{--c:7}.step-5{--c:8}
.sigil{width:5.5rem;height:5.5rem;color:var(--soft)}
.sg-fill,.sg-dot{fill:var(--lamp);stroke:none}.sg-frame{stroke:#6f7386}
.step:hover .sigil{color:var(--lamp-hi)}.step:hover .sg-frame{stroke:var(--lamp)}
.step-5 .sigil{color:var(--lamp-hi)}.step-5 .sg-frame{stroke:var(--lamp)}
.label{color:var(--dim)}
h3{font-weight:400;font-size:1.875rem;line-height:1.15;margin:.35rem 0 .75rem}
.step-5 h3{font-style:italic}
.teaser{color:var(--soft);max-width:30rem}
.status{margin-top:1rem;color:var(--dim)}
.status[data-status=open]{color:var(--lamp-hi)}
.status[data-status=withheld]{color:var(--bone)}
.status::before{content:"";display:inline-block;width:1.5rem;height:1px;background:currentColor;vertical-align:middle;margin-right:.75rem}
.rule{grid-column:5/span 7}
.rule blockquote{font-style:italic;font-size:clamp(1.5rem,2.5vw,2.125rem);line-height:1.42}
.rule figcaption{margin-top:2rem;color:var(--dim)}
.begin{border-top:1px solid var(--line);background:radial-gradient(60rem 28rem at 100% 50%,rgba(227,165,72,.2),transparent 70%),var(--ink)}
.begin-body{grid-column:5/span 6}
.begin-body>p{font-size:1.3125rem;line-height:1.5}
.signup{margin-top:2.5rem}
.signup label{display:block;color:var(--soft);margin-bottom:.25rem}
.field{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-end}
input{font:inherit;font-size:1.125rem;color:var(--bone);background:transparent;border:0;border-bottom:1px solid var(--soft);border-radius:0;padding:.8rem 0;min-width:0;flex:1 1 14rem}
input:hover{border-bottom-color:var(--bone)}
input:focus{border-bottom-color:var(--lamp-hi)}
.site-footer{border-top:1px solid var(--line);padding:5rem 0 3rem;color:var(--soft);font-size:1rem}
.foot{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));column-gap:1rem;row-gap:3rem}
.foot>section:first-child{grid-column:1/span 7}.foot>section+section{grid-column:9/span 5}
.site-footer h2{margin-bottom:.75rem;color:var(--dim)}
.legal{grid-column:1/-1;color:var(--dim);padding-top:1.5rem;border-top:1px solid var(--line)}
@media (max-width:62rem){
.sec{padding:5.5rem 0}
.grid13,.foot{column-gap:.5rem}
.sec-head{grid-column:1/-1;margin-bottom:2rem}
.lead,.intro,.rule,.begin-body{grid-column:1/-1}
.step{grid-column:calc(var(--c) / 2 + 1)/-1}
.foot>section:first-child,.foot>section+section{grid-column:1/-1}
}
@media (max-width:46rem){
.wrap{padding:0 1.25rem}
.site-header{position:relative}
.bar{padding-top:1rem}
nav ul{gap:.1rem 1.25rem}
.hero{display:block;min-height:0;padding:1rem 0 4rem}
.hero-art{position:relative;top:auto;right:auto;width:min(84vw,22rem);margin:0 auto 2.5rem;transform:rotate(-90deg)}
.wh-seven{transform:rotate(90deg);transform-box:fill-box;transform-origin:center}
h1 span+span{padding-left:.5em}
.tagline{font-size:1.25rem}
.sec{padding:4.5rem 0}
.grid13,.foot{display:block}.foot>*+*{margin-top:2.5rem}
.steps{display:block;margin-top:3rem;background-image:linear-gradient(to right,#1b2030 1px,transparent 1px);background-size:100% 100%;background-repeat:no-repeat}
.step+.step{margin-top:1rem}
.step,.step-5{margin-left:calc((var(--c) - 1) * min(.45rem,1.8vw));grid-template-columns:min(3.5rem,14vw) minmax(0,1fr);gap:min(1rem,4vw);padding:1.25rem 0 1.25rem min(1rem,3vw)}
.sigil{width:100%;height:auto}
h3{font-size:1.5625rem}
.field button{flex:1 1 100%}
}
`;

export const cssV3Motion = `@media (prefers-reduced-motion:no-preference){
html{scroll-behavior:smooth}
a,.btn,button,input,.sigil,.sg-frame{transition:color .25s ease,background-color .25s ease,border-color .25s ease,stroke .4s ease}
.wh-sky{transform-box:fill-box;transform-origin:center;animation:sky 420s linear infinite}
.wh-core{transform-box:fill-box;transform-origin:center;animation:sky 300s linear infinite reverse}
.wh-light{animation:lamp-in 2.6s ease-out both,lamp 9s ease-in-out 2.6s infinite alternate}
@keyframes sky{to{transform:rotate(360deg)}}
@keyframes lamp-in{from{opacity:.15}to{opacity:1}}
@keyframes lamp{from{opacity:1}to{opacity:.72}}
}
`;

// ---------------------------------------------------------------- v4
export const cssV4 = `${base}
:root{--paper:#ebe4d3;--paper2:#e2d9c4;--ink:#1c1a16;--soft:#544f46;--red:#9e2419;--m:11rem;
--serif:"Iowan Old Style",Charter,"Bitstream Charter","Palatino Linotype",Palatino,Georgia,serif;
--mono:ui-monospace,"SF Mono","Cascadia Mono","JetBrains Mono",Menlo,Consolas,"Liberation Mono","Courier New",monospace}
body{font-family:var(--mono);font-size:.9375rem;line-height:1.65;background:var(--paper);color:var(--ink)}
.grain{mix-blend-mode:multiply}
a{color:var(--ink);text-underline-offset:.25em;text-decoration-thickness:1px}
a:hover{color:var(--red)}
a:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid var(--red);outline-offset:3px}
.skip{background:var(--ink);color:var(--paper)}
.sheet{position:relative;overflow:hidden}
.sheet::before{content:"";position:absolute;top:0;bottom:0;left:calc(max(2rem,(100% - 80rem)/2 + 2rem) + var(--m) - 1.25rem);width:4px;border-left:1px solid var(--red);border-right:1px solid var(--red);opacity:.5;pointer-events:none}
.wrap{max-width:80rem;margin:0 auto;padding:0 2rem;position:relative}
.caps,.brand,nav a,h2,.label,.status,.rule figcaption,.signup label,.btn,button,.legal{font-family:var(--mono);font-size:.75rem;letter-spacing:.14em;text-transform:uppercase;font-weight:400;line-height:1.5}
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem 2rem;padding-top:1.1rem;padding-bottom:1rem;border-bottom:2px solid var(--ink)}
.brand{display:flex;align-items:center;gap:.7rem;text-decoration:none}
.mark{width:1.75rem;height:1.75rem;color:var(--red)}.mk-dot{fill:currentColor;stroke:none}
nav ul{display:flex;flex-wrap:wrap;align-items:center;gap:.1rem 1.75rem}
nav a{display:inline-block;padding:.5rem 0}
nav a.nav-cta{color:var(--red);font-weight:700;text-decoration-thickness:2px}
nav a.nav-cta:hover{color:var(--ink)}
.hero{padding:4.5rem 0 4rem}
.hero-top{position:relative}
h1{font-family:var(--serif);font-style:italic;font-weight:400;font-size:min(clamp(3.4rem,12.2vw,11.25rem),17.5vw);line-height:.84;letter-spacing:-.035em;margin-bottom:2.5rem}
h1 span{display:block}
h1 span+span,.tagline,.hero-text>p,.tally-wrap{margin-left:var(--m)}
.tagline{font-size:1.0625rem;max-width:27rem;margin-bottom:2rem}
.btn,button{display:inline-block;background:var(--ink);color:var(--paper);padding:1.05rem 1.6rem;border:1.5px solid var(--ink);border-radius:0;text-decoration:none;cursor:pointer}
.btn:hover,button:hover{background:var(--red);border-color:var(--red);color:var(--paper)}
.btn:active,button:active{transform:translate(1px,1px)}
.stamp{position:absolute;right:1rem;top:-1.5rem;width:clamp(8rem,19vw,16.5rem);color:var(--red);transform:rotate(-11deg);opacity:.82;mix-blend-mode:multiply;pointer-events:none}
.wheel{display:block;width:100%;height:auto}
.stamp .wheel{stroke-width:1.8}
.wh-star,.wh-fill{fill:currentColor;stroke:none}.wh-ticks{opacity:.7}
.tally-wrap{margin-top:4rem;max-width:54rem;padding-top:1.25rem;border-top:1px solid var(--ink)}
.tally{display:block;width:100%;height:auto;color:var(--ink);overflow:visible}
.tl-num{font:8px var(--mono);letter-spacing:.08em;fill:var(--soft);stroke:none;text-transform:uppercase}
.tl-red{fill:var(--red)}.tl-base{stroke:var(--red)}
.tl-hit{fill:transparent;stroke:none}
.tl-ink{stroke:var(--red);stroke-width:1.7;fill:var(--paper)}
.tl-rn{font:italic 15px var(--serif);fill:var(--red);stroke:none}
.tl-ring:hover .tl-ink,.tl-ring:focus-visible .tl-ink{fill:var(--red)}
.tl-ring:hover .tl-rn,.tl-ring:focus-visible .tl-rn{fill:var(--paper)}
.tl-ring:focus-visible{outline:none}
.tl-ring:focus-visible .tl-hit{stroke:var(--ink);stroke-width:2}
.sec{padding:4.75rem 0;border-top:1px solid var(--ink)}
.row{display:grid;grid-template-columns:var(--m) minmax(0,1fr)}
h2{color:var(--red);padding:.45rem 2rem 0 0}
.lead{font-family:var(--serif);font-size:clamp(1.3125rem,2vw,1.6875rem);line-height:1.45;max-width:45rem}
.intro{max-width:34rem;color:var(--soft);padding-top:.3rem}
.ledger{margin-top:3rem;border-top:2px solid var(--ink)}
.line{display:grid;grid-template-columns:var(--m) minmax(0,1.05fr) minmax(0,1fr) 12rem 3.75rem;column-gap:0;align-items:center;padding:1.5rem 0;border-bottom:1px solid var(--ink)}
.line>*{padding-right:1.75rem}
.line:hover,.line:target{background:rgba(158,36,25,.07)}
.label{color:var(--soft)}
h3{font-family:var(--serif);font-style:italic;font-weight:400;font-size:clamp(1.75rem,2.7vw,2.375rem);line-height:1.04;letter-spacing:-.015em}
.teaser{font-size:.875rem;line-height:1.6}
.status{justify-self:start;padding:.3rem .55rem;margin-right:1rem;border:1.5px solid var(--red);color:var(--red);transform:rotate(-3deg);white-space:nowrap}
.line:nth-child(even) .status{transform:rotate(2deg)}
.status[data-status=soon]{border-style:dashed;border-color:var(--soft);color:var(--soft)}
.status[data-status=withheld]{background:var(--ink);border-color:var(--ink);color:var(--paper);transform:none}
.sigil{width:3.75rem;height:3.75rem;padding:0;color:var(--red)}
.sg-fill,.sg-dot{fill:currentColor;stroke:none}
.rule blockquote{font-family:var(--serif);font-style:italic;font-size:clamp(1.5rem,3vw,2.5rem);line-height:1.24;letter-spacing:-.01em;max-width:54rem}
.rule blockquote p::first-letter{color:var(--red)}
.rule figcaption{margin-top:1.75rem;color:var(--soft)}
.rule figcaption::before{content:"";display:inline-block;width:2.5rem;height:1px;background:var(--red);vertical-align:middle;margin-right:.9rem}
.ticket{max-width:42rem;padding:2rem 2.25rem 2.25rem;border:1.5px dashed var(--ink);background:var(--paper2)}
.signup{margin-top:1.75rem}
.signup label{display:block;color:var(--soft)}
.field{display:flex;flex-wrap:wrap;gap:1rem;align-items:flex-end}
input{font:inherit;font-size:1rem;color:var(--ink);background:transparent;border:0;border-bottom:1.5px solid var(--ink);border-radius:0;padding:.7rem 0;min-width:0;flex:1 1 13rem}
input:focus{border-bottom-color:var(--red)}
.site-footer{border-top:2px solid var(--ink);padding:3.5rem 0 3rem}
.foot{display:grid;grid-template-columns:var(--m) minmax(0,1.6fr) minmax(0,1fr);row-gap:2.5rem}
.foot>section:first-child{grid-column:2;padding-right:3rem}.foot>section+section{grid-column:3}
.site-footer h2{padding:0 0 .6rem}
.foot p{max-width:36rem}
.legal{grid-column:2/-1;color:var(--soft)}
@media (max-width:64rem){
:root{--m:7.5rem}
.line{grid-template-columns:var(--m) minmax(0,1fr) auto;row-gap:.6rem}
.line .label{grid-row:1/span 2;align-self:start;padding-top:.6rem}
.line h3{grid-column:2}.line .sigil{grid-column:3;grid-row:1/span 2;align-self:start}
.line .teaser{grid-column:2}.line .status{grid-column:2;grid-row:3;margin-top:.4rem}
}
@media (max-width:46rem){
:root{--m:0rem}
.sheet::before{left:.7rem}
.tl-num{display:none}
.wrap{padding:0 1.25rem 0 1.9rem}
nav ul{gap:0 1.1rem}
.hero{padding:2.75rem 0 3rem}
h1{line-height:.88;margin-bottom:1.75rem}
h1 span+span{margin-left:.6em}
.stamp{right:-1.25rem;top:-2.25rem;width:7.5rem}
.tally-wrap{margin-top:3rem}
.sec{padding:3.5rem 0}
.row{grid-template-columns:minmax(0,1fr)}
h2{padding:0 0 1.25rem}
.ledger{margin-top:2rem}
.line{grid-template-columns:minmax(0,1fr) auto;padding:1.4rem 0}
.line>*{padding-right:0}
.line .label{grid-column:1;grid-row:1;padding-top:0}
.line h3{grid-column:1;grid-row:2}
.line .sigil{grid-column:2;grid-row:1/span 2;width:3.25rem;height:3.25rem}
.line .teaser{grid-column:1/-1;grid-row:3}
.line .status{grid-column:1/-1;grid-row:4;white-space:normal}
.ticket{padding:1.5rem 1.25rem}
.field button{flex:1 1 100%}
.foot{grid-template-columns:1fr}
.foot>section:first-child,.foot>section+section,.legal{grid-column:1;padding-right:0}
}
@media (prefers-reduced-motion:no-preference){
html{scroll-behavior:smooth}
a,.btn,button,.line,.status,.tl-ink,.tl-rn{transition:color .15s ease,background-color .15s ease,border-color .15s ease,fill .15s ease,transform .2s cubic-bezier(.3,1.6,.5,1)}
.line:hover .status[data-status=open]{transform:rotate(-6deg) scale(1.06)}
.line:hover .status[data-status=soon]{transform:rotate(4deg) scale(1.04)}
}
`;
