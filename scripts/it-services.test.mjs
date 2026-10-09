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

test("prices.ts: the plan's 21 prices, word for word; one Gulf figure in AED, QAR and SAR", () => {
  assert.equal(P.prices.length, 21);
  assert.deepEqual([...P.PRICE_IDS], Object.keys(PLAN), "the plan's ids, in its order");
  for (const p of P.prices) {
    const [service, inr, gulf, unit, timeline, extra] = PLAN[p.id];
    assert.equal(p.service, service, p.id);
    assert.deepEqual(p.from, { inr, aed: gulf, qar: gulf, sar: gulf }, p.id);
    assert.equal(p.unit, unit, p.id);
    assert.equal(p.timeline, timeline, p.id);
    assert.deepEqual(p.extra, extra, p.id);
    assert.equal(p.source, "Marketlube IT price list, 9 Oct 2026 (pricing delegated by the founder, 8 Oct 2026)");
    for (const s of [p.name, p.scope, p.timeline]) {
      assert.doesNotMatch(s, /—|\s–\s/, `${p.id}: a dash in "${s}"`);
      assert.doesNotMatch(s, /\bstudio\b|\bbest\b/i, `${p.id}: "${s}"`);
    }
    assert.equal(P.getPrice(p.id), p);
  }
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
  assert.ok(P.prices.filter((x) => x.detail).length >= 18, "every row whose name doesn't say it all has a detail");
  // the quotation tool is never called AI until G27e (Critic, proof 2)
  assert.doesNotMatch(`${P.getPrice("docs-auto").name} ${P.getPrice("docs-auto").scope} ${P.getPrice("docs-auto").detail}`, /\bAI\b/);
  assert.throws(() => P.getPrice("ai-docs"), /no price/);
  for (const [service, id] of Object.entries(P.LEAD_PRICE)) assert.equal(P.getPrice(id).service, service, `LEAD_PRICE ${service}`);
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

test("pricingJsonLd: a WebPage whose OfferCatalog offers all 21 prices in INR, AED, QAR and SAR", () => {
  const listed = (slug) => (slug === "erp-development" ? undefined : { name: `Name of ${slug}` });
  const ld = O.pricingJsonLd({ name: "Website Packages and Software Prices in Kerala", description: "d", listed });
  assert.equal(ld["@type"], "WebPage");
  assert.equal(ld.url, "https://marketlube.in/pricing");
  const offers = ld.mainEntity.itemListElement;
  assert.equal(ld.mainEntity["@type"], "OfferCatalog");
  assert.equal(offers.length, 21 * 4);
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
  assert.equal(IT.IT_PAGES.length, 11, "the nine IT service pages, /pricing and the Calicut page");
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
