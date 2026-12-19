export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const FONTS = Object.freeze({
  sans: `system-ui, -apple-system, "Segoe UI", Inter, Roboto, "Helvetica Neue", Arial, sans-serif`,
  serif: `"Iowan Old Style", Charter, "Bitstream Charter", "Palatino Linotype", Palatino, Georgia, serif`,
  mono: `ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, "Liberation Mono", monospace`,
});
export const page = ({ lang, title, css, body }) => `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>
${css.trim()}
</style>
</head>
<body>
${body.trim()}
</body>
</html>
`;
export const navList = (c) => `<ul>${c.nav.map((n) => `<li><a href="#${n.anchor_id}">${esc(n.label)}</a></li>`).join('')}</ul>`;
export const paras = (list, firstClass) => list.map((t, i) => `<p${i === 0 && firstClass ? ` class="${firstClass}"` : ''}>${esc(t)}</p>`).join('\n');
