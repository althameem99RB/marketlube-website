/**
 * The re-audit's verdict (plan 2.8 #5): every placement findings.mjs still lists against the 7 Oct 2026
 * baseline (findings-2026-10-07.json), for the pages this run measured. It passes when no placement of the
 * baseline's classes (crops.md 4.1 to 4.9) remains on them.
 *   node scripts/agent-tools/crop-audit/compare.mjs [--pages work-all] [--json out.json]
 * Reads the run's findings.json and data/ (config.mjs DIR); exit 1 while any placement remains.
 */
import fs from "node:fs";
import path from "node:path";
import { DIR, TOOL } from "./config.mjs";

const argv = process.argv.slice(2);
const arg = (k, d) => {
  const i = argv.indexOf("--" + k);
  return i >= 0 ? argv[i + 1] : d;
};
const baseline = JSON.parse(fs.readFileSync(path.join(TOOL, "findings-2026-10-07.json"), "utf8"));
const now = JSON.parse(fs.readFileSync(path.join(DIR, "findings.json"), "utf8"));
const measured = new Map(); // page → widths
for (const f of fs.readdirSync(path.join(DIR, "data")).filter((x) => x.endsWith(".json"))) {
  const m = /^(?:relays__)?(local|prod)__(.+)__(\d+)\.json$/.exec(f);
  if (!m || m[1] !== "local") continue;
  if (!measured.has(m[2])) measured.set(m[2], new Set());
  measured.get(m[2]).add(Number(m[3]));
}
const only = arg("pages");
const inScope = (page) => measured.has(page) && (!only || (only === "work-all" ? page.startsWith("work") : only.split(",").includes(page)));
const key = (r) => `${r.surface}|${r.page}|${r.piece}`;
const before = baseline.filter((r) => inScope(r.page));
const after = now.filter((r) => inScope(r.page));
const still = new Set(after.map(key));
const fixed = before.filter((r) => !still.has(key(r)));
const left = after.map((r) => ({ ...r, isNew: !before.some((b) => key(b) === key(r)) }));
const by = (list) => list.reduce((o, r) => ((o[r.kind] = (o[r.kind] || 0) + 1), o), {});
console.log(`pages measured: ${[...measured.keys()].filter(inScope).length} (${[...new Set([...measured.values()].flatMap((w) => [...w]))].sort((a, b) => a - b).join(", ")} px)`);
console.log(`baseline placements on these pages: ${before.length}`, by(before));
console.log(`fixed: ${fixed.length}`);
console.log(`remaining: ${left.length}`, by(left));
for (const r of left)
  console.log(`  ${r.isNew ? "NEW " : "    "}${r.kind} | ${r.page} | ${r.piece} | widths ${r.widths.join(",")} | worst ${r.worstWidth} ${r.box} ${r.cut}`);
const out = arg("json");
if (out) fs.writeFileSync(out, JSON.stringify({ measured: Object.fromEntries([...measured].map(([k, v]) => [k, [...v]])), before: before.length, fixed: fixed.map(key), left }, null, 1));
process.exit(left.length ? 1 : 0);
