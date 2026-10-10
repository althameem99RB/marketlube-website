// Read-only: runs push 25's own IT lint functions (it-25 worktree) over a snapshot build's prerendered HTML.
// Usage: node facts.mjs <path-to-.next> [extra-page.txt ...]
// An extra page is a plain-text draft (blocks separated by blank lines), added as a sibling named by its file name.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const WT = "/Users/althameem/Marketlube website/.claude/worktrees/it-25";
const IT = await import(pathToFileURL(path.join(WT, "scripts/lib/it-lint.mjs")).href);
const BL = await import(pathToFileURL(path.join(WT, "scripts/lib/buyer-lint.mjs")).href);

const nextDir = process.argv[2];
const extras = process.argv.slice(3);
const htmlFor = (p) => {
  const f = path.join(nextDir, "server/app", p === "/" ? "index.html" : `${p.replace(/^\//, "")}.html`);
  return fs.existsSync(f) ? fs.readFileSync(f, "utf8") : null;
};

const pages = [];
for (const p of IT.IT_PAGES) {
  const html = htmlFor(p);
  if (!html) {
    console.log(`missing: ${p}`);
    continue;
  }
  pages.push({ path: p, blocks: IT.mainBlocks(html), text: BL.visibleMainText(html) });
}
// REMOVE="/services/ai-automation=regex": drop that page's blocks matching the regex (a hand-over simulation)
for (const spec of (process.env.REMOVE ?? "").split(";;").filter(Boolean)) {
  const i = spec.indexOf("=");
  const target = spec.slice(0, i);
  const re = new RegExp(spec.slice(i + 1), "i");
  const pg = pages.find((x) => x.path === target);
  const before = pg.blocks.length;
  pg.blocks = pg.blocks.filter((b) => !re.test(b));
  pg.text = pg.blocks.join(" ");
  console.log(`removed ${before - pg.blocks.length} blocks from ${target}`);
}
// APPEND="/services/ai-automation=file.txt": add a draft's blocks to an existing sibling instead of a new page
for (const spec of (process.env.APPEND ?? "").split(",").filter(Boolean)) {
  const [target, file] = spec.split("=");
  const pg = pages.find((x) => x.path === target);
  const raw = fs.readFileSync(file, "utf8");
  const blocks = raw.split(/\n\s*\n/).map((b) => b.replace(/\s+/g, " ").trim()).filter(Boolean);
  pg.blocks = [...pg.blocks, ...blocks];
  pg.text = `${pg.text} ${blocks.join(" ")}`;
  pg.path = `${pg.path}+${path.basename(file)}`;
}
for (const f of extras) {
  const raw = fs.readFileSync(f, "utf8");
  const blocks = raw
    .split(/\n\s*\n/)
    .map((b) => b.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  pages.push({ path: `draft:${path.basename(f)}`, blocks, text: blocks.join(" ") });
}

const uf = IT.uniqueFacts(pages);
const only = process.env.SHOW ? process.env.SHOW.split(",") : null;
console.log("== unique facts (min", IT.UNIQUE_MIN, ")");
for (const r of uf) {
  const show = !only || only.some((o) => r.path.includes(o));
  console.log(`${r.path}: ${r.unique.length} of ${r.total}${show ? `\n   ${r.unique.join(" | ")}` : ""}`);
}
const ov = IT.siblingOverlap(pages.map((p) => ({ path: p.path, text: p.text })));
console.log("== overlap, worst 8 pairs (max", 100 * IT.OVERLAP_MAX, "%)");
for (const r of ov.slice(0, 8)) console.log(`${r.a} ~ ${r.b}: ${r.shared}/${r.of} = ${(100 * r.share).toFixed(1)}%  e.g. ${r.sample.join(" || ")}`);
if (extras.length) {
  console.log("== overlap of each draft with every sibling");
  for (const r of ov.filter((x) => x.a.startsWith("draft:") || x.b.startsWith("draft:")))
    console.log(`${r.a} ~ ${r.b}: ${r.shared}/${r.of} = ${(100 * r.share).toFixed(1)}%${r.shared ? `  e.g. ${r.sample.join(" || ")}` : ""}`);
}
// word counts of each page's visible main text
console.log("== words in visible main text");
for (const p of pages) console.log(`${p.path}: ${p.text.split(/\s+/).filter(Boolean).length}`);
