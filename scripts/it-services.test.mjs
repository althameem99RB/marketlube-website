/**
 * Push 25, the first IT release (docs/research/it-services-2026-10-09/plan.md §17): the price list
 * (src/content/prices.ts) and its helpers (src/lib/price.ts), the distinct-subject gate
 * (src/lib/gates.ts serviceProof and serviceIndexable), the Offers (src/lib/offers.ts) and the SEO lint's
 * IT checks (scripts/lib/it-lint.mjs), each shown to pass on the real content and to fail when it should.
 *   node scripts/it-services.test.mjs
 *   node --experimental-strip-types --test scripts/it-services.test.mjs
 * (On a Node that doesn't strip types by default, the first form runs itself again with the flag.)
 */
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

if (!process.features?.typescript) {
  const run = spawnSync(
    process.execPath,
    ["--experimental-strip-types", "--no-warnings", ...process.execArgv, fileURLToPath(import.meta.url), ...process.argv.slice(2)],
    { stdio: "inherit" },
  );
  process.exit(run.status ?? 1);
}

const { SRC } = await import("./lib/ts-hooks.mjs");
const load = (rel) => import(pathToFileURL(SRC + rel).href);
const P = await load("content/prices.ts");
const F = await load("lib/price.ts");
const G = await load("lib/gates.ts");
const { caseStudies } = await load("content/case-studies.ts");
const { services, getService } = await load("content/services.ts");

/* ———————————————— the price list (IT plan §17.2) ———————————————— */

/** The plan's table, word for word: service, INR, the Gulf figure (AED = QAR = SAR), unit, timeline, add-on */
const PLAN = {
  "web-site": ["web-development", 60000, 8000, "once", "4 to 8 weeks", { per: "page", inr: 5000, gulf: 500 }],
  "web-nextjs": ["web-development", 200000, 15000, "once", "8 to 14 weeks"],
  "store-shopify": ["ecommerce-development", 120000, 12000, "once", "6 to 10 weeks"],
  "store-custom": ["ecommerce-development", 150000, 15000, "once", "8 to 12 weeks"],
  "sw-portal": ["custom-software-development", 400000, 20000, "once", "about 12 weeks"],
  "sw-tool": ["custom-software-development", 200000, 10000, "once", "6 to 10 weeks"],
  app: ["app-development", 400000, 20000, "once", "10 to 16 weeks"],
  "crm-focused": ["crm-development", 200000, 10000, "once", "6 to 12 weeks"],
  "crm-whatsapp": ["crm-development", 500000, 25000, "once", "10 to 16 weeks"],
  "erp-first": ["erp-development", 400000, 20000, "once", "8 to 12 weeks"],
  "erp-module": ["erp-development", 200000, 10000, "once", "4 to 8 weeks"],
  "erp-suite": ["erp-development", 1200000, 60000, "once", "5 to 8 months, in phases"],
  "docs-auto": ["erp-development", 100000, 5000, "once", "3 to 5 weeks"],
  "ai-workflow": ["ai-automation", 25000, 1500, "once", "1 to 2 weeks"],
  "ai-step": ["ai-automation", 50000, 2500, "once", "2 to 4 weeks"],
  "ai-whatsapp": ["ai-automation", 50000, 4000, "once", "2 to 3 weeks"],
  "ai-assistant": ["ai-automation", 150000, 8000, "once", "4 to 6 weeks"],
  "ai-voice": ["ai-automation", 200000, 10000, "once", "4 to 6 weeks, then a 30-day pilot"],
  "care-web": ["web-development", 3000, 500, "month", "starts within a week"],
  "care-sw": ["custom-software-development", 10000, 500, "month", "from launch"],
  "it-support": ["it-support", 8000, 800, "month", "starts within a week", { per: "user", inr: 600, gulf: 60 }],
};

/**
 * The dental proposal's seven rows (11 Oct 2026, docs/research/dental-2026-10-11/plan.md §6.7, after it-support):
 * service, INR, the Gulf figure, unit, timeline, the KWD, OMR and BHD figures, the markets it prints in, where it is
 * listed. Only dental-core and dental-care are on /pricing; the rest print on the proposal alone
 */
const ODANTA = "/proposals/dental-clinic-management-software";
const SEVEN = ["INR", "AED", "QAR", "SAR", "KWD", "OMR", "BHD"];
const GULF6 = ["AED", "QAR", "SAR", "KWD", "OMR", "BHD"];
const DENTAL = {
  "dental-core": ["custom-software-development", 100000, 5000, "once", "within 6 weeks", { kwd: 400, omr: 500, bhd: 500 }, SEVEN, "pricing"],
  "dental-branch": ["custom-software-development", 25000, 1500, "once", "about 1 week", { kwd: 120, omr: 150, bhd: 150 }, SEVEN, "proposal"],
  "dental-care": ["custom-software-development", 2000, 500, "month", "from month 4", { kwd: 40, omr: 50, bhd: 50 }, SEVEN, "pricing"],
  "dental-voice-flow": ["ai-automation", 50000, 2500, "once", "1 to 2 weeks each", { kwd: 200, omr: 250, bhd: 250 }, SEVEN, "proposal"],
  "dental-arabic": ["custom-software-development", 100000, 5000, "once", "3 to 4 weeks", { kwd: 400, omr: 500, bhd: 500 }, GULF6, "proposal"],
  "dental-paylink": ["custom-software-development", 25000, 1500, "once", "1 to 2 weeks", { kwd: 120, omr: 150, bhd: 150 }, SEVEN, "proposal"],
  "dental-apps": ["app-development", 100000, 5000, "once", "3 to 5 weeks, with store review", { kwd: 400, omr: 500, bhd: 500 }, SEVEN, "proposal"],
};
/**
 * The pet care proposal's seven rows (Tailora, 11 Oct 2026, docs/research/pets-2026-10-11/plan.md §6, after the dental
 * rows): the same shape as DENTAL, on Odanta's ladder; every one prints on the Tailora proposal alone until the founder
 * lists it on /pricing (W10)
 */
const TAILORA = "/proposals/pet-care-management-software";
const PETS = {
  "pets-core": ["custom-software-development", 100000, 5000, "once", "within 6 weeks", { kwd: 400, omr: 500, bhd: 500 }, SEVEN, "proposal"],
  "pets-branch": ["custom-software-development", 25000, 1500, "once", "about 1 week", { kwd: 120, omr: 150, bhd: 150 }, SEVEN, "proposal"],
  "pets-care": ["custom-software-development", 2000, 500, "month", "from month 4", { kwd: 40, omr: 50, bhd: 50 }, SEVEN, "proposal"],
  "pets-voice-flow": ["ai-automation", 50000, 2500, "once", "1 to 2 weeks each", { kwd: 200, omr: 250, bhd: 250 }, SEVEN, "proposal"],
  "pets-arabic": ["custom-software-development", 100000, 5000, "once", "3 to 4 weeks", { kwd: 400, omr: 500, bhd: 500 }, GULF6, "proposal"],
  "pets-paylink": ["custom-software-development", 25000, 1500, "once", "1 to 2 weeks", { kwd: 120, omr: 150, bhd: 150 }, SEVEN, "proposal"],
  "pets-apps": ["app-development", 100000, 5000, "once", "3 to 5 weeks, with store review", { kwd: 400, omr: 500, bhd: 500 }, SEVEN, "proposal"],
};
/**
 * The construction ERP proposal's ten rows (Lintora, 11 Oct 2026, docs/research/construction-2026-10-11/pricing.md §7,
 * after the pet care rows): the same shape as DENTAL; the core is the founder's from USD 1,500, the rest on Odanta's
 * ladder or the list's rungs; every one prints on the Lintora proposal alone until the founder releases it (PD13)
 */
const LINTORA = "/proposals/construction-erp-software";
const CONSTRUCTION = {
  "construction-core": ["erp-development", 140000, 5500, "once", "within 8 weeks", { kwd: 450, omr: 550, bhd: 550 }, SEVEN, "proposal"],
  "construction-care": ["erp-development", 3000, 500, "month", "from month 4", { kwd: 40, omr: 50, bhd: 50 }, SEVEN, "proposal"],
  "construction-branch": ["erp-development", 25000, 1500, "once", "about 1 week", { kwd: 120, omr: 150, bhd: 150 }, SEVEN, "proposal"],
  "construction-company": ["erp-development", 50000, 2500, "once", "1 to 2 weeks", { kwd: 200, omr: 250, bhd: 250 }, SEVEN, "proposal"],
  "construction-site-view": ["erp-development", 1000, 250, "month", "from the month the site connects", { kwd: 20, omr: 25, bhd: 25 }, SEVEN, "proposal"],
  "construction-payroll-gcc": ["erp-development", 100000, 5000, "once", "3 to 4 weeks, with a test file at your bank", { kwd: 400, omr: 500, bhd: 500 }, GULF6, "proposal"],
  "construction-arabic": ["erp-development", 200000, 10000, "once", "4 to 6 weeks", { kwd: 800, omr: 1000, bhd: 1000 }, GULF6, "proposal"],
  "construction-sales": ["erp-development", 200000, 10000, "once", "4 to 6 weeks", { kwd: 800, omr: 1000, bhd: 1000 }, SEVEN, "proposal"],
  "construction-paylink": ["erp-development", 25000, 1500, "once", "1 to 2 weeks", { kwd: 120, omr: 150, bhd: 150 }, SEVEN, "proposal"],
  "construction-apps": ["app-development", 100000, 5000, "once", "3 to 5 weeks, with store review", { kwd: 400, omr: 500, bhd: 500 }, SEVEN, "proposal"],
};
/**
 * The subscription row of 12 Oct 2026 (INR 1,000 a user a month, 50 in the Gulf), withdrawn by the founder on 13 Oct
 * 2026 ("Pricing keep to what xale says, also for enterprise custom deployement and enterprise pricing on request is
 * also available."): the id the list must never hold again
 */
const SAAS = "xale-saas";
/** The existing rows that gain dinar figures only (plan §6.7): their four currencies unchanged */
const DINAR_ON_LIST_ROWS = {
  "ai-assistant": { kwd: 650, omr: 800, bhd: 800 },
  "ai-voice": { kwd: 800, omr: 1000, bhd: 1000 },
  "ai-whatsapp": { kwd: 330, omr: 400, bhd: 400 },
  "ai-step": { kwd: 200, omr: 250, bhd: 250 },
  "care-sw": { kwd: 40, omr: 50, bhd: 50 },
  // the Gulf country web pages (27 Oct 2026): the three web rows, by the same rule
  "web-site": { kwd: 650, omr: 800, bhd: 800 },
  "web-nextjs": { kwd: 1250, omr: 1550, bhd: 1500 },
  "care-web": { kwd: 40, omr: 50, bhd: 50 },
};

