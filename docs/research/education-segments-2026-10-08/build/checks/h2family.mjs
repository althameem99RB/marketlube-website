// The spec's h2-family check (spec §4.7 item 4), ported verbatim: the normaliser below is the spec's own code.
// Usage: node h2family.mjs <blogDir> <extra.json>   extra.json: [{ "name": "...", "h2s": ["..."] }, ...]
// Family: every post in blogDir whose front matter `industries` includes "education", plus the extra pages/posts.
import fs from "node:fs";
import path from "node:path";
const [, , blogDir, extraFile] = process.argv;
const H2_BUYER = /\b(study abroad|overseas education|educational institutions?|education(?:al)?|institutions?|institutes?|consultanc(?:y|ies)|consultants?|pre-?schools?|play ?schools?|schools?|colleges?|universit(?:y|ies)|higher education|higher ed|coaching(?: centres?| institutes?| classes)?|tuition(?: centres?)?|training institutes?|academ(?:y|ies)|edtech|nursing|paramedical|kerala|admissions?|students?|learners?|parents?|famil(?:y|ies)|programmes?|courses?|batch(?:es)?)\b/g;
const H2_STOP = new Set("a an the and or of for to in on at by with your you do does did is are be can should what which how why when where who whom whose it its this that these those than from into before after not no our we us their they them i my me as so if then each every one more most much many just about over under there here".split(" "));
const H2_TEMPLATE = /^(faq|frequently asked questions|changelog|sources|what to do next)$/i;
const stem = (t) => (t.length > 4 && t.endsWith("ies") ? t.slice(0, -3) + "y" : t.length > 4 && /[sxz]es$/.test(t) ? t.slice(0, -2) : t.length > 3 && t.endsWith("s") && !t.endsWith("ss") ? t.slice(0, -1) : t);
const h2Tokens = (h) =>
  new Set(h.toLowerCase().replace(/’/g, "'").replace(/'s\b/g, "").replace(H2_BUYER, " ").replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((t) => t && !H2_STOP.has(t)).map(stem));
const jac = (a, b) => { const i = [...a].filter((x) => b.has(x)).length; const u = new Set([...a, ...b]).size; return u ? i / u : 0; };
const fam = [];
for (const f of fs.readdirSync(blogDir).filter((f) => f.endsWith(".md"))) {
  const src = fs.readFileSync(path.join(blogDir, f), "utf8");
  const fm = src.split("---")[1] || "";
  if (!/^industries:.*"education"/m.test(fm)) continue;
  const h2s = [...src.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim()).filter((h) => !H2_TEMPLATE.test(h));
  fam.push({ name: f.replace(/\.md$/, ""), h2s });
}
if (extraFile) for (const e of JSON.parse(fs.readFileSync(extraFile, "utf8"))) {
  const i = fam.findIndex((x) => x.name === e.name);
  const entry = { name: e.name, h2s: e.h2s.filter((h) => !H2_TEMPLATE.test(h)) };
  if (i >= 0) fam[i] = entry; else fam.push(entry);
}
let worst = 0; const report = [];
for (let i = 0; i < fam.length; i++) for (let j = i + 1; j < fam.length; j++) {
  const A = fam[i], B = fam[j];
  const ta = A.h2s.map(h2Tokens), tb = B.h2s.map(h2Tokens);
  const matchA = new Set(), matchB = new Set(), pairs = [];
  ta.forEach((x, a) => tb.forEach((y, b) => { const s = jac(x, y); if (s >= 0.6) { matchA.add(a); matchB.add(b); pairs.push([A.h2s[a], B.h2s[b], s.toFixed(2)]); } }));
  const shared = Math.min(matchA.size, matchB.size);
  worst = Math.max(worst, shared);
  if (shared >= 1) report.push({ a: A.name, b: B.name, shared, pairs });
}
report.sort((x, y) => y.shared - x.shared);
console.log(JSON.stringify({ members: fam.length, worst, flagged: report.filter((r) => r.shared >= 2), ones: report.filter((r) => r.shared === 1) }, null, 1));
