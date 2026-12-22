// Generator for the six "occult" lab variants. Functional style: pure
// template functions; file writes isolated in the final block.
// Run: node src/build.mjs   (from briefs/occult/)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { sigil, orderMark, wheel, count, tally, grain } from "./assets.mjs";
import { cssV1, cssV2, cssV3, cssV3Motion, cssV4 } from "./styles.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const C = JSON.parse(readFileSync(join(root, "content.json"), "utf8"));
const t = C.copy;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const WHEEL_LABEL = "Diagram of the almanac: a wheel of thirteen months, twelve marked with signs and the thirteenth left open";

const doc = (css, body) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(C.title)}</title>
<meta name="description" content="${esc(t.tagline)}">
<style>${css}</style>
</head>
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
${body}
</body>
</html>
`;

const navLinks = () => C.nav.map((n) => `<li><a href="#${n.anchor_id}">${esc(n.label)}</a></li>`).join("");
const header = (ctaClass = "btn btn-small") => `<header class="site-header"><div class="wrap bar">
<a class="brand" href="#top">${orderMark()}<span>${esc(C.title)}</span></a>
<nav aria-label="Primary"><ul>${navLinks()}<li><a class="${ctaClass}" href="#${C.cta.anchor_id}">${esc(C.cta.label)}</a></li></ul></nav>
</div></header>`;
const form = () => `<form class="signup" action="#begin" method="get">
<label for="email">${esc(t.email_label)}</label>
<div class="field"><input id="email" name="email" type="email" autocomplete="email" required>
<button type="submit">${esc(t.submit)}</button></div>
</form>`;
const card = (it, i) => `<li class="card" id="${it.id}">${sigil(i)}
<p class="label">${esc(it.label)}</p>
<h3>${esc(it.title)}</h3>
<p class="teaser">${esc(it.teaser)}</p>
<p class="status" data-status="${i < 2 ? "open" : i < 4 ? "soon" : "withheld"}">${esc(it.status)}</p></li>`;
const footer = () => `<footer class="site-footer"><div class="wrap foot">
<section id="collective" aria-labelledby="collective-h"><h2 id="collective-h">${esc(t.collective_heading)}</h2><p>${esc(t.collective)}</p></section>
<section aria-labelledby="contact-h"><h2 id="contact-h">${esc(t.contact_heading)}</h2><p><a href="mailto:${t.contact_email}">${esc(t.contact_email)}</a></p></section>
<p class="legal">${esc(t.footer)}</p>
</div></footer>`;

// ---- v1 / v2: conventional structure -------------------------------------
const conventional = (css) =>
  doc(
    css,
    `<div id="top">${header()}
<main id="main">
<section class="hero"><div class="wrap hero-in">
<div class="hero-text"><h1>${esc(C.title)}</h1>
<p class="tagline">${esc(t.tagline)}</p>
<p><a class="btn" data-cta="primary" href="#${C.cta.anchor_id}">${esc(C.cta.label)}</a></p></div>
<div class="hero-art">${wheel({ label: WHEEL_LABEL })}</div>
</div></section>
<section id="premise" class="sec" aria-labelledby="premise-h"><div class="wrap narrow"><h2 id="premise-h">${esc(t.premise_heading)}</h2><p class="lead">${esc(t.premise)}</p></div></section>
<section id="artefacts" class="sec" aria-labelledby="artefacts-h"><div class="wrap"><h2 id="artefacts-h">${esc(t.artefacts_heading)}</h2><p class="intro">${esc(t.artefacts_intro)}</p>
<ol class="cards">${C.items.map(card).join("\n")}</ol></div></section>
<section id="lore" class="sec" aria-labelledby="lore-h"><div class="wrap narrow"><h2 id="lore-h">${esc(t.lore_heading)}</h2>
<figure class="rule"><blockquote><p>${esc(t.lore)}</p></blockquote><figcaption>${esc(t.lore_source)}</figcaption></figure></div></section>
<section id="begin" class="sec" aria-labelledby="begin-h"><div class="wrap narrow"><div class="cta-box"><h2 id="begin-h">${esc(t.begin_heading)}</h2><p>${esc(t.begin)}</p>${form()}</div></div></section>
</main>
${footer()}</div>`
  );

// ---- v3: "twelve places filled, one left lit" ----------------------------
// flags: signature (hero wheel + lamp beam), motion
const v3 = ({ signature = true, motion = true } = {}) =>
  doc(
    cssV3 + (motion ? cssV3Motion : ""),
    `<div id="top">${grain("gr", "0.8", "0.09")}${header("nav-cta")}
