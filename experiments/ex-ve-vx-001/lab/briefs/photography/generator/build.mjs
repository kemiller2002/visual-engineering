// Edge of the generator: the only module with side effects (file writes).
// Usage: node build.mjs   (writes ../content.json and ../variants/*/index.html)
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTENT, contentJson } from './content.mjs';
import { v1, v2 } from './conventional.mjs';
import { level } from './level.mjs';
import { exposure } from './exposure.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const variants = {
  'v1-baseline': v1(CONTENT),
  'v2-refined': v2(CONTENT),
  'v3-concept-a': level(CONTENT, { signature: true, type: 'concept' }),
  'v4-concept-b': exposure(CONTENT),
  'v5-ablation-signature': level(CONTENT, { signature: false, type: 'concept' }),
  'v5-ablation-typography': level(CONTENT, { signature: true, type: 'conventional' }),
};
writeFileSync(join(root, 'content.json'), JSON.stringify(contentJson(CONTENT), null, 2) + '\n');
Object.entries(variants).forEach(([name, html]) => {
  mkdirSync(join(root, 'variants', name), { recursive: true });
  writeFileSync(join(root, 'variants', name, 'index.html'), html);
  console.log(name, html.length);
});