test("prices.ts: the plan's 21 prices, word for word; one Gulf figure in AED, QAR and SAR", () => {
  assert.equal(
    P.prices.length,
    21 + 7 + 7 + 10,
    "the IT plan's 21 rows, then the dental proposal's 7, then the pet care proposal's 7, then the construction proposal's 10; the subscription has no row (the founder, 13 Oct 2026)",
  );
  assert.deepEqual(
    [...P.PRICE_IDS],
    [...Object.keys(PLAN), ...Object.keys(DENTAL), ...Object.keys(PETS), ...Object.keys(CONSTRUCTION)],
    "the plans' ids, in their order",
  );
  assert.ok(!P.PRICE_IDS.includes(SAAS), "the per-user subscription row is withdrawn");
  for (const p of P.prices.filter((x) => PLAN[x.id])) {
    const [service, inr, gulf, unit, timeline, extra] = PLAN[p.id];
    assert.equal(p.service, service, p.id);
    assert.deepEqual(p.from, { inr, aed: gulf, qar: gulf, sar: gulf }, p.id);
    assert.equal(p.unit, unit, p.id);
    assert.equal(p.timeline, timeline, p.id);
    assert.deepEqual(p.extra, extra, p.id);
    assert.equal(p.source, "Marketlube IT price list, 9 Oct 2026 (pricing delegated by the founder, 8 Oct 2026)");
    // the 21 rows print exactly as before: no proposal field, and dinar figures only on the five the proposal prints and the three web rows (27 Oct 2026)
    assert.deepEqual(p.dinar, DINAR_ON_LIST_ROWS[p.id], `${p.id}: dinar figures`);
    for (const k of ["markets", "listedOn", "page", "includesHosting"]) assert.equal(p[k], undefined, `${p.id}.${k}`);
    for (const s of [p.name, p.scope, p.timeline]) {
      assert.doesNotMatch(s, /—|\s–\s/, `${p.id}: a dash in "${s}"`);
      assert.doesNotMatch(s, /\bstudio\b|\bbest\b/i, `${p.id}: "${s}"`);
    }
    assert.equal(P.getPrice(p.id), p);
  }
  for (const p of P.prices.filter((x) => DENTAL[x.id])) {
    const [service, inr, gulf, unit, timeline, dinar, markets, listedOn] = DENTAL[p.id];
    assert.equal(p.service, service, p.id);
    assert.deepEqual(p.from, { inr, aed: gulf, qar: gulf, sar: gulf }, p.id);
    assert.equal(p.unit, unit, p.id);
    assert.equal(p.timeline, timeline, p.id);
    assert.deepEqual(p.dinar, dinar, p.id);
    assert.deepEqual([...p.markets], markets, p.id);
    assert.equal(p.listedOn, listedOn, p.id);
    assert.equal(p.page, ODANTA, p.id);
    assert.equal(p.extra, undefined, p.id);
    assert.equal(p.includesHosting, p.id === "dental-care" ? true : undefined, p.id);
    assert.equal(p.source, P.DENTAL_PRICE_SOURCE, p.id);
    for (const s of [p.name, p.scope, p.timeline, p.detail ?? ""]) {
      assert.doesNotMatch(s, /—|\s–\s/, `${p.id}: a dash in "${s}"`);
      assert.doesNotMatch(s, /\bstudio\b|\bbest\b/i, `${p.id}: "${s}"`);
    }
  }
  assert.deepEqual(
    P.prices.filter((x) => DENTAL[x.id]).map((x) => x.name),
    ["Odanta Core", "Odanta: each further branch", "Odanta care with hosting", "Odanta Voice: each further call flow", "Odanta in Arabic", "Online payments", "Patient app in the stores"],
  );
  assert.deepEqual(
    P.listedPrices.map((x) => x.id),
    [...Object.keys(PLAN), "dental-core", "dental-care"],
    "/pricing lists the 21 and Odanta's two rows, never the five proposal-only rows, and no row for a subscription (the founder, 13 Oct 2026)",
  );
  // the line under each row's name on /pricing (push 25 round 1): short, and never the name again ("Shopify store" /
  // "A Shopify store, up to 50 products set up" read machine-made); `scope` stays whole for the Offers and llms.txt
  const words = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w && !["a", "an", "the", "with", "on", "of"].includes(w));
  for (const p of P.prices.filter((x) => x.detail)) {
    assert.ok(p.detail.length <= 70, `${p.id}: "${p.detail}" is long for a table line`);
    assert.doesNotMatch(p.detail, /—|\s–\s/, `${p.id}: a dash in "${p.detail}"`);
    assert.ok(!p.detail.toLowerCase().includes(p.name.toLowerCase()), `${p.id}: "${p.detail}" repeats its name`);
    const name = new Set(words(p.name));
    assert.ok(words(p.detail).some((w) => !name.has(w)), `${p.id}: "${p.detail}" only repeats "${p.name}"`);
    assert.ok(words(p.detail).filter((w) => name.has(w)).length < words(p.name).length, `${p.id}: "${p.detail}" restates "${p.name}"`);
  }
  assert.ok(P.prices.filter((x) => PLAN[x.id] && x.detail).length >= 18, "every row whose name doesn't say it all has a detail");
  // the quotation tool is never called AI until G27e (Critic, proof 2)
  assert.doesNotMatch(`${P.getPrice("docs-auto").name} ${P.getPrice("docs-auto").scope} ${P.getPrice("docs-auto").detail}`, /\bAI\b/);
  assert.throws(() => P.getPrice("ai-docs"), /no price/);
  for (const [service, id] of Object.entries(P.LEAD_PRICE)) assert.equal(P.getPrice(id).service, service, `LEAD_PRICE ${service}`);
});

/**
 * DINAR_RULE (dental plan §6.1): every KWD, OMR and BHD figure is the AED figure's dollar value (AED / 3.6725, the
 * dirham's peg) at that currency's rate to the dollar, rounded down to the nearest 50, else 10, else 5, the first
 * step that stays within 5% of the exact value. A figure that drifts from the rule fails here, as does one whose
 * dollar value leaves the band of -5% to +1% of the AED figure's (QAR and SAR at their pegs, 3.64 and 3.75)
 */
const AED_PER_USD = 3.6725;
const PEGS = { QAR: 3.64, SAR: 3.75 };
function dinarByRule(aed, peg, rule = P.DINAR_RULE) {
  const exact = (aed / AED_PER_USD) * peg;
  for (const step of rule.steps) {
    const v = Math.floor(exact / step) * step;
    if (v >= exact * (1 - rule.maxBelow)) return v;
  }
  return undefined;
}

