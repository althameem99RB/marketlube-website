// Revision 2 (plan.md §7.1, AI_POST_FAMILY): push 25's 8-word overlap check (scripts/lib/buyer-lint.mjs, imported
// read-only from the live branch) over the six live AI posts, before the family is wired, to see whether any pair
// already passes 20%. Research only.
import fs from "node:fs";
const ROOT = "/Users/althameem/Marketlube website/";
const BL = await import(ROOT + "scripts/lib/buyer-lint.mjs");
const posts = { C1: "ai-in-crm", C3: "whatsapp-ai-chatbot-business", C6: "ai-agents-for-business", C8: "llm-integration-guide", N3: "ai-automation-cost-india", CP1: "how-to-use-ai-in-business-operations" };
const strip = (s) => s.replace(/^---\n[\s\S]*?\n---\n/, "");
const m = Object.entries(posts).map(([k, slug]) => ({ k, text: BL.markdownText(strip(fs.readFileSync(`${ROOT}src/content/blog/${slug}.md`, "utf8"))) }));
let worst = 0;
for (let i = 0; i < m.length; i++) for (let j = i + 1; j < m.length; j++) {
  const r = BL.overlap(m[i].text, m[j].text);
  worst = Math.max(worst, r.share);
  console.log(`${m[i].k} ~ ${m[j].k}: ${(100 * r.share).toFixed(1)}% (${r.shared} of ${r.of})${r.share > BL.OVERLAP_MAX ? " FAIL" : ""}${r.shared ? ' e.g. "' + r.sample[0] + '"' : ""}`);
}
console.log(`worst pair ${(100 * worst).toFixed(1)}% (max ${100 * BL.OVERLAP_MAX}%)`);
