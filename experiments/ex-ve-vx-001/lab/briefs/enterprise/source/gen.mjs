import { writeFileSync, mkdirSync } from 'node:fs';
import { T, contentJson } from './content.mjs';
import { convBody, v1Css, convLayoutCss, v2SkinCss } from './conv.mjs';
import { ledgerBody, v3TokensCss, erosionCss, ledgerLayoutCss, v3ConvSkinCss } from './ledger.mjs';
import { strataBody, v4Css } from './strata.mjs';
import { erosion } from './content.mjs';
import { meta } from './meta.mjs';

const OUT = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const page = (css, body) => `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T.title}</title>
<meta name="description" content="${T.lede}">
<style>${css}</style>
</head>
<body>
${body}
</body>
</html>
`;
const variants = {
  'v1-baseline': page(v1Css, convBody()),
  'v2-refined': page(convLayoutCss + v2SkinCss, convBody()),
  'v3-concept-a': page(ledgerLayoutCss + v3TokensCss + erosionCss, ledgerBody({ signature: true })),
  'v4-concept-b': page(v4Css, strataBody()),
  'v5-ablation-signature': page(ledgerLayoutCss + v3TokensCss, ledgerBody({ signature: false })),
  'v5-ablation-composition': page(convLayoutCss + v3TokensCss + v3ConvSkinCss + erosionCss, convBody({ signature: erosion })),
};
writeFileSync(`${OUT}/content.json`, JSON.stringify(contentJson, null, 2) + '\n');
Object.entries(variants).forEach(([name, html]) => {
  mkdirSync(`${OUT}/variants/${name}`, { recursive: true });
  writeFileSync(`${OUT}/variants/${name}/index.html`, html);
  writeFileSync(`${OUT}/variants/${name}/variant.json`, JSON.stringify(meta[name], null, 2) + '\n');
});
console.log(Object.entries(variants).map(([n, h]) => `${n} ${h.length}`).join('\n'));
