// Revision 2's AI-claims pattern (plan.md §7.1 check 2; Critic: proof 20), tested on the negatives it must catch and on
// every new copy string it must pass. Research only: run with `node claims_regex.mjs copy-r2.txt`.
import { readFileSync } from "node:fs";
const A = "['’]";
export const AI_CLAIMS = new RegExp(
  [
    "without (?:any )?delays?", "\\bno delays?\\b", "instant answers?", "real[- ]time ai", "answers? in seconds",
    "trai[- ](?:compliant|approved|certified)", "dpdp[- ](?:compliant|certified)",
    "(?:compliant|certified) (?:with|under) (?:the )?(?:trai|dpdp)",
    "\\bai auto-?diall?er", "\\bauto-?diall?er", "bulk ai calls",
    `xale(?:${A}s)? ai receptionist`, "xale ai is (?:a )?marketlube", `marketlube(?:${A}s)? (?:own )?ai (?:product|assistant|chatbot)`,
    "runs on gemini", "powered by (?:google|gemini)",
    `all (?:of )?(?:our|xale${A}s|its) (?:clients|customers)`, "every xale (?:client|customer)",
  ].join("|"),
  "i",
);
// the AI page and the AI posts only (IT support may say 24/7 truthfully)
export const AI_ONLY = /24\/7|answers every call/i;
const must = [
  "Answers without delay", "without any delays", "No delay at all", "instant answers", "Real-time AI", "answers in seconds",
  "TRAI compliant", "TRAI-approved", "compliant with TRAI", "certified under the DPDP Act", "DPDP compliant",
  "an AI autodialler", "auto-dialer", "autodialer", "bulk AI calls", "Xale's AI receptionist", "Xale’s AI receptionist",
  "Xale AI is a Marketlube product", "Marketlube's AI product", "Marketlube’s own AI assistant", "runs on Gemini 2.5 Flash",
  "powered by Gemini", "Powered by Google", "all our clients use it", "all of Xale’s customers", "every Xale client",
];
let bad = 0;
for (const s of must) if (!AI_CLAIMS.test(s)) { console.log("MISSED:", s); bad++; }
for (const s of ["24/7 receptionist", "it answers every call"]) if (!AI_ONLY.test(s)) { console.log("MISSED (AI only):", s); bad++; }
// TRAI's own definition, quoted in IT17's body, must pass (posts are checked on titles, H2s and descriptions only, but
// the quote passes anyway)
for (const s of ["including using autodialling, robo-calls and/or pre-recorded/artificial voice technologies"]) if (AI_CLAIMS.test(s)) { console.log("FALSE POSITIVE:", s); bad++; }
const copy = readFileSync(process.argv[2], "utf8").split("\n").filter((l) => l.trim() && !l.startsWith("#"));
for (const s of copy) {
  if (AI_CLAIMS.test(s)) { console.log("COPY FAILS:", s.slice(0, 120)); bad++; }
  if (AI_ONLY.test(s)) { console.log("COPY FAILS (AI only):", s.slice(0, 120)); bad++; }
  if (/—|\s–\s/.test(s)) { console.log("DASH:", s.slice(0, 120)); bad++; }
  if (/\bstudio\b/i.test(s)) { console.log("STUDIO:", s.slice(0, 120)); bad++; }
}
console.log(`${must.length + 2} negatives, ${copy.length} copy strings: ${bad ? bad + " problems" : "ALL OK"}`);
process.exit(bad ? 1 : 0);
