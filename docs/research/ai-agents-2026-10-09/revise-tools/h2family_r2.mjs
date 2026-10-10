// Revision 2 (plan.md): the SEO critic's copy of push 25's h2-family test, run on revision 2's H2s.
// SEO critic, 9 Oct 2026: push 25's h2-family test (scripts/lib/buyer-lint.mjs: Jaccard >= 0.6 per H2 pair,
// fail above 2 shared H2s), copied here (not imported) and run on the AI post family: the live posts' H2s
// (read from src/content/blog on redesign/midnight) and the plan's drafted H2s for IT10, IT16, IT17, IT44.
// Two normalisers: (1) push 25's own (education buyer nouns only), (2) the same with AI product nouns stripped,
// the way push 23 strips buyer nouns. Read only.
import fs from "node:fs";
const BLOG = "/Users/althameem/Marketlube website/src/content/blog/";
const live = { C1: "ai-in-crm", C3: "whatsapp-ai-chatbot-business", C6: "ai-agents-for-business", C8: "llm-integration-guide", N3: "ai-automation-cost-india", CP1: "how-to-use-ai-in-business-operations" };
const h2sOf = (slug) => fs.readFileSync(BLOG + slug + ".md", "utf8").split("\n").filter((l) => /^## /.test(l)).map((l) => l.slice(3).trim());
const planned = {
  IT17: ["What does an AI calling agent cost per minute in India?", "What does it cost to build your own?", "Build or subscribe: when does each one pay?", "What do India's new rules on AI calls change?", "Does Malayalam change what a calling agent costs?", "How do you pilot a calling agent on real calls?"],
  IT16: ["What does an AI receptionist do on an incoming call?", "When is a call-routing rule enough?", "What does an AI receptionist cost in India?", "Which rules apply when an AI answers incoming calls?", "What happens when the AI can't answer the caller?"],
  IT44: ["Is there a Malayalam AI chatbot for business, not just for chat?", "What does one Malayalam question cost in tokens and rupees?", "How do you test a Malayalam chatbot on your own data?", "What does it take to build one for your business?"],
  IT10: ["What counts as AI automation, and what is just a rule?", "Which examples use AI, and who approves what they do?", "Which automations run a CRM's daily work?", "Which jobs should stay plain rules?"],
};
const EDU = /\b(study abroad|overseas education|educational institutions?|education(?:al)?|institutions?|institutes?|consultanc(?:y|ies)|consultants?|pre-?schools?|play ?schools?|schools?|colleges?|universit(?:y|ies)|higher education|higher ed|coaching(?: centres?| institutes?| classes)?|tuition(?: centres?)?|training institutes?|academ(?:y|ies)|edtech|nursing|paramedical|kerala|admissions?|students?|learners?|parents?|famil(?:y|ies)|programmes?|courses?|batch(?:es)?)\b/g;
const AI = /\b(ai calling agents?|calling agents?|ai receptionists?|receptionists?|ai voice agents?|voice agents?|malayalam ai chatbots?|ai chatbots?|chatbots?|ai agents?|agents?|ai assistants?|assistants?|whatsapp ai|ai automations?|automations?|llm|crm|erp|ai)\b/g;
const STOP = new Set("a an the and or of for to in on at by with your you do does did is are be can should what which how why when where who whom whose it its this that these those than from into before after not no our we us their they them i my me as so if then each every one more most much many just about over under there here".split(" "));
const TEMPLATE = /^(faq|frequently asked questions|changelog|sources|what to do next|where to go from here|a launch checklist|a build checklist)$/i;
const stem = (t) => (t.length > 4 && t.endsWith("ies") ? t.slice(0, -3) + "y" : t.length > 4 && /[sxz]es$/.test(t) ? t.slice(0, -2) : t.length > 3 && t.endsWith("s") && !t.endsWith("ss") ? t.slice(0, -1) : t);
const tokens = (h, extra) => new Set(h.toLowerCase().replace(/’/g, "'").replace(/'s\b/g, "").replace(EDU, " ").replace(extra ?? /$^/g, " ").replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((t) => t && !STOP.has(t)).map(stem));
const jac = (a, b) => { const i = [...a].filter((x) => b.has(x)).length; const u = new Set([...a, ...b]).size; return u ? i / u : 0; };
const members = { ...Object.fromEntries(Object.entries(live).map(([k, s]) => [k, h2sOf(s)])), ...planned };
for (const [label, extra] of [["push 25's normaliser (education nouns only)", null], ["AI product nouns stripped too", AI]]) {
  console.log(`\n== ${label}: pairs sharing 2 or more H2s (Jaccard >= 0.6; push 25 fails above 2)`);
  const names = Object.keys(members);
  for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) {
    const A = members[names[i]].filter((h) => !TEMPLATE.test(h)), B = members[names[j]].filter((h) => !TEMPLATE.test(h));
    const ma = new Set(), mb = new Set(), pairs = [];
    A.forEach((x, p) => B.forEach((y, q) => { const s = jac(tokens(x, extra), tokens(y, extra)); if (s >= 0.6) { ma.add(p); mb.add(q); pairs.push(`"${x}" ~ "${y}" (${s.toFixed(2)})`); } }));
    const shared = Math.min(ma.size, mb.size);
    if (shared >= 2 || (shared >= 1 && /IT/.test(names[i] + names[j]))) console.log(`${names[i]} ~ ${names[j]}: ${shared}${shared > 2 ? " FAIL" : ""}\n   ${pairs.join("\n   ")}`);
  }
}
