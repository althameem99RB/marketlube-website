#!/usr/bin/env node
/**
 * Dash guard: runs before `next build` (package.json "build"), so copy with
 * an em dash never ships (BUILD-GUIDE, Art direction v3: the founder, 30 Sep
 * 2026, "they give ai vibes").
 *
 *   node scripts/check-dashes.mjs [path-prefix...]    (npm run check:dashes)
 *
 * It fails, with a file:line list, on an em dash (U+2014) or a spaced en dash
 * (" – ", U+2013 with whitespace on both sides) anywhere a visitor can read:
 *   · string literals, template text and JSX text in src/**\/*.ts(x)
 *     (entities such as &mdash; count; so do — escapes, via the parser)
 *   · markdown prose in src/**\/*.md(x): front matter and body, outside ``` fences
 *   · `content:` values in src/**\/*.css
 * It ignores code comments (the parser never reports them), CSS comments
 * inside style strings, arguments to console.*, regex literals and
 * everything under src/app/dev/ (404 in production). Unspaced en dashes in
 * ranges ("140–160", "Mon–Sat") and hyphens are fine.
 *
 * The built HTML gets the same check in scripts/seo-lint.mjs.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ts = createRequire(import.meta.url)("typescript");
const SRC = path.join(ROOT, "src");
const SKIP = [path.join(SRC, "app", "dev") + path.sep];
const only = process.argv.slice(2).map((p) => path.resolve(ROOT, p));

const EM = /—/g;
const EN_SPACED = /\s–(?=\s)/g;
const ENTITIES = { "&mdash;": "—", "&#8212;": "—", "&#x2014;": "—", "&ndash;": "–", "&#8211;": "–", "&#x2013;": "–" };
const decode = (s) => s.replace(/&(?:mdash|ndash|#8212|#8211|#x2014|#x2013);/gi, (m) => ENTITIES[m.toLowerCase()] ?? m);
const count = (t) => (t.match(EM) || []).length + (t.match(EN_SPACED) || []).length;
const show = (t) => t.replace(/\s+/g, " ").trim().slice(0, 160);

const hits = [];
const hit = (file, line, text, n) => hits.push({ file: path.relative(ROOT, file), line, n, text: show(text) });

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (SKIP.some((s) => (p + path.sep).startsWith(s))) continue;
    if (e.isDirectory()) walk(p, out);
    else if (/\.(tsx?|mdx?|css)$/.test(e.name)) out.push(p);
  }
  return out;
}

/**
 * JSX text as React renders it: each line trimmed where it meets a line
 * break, blank lines dropped, the rest joined with one space. So a bullet
 * glyph alone on its line (`<span>\n  –\n</span>`) is not a spaced en dash,
 * while "9:30 am –" followed by "6:30 pm" on the next line is.
 */
function jsxText(raw) {
  const lines = raw.split(/\r\n|\n|\r/);
  let last = 0;
  lines.forEach((l, i) => {
    if (/[^ \t]/.test(l)) last = i;
  });
  let out = "";
  lines.forEach((line, i) => {
    let t = line.replace(/\t/g, " ");
    if (i !== 0) t = t.replace(/^ +/, "");
    if (i !== lines.length - 1) t = t.replace(/ +$/, "");
    if (t) out += i !== last ? `${t} ` : t;
  });
  return out;
}

/** `console.log(...)` and friends: developer output, never copy */
function isConsoleArg(node) {
  for (let n = node.parent; n; n = n.parent) {
    if (ts.isCallExpression(n)) {
      const callee = n.expression;
      if (ts.isPropertyAccessExpression(callee) && ts.isIdentifier(callee.expression) && callee.expression.text === "console") return true;
    }
    if (ts.isFunctionLike(n) || ts.isSourceFile(n)) return false;
  }
  return false;
}

function checkCode(file, text) {
  const kind = file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, kind);
  const visit = (node) => {
    let t;
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) t = node.text;
    else if (ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) t = node.text;
    else if (ts.isJsxText(node)) t = jsxText(node.text);
    if (t) {
      // CSS comments inside a style string are never shown
      const copy = decode(t.replace(/\/\*[\s\S]*?\*\//g, ""));
      const n = count(copy);
      if (n && !isConsoleArg(node)) hit(file, sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1, copy, n);
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
}

function checkMarkdown(file, text) {
  let fence = false;
  text.split("\n").forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) {
      fence = !fence;
      return;
    }
    if (fence) return;
    // a line break after a trailing dash renders as a space
    const copy = decode(`${line}\n`);
    const n = count(copy);
    if (n) hit(file, i + 1, copy, n);
  });
}

function checkCss(file, text) {
  const lines = text.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " ")).split("\n");
  lines.forEach((line, i) => {
    if (!/\bcontent\s*:/.test(line)) return;
    const n = count(line.replace(/\\2014/gi, "—"));
    if (n) hit(file, i + 1, line, n);
  });
}

const files = walk(SRC).filter((f) => !only.length || only.some((o) => f.startsWith(o)));
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  if (!text.includes("—") && !text.includes("–") && !/&(mdash|ndash|#8212|#8211|#x2014|#x2013);|\\u201[34]|\\2014/i.test(text)) continue;
  if (/\.mdx?$/.test(file)) checkMarkdown(file, text);
  else if (file.endsWith(".css")) checkCss(file, text);
  else checkCode(file, text);
}

if (!hits.length) {
  console.log(`check-dashes: ${files.length} files, no em dash or spaced en dash in copy`);
  process.exit(0);
}
const total = hits.reduce((a, h) => a + h.n, 0);
console.error(`\n✗ dashes (${total} in ${hits.length} strings)`);
for (const h of hits) console.error(`  ${h.file}:${h.line}  ${h.text}`);
console.error(
  `\ncheck-dashes: ${total} em dash(es) or spaced en dash(es) in copy. Rewrite each sentence by hand ` +
    `(a full stop, a comma, a colon before a list, "and"/"so"/"because", or " · " in labels), never a find-and-replace ` +
    `(BUILD-GUIDE, Art direction v3). Unspaced ranges such as "4–6 weeks" are fine.`,
);
process.exit(1);