test("DINAR_RULE: every dinar and rial figure is reproduced from its AED figure, and stays in the band", () => {
  const R = P.DINAR_RULE;
  assert.match(R.set, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(R.usdPegs.omr, 0.3845);
  assert.equal(R.usdPegs.bhd, 0.376);
  assert.ok(R.usdPegs.kwd >= 0.29 && R.usdPegs.kwd <= 0.32, `the Central Bank of Kuwait's rate, read on the build day: ${R.usdPegs.kwd}`);
  assert.deepEqual([...R.steps], [50, 10, 5]);
  assert.equal(R.maxBelow, 0.05);
  const rows = P.prices.filter((p) => p.dinar);
  assert.equal(
    rows.length,
    5 + 3 + 7 + 7 + 10,
    "the five list rows the proposal prints, the three web rows of the Gulf country pages (27 Oct 2026), the seven dental rows, the seven pet care rows and the ten construction rows",
  );
  for (const p of rows) {
    const usd = p.from.aed / AED_PER_USD;
    for (const [c, key] of [["KWD", "kwd"], ["OMR", "omr"], ["BHD", "bhd"]]) {
      assert.equal(p.dinar[key], dinarByRule(p.from.aed, R.usdPegs[key]), `${p.id} ${c}: ${p.dinar[key]} vs the rule's ${dinarByRule(p.from.aed, R.usdPegs[key])}`);
      const spread = p.dinar[key] / R.usdPegs[key] / usd - 1;
      assert.ok(spread >= -0.05 && spread <= 0.01, `${p.id} ${c} ${p.dinar[key]}: ${(100 * spread).toFixed(2)}% from the AED figure's dollar value`);
    }
    for (const c of ["QAR", "SAR"]) {
      const spread = p.from[c.toLowerCase()] / PEGS[c] / usd - 1;
      assert.ok(spread >= -0.05 && spread <= 0.01, `${p.id} ${c}: ${(100 * spread).toFixed(2)}%`);
    }
  }
  // the rule's sensitivity, as the plan worked it: KWD 0.305 to 0.309 keeps the core at 400; 0.310 makes it 420
  for (const kwdRate of [0.305, 0.307, 0.309]) assert.equal(dinarByRule(5000, kwdRate), 400, `${kwdRate}`);
  assert.equal(dinarByRule(5000, 0.31), 420);
  // the steps in turn: AED 1,500 lands on the 10 (KWD 120), AED 500 on the 10 (KWD 40), AED 4,000 on the 10 (KWD 330)
  assert.equal(dinarByRule(1500, 0.307), 120);
  assert.equal(dinarByRule(500, 0.307), 40);
  assert.equal(dinarByRule(4000, 0.307), 330);
});

test("prices.ts: the shared lines are the plan's (§17.2), with ZATCA's read dated", () => {
  assert.equal(P.TAX_LINE, "before GST (18%) in India and before VAT where it applies in the Gulf");
  assert.equal(P.AED_VAT_NOTE, "excl. UAE VAT where applicable");
  assert.equal(P.REVIEW_ON, "2027-01-09");
  assert.match(P.AT_COST, /billed at cost, in your name\.$/);
  assert.match(P.SAR_EINVOICE_NOTE, /must be in Arabic/);
  assert.match(P.SAR_EINVOICE_NOTE, /SAR 187,500.*1 February 2027 \(ZATCA, read \d{1,2} Oct 2026\)/);
  assert.match(P.GULF_PRICE_NOTE, /^Gulf prices are fixed figures set for Gulf projects/);
  for (const s of [P.TAX_LINE, P.AT_COST, P.SAR_EINVOICE_NOTE, P.GULF_PRICE_NOTE]) assert.doesNotMatch(s, /—|\s–\s/);
  // the dental proposal's lines (plan §6.7), word for word
  assert.equal(
    P.GULF_DINAR_NOTE,
    "Gulf prices are fixed figures set for Gulf projects, never a live conversion of the rupee price: one value across the Gulf, the same number in dirhams, Qatari riyals and Saudi riyals, and its own figure in Kuwaiti dinars, Omani rials and Bahraini dinars.",
  );
  assert.equal(P.AT_COST_USAGE, "Meta's message fees, SMS and email fees, call minutes, AI model usage and payment gateway fees are billed at cost, in your name.");
  for (const s of [P.GULF_DINAR_NOTE, P.AT_COST_USAGE]) assert.doesNotMatch(s, /—|\s–\s|depends on your country/);
});

/* ———————————————— the helpers (src/lib/price.ts) ———————————————— */

test("price.ts: rupees in Indian grouping or lakh words, Gulf figures in western grouping", () => {
  assert.equal(F.inr(60000), "₹60,000");
  assert.equal(F.inr(200000), "₹2,00,000");
  assert.equal(F.inr(1200000), "₹12,00,000");
  assert.equal(F.aed(8000), "AED 8,000");
  assert.equal(F.qar(8000), "QAR 8,000");
  assert.equal(F.sar(187500), "SAR 187,500");
  assert.equal(F.lakh(60000), "₹60,000");
  assert.equal(F.lakh(100000), "₹1 lakh");
  assert.equal(F.lakh(120000), "₹1.2 lakh");
  assert.equal(F.lakh(150000), "₹1.5 lakh");
  assert.equal(F.lakh(200000), "₹2 lakh");
  assert.equal(F.lakh(1200000), "₹12 lakh");
});

test("price.ts: fromLine writes the copy's \"from\" phrases from prices.ts", () => {
  assert.equal(F.fromLine("web-site"), "from ₹60,000 (AED 8,000 in the UAE)");
  assert.equal(F.fromLine("care-web"), "from ₹3,000 a month (AED 500 a month in the UAE)");
  assert.equal(F.fromLine("erp-first", ["in"]), "from ₹4 lakh");
  assert.equal(F.fromLine("app", ["ae"]), "from AED 20,000");
  assert.equal(F.fromLine("app", ["in", "ae", "qa", "sa"]), "from ₹4 lakh (AED, QAR or SAR 20,000 in the Gulf)");
  assert.equal(F.fromLine("web-nextjs", ["in", "ae"], { lakhs: false }), "from ₹2,00,000 (AED 15,000 in the UAE)");
  assert.equal(F.priceIn("it-support", "qa"), "QAR 800 a month");
  assert.equal(F.extraLine("web-site"), "₹5,000 a page (500 in AED, QAR or SAR)");
  assert.equal(F.extraLine("it-support"), "₹600 a user a month (60 in AED, QAR or SAR)");
  assert.equal(F.extraLine("app"), undefined);
});

test("price.ts: seven markets in the proposals' house style (dental build manifest §5.2)", () => {
  assert.equal(F.kwd(400), "KWD 400");
  assert.equal(F.omr(1000), "OMR 1,000");
  assert.equal(F.bhd(500), "BHD 500");
  assert.equal(F.inrCode(100000), "INR 1,00,000");
  assert.equal(F.inrCode(2000), "INR 2,000");
  assert.equal(F.inrCode(650000), "INR 6,50,000");
  assert.equal(F.figureIn("dental-core", "INR"), 100000);
  assert.equal(F.figureIn("dental-core", "SAR"), 5000);
  assert.equal(F.figureIn("dental-core", "KWD"), 400);
  assert.equal(F.figureIn("dental-care", "BHD"), 50);
  assert.equal(F.figureIn("store-shopify", "KWD"), undefined, "a row without dinar figures has none");
  assert.equal(F.fromIn("dental-core", "INR"), "INR 1,00,000");
  assert.equal(F.fromIn("dental-core", "QAR"), "QAR 5,000");
  assert.equal(F.fromIn("dental-core", "KWD"), "KWD 400");
  assert.equal(F.fromIn("dental-care", "INR"), "INR 2,000 a month");
  assert.equal(F.fromIn("dental-care", "OMR", { unit: false }), "OMR 50");
  assert.equal(F.fromIn("ai-assistant", "INR"), "INR 1,50,000");
  assert.equal(F.fromIn("ai-voice", "BHD"), "BHD 1,000");
  assert.throws(() => F.fromIn("store-shopify", "KWD"), /has no KWD figure/);
  assert.deepEqual([...F.marketsFor("dental-core")], SEVEN);
  assert.deepEqual([...F.marketsFor("dental-arabic")], GULF6);
  assert.deepEqual([...F.marketsFor("ai-assistant")], SEVEN, "dinar figures set: seven markets");
  assert.deepEqual([...F.marketsFor("store-shopify")], ["INR", "AED", "QAR", "SAR"]);
  assert.equal(F.marketsLine("dental-core"), "INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500");
  assert.equal(F.marketsLine("dental-care"), "INR 2,000 · AED, QAR or SAR 500 · KWD 40 · OMR or BHD 50 a month");
  assert.equal(F.marketsLine("dental-arabic"), "AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500");
  assert.equal(F.marketsLine("dental-care", { unit: false }), "INR 2,000 · AED, QAR or SAR 500 · KWD 40 · OMR or BHD 50");
  assert.equal(F.marketsLine("dental-core", { only: ["INR", "AED"] }), "INR 1,00,000 · AED 5,000");
  assert.equal(F.marketsLine("ai-whatsapp"), "INR 50,000 · AED, QAR or SAR 4,000 · KWD 330 · OMR or BHD 400");
  assert.equal(F.sumIn(["dental-core", "ai-assistant"], "INR"), "INR 2,50,000");
  assert.equal(F.sumIn(["dental-core", "ai-assistant", "ai-voice"], "AED"), "AED 23,000");
  const fiveFlows = ["dental-core", "ai-assistant", "ai-voice", "dental-voice-flow", "dental-voice-flow", "dental-voice-flow", "dental-voice-flow"];
  assert.equal(F.sumIn(fiveFlows, "INR"), "INR 6,50,000");
  assert.equal(F.sumIn(fiveFlows, "SAR"), "SAR 33,000");
  assert.equal(F.sumIn(fiveFlows, "KWD"), "KWD 2,650");
  assert.equal(F.sumIn(["ai-voice", "dental-voice-flow", "dental-voice-flow", "dental-voice-flow", "dental-voice-flow"], "INR"), "INR 4,00,000");
  assert.equal(F.sumIn(["ai-voice", "dental-voice-flow", "dental-voice-flow", "dental-voice-flow", "dental-voice-flow"], "AED"), "AED 20,000");
  // the existing helpers print exactly as before
  assert.equal(F.fromLine("web-site"), "from ₹60,000 (AED 8,000 in the UAE)");
  assert.equal(F.priceIn("care-sw", "in"), "₹10,000 a month");
});

test("every IT page that prints our prices says they're before tax (IT plan §15.1, item 2), the Calicut page too", async () => {
  const { cityPages } = await load("content/city-pages.ts");
  const pages = [
    ...services.filter((s) => s.priceIds?.length).map((s) => ({ where: `/services/${s.slug}`, faqs: s.faqs })),
    ...cityPages.map((c) => ({ where: `/${c.slug}`, faqs: c.faqs })),
  ];
  assert.ok(pages.length >= 9, pages.map((p) => p.where).join(", "));
  for (const { where, faqs } of pages) {
    const priced = faqs.filter((f) => /\bfrom ₹/.test(f.answer));
    if (!priced.length) continue;
    assert.ok(
      faqs.some((f) => /\bfrom ₹/.test(f.answer) && /before GST/.test(f.answer)),
      `${where}: its prices ("${priced[0].answer.slice(0, 60)}…") with no "before GST" beside them`,
    );
  }
  for (const id of ["ecommerce-development", "crm-development", "custom-software-development", "erp-development", "ai-automation", "app-development", "it-support"])
    assert.ok(getService(id).faqs.some((f) => f.answer.includes(`Prices are ${P.TAX_LINE}.`)), `${id}: the cost FAQ carries TAX_LINE`);
});

/**
 * Each post line that prints our own prices, found by words it opens with or holds, and the tax words it must hold
 * (push 25 round 2: the posts' prices said nothing about tax, and IT2's cost table marked Zoho ERP's row "before
 * GST" but not ours). Rupees say "before GST"; dirhams "before VAT" (with "where it applies" when QAR and SAR
 * share the figure). A line reworded so its marker no longer matches fails here too, so the rule is re-checked.
 */
const POST_TAX_LINES = [
  ["erp-implementation", "starts from ₹4 lakh with us", ["before GST"]],
  ["erp-implementation", "| A custom ERP with us |", ["before GST"]],
  // push 25 final pass: the same line gives the care plan's rupee floor too
  ["erp-implementation", "our ERP prices start from AED 20,000", ["before VAT", "our care plan starts from ₹10,000 a month before GST"]],
  ["app-development-cost-india", "Our own starting price is ₹4 lakh", ["before GST", "before VAT"]],
  ["app-development-cost-india", "Our own care plan for software and apps", ["before GST"]],
  ["app-development-cost-india", "In the UAE the same scope starts from AED 20,000", ["before GST", "VAT where it applies"]],
  // push 25 final pass: the Gulf section's line beside Codingclave's dirham prices
  ["app-development-cost-india", "Our first version starts from AED 20,000 in the UAE", ["before VAT"]],
  ["custom-software-development-cost-india", "Our own starting prices are on [our pricing page]", ["before GST"]],
  ["ai-automation-cost-india", "Our own starting prices are on [our pricing page]", ["before GST"]],
  ["website-maintenance-cost-india", "Our own care plan starts from ₹3,000", ["before GST"]],
  ["zoho-crm-vs-custom-crm", "we build [custom CRMs](/services/crm-development), starting from", ["before GST"]],
  ["custom-erp-vs-odoo-zoho", "ours start from ₹4 lakh", ["before GST"]],
  ["custom-erp-vs-odoo-zoho", "(from ₹4 lakh with us", ["before GST"]],
  ["website-development-cost-kerala", "Our own starting prices:", ["before GST"]],
];

test("every post line that prints our prices says they're before tax (IT plan §15.1, item 2; push 25 round 2)", () => {
  for (const [slug, marker, needs] of POST_TAX_LINES) {
    const lines = readFileSync(`${SRC}content/blog/${slug}.md`, "utf8")
      .split("\n")
      .filter((l) => l.includes(marker));
    assert.equal(lines.length, 1, `${slug}: one line holds "${marker}" (found ${lines.length})`);
    for (const need of needs) assert.ok(lines[0].includes(need), `${slug}: "${marker}…" prints our price without "${need}"`);
  }
});

test("the ERP page never shows the Branch Accounts dashboard: its own pictures and its \"Pairs well with\" covers (G27c)", async () => {
  const { relatedServices } = await load("app/services/_components/service-meta.ts");
  const { lookFor } = await load("app/services/_components/looks.ts");
  const erp = getService("erp-development");
  // its own list (IT plan §5.7's links out), never the Build pillar's first three, whose UI/UX cover is that dashboard
  assert.deepEqual(
    relatedServices(erp).map((s) => s.slug),
    ["crm-development", "custom-software-development", "ai-automation"],
  );
  const branchAccounts = (pic) => (pic.kind === "media" || pic.kind === "still") && pic.id.startsWith("accoundingsDash");
  const look = lookFor(erp);
  for (const pic of [...look.wall, ...look.gallery, look.cover]) assert.ok(!branchAccounts(pic), `the ERP page's own look shows ${pic.id}`);
  for (const r of relatedServices(erp)) assert.ok(!branchAccounts(lookFor(r).cover), `"Pairs well with" ${r.slug} shows ${lookFor(r).cover.id}`);
  // the check can fail: the UI/UX look's cover is that dashboard (looks.ts, as live today)
  assert.ok(branchAccounts({ kind: "media", id: "accoundingsDash", what: "accounting dashboard" }));
});

/* ———————————————— the gate (src/lib/gates.ts; IT plan §17.3, Critic: proof 6) ———————————————— */

/** The ERP page's three notes, word for word from the plan (§17.4.7) */
const ERP_NOTES = [
  {
    title: "ReelsBuddy's ERP",
    body: "Leads and sales, the production board, file sharing, HR and hiring, and accounts and auditing in one phone-first web app, with a private mobile app for its team. Its dashboards showed 5,408 leads handled, 3,775 videos on sold deals and 706 job applications on 28 September 2026.",
    label: "our own venture",
    kind: "own",
    href: "/case-studies/reelsbuddy",
  },
  {
    title: "Our accounting software",
    body: "The accounting software our team built, with the modules listed under Accounts and audit trail. It stays private, so it's described, not shown.",
    label: "reported by our team",
    kind: "own",
  },
  {
    title: "Xale's CRM, ERP and HR modules",
    body: "Xale CRM, made by Xale Private Limited and built by the team behind Marketlube, has CRM, ERP and HR modules, as our team reports them.",
    label: "reported by our team",
    kind: "own",
  },
];
/** The app page's three notes (§17.4.8) */
const APP_NOTES = [
  { title: "Xale's Android app", body: "…", label: "as xale.in describes it", kind: "own", href: "/case-studies/xale" },
  { title: "ReelsBuddy's web app and team app", body: "…", label: "reported by our team", kind: "own", href: "/case-studies/reelsbuddy" },
  { title: "The ZAJEL app", body: "…", label: "reported by our team", kind: "client", href: "/case-studies/zajel" },
];
const fixture = (slug, proofNotes, extra = {}) => ({ ...(getService("crm-development") ?? services[0]), slug, proofGate: true, proofNotes, indexable: undefined, ...extra });

/** Run `fn` with a case study's services changed in place (as push 25's case-studies.ts edits do), then restore them */
function withServices(slug, add, fn) {
  const cs = caseStudies.find((c) => c.slug === slug);
  const before = [...cs.services];
  cs.services.push(...add.filter((s) => !cs.services.includes(s)));
  try {
    return fn();
  } finally {
    cs.services.splice(0, cs.services.length, ...before);
  }
}

test("serviceProof: the ERP and app pages count 3 distinct subjects each, before and after the case studies list them", () => {
  const erp = fixture("erp-development", ERP_NOTES);
  const app = fixture("app-development", APP_NOTES);
  assert.equal(G.SERVICE_MIN_PROOF, 3);
  assert.equal(G.serviceProof(erp), 3);
  assert.equal(G.serviceProof(app), 3);
  assert.equal(G.serviceIndexable(erp), true);
  assert.equal(G.serviceIndexable(app), true);
  // push 25's case-studies.ts edits (§17.4.13): ReelsBuddy lists ERP, software and app development; ZAJEL app development
  withServices("reelsbuddy", ["custom-software-development", "erp-development", "app-development"], () =>
    withServices("zajel", ["app-development"], () => {
      assert.equal(G.serviceProof(erp), 3, "ReelsBuddy's case study and its note are one subject");
      assert.equal(G.serviceProof(app), 3, "Xale, ReelsBuddy and ZAJEL, each once (revision 1 counted 6)");
    }),
  );
});

test("serviceProof: a note whose href is a counted case study adds nothing; a note without one is its own subject", () => {
  // Xale's case study lists crm-development: a note linking it is the same subject
  const base = fixture("crm-development", []);
  const counted = G.serviceProof(base);
  assert.ok(caseStudies.some((c) => c.slug === "xale" && c.services.includes("crm-development")));
  assert.equal(G.serviceProof({ ...base, proofNotes: [{ title: "Xale CRM", body: "x", label: "our own venture", kind: "own", href: "/case-studies/xale" }] }), counted);
  assert.equal(G.serviceProof({ ...base, proofNotes: [{ title: "A note", body: "x", label: "reported by our team", kind: "own" }] }), counted + 1);
  // two notes with the same title and no href are one subject; the same href twice is one subject
  const twice = [
    { title: "Same", body: "a", label: "checked", kind: "client" },
    { title: "Same", body: "b", label: "checked", kind: "client" },
  ];
  assert.equal(G.serviceProof({ ...base, proofNotes: twice }), counted + 1);
  // an unpublished case study doesn't count, but its note still does (by its href), once
  const xale = caseStudies.find((c) => c.slug === "xale");
  xale.noindex = true;
  try {
    assert.equal(G.serviceProof({ ...base, proofNotes: [] }), counted - 1);
    assert.equal(G.serviceProof({ ...base, proofNotes: [{ title: "Xale CRM", body: "x", label: "our own venture", kind: "own", href: "/case-studies/xale" }] }), counted);
  } finally {
    delete xale.noindex;
  }
});

test("serviceIndexable: a proofGate page closes below 3 subjects; indexable:false always holds; other pages as before", () => {
  // the published case studies that list the service count first (ReelsBuddy lists ERP development from push 25),
  // so the fixture takes only as many notes without a link as make two subjects in all
  const studies = G.serviceProof(fixture("erp-development", []));
  const two = fixture("erp-development", ERP_NOTES.filter((n) => !n.href).slice(0, Math.max(0, 2 - studies)));
  assert.equal(G.serviceProof(two), 2);
  assert.equal(G.serviceIndexable(two), false);
  assert.equal(G.serviceIndexable(fixture("erp-development", ERP_NOTES, { indexable: false })), false);
  for (const s of services) if (!s.proofGate) assert.equal(G.serviceIndexable(s), s.indexable !== false, s.slug);
});

test("the real entries: every proofGate page clears its gate; the ERP and app pages, once gated, at exactly 3", () => {
  for (const s of services.filter((x) => x.proofGate)) {
    assert.ok(G.serviceProof(s) >= G.SERVICE_MIN_PROOF, `${s.slug}: ${G.serviceProof(s)} subjects`);
    assert.equal(G.serviceIndexable(s), s.indexable !== false, s.slug);
    for (const n of s.proofNotes ?? []) {
      assert.doesNotMatch(`${n.title} ${n.body}`, /—|\s–\s/, `${s.slug}: a dash in "${n.title}"`);
      if (n.href?.startsWith("/case-studies/")) assert.ok(caseStudies.some((c) => `/case-studies/${c.slug}` === n.href), `${s.slug}: ${n.href}`);
    }
  }
  for (const slug of ["erp-development", "app-development"]) {
    const s = getService(slug);
    if (s?.proofGate) assert.equal(G.serviceProof(s), 3, `${slug} (IT plan §17.11, item 1)`);
  }
});

/* ———————————————— the Offers (src/lib/offers.ts; IT plan §8.3, §8.4) ———————————————— */

const O = await load("lib/offers.ts");

test("serviceOffers: each of a page's prices in INR for India and AED for the UAE, as \"from\" prices", () => {
  const offers = O.serviceOffers({ slug: "web-development", priceIds: ["web-site", "web-nextjs", "care-web"] });
  assert.equal(offers.length, 6);
  assert.equal(new Set(offers.map((o) => o["@id"])).size, 6, "unique @ids");
  for (const o of offers) {
    const id = /#offer-([a-z-]+)-(inr|aed)$/.exec(o["@id"]);
    assert.ok(id, o["@id"]);
    assert.ok(o["@id"].startsWith("https://marketlube.in/services/web-development#"));
    const p = P.getPrice(id[1]);
    assert.equal(o.priceSpecification.minPrice, id[2] === "inr" ? p.from.inr : p.from.aed);
    assert.equal(o.priceCurrency, id[2].toUpperCase());
    assert.equal(o.priceSpecification.priceCurrency, o.priceCurrency);
    assert.equal(o.priceSpecification.valueAddedTaxIncluded, false, "prices are before tax");
    assert.equal(o.areaServed.name, id[2] === "inr" ? "India" : "United Arab Emirates");
    assert.equal(o.price, undefined, "a \"from\" price is a minimum, never the exact `price`");
    assert.match(o.url, /^https:\/\/marketlube\.in\/pricing#(websites|care-and-support)$/);
    assert.equal(o.priceSpecification["@type"], p.unit === "month" ? "UnitPriceSpecification" : "PriceSpecification");
    if (p.unit === "month") assert.equal(o.priceSpecification.unitCode, "MON");
    assert.deepEqual(o.seller, { "@id": "https://marketlube.in/#organization" });
  }
  assert.deepEqual(O.serviceOffers({ slug: "seo" }), [], "no prices, no Offers");
  for (const id of P.PRICE_IDS) assert.ok(O.PRICE_SECTION[id], `${id} has a /pricing section`);
});

test("Offers: each named once, as its price is (push 25 final pass: \"ERP: each further module: each further module\")", () => {
  for (const p of P.prices) {
    const o = O.priceOffer(p.id, "INR", "https://marketlube.in/pricing");
    assert.equal(o.name, p.name, p.id);
    // the description is the line /pricing prints under the name, which never repeats it; none where the name says it all
    assert.equal(o.description, p.detail, p.id);
    if (o.description) assert.ok(!o.description.toLowerCase().includes(o.name.toLowerCase()), `${p.id}: "${o.description}"`);
  }
  // the care plan's line says its 15 to 20% is for larger builds, beside its monthly floor (never 15 to 20% of any build)
  const care = P.getPrice("care-sw");
  for (const s of [care.scope, care.detail]) assert.match(s, /larger builds, typically 15 to 20% of the build a year/);
});

test("each IT page's Offers are prices the page prints, in rupees and dirhams (push 25 final pass)", () => {
  for (const s of services.filter((x) => x.priceIds?.length)) {
    const text = [s.summary, s.metaDescription, ...s.deliverables.map((d) => d.body), ...s.faqs.map((f) => f.answer)].join(" ");
    for (const id of s.priceIds) {
      const p = P.getPrice(id);
      const inrFigure = F.lakh(p.from.inr);
      const monthly = p.unit === "month";
      assert.ok(text.includes(monthly ? F.priceIn(id, "in") : inrFigure), `${s.slug}: offers ${id} at ${inrFigure} but never prints it`);
      assert.ok(text.includes(monthly ? F.priceIn(id, "ae") : F.aed(p.from.aed)) || text.includes(` ${F.gulfFigure(p.from.aed)}`), `${s.slug}: offers ${id} in AED but never prints it`);
    }
  }
});

test("pricingJsonLd: a WebPage whose OfferCatalog offers every listed price in INR, AED, QAR and SAR", () => {
  const listed = (slug) => (slug === "erp-development" ? undefined : { name: `Name of ${slug}` });
  const ld = O.pricingJsonLd({ name: "Website Packages and Software Prices in Kerala", description: "d", listed });
  assert.equal(ld["@type"], "WebPage");
  assert.equal(ld.url, "https://marketlube.in/pricing");
  const offers = ld.mainEntity.itemListElement;
  assert.equal(ld.mainEntity["@type"], "OfferCatalog");
  // the 21 IT prices and Odanta's two listed rows (Core, care with hosting): never a row only the proposal prints, and
  // never the subscription (it has no row and no figure: the founder, 13 Oct 2026)
  assert.equal(offers.length, (21 + 2) * 4);
  assert.ok(!offers.some((o) => /saas|subscription/i.test(`${o["@id"]} ${o.name}`)), "no Offer for a subscription");
  for (const id of ["dental-branch", "dental-voice-flow", "dental-arabic", "dental-paylink", "dental-apps"])
    assert.ok(!offers.some((o) => o["@id"].includes(`#offer-${id}-`)), `${id} is never offered on /pricing`);
  for (const id of ["dental-core", "dental-care"]) {
    const own = offers.filter((o) => o["@id"].includes(`#offer-${id}-`));
    assert.equal(own.length, 4, id);
    for (const o of own) assert.equal(o.url, "https://marketlube.in/pricing#crm-and-erp", `${id}: its /pricing section`);
  }
  assert.ok(!offers.some((o) => ["KWD", "OMR", "BHD"].includes(o.priceCurrency)), "the dinars print only on the proposal");
  const want = { INR: "India", AED: "United Arab Emirates", QAR: "Qatar", SAR: "Saudi Arabia" };
  for (const o of offers) {
    assert.equal(o.areaServed.name, want[o.priceCurrency]);
    assert.equal(o.itemOffered["@type"], "Service");
    const p = P.prices.find((x) => o["@id"].includes(`#offer-${x.id}-`));
    if (p.service === "erp-development") {
      assert.equal(o.itemOffered["@id"], undefined, "a page held out of search is never pointed at");
      assert.equal(o.itemOffered.name, p.name);
    } else {
      assert.equal(o.itemOffered["@id"], `https://marketlube.in/services/${p.service}#service`);
      assert.ok(Object.keys(o.itemOffered).length > 1, "never a bare @id reference (the lint needs it declared on the page)");
    }
  }
  assert.ok(!JSON.stringify(ld).includes('"Product"') && !/Rating|Review/.test(JSON.stringify(ld)));
});

test("Offers in seven currencies: Kuwait, Oman and Bahrain from dinar figures; a proposal-only row points at its proposal", () => {
  assert.deepEqual(O.COUNTRY, {
    INR: "India",
    AED: "United Arab Emirates",
    QAR: "Qatar",
    SAR: "Saudi Arabia",
    KWD: "Kuwait",
    OMR: "Oman",
    BHD: "Bahrain",
  });
  const page = "https://marketlube.in/proposals/dental-clinic-management-software";
  const kw = O.priceOffer("dental-core", "KWD", page, undefined, `${page}#price`);
  assert.equal(kw.priceSpecification.minPrice, 400);
  assert.equal(kw.priceSpecification.priceCurrency, "KWD");
  assert.equal(kw.areaServed.name, "Kuwait");
  assert.equal(kw.url, `${page}#price`, "the url a caller passes");
  assert.equal(kw.price, undefined);
  const care = O.priceOffer("dental-care", "OMR", page);
  assert.equal(care.priceSpecification["@type"], "UnitPriceSpecification");
  assert.equal(care.priceSpecification.minPrice, 50);
  assert.equal(care.url, "https://marketlube.in/pricing#crm-and-erp", "a listed row points at /pricing by default");
  assert.equal(O.priceOffer("dental-branch", "INR", page).url, `${page}#price`, "a proposal-only row points at its proposal's #price");
  assert.equal(O.PRICE_SECTION["dental-core"], "crm-and-erp");
  assert.equal(O.PRICE_SECTION["dental-care"], "crm-and-erp");
  for (const id of ["dental-branch", "dental-voice-flow", "dental-arabic", "dental-paylink", "dental-apps"]) assert.equal(O.PRICE_SECTION[id], "price", id);
  assert.throws(() => O.priceOffer("store-shopify", "KWD", page), /has no KWD figure/);
});

/* ———————————————— the lint's IT checks (scripts/lib/it-lint.mjs; IT plan §17.11) ———————————————— */

const IT = await import("./lib/it-lint.mjs");
const page = (main, head = "") =>
  `<html><head>${head}</head><body><header><a href="/">nav</a></header><main id="main">${main}</main><footer><p>Footer words</p></footer></body></html>`;

test("partner wording: a partner status in a title, H1, H2 or meta fails; an FAQ question asking it doesn't", () => {
  const html = page(`<h1>Custom ERP development</h1><h2>Why hire an Odoo implementation partner?</h2><details><summary>Are you an Odoo or Zoho partner?</summary><p>No. We aren't partners, resellers or certified implementers of Odoo or Zoho.</p></details>`);
  const hits = IT.partnerHeadHits(IT.headsOf(html, { title: "Zoho Partner in Kerala", description: "We build custom ERPs." }));
  assert.equal(hits.length, 2, hits.join("; "));
  assert.match(hits[0], /^title/);
  assert.match(hits[1], /^H2/);
  assert.deepEqual(IT.partnerHeadHits(IT.headsOf(page("<h2>Custom ERP or Odoo: which costs less?</h2>"), { title: "Custom ERP Development Company in Calicut, Kerala" })), []);
  assert.deepEqual(IT.partnerHeadHits([{ where: "H2", text: "Certified Odoo implementers in Kochi" }]).length, 1);
  // anywhere: "we are an Odoo …", never "we aren't an Odoo partner"
  assert.equal(IT.partnerTextHits("We are an Odoo gold partner in Kerala.").length, 1);
  assert.equal(IT.partnerTextHits("we're a Zoho partner").length, 1);
  assert.deepEqual(IT.partnerTextHits("We aren't an Odoo partner, and we build custom ERPs."), []);
  assert.deepEqual(IT.partnerTextHits("We are\nan Odoo shop"), [], "never across two blocks");
});

test("own-brand wording: \"Our own product\" beside Xale fails, as does \"Marketlube product\"; the house rule's words pass", () => {
  const card = IT.pageText(page(`<p>Case study · Our own product</p><h3>Xale CRM</h3>`));
  assert.equal(IT.ownBrandHits(card).length, 1, "a card's label beside the name, across blocks");
  assert.deepEqual(IT.ownBrandHits(IT.pageText(page(`<p>Case study · Built by the team behind Marketlube</p><h3>Xale CRM</h3>`))), []);
  assert.deepEqual(IT.ownBrandHits(`Our own product: ReelsBuddy, ${"x".repeat(100)} Xale`), [], "more than 80 characters away");
  assert.equal(IT.ownBrandHits("ReelsBuddy is a Marketlube product.").length, 1);
  assert.equal(IT.ownBrandHits("Xale, a Marketlube's product for academies").length, 1);
  assert.deepEqual(IT.ownBrandHits("From the house of Marketlube\nProducts our team built"), [], "a label and the heading after it are two blocks");
  assert.deepEqual(IT.ownBrandHits("Xale AI is shown as xale.in describes it, on our own product."), [], "the approved mid-sentence wording");
});

test("price consistency: a \"from\" figure must be one of our prices; ranges and listed quotes pass", () => {
  const allowed = IT.allowedValues(P.prices, [{ inr: 10000, aed: 400 }]);
  const ok = [
    "A custom-designed business website starts from ₹60,000 for up to 8 pages, and each extra page from ₹5,000, so 15 pages start from ₹95,000.",
    "A Shopify store starts from ₹1.2 lakh; in the UAE they start from AED 12,000 and AED 15,000.",
    "four to six linked modules with data migration from ₹12 lakh; a care plan from ₹10,000 a month; from AED 400 in the UAE",
    "Ad films usually range from ₹1.5 lakh to ₹6 lakh; plans from ₹500 to ₹8,000; from ₹20,000 a workflow to ₹10 lakh.",
    "IT support for 15 users from ₹11,000 a month.",
  ];
  assert.deepEqual(IT.priceMismatches(ok, allowed), []);
  const bad = IT.priceMismatches(["Business websites start from ₹55,000.", "Apps from AED 18,000 in the UAE.", "Retainers from ₹35,000 a month."], allowed);
  assert.deepEqual(bad.map((m) => m.figure), ["₹55,000", "AED 18,000", "₹35,000"]);
  // push 25 round 1, hole 1: "up to" after our own price is its scope, never the end of a range, so the figure is read
  assert.deepEqual(
    IT.priceMismatches(["A custom-designed business website starts from ₹55,000 for up to 8 pages.", "Plans start from ₹9,000 a month for up to 10 users."], allowed).map((m) => m.figure),
    ["₹55,000", "₹9,000"],
    "a wrong price before \"for up to …\" fails",
  );
  assert.deepEqual(IT.priceMismatches(["Plans start from ₹8,000 a month for up to 10 users, plus ₹600 a month for each extra user."], allowed), []);
  // hole 2: an add-on's unit word alone ("our pricing page") is no count, so ₹3.5 lakh (₹60,000 plus 58 pages) fails
  assert.deepEqual(
    IT.priceMismatches(["Our own starting prices are on our pricing page: a web app or portal from ₹3.5 lakh."], allowed).map((m) => m.figure),
    ["₹3.5 lakh"],
    "a figure after \"our pricing page\" is never a base plus pages",
  );
  assert.deepEqual(IT.priceMismatches(["Marketlube (our pricing page) | from ₹3.5 lakh: a web app or customer portal |"], allowed).map((m) => m.figure), ["₹3.5 lakh"]);
  assert.deepEqual(IT.priceMismatches(["With 7 extra pages the site starts from ₹95,000.", "For 12 users, plans start from ₹9,200 a month."], allowed), [], "a count of the unit before the figure");
  assert.deepEqual(IT.priceMismatches(["Retainers from ₹35,000 a month."], allowed, ["₹35,000"]), [], "a listed quote passes");
  assert.deepEqual(IT.priceMismatches(["Retainers from ₹35,000 a month."], allowed, []).map((m) => m.value), [35000], "never 10 users plus 45 more by chance");
  assert.deepEqual(IT.parseFigure("₹", "1.2", " lakh"), { cur: "INR", value: 120000 });
  assert.deepEqual(IT.parseFigure("AED ", "8,000"), { cur: "AED", value: 8000 });
  assert.deepEqual(IT.parseFigure("Rs. ", "5", " crore"), { cur: "INR", value: 50000000 });
  // a markdown table row and a post's prose
  const md = IT.markdownBlocks("Our own starting prices are on [our pricing page](/pricing): a small internal tool from ₹2 lakh.\n\n| Seller | Price |\n|---|---|\n| X | from ₹2.5 lakh |");
  assert.deepEqual(IT.priceMismatches(md, allowed).map((m) => m.figure), ["₹2.5 lakh"]);
});

test("sample screens: a labelled figure passes; a missing alt prefix, caption, stray sample image or case-study use fails", () => {
  const good = `<figure data-sample="true" class="w-full"><div><img alt="Sample screen: an AI accounting dashboard with receivables due this week. Made-up data." src="/_img/2048/samples/erp-ai-accounting.webp"></div><figcaption data-lint-template="">Sample screen with made-up data, designed for this page. Not a client's system, and not one of our own products.</figcaption></figure>`;
  assert.deepEqual(IT.sampleGaps("/services/erp-development", page(good)), []);
  const noAlt = good.replace("Sample screen: an", "An");
  assert.match(IT.sampleGaps("/services/erp-development", page(noAlt)).join(), /alt starts "Sample screen:"/);
  const noCap = good.replace(/<figcaption[\s\S]*<\/figcaption>/, "<figcaption>Our accounting dashboard.</figcaption>");
  assert.match(IT.sampleGaps("/services/erp-development", page(noCap)).join(), /doesn't say "Sample screen"/);
  assert.match(IT.sampleGaps("/services/erp-development", page(good.replace(/<figcaption[\s\S]*<\/figcaption>/, ""))).join(), /no caption/);
  const stray = `<img alt="Dashboard" src="/samples/erp-ai-accounting.webp">`;
  assert.match(IT.sampleGaps("/services/erp-development", page(stray)).join(), /outside a data-sample figure/);
  const cld = `<img alt="x" src="https://res.cloudinary.com/dihhxzfq3/image/upload/f_auto/samples/app-field-sales.webp">`;
  assert.equal(IT.sampleGaps("/", page(cld)).length, 1, "keyed on samples/ in any src, Cloudinary too");
  assert.match(IT.sampleGaps("/case-studies/reelsbuddy", page(good)).join(), /case study or work page/);
  assert.match(IT.sampleGaps("/work/x", page(good)).join(), /case study or work page/);
  const og = page("", `<meta property="og:image" content="https://marketlube.in/samples/erp-ai-accounting.webp">`);
  assert.match(IT.sampleGaps("/services/erp-development", og).join(), /share card/);
});

test("overlap among the IT siblings: over 20% of the smaller page's 8-word sequences fails", () => {
  const own = (k) => Array.from({ length: 300 }, (_, i) => `${k}${i}`).join(" ");
  const a = own("a");
  const copied = `${a.split(" ").slice(0, 90).join(" ")} ${own("c").split(" ").slice(0, 210).join(" ")}`;
  const rows = IT.siblingOverlap([
    { path: "/services/crm-development", text: a },
    { path: "/services/ai-automation", text: copied },
    { path: "/pricing", text: own("p") },
  ]);
  assert.equal(rows[0].a, "/services/crm-development");
  assert.equal(rows[0].b, "/services/ai-automation");
  assert.ok(rows[0].share > IT.OVERLAP_MAX, `${rows[0].share}`);
  assert.ok(rows.slice(1).every((r) => r.share <= IT.OVERLAP_MAX));
  assert.equal(
    IT.IT_PAGES.length,
    31,
    "the nine IT service pages, /pricing, the Calicut page, the six Gulf country web pages (27 Oct 2026) and the fourteen industry website pages (28 Oct 2026)",
  );
  assert.deepEqual(IT.GCC_WEB_PAGES, ["dubai", "saudi-arabia", "qatar", "kuwait", "bahrain", "oman"].map((k) => `/website-development-company-${k}`));
});

test("unique facts: numbers, dates and names no sibling carries; a page under five fails", () => {
  const f = IT.factsOf([
    "ReelsBuddy's dashboards showed 5,408 leads handled on 28 September 2026.",
    "For ZAJEL, a Dubai courier, we designed the portal its clients use with Dubai Customs.",
    "Business websites start from ₹60,000 (AED 8,000 in the UAE); support runs at 15 to 20% a year.",
  ]);
  for (const x of ["reelsbuddy", "5,408", "28 september 2026", "zajel", "dubai customs", "₹60,000", "aed 8,000", "uae", "20%"]) assert.ok(f.has(x), x);
  for (const x of ["for zajel", "business", "for", "a"]) assert.ok(!f.has(x), `not "${x}"`);
  // a lone sentence opener is a name only when it is written with its capital mid-sentence somewhere
  assert.ok(IT.factsOf(["Tally holds the books.", "We still use Tally."]).has("tally"));
  assert.ok(!IT.factsOf(["Most firms run on spreadsheets."]).has("most"));
  const rows = IT.uniqueFacts([
    { path: "/services/erp-development", blocks: ["Tally, Odoo and Zoho cost 5,408 a year, from 1 August 2023, with GSTIN and TRN fields on the Fatoora portal."] },
    { path: "/services/custom-software-development", blocks: ["We use Tally and Odoo and Zoho."] },
    { path: "/pricing", blocks: ["Prices in AED, QAR and SAR."] },
  ]);
  const erp = rows.find((r) => r.path === "/services/erp-development");
  const sw = rows.find((r) => r.path === "/services/custom-software-development");
  assert.ok(erp.unique.length >= IT.UNIQUE_MIN, erp.unique.join(", "));
  assert.ok(!erp.unique.includes("tally"), "Tally opens the ERP sentence, and the software page carries it too");
  assert.equal(sw.unique.length, 0, "every name it carries, a sibling carries too");
});

/* ———————————————— the dental proposal's prices in the lint (11 Oct 2026, the dental build manifest §6.B item 8) ———————————————— */

test("price lint, seven currencies: \"from KWD 400\" passes and \"from KWD 450\" fails on the dental page; INR figures are read", () => {
  const PAGE = "/proposals/dental-clinic-management-software";
  const allowed = IT.allowedValues(P.prices, [], { path: PAGE });
  assert.deepEqual(IT.priceMismatches(["Odanta Core starts from KWD 400 in Kuwait."], allowed), []);
  assert.deepEqual(IT.priceMismatches(["Odanta Core starts from KWD 450 in Kuwait."], allowed).map((m) => [m.cur, m.value]), [["KWD", 450]]);
  // the proposals' house style ("INR 1,00,000") is read, and a wrong one fails
  assert.deepEqual(IT.priceMismatches(["Odanta Core, from INR 1,00,000."], allowed), []);
  assert.deepEqual(IT.priceMismatches(["Odanta Core, from INR 1,10,000."], allowed).map((m) => [m.cur, m.value]), [["INR", 110000]]);
  // each currency against its own set: QAR and SAR the Gulf figure, OMR and BHD from dinar
  assert.deepEqual(IT.priceMismatches(["from QAR 5,000", "from SAR 5,000", "from OMR 500", "from BHD 500", "care from KWD 40 a month"], allowed), []);
  assert.deepEqual(IT.priceMismatches(["from OMR 520", "from BHD 5,000", "from QAR 400"], allowed).map((m) => `${m.cur} ${m.value}`), ["OMR 520", "BHD 5000", "QAR 400"]);
  // a merged figure is read as its last currency
  assert.deepEqual(IT.priceMismatches(["From AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500"], allowed), []);
  assert.deepEqual(IT.priceMismatches(["From AED, QAR or SAR 6,000"], allowed).map((m) => `${m.cur} ${m.value}`), ["SAR 6000"]);
  assert.deepEqual(IT.parseFigure("KWD ", "400"), { cur: "KWD", value: 400 });
  assert.deepEqual(IT.parseFigure("INR ", "1,00,000"), { cur: "INR", value: 100000 });
  assert.deepEqual(IT.parseFigure("₹", "2", " lakh"), { cur: "INR", value: 200000 });
  // a range in any of the seven currencies is a market range, skipped
  assert.deepEqual(IT.priceMismatches(["Plans run from KWD 12 to KWD 30 a month."], allowed), []);
});

test("price lint: a row only a proposal prints counts only on its page and the posts that sell it", () => {
  const PAGE = "/proposals/dental-clinic-management-software";
  const branch = "Each further branch, from INR 25,000 (KWD 120).";
  const kwd = ["Each further branch, from KWD 120."];
  assert.deepEqual(IT.priceMismatches(kwd, IT.allowedValues(P.prices, [], { path: PAGE })), [], "on the proposal");
  assert.deepEqual(IT.priceMismatches(kwd, IT.allowedValues(P.prices, [], { path: "/blog/dental-software-cost-india" })), [], "on a dental post");
  assert.deepEqual(IT.priceMismatches(kwd, IT.allowedValues(P.prices, [], { path: "/pricing" })).map((m) => `${m.cur} ${m.value}`), ["KWD 120"], "never on /pricing");
  assert.deepEqual(IT.priceMismatches(kwd, IT.allowedValues(P.prices, [])).map((m) => `${m.cur} ${m.value}`), ["KWD 120"], "nor anywhere unnamed");
  // INR 25,000 is also the logged workflow's list price, so that figure passes anywhere
  assert.deepEqual(IT.priceMismatches([branch], IT.allowedValues(P.prices, [], { path: "/pricing" })), []);
  assert.equal(IT.proposalRowAllowed(P.getPrice("dental-arabic"), PAGE), true);
  assert.equal(IT.proposalRowAllowed(P.getPrice("dental-arabic"), "/services/ai-automation"), false);
  assert.equal(IT.proposalRowAllowed(P.getPrice("dental-core"), "/pricing"), true, "a listed row counts everywhere");
  for (const slug of IT.DENTAL_PRICE_POSTS) assert.ok(IT.PRICE_POSTS.includes(slug), `${slug} is a price post`);
  assert.equal(IT.DENTAL_PRICE_POSTS.length, 7);
});

test("price lint: the exemption is a client's quote only (SafarDesk exempt, the dental page checked)", () => {
  assert.equal(IT.isClientQuotePath("/proposals/school-transport-management-system-kuwait"), true);
  assert.equal(IT.pricePagePath("/proposals/school-transport-management-system-kuwait"), false);
  assert.equal(IT.isClientQuotePath("/proposals/dental-clinic-management-software"), false);
  assert.equal(IT.pricePagePath("/proposals/dental-clinic-management-software"), true);
  assert.equal(IT.pricePagePath("/proposals"), false, "the hub prints no prices");
  assert.deepEqual(
    [...IT.OPEN_PROPOSAL_PATHS],
    ["/proposals/construction-erp-software", "/proposals/pet-care-management-software", "/proposals/dental-clinic-management-software"],
    "Lintora and Tailora (11 Oct 2026), then Odanta",
  );
});

test("unique facts read the seven currencies' money", () => {
  const f = IT.factsOf(["Odanta Core starts at INR 1,00,000, KWD 400, OMR 500 or BHD 500."]);
  for (const x of ["inr 1,00,000", "kwd 400", "omr 500", "bhd 500"]) assert.ok(f.has(x), x);
});

test("proposal JSON-LD: an open proposal's seven minPrice Offers pass; price, a missing currency, Product or an undated film fail", () => {
  const offer = (c, n) => ({ "@type": "Offer", priceCurrency: c, priceSpecification: { "@type": "PriceSpecification", minPrice: n, priceCurrency: c } });
  const seven = ["INR", "AED", "QAR", "SAR", "KWD", "OMR", "BHD"];
  const svc = { "@type": "Service", offers: seven.map((c) => offer(c, 1)) };
  assert.deepEqual(IT.proposalLdGaps([svc], { open: true, currencies: seven }), []);
  assert.match(IT.proposalLdGaps([{ ...svc, offers: svc.offers.slice(1) }], { open: true, currencies: seven }).join(), /want one each/);
  const priced = { ...svc, offers: [...svc.offers.slice(1), { ...offer("INR", 1), price: "100000" }] };
  assert.match(IT.proposalLdGaps([priced], { open: true, currencies: seven }).join(), /states price/);
  assert.match(IT.proposalLdGaps([svc, { "@type": "Product" }], { open: true, currencies: seven }).join(), /Product markup/);
  assert.match(IT.proposalLdGaps([{ "@type": "FAQPage" }]).join(), /FAQPage/);
  assert.match(IT.proposalLdGaps([{ "@type": "VideoObject", uploadDate: "2026-10-11" }]).join(), /dated uploadDate/);
  assert.deepEqual(IT.proposalLdGaps([{ "@type": "VideoObject", uploadDate: "2026-10-11T00:00:00+05:30" }]), []);
  // a client proposal (SafarDesk: one Offer with its quote's price) is not held to the open rules
  assert.deepEqual(IT.proposalLdGaps([{ "@type": "Service", offers: { "@type": "Offer", price: "250000", priceCurrency: "INR" } }]), []);
});

test("proposal family: over 20% shared 8-word sequences, or fewer than 5 facts of its own, fails", () => {
  const own = (k) => Array.from({ length: 300 }, (_, i) => `${k}${i}`).join(" ");
  const a = own("a");
  const copied = `${a.split(" ").slice(0, 120).join(" ")} ${own("c").split(" ").slice(0, 180).join(" ")}`;
  const fam = IT.familyGaps([
    { path: "/proposals/a", text: a, blocks: ["For a company in Kuwait: 60 vehicles, INR 2,50,000, 10 October 2026, KNET, SafarDesk."] },
    { path: "/proposals/b", text: copied, blocks: ["For a clinic in Kochi: 14 chairs, INR 1,00,000, 11 October 2026, NABIDH, Odanta."] },
  ]);
  assert.equal(fam.overlaps.length, 1);
  assert.ok(fam.overlaps[0].share > IT.OVERLAP_MAX);
  assert.equal(fam.thin.length, 0, "each carries five facts of its own");
  const thin = IT.familyGaps([
    { path: "/proposals/a", text: a, blocks: ["Kuwait and Kochi, INR 1,00,000."] },
    { path: "/proposals/b", text: own("b"), blocks: ["Kuwait and Kochi, INR 1,00,000, Odanta."] },
  ]);
  assert.equal(thin.overlaps.length, 0);
  assert.deepEqual(thin.thin.map((r) => r.path), ["/proposals/a", "/proposals/b"]);
});

/* ———————————————— the pet care proposal's prices (Tailora, 11 Oct 2026, docs/research/pets-2026-10-11/plan.md §6) ———————————————— */

test("prices.ts: the pet care proposal's 7 rows (Tailora) on Odanta's ladder, all printed on its page alone", () => {
  for (const p of P.prices.filter((x) => PETS[x.id])) {
    const [service, inr, gulf, unit, timeline, dinar, markets, listedOn] = PETS[p.id];
    assert.equal(p.service, service, p.id);
    assert.deepEqual(p.from, { inr, aed: gulf, qar: gulf, sar: gulf }, p.id);
    assert.equal(p.unit, unit, p.id);
    assert.equal(p.timeline, timeline, p.id);
    assert.deepEqual(p.dinar, dinar, p.id);
    assert.deepEqual([...p.markets], markets, p.id);
    assert.equal(p.listedOn, listedOn, p.id);
    assert.equal(p.page, TAILORA, p.id);
    assert.equal(p.extra, undefined, p.id);
    assert.equal(p.includesHosting, p.id === "pets-care" ? true : undefined, p.id);
    assert.equal(p.source, P.PETS_PRICE_SOURCE, p.id);
    for (const s of [p.name, p.scope, p.timeline, p.detail ?? ""]) {
      assert.doesNotMatch(s, /—|\s–\s/, `${p.id}: a dash in "${s}"`);
      assert.doesNotMatch(s, /\bstudio\b|\bbest\b/i, `${p.id}: "${s}"`);
    }
    // the same figures as the dental row of the same rung: one ladder for every open proposal
    const twin = P.getPrice(p.id.replace(/^pets-/, "dental-"));
    assert.deepEqual([p.from, p.dinar, p.unit], [twin.from, twin.dinar, twin.unit], `${p.id} = ${twin.id}`);
  }
  assert.deepEqual(
    P.prices.filter((x) => PETS[x.id]).map((x) => x.name),
    ["Tailora Core", "Tailora: each further branch", "Tailora care with hosting", "Tailora Voice: each further call flow", "Tailora in Arabic", "Tailora online payments", "Pet parent app in the stores"],
  );
  assert.ok(!P.listedPrices.some((x) => PETS[x.id]), "no Tailora row on /pricing until the founder lists it (W10)");
  assert.equal(F.marketsLine("pets-core"), "INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500");
  assert.equal(F.marketsLine("pets-care"), "INR 2,000 · AED, QAR or SAR 500 · KWD 40 · OMR or BHD 50 a month");
  for (const id of Object.keys(PETS)) {
    assert.equal(O.PRICE_SECTION[id], "price", id);
    assert.equal(IT.proposalRowAllowed(P.getPrice(id), TAILORA), true, `${id} on its page`);
    assert.equal(IT.proposalRowAllowed(P.getPrice(id), "/proposals/dental-clinic-management-software"), false, `${id} never on Odanta's page`);
    assert.equal(IT.proposalRowAllowed(P.getPrice(id), "/pricing"), false, `${id} never on /pricing`);
  }
});

/* ———————————————— the construction ERP proposal's prices (Lintora, 11 Oct 2026, docs/research/construction-2026-10-11/pricing.md §7) ———————————————— */

test("prices.ts: the construction ERP proposal's 10 rows (Lintora), all printed on its page alone", () => {
  const rows = P.prices.filter((x) => CONSTRUCTION[x.id]);
  assert.equal(rows.length, 10);
  for (const p of rows) {
    const [service, inr, gulf, unit, timeline, dinar, markets, listedOn] = CONSTRUCTION[p.id];
    assert.equal(p.service, service, p.id);
    assert.deepEqual(p.from, { inr, aed: gulf, qar: gulf, sar: gulf }, p.id);
    assert.equal(p.unit, unit, p.id);
    assert.equal(p.timeline, timeline, p.id);
    assert.deepEqual(p.dinar, dinar, p.id);
    assert.deepEqual([...p.markets], markets, p.id);
    assert.equal(p.listedOn, listedOn, p.id);
    assert.equal(p.page, LINTORA, p.id);
    assert.equal(p.extra, undefined, p.id);
    assert.equal(p.includesHosting, p.id === "construction-care" ? true : undefined, p.id);
    assert.equal(p.source, P.CONSTRUCTION_PRICE_SOURCE, p.id);
    for (const s of [p.name, p.scope, p.timeline, p.detail ?? ""]) {
      assert.doesNotMatch(s, /—|\s–\s/, `${p.id}: a dash in "${s}"`);
      assert.doesNotMatch(s, /\bstudio\b|\bbest\b|\btop\b|#1/i, `${p.id}: "${s}"`);
    }
    // DINAR_RULE reproduces every KWD, OMR and BHD figure from the AED figure, unchanged
    for (const key of ["kwd", "omr", "bhd"]) {
      assert.equal(p.dinar[key], dinarByRule(p.from.aed, P.DINAR_RULE.usdPegs[key]), `${p.id} ${key}`);
    }
  }
  assert.deepEqual(rows.map((x) => x.id), Object.keys(CONSTRUCTION), "pricing.md §7's order, after the pet care rows");
  assert.deepEqual(rows.map((x) => x.name), [
    "Lintora Core",
    "Lintora care with hosting",
    "Lintora: each further branch",
    "Lintora: each further company",
    "Live site view: each further site",
    "Gulf payroll pack, one country",
    "Lintora in Arabic",
    "Developer sales",
    "Lintora online payments",
    "Client app in the stores",
  ]);
  assert.ok(!P.listedPrices.some((x) => CONSTRUCTION[x.id]), "no Lintora row on /pricing until the founder releases the page (PD13)");
  assert.equal(F.marketsLine("construction-core"), "INR 1,40,000 · AED, QAR or SAR 5,500 · KWD 450 · OMR or BHD 550");
  assert.equal(F.marketsLine("construction-care"), "INR 3,000 · AED, QAR or SAR 500 · KWD 40 · OMR or BHD 50 a month");
  assert.equal(F.marketsLine("construction-site-view"), "INR 1,000 · AED, QAR or SAR 250 · KWD 20 · OMR or BHD 25 a month");
  // the Gulf-only rows never print their rupee figure
  for (const id of ["construction-payroll-gcc", "construction-arabic"]) assert.doesNotMatch(F.marketsLine(id), /INR/, id);
  for (const id of Object.keys(CONSTRUCTION)) {
    assert.equal(O.PRICE_SECTION[id], "price", id);
    assert.equal(IT.proposalRowAllowed(P.getPrice(id), LINTORA), true, `${id} on its page`);
    assert.equal(IT.proposalRowAllowed(P.getPrice(id), "/blog/construction-erp-cost-india"), true, `${id} on CN1`);
    assert.equal(IT.proposalRowAllowed(P.getPrice(id), ODANTA), false, `${id} never on Odanta's page`);
    assert.equal(IT.proposalRowAllowed(P.getPrice(id), TAILORA), false, `${id} never on Tailora's page`);
    assert.equal(IT.proposalRowAllowed(P.getPrice(id), "/pricing"), false, `${id} never on /pricing`);
  }
  assert.deepEqual(IT.CONSTRUCTION_PRICE_POSTS, [
    "construction-erp-cost-india",
    "construction-software-kerala",
    "construction-software-uae",
    "construction-software-saudi-arabia",
    "construction-payroll-wps-gcc",
    "construction-erp-vs-site-app",
    "construction-crm-contractors",
    "construction-software-cost-gcc",
  ]);
  for (const s of IT.CONSTRUCTION_PRICE_POSTS) assert.ok(IT.PRICE_POSTS.includes(s), `${s} in PRICE_POSTS`);
  assert.deepEqual(IT.PROPOSAL_ROW_POSTS[LINTORA], IT.CONSTRUCTION_PRICE_POSTS.map((s) => `/blog/${s}`));
});

test("prices.ts: Lintora's core is the founder's USD 1,500, at the source line's rates (pricing.md §4.1, §4.2)", () => {
  const src = P.CONSTRUCTION_PRICE_SOURCE;
  const usd = Number(/from USD ([\d,]+)/.exec(src)?.[1].replace(/,/g, ""));
  const inrPerUsd = Number(/INR (\d+\.\d+) a dollar/.exec(src)?.[1]);
  const aedPerUsd = Number(/dirham's (\d+\.\d+) peg/.exec(src)?.[1]);
  assert.deepEqual([usd, inrPerUsd, aedPerUsd], [1500, 96.7733, AED_PER_USD], "the dollar figure and the two rates the source line names");
  // round down to the first step that lands within 5% of the exact value, as DINAR_RULE does
  const byRule = (exact, steps) => {
    for (const step of steps) {
      const v = Math.floor(exact / step) * step;
      if (v >= exact * 0.95) return { v, step };
    }
    return undefined;
  };
  const core = P.getPrice("construction-core");
  // rupees: 1,500 × 96.7733 = 1,45,159.95; the 50,000 step (1,00,000) is 31% below, the 10,000 step (1,40,000) 3.55%
  assert.deepEqual(byRule(usd * inrPerUsd, [50000, 10000, 5000]), { v: 140000, step: 10000 });
  assert.equal(core.from.inr, 140000);
  assert.ok(core.from.inr <= usd * inrPerUsd && core.from.inr >= usd * inrPerUsd * 0.95, "INR 1,40,000 is within 5% below USD 1,500");
  // the one Gulf figure: 1,500 × 3.6725 = 5,508.75; the 1,000 step (5,000) is 9.2% below, the 500 step (5,500) 0.16%
  assert.deepEqual(byRule(usd * aedPerUsd, [1000, 500]), { v: 5500, step: 500 });
  assert.equal(core.from.aed, 5500);
});

/* ———————————————— the subscription (the founder, 13 Oct 2026): no row, no figure, no Offer ———————————————— */

const XLG = await import("./lib/xale-lint.mjs");

/** Every string a row or an Offer can print: no price for each user among them */
const NO_PER_USER = /\ba user\b|\bper user\b|\beach user\b|\/\s*user\b/i;

test("prices.ts: the subscription has no row and no figure; two sentences say it, in xale.in's words", () => {
  // the row of 12 Oct 2026 and everything that existed only for it are gone
  assert.ok(!P.PRICE_IDS.includes(SAAS));
  assert.throws(() => P.getPrice(SAAS), /has no price "xale-saas"/);
  for (const k of ["SAAS_PRICE_ID", "SAAS_OURS_LINE", "SAAS_PRICE_SOURCE"]) assert.equal(P[k], undefined, `prices.ts still exports ${k}`);
  assert.equal(F.saasLine, undefined, "price.ts still exports saasLine");
  assert.equal(P.prices.at(-1).id, "construction-apps", "the list ends where it did before the row: every row keeps its place");
  // no row is charged for each user, and none is a subscription under another id
  assert.deepEqual(P.prices.filter((x) => "per" in x).map((x) => x.id), [], "no row carries a per-user unit");
  for (const p of P.prices) {
    assert.doesNotMatch(`${p.id} ${p.name} ${p.scope} ${p.detail ?? ""}`, /subscription|saas|a user\b|per user|each user/i, p.id);
    assert.ok(!(p.from.inr === 1000 && p.from.aed === 50), `${p.id}: the withdrawn pair of figures`);
  }
  assert.ok(!P.PRICE_IDS.some((id) => /enterprise|subscription|saas/.test(id)), "no enterprise or subscription row");
  // the one per-user figure the list keeps is IT support's add-on, as before the release
  assert.deepEqual(P.prices.filter((x) => x.extra?.per === "user").map((x) => x.id), ["it-support"]);
  // the two approved sentences, word for word (docs/CONTENT-AUTHORING.md 5a)
  assert.equal(
    P.SUBSCRIPTION_LINE,
    "As a subscription, it runs on one of Xale's own plans: priced per workspace, with every feature included and no per-user licence, as Xale's pricing page lists them.",
  );
  assert.equal(P.ENTERPRISE_LINE, "Enterprise custom deployment and enterprise pricing are available on request.");
  for (const s of [P.SUBSCRIPTION_LINE, P.ENTERPRISE_LINE]) {
    // never a figure, ours or Xale's
    assert.doesNotMatch(s, /\d|₹|\bINR\b|\bAED\b|\bQAR\b|\bSAR\b|\bRs\b/, s);
    assert.doesNotMatch(s, /—|\s–\s/, `a dash in "${s}"`);
    assert.doesNotMatch(s, /\bstudio\b|\bbest\b|\btop\b|#1/i, s);
    // and they pass the phrase gate, as copy in a page and in a post
    assert.deepEqual(XLG.phraseHits("src/app/pricing/page.tsx", `export const a = ${JSON.stringify(s)};`).filter((h) => !h.allowed), [], s);
    assert.deepEqual(XLG.phraseHits("src/content/blog/some-post.md", s).filter((h) => !h.allowed), [], s);
  }
  // the words a page links to xale.in/pricing are in the sentence, once
  assert.equal(P.SUBSCRIPTION_LINE.split("Xale's pricing page").length - 1, 1);
  // the CRM page's prices are its two builds again, and its one line names the smaller
  assert.deepEqual(P.pricesFor("crm-development").map((x) => x.id), ["crm-focused", "crm-whatsapp"]);
  assert.equal(P.LEAD_PRICE["crm-development"], "crm-focused");
  // nothing in the three files prints the withdrawn figure as copy (their comments may name it to forbid it)
  for (const f of ["src/content/prices.ts", "src/lib/price.ts", "src/lib/offers.ts"]) {
    const text = readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
    assert.deepEqual(XLG.phraseHits(f, text).filter((h) => !h.allowed).map((h) => `${h.line} ${h.phrase}`), [], f);
    assert.doesNotMatch(XLG.copyMap(f, text), /xale-saas|1,?000\s+(?:a|per)\s+user/i, f);
  }
});

test("price.ts: no helper prints a price for each user, and every row prints as it did", () => {
  for (const p of P.prices) {
    const tail = p.unit === "month" ? " a month" : "";
    assert.equal(F.priceIn(p.id, "in"), `${F.lakh(p.from.inr)}${tail}`, p.id);
    assert.equal(F.priceIn(p.id, "ae"), `${F.aed(p.from.aed)}${tail}`, p.id);
    assert.equal(F.priceIn(p.id, "qa"), `${F.qar(p.from.qar)}${tail}`, p.id);
    assert.equal(F.priceIn(p.id, "sa"), `${F.sar(p.from.sar)}${tail}`, p.id);
    assert.equal(F.fromIn(p.id, "QAR"), `${F.qar(p.from.qar)}${tail}`, p.id);
    assert.equal(F.fromLine(p.id), `from ${F.lakh(p.from.inr)}${tail} (${F.aed(p.from.aed)}${tail} in the UAE)`, p.id);
    const printed = [
      ...["in", "ae", "qa", "sa"].map((m) => F.priceIn(p.id, m)),
      F.fromLine(p.id),
      F.fromLine(p.id, ["in", "ae", "qa", "sa"]),
      F.fromLine(p.id, ["ae", "qa", "sa"]),
      F.marketsLine(p.id),
      ...F.marketsFor(p.id).map((c) => F.fromIn(p.id, c)),
    ];
    for (const s of printed) assert.doesNotMatch(s, NO_PER_USER, `${p.id}: "${s}"`);
  }
  // an add-on for each extra user is the one per-user wording a helper prints, as before the release
  assert.equal(F.extraLine("it-support"), "₹600 a user a month (60 in AED, QAR or SAR)");
  assert.deepEqual(P.PRICE_IDS.filter((id) => NO_PER_USER.test(F.extraLine(id) ?? "")), ["it-support"]);
  assert.equal(F.extraLine("web-site"), "₹5,000 a page (500 in AED, QAR or SAR)");
});

test("Offers: none carries a per-user unit, on /pricing, on a service page or for any row in any currency", () => {
  const url = "https://marketlube.in/pricing";
  /** An Offer's specification is a build's PriceSpecification or a plan's per month: no user, no reference quantity */
  const plain = (o, p, c, at) => {
    const min = F.figureIn(p.id, c);
    assert.deepEqual(
      o.priceSpecification,
      p.unit === "month"
        ? { "@type": "UnitPriceSpecification", minPrice: min, priceCurrency: c, valueAddedTaxIncluded: false, unitCode: "MON", unitText: "month" }
        : { "@type": "PriceSpecification", minPrice: min, priceCurrency: c, valueAddedTaxIncluded: false },
      at,
    );
    assert.equal(o.priceSpecification.referenceQuantity, undefined, at);
    assert.doesNotMatch(JSON.stringify(o), /"unitText":"user"|"unitCode":"C62"|referenceQuantity|\ba user\b|per user/i, at);
    assert.doesNotMatch(`${o["@id"]} ${o.name}`, /saas|subscription/i, at);
    assert.equal(o.price, undefined, at);
  };
  // every row, in every currency it has
  let checked = 0;
  for (const p of P.prices) {
    for (const c of F.marketsFor(p.id)) {
      plain(O.priceOffer(p.id, c, url), p, c, `${p.id} ${c}`);
      checked++;
    }
  }
  assert.ok(checked >= P.prices.length * 4 - 8, `${checked} Offers read`);
  // the withdrawn row cannot be offered, and has no section on /pricing
  assert.throws(() => O.priceOffer(SAAS, "INR", url), /has no price "xale-saas"/);
  assert.equal(O.PRICE_SECTION[SAAS], undefined);
  assert.deepEqual(Object.keys(O.PRICE_SECTION).sort(), [...P.PRICE_IDS].sort(), "a section for each row, and for nothing else");
  // /pricing's catalogue, as the page builds it
  const ld = O.pricingJsonLd({ name: "n", description: "d", listed: (slug) => ({ name: `Name of ${slug}` }) });
  const offers = ld.mainEntity.itemListElement;
  assert.equal(offers.length, P.listedPrices.length * 4);
  for (const o of offers) {
    const p = P.prices.find((x) => o["@id"].includes(`#offer-${x.id}-`));
    assert.ok(p, o["@id"]);
    plain(o, p, o.priceCurrency, o["@id"]);
  }
  assert.doesNotMatch(JSON.stringify(ld), /xale-saas|On subscription|"unitText":"user"/);
  // every service page's Offers
  for (const s of services) {
    for (const o of O.serviceOffers(s)) plain(o, P.prices.find((x) => o["@id"].includes(`#offer-${x.id}-`)), o.priceCurrency, o["@id"]);
    assert.ok(!(s.priceIds ?? []).includes(SAAS), `${s.slug} offers the withdrawn row`);
  }
});

test("price lint: a per-user figure has no rule of its own; \"from ₹1,000 a user a month\" fails as any figure that is not ours", () => {
  const packs = [{ inr: 10000, aed: 400 }];
  const allowed = IT.allowedValues(P.prices, packs, { path: "/pricing" });
  // the rule that passed the subscription's figure beside "a user" is gone with the row
  assert.equal(IT.perUnitWords, undefined);
  assert.deepEqual(Object.keys(allowed).sort(), [...IT.CURRENCIES, "combos"].sort(), "the plain sets and the add-on sums, nothing for a unit");
  assert.ok(!allowed.INR.has(1000) && !allowed.AED.has(50) && !allowed.QAR.has(50) && !allowed.SAR.has(50));
  // the withdrawn price, as the helpers printed it on /pricing, a service page, a proposal and a post: every form fails
  const withdrawn = [
    "from ₹1,000 a user a month",
    "Or as SaaS on a Xale workspace, from ₹1,000 a user a month (AED, QAR or SAR 50 a user a month in the Gulf).",
    "In the UAE from AED 50 a user a month; in Qatar from QAR 50 a user a month; in Saudi Arabia from SAR 50 a user a month.",
    "On subscription from INR 1,000 a user a month.",
    "The subscription starts from ₹1,000 per user per month.",
    "On subscription from ₹1,000 a month for each user.",
    "Priced per user: from ₹1,000 a month.",
  ];
  assert.deepEqual(
    IT.priceMismatches(withdrawn, allowed).map((m) => `${m.cur} ${m.value}`),
    ["INR 1000", "INR 1000", "AED 50", "QAR 50", "SAR 50", "INR 1000", "INR 1000", "INR 1000", "INR 1000"],
  );
  for (const path of [undefined, "/services/crm-development", "/web-design-company-calicut", ODANTA, TAILORA, "/blog/custom-software-development-cost-india"])
    assert.equal(IT.priceMismatches(withdrawn, IT.allowedValues(P.prices, packs, { path })).length, 9, `on ${path}`);
  // on Lintora's page INR 1,000 is its own row (live view at each further site, a month), so the price lint reads the
  // rupee figure as that row's there; the phrase gate is what fails it as a per-user price, there and everywhere
  assert.deepEqual(IT.priceMismatches(withdrawn, IT.allowedValues(P.prices, packs, { path: LINTORA })).map((m) => `${m.cur} ${m.value}`), ["AED 50", "QAR 50", "SAR 50"]);
  for (const s of withdrawn) {
    const hits = XLG.phraseHits("src/content/proposals/construction-erp-software.ts", `export const a = ${JSON.stringify(`A CRM on Xale as a subscription. ${s}`)};`).filter((h) => !h.allowed);
    assert.ok(hits.some((h) => h.phrase === "₹1,000 a user a month" || h.phrase === "a user a month"), `the phrase gate lets through: ${s}`);
  }
  // a wrong figure fails too, in rupees and in the Gulf, with the unit beside it or not
  assert.deepEqual(
    IT.priceMismatches(["On subscription from ₹900 a user a month.", "from AED 45 a user a month", "A CRM on Xale from ₹1,000.", "Plans from AED 50 a month.", "A custom CRM from ₹1,000 for up to 10 users."], allowed).map((m) => `${m.cur} ${m.value}`),
    ["INR 900", "AED 45", "INR 1000", "AED 50", "INR 1000"],
  );
  // Lintora's own INR 1,000 a month (live view at each further site) still passes on its page, and only there
  const site = [`Live view at each further site from ${F.fromIn("construction-site-view", "INR")}.`];
  assert.deepEqual(IT.priceMismatches(site, IT.allowedValues(P.prices, packs, { path: LINTORA })), []);
  assert.deepEqual(IT.priceMismatches(site, allowed).map((m) => m.value), [1000]);
  // the add-on rule is as it was: a count of users before the figure, IT support's base plus k users
  assert.deepEqual(IT.priceMismatches(["IT support for 15 users from ₹11,000 a month.", "For 12 users, plans start from ₹9,200 a month."], allowed), []);
});