<main id="main">
<section class="hero${signature ? "" : " hero-plain"}">
${signature ? `<div class="hero-art">${wheel({ beam: true, label: WHEEL_LABEL + "; lamplight leaves through the opening" })}</div>` : ""}
<div class="wrap hero-in"><div class="hero-text">
<h1><span>The Hollow</span> <span>Almanac</span></h1>
<p class="tagline">${esc(t.tagline)}</p>
<p><a class="btn" data-cta="primary" href="#${C.cta.anchor_id}">${esc(C.cta.label)}</a></p>
</div></div></section>
<section id="premise" class="sec premise" aria-labelledby="premise-h"><div class="wrap grid13">
<div class="sec-head"><h2 id="premise-h">${esc(t.premise_heading)}</h2>${count(12)}</div>
<p class="lead">${esc(t.premise)}</p></div></section>
<section id="artefacts" class="sec artefacts" aria-labelledby="artefacts-h"><div class="wrap">
<div class="grid13 art-head"><div class="sec-head"><h2 id="artefacts-h">${esc(t.artefacts_heading)}</h2>${count(4)}</div>
<p class="intro">${esc(t.artefacts_intro)}</p></div>
<ol class="steps">${C.items
      .map(
        (it, i) => `<li class="step step-${i + 1}" id="${it.id}">${sigil(i)}<div>
<p class="label">${esc(it.label)}</p><h3>${esc(it.title)}</h3>
<p class="teaser">${esc(it.teaser)}</p>
<p class="status" data-status="${i < 2 ? "open" : i < 4 ? "soon" : "withheld"}">${esc(it.status)}</p></div></li>`
      )
      .join("\n")}</ol></div></section>
<section id="lore" class="sec lore" aria-labelledby="lore-h"><div class="wrap grid13">
<div class="sec-head"><h2 id="lore-h">${esc(t.lore_heading)}</h2>${count(8)}</div>
<figure class="rule"><blockquote><p>${esc(t.lore)}</p></blockquote><figcaption>${esc(t.lore_source)}</figcaption></figure></div></section>
<section id="begin" class="sec begin" aria-labelledby="begin-h"><div class="wrap grid13">
<div class="sec-head"><h2 id="begin-h">${esc(t.begin_heading)}</h2>${count(0)}</div>
<div class="begin-body"><p>${esc(t.begin)}</p>${form()}</div></div></section>
</main>
${footer()}</div>`
  );

// ---- v4: "a page from the accession ledger" ------------------------------
const v4 = () =>
  doc(
    cssV4,
    `<div id="top" class="sheet">${grain("gr", "0.75", "0.1")}${header("nav-cta")}
<main id="main">
<section class="hero"><div class="wrap">
<div class="hero-top"><div class="hero-text">
<h1><span>The Hollow</span> <span>Almanac</span></h1>
<p class="tagline">${esc(t.tagline)}</p>
<p><a class="btn" data-cta="primary" href="#${C.cta.anchor_id}">${esc(C.cta.label)}</a></p></div>
<div class="stamp" aria-hidden="true">${wheel()}</div></div>
<div class="tally-wrap">${tally(C.items)}</div>
</div></section>
<section id="premise" class="sec entry" aria-labelledby="premise-h"><div class="wrap row">
<h2 id="premise-h">${esc(t.premise_heading)}</h2><p class="lead">${esc(t.premise)}</p></div></section>
<section id="artefacts" class="sec" aria-labelledby="artefacts-h"><div class="wrap">
<div class="row"><h2 id="artefacts-h">${esc(t.artefacts_heading)}</h2><p class="intro">${esc(t.artefacts_intro)}</p></div>
<ol class="ledger">${C.items
      .map(
        (it, i) => `<li class="line" id="${it.id}">
<p class="label">${esc(it.label)}</p>
<h3>${esc(it.title)}</h3>
<p class="teaser">${esc(it.teaser)}</p>
<p class="status" data-status="${i < 2 ? "open" : i < 4 ? "soon" : "withheld"}">${esc(it.status)}</p>
${sigil(i)}</li>`
      )
      .join("\n")}</ol></div></section>
<section id="lore" class="sec" aria-labelledby="lore-h"><div class="wrap row">
<h2 id="lore-h">${esc(t.lore_heading)}</h2>
<figure class="rule"><blockquote><p>${esc(t.lore)}</p></blockquote><figcaption>${esc(t.lore_source)}</figcaption></figure></div></section>
<section id="begin" class="sec" aria-labelledby="begin-h"><div class="wrap row">
<h2 id="begin-h">${esc(t.begin_heading)}</h2>
<div class="ticket"><p>${esc(t.begin)}</p>${form()}</div></div></section>
</main>
${footer()}</div>`
  );

const variants = {
  "v1-baseline": conventional(cssV1),
  "v2-refined": conventional(cssV2),
  "v3-concept-a": v3(),
  "v4-concept-b": v4(),
  "v5-ablation-signature": v3({ signature: false }),
  "v5-ablation-motion-or-composition": v3({ motion: false }),
};

Object.entries(variants).map(([name, html]) => {
  const dir = join(root, "variants", name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
  return name;
});
