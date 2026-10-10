// Read-only: print one page's main blocks (as push 25's it-lint sees them) with word counts.
// Usage: node blocks.mjs <path-to-.next> /services/ai-automation
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
const WT = "/Users/althameem/Marketlube website/.claude/worktrees/it-25";
const IT = await import(pathToFileURL(path.join(WT, "scripts/lib/it-lint.mjs")).href);
const [nextDir, page] = process.argv.slice(2);
const f = path.join(nextDir, "server/app", `${page.replace(/^\//, "")}.html`);
const html = fs.readFileSync(f, "utf8");
const blocks = IT.mainBlocks(html);
let total = 0;
blocks.forEach((b, i) => {
  const w = b.split(/\s+/).filter(Boolean).length;
  total += w;
  console.log(`[${i}] (${w}w) ${b.slice(0, 160)}${b.length > 160 ? "…" : ""}`);
});
console.log(`blocks ${blocks.length}, words ${total}`);
