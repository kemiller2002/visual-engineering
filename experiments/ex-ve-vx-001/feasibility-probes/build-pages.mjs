// Builds the original 30-section reveal test pages (four variants) from one
// pure template. Output is committed under pages/ so the runner and a human
// can open the exact stimuli. No third-party content or assets are used.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const SECTION_COUNT = 30;

const range = (n) => Array.from({ length: n }, (_, i) => i);

const paragraph = (i, j) =>
  `Section ${i + 1}, paragraph ${j + 1}. This is original placeholder prose written for a measurement page. ` +
  `It describes nothing in particular: a ledger of tides, a list of instruments, a note about weather on an invented coast. ` +
  `Its only job is to give the layout engine realistic text to shape and wrap.`;

const figure = (i) => {
  const hue = (i * 37) % 360;
  const bars = range(8)
    .map((k) => `<rect x="${10 + k * 36}" y="${150 - ((i + 3) * (k + 2) * 7) % 120}" width="24" height="${((i + 3) * (k + 2) * 7) % 120 + 10}" fill="hsl(${(hue + k * 12) % 360} 55% 45%)"/>`)
    .join("");
  return `<svg class="figure" viewBox="0 0 310 170" width="310" height="170" role="img" aria-label="Decorative bar figure ${i + 1}"><rect width="310" height="170" fill="hsl(${hue} 30% 94%)"/>${bars}</svg>`;
};

const section = (i) => `
<section class="band reveal" id="s${i + 1}" data-section="${i + 1}">
  <h2>Section ${i + 1}: an invented heading that is long enough to wrap</h2>
  <div class="cols">
    <div class="prose">${range(3).map((j) => `<p>${paragraph(i, j)}</p>`).join("")}</div>
    ${figure(i)}
  </div>
</section>`;

const baseCss = `
*,*::before,*::after{box-sizing:border-box}
html{font:16px/1.5 system-ui,sans-serif;color:#1b1b1f;background:#fbfaf7}
body{margin:0}
header{padding:64px 6vw 32px}
h1{font-size:3rem;line-height:1.05;margin:0 0 .5em}
.band{padding:56px 6vw;border-top:1px solid #d9d6cf;min-height:560px}
h2{font-size:1.75rem;line-height:1.2;margin:0 0 1em;max-width:28ch}
.cols{display:grid;grid-template-columns:minmax(0,1fr) 310px;gap:40px;align-items:start}
.prose{max-width:62ch}
.figure{display:block;max-width:100%;height:auto}
@media (max-width:700px){.cols{grid-template-columns:1fr}}
`;

// Variant CSS/JS. Every animated variant gates motion on
// prefers-reduced-motion: no-preference, and never hides content unless the
// mechanism that reveals it is known to be available.
const variants = {
  none: { css: "", js: "" },
  sda: {
    css: `
@keyframes reveal{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:no-preference){
  @supports (animation-timeline:view()){
    .reveal{animation:reveal linear both;animation-timeline:view();animation-range:entry 0% entry 60%}
  }
}`,
    js: ""
  },
  io: {
    css: `
@media (prefers-reduced-motion:no-preference){
  .js .reveal{opacity:0;transform:translateY(24px);transition:opacity 400ms ease-out,transform 400ms ease-out}
  .js .reveal.is-visible{opacity:1;transform:none}
}`,
    js: `
document.documentElement.classList.add("js");
const observer = new IntersectionObserver((entries) => entries
  .filter((entry) => entry.isIntersecting)
  .forEach((entry) => { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }),
  { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));`
  },
  // Deliberately naive comparison: scroll listener that reads layout for every
  // section on every scroll event and writes inline style (scrubbed reveal).
  scrolljs: {
    css: "",
    js: `
if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const nodes = [...document.querySelectorAll(".reveal")];
  const update = () => nodes.forEach((node) => {
    const rect = node.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (innerHeight - rect.top) / (rect.height * 0.6)));
    node.style.opacity = String(progress);
    node.style.transform = "translateY(" + (24 * (1 - progress)) + "px)";
  });
  addEventListener("scroll", update, { passive: true });
  update();
}`
  }
};

export const buildPage = (name) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Reveal cost probe: ${name}</title>
<style>${baseCss}${variants[name].css}</style>
</head>
<body>
<header><h1>Reveal cost probe (${name})</h1><p>Original measurement page: ${SECTION_COUNT} sections, identical content across variants.</p></header>
<main>${range(SECTION_COUNT).map(section).join("")}</main>
<footer class="band"><p>End of page.</p></footer>
${variants[name].js ? `<script>${variants[name].js}</script>` : ""}
</body>
</html>
`;

export const variantNames = Object.keys(variants);

const isMain = process.argv[1] === fileURLToPath(import.meta.url);
if (isMain) {
  const out = join(dirname(fileURLToPath(import.meta.url)), "pages");
  variantNames.forEach((name) => writeFileSync(join(out, `reveal-${name}.html`), buildPage(name)));
  process.stdout.write(`wrote ${variantNames.length} pages to ${out}\n`);
}
