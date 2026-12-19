// Fill a role prompt: strip the leading lead-only HTML comment and replace
// {{PLACEHOLDER}} tokens. Usage:
//   node fill-prompt.mjs <prompt.md> <out.md> KEY=VALUE [KEY=VALUE...]
import { readFileSync, writeFileSync } from "node:fs";

export const stripLeadComment = (text) => text.replace(/^\s*<!--[\s\S]*?-->\s*/, "");

export const fill = (text, values) =>
  Object.entries(values).reduce((filled, [key, value]) => filled.split(`{{${key}}}`).join(value), stripLeadComment(text));

export const unfilled = (text) => [...new Set(text.match(/\{\{[A-Z_]+\}\}/g) ?? [])];

const [, , source, target, ...pairs] = process.argv;
if (source && target) {
  const values = Object.fromEntries(pairs.map((pair) => [pair.slice(0, pair.indexOf("=")), pair.slice(pair.indexOf("=") + 1)]));
  const output = fill(readFileSync(source, "utf8"), values);
  writeFileSync(target, output);
  const remaining = unfilled(output);
  process.stdout.write(remaining.length ? `UNFILLED ${remaining.join(" ")}\n` : `ok ${target}\n`);
}
