// Lists every em dash (—) and spaced en dash (" – ") in a STRING, template or JSX text (never a comment),
// in markdown prose outside code fences, and in CSS `content:` values.
// usage: node scripts/agent-tools/dash-scan.cjs <repo-root> <out.json> [comma-separated path prefixes]
// With prefixes it prints file:line [count] text for those files; without, per-file totals.
const ts = require(process.argv[2] + '/node_modules/typescript');
const fs = require('fs'), path = require('path');
const ROOT = process.argv[2];
const out = [];
function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); const s = fs.statSync(p); if (s.isDirectory()) walk(p); else if (/\.(tsx?|mdx?|css)$/.test(f)) scan(p); } }
const EM = /—/g, EN_SENT = / – /g;
function count(t) { return (t.match(EM) || []).length + (t.match(EN_SENT) || []).length; }
function scan(p) {
  const rel = path.relative(ROOT, p), src = fs.readFileSync(p, 'utf8');
  if (/\.(md|mdx)$/.test(p)) {
    let fence = false; src.split('\n').forEach((l, i) => { if (/^```/.test(l)) fence = !fence; if (!fence && count(l)) out.push({ file: rel, line: i + 1, kind: 'md', n: count(l), text: l.trim().slice(0, 240) }); }); return;
  }
  if (/\.css$/.test(p)) {
    src.split('\n').forEach((l, i) => { if (/content\s*:/.test(l) && count(l)) out.push({ file: rel, line: i + 1, kind: 'css-content', n: count(l), text: l.trim() }); }); return;
  }
  const sf = ts.createSourceFile(p, src, ts.ScriptTarget.Latest, true, p.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  (function visit(n) {
    let t = null;
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) t = n.text;
    else if (ts.isTemplateHead(n) || ts.isTemplateMiddle(n) || ts.isTemplateTail(n)) t = n.text;
    else if (ts.isJsxText(n)) t = n.text;
    if (t) t = t.replace(/\/\*[\s\S]*?\*\//g, ''); // CSS comments inside a style string are never shown
    if (t && count(t)) { const { line } = sf.getLineAndCharacterOfPosition(n.getStart()); out.push({ file: rel, line: line + 1, kind: ts.SyntaxKind[n.kind], n: count(t), text: t.replace(/\s+/g, ' ').trim().slice(0, 240) }); }
    ts.forEachChild(n, visit);
  })(sf);
}
walk(path.join(ROOT, 'src'));
const only = process.argv[4] ? process.argv[4].split(',') : null;
if (only) { const sel = out.filter(o => only.some(pre => o.file.startsWith(pre))); sel.forEach(o => console.log(`${o.file}:${o.line} [${o.n}] ${o.text}`)); console.log(`-- ${sel.reduce((a, o) => a + o.n, 0)} dashes in ${sel.length} strings`); process.exit(0); }
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
const byFile = {}; out.forEach(o => byFile[o.file] = (byFile[o.file] || 0) + o.n);
console.log('occurrences in copy:', out.reduce((a, o) => a + o.n, 0), 'in', out.length, 'strings,', Object.keys(byFile).length, 'files');
Object.entries(byFile).sort((a, b) => b[1] - a[1]).forEach(([f, n]) => console.log(String(n).padStart(4), f));
