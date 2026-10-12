/**
 * The proposals (docs/research/proposals-2026-10-10/plan.md): the registry (src/content/proposals), the Kuwait
 * proposal's facts as the founder set them (the 7 needs, the 9 sample screens, the price block), the SEO built
 * from them (src/app/proposals/_lib/proposal-seo.ts: the Service's Offer, the tour's VideoObject, the dates), the
 * copy rules every proposal keeps, and the price lint's one exemption (a client's quote is never a list price).
 *
 * Odanta, the open proposal (11 Oct 2026; docs/research/dental-2026-10-11/plan.md §5.9, §9.5; the build manifest
 * §6.B item 9): its strings, its honesty (plan §12.1's patterns over every string of its content), its prices
 * (every figure from prices.ts: the "from" figures, the at-a-glance tile, the seven Offers with minPrice, the Gulf
 * band and DINAR_RULE), its coverage counts, its quoted extras, Xale's lines in their approved words, and its film
 * (the VideoObject appears only once src/content/films.ts holds it).
 *
 * Tailora (pet care) and Lintora (the construction ERP, docs/research/construction-2026-10-11/), the same day:
 * a block each at the end, on the same lines as Odanta's.
 *
 * SEO release 1 (12 Oct 2026; docs/research/product-seo-pages-2026-10-11/plan.md 4.1 and 8.2), the shared part, in
 * its own block after the price lint's: SafarDesk's H1 (PP4), the hub's title, description and H1 in the plan's exact
 * words, the footer's "Software we build" list, the names a list prints, the shape of each optional field (the module
 * blocks' headings and anchors, sections D and E, the jump row, the walk-through, the FAQ links), held for every
 * proposal that fills one, and the two lint warnings (proposal-reach and screen-heading), each proven to bite. Each
 * product's own pinned strings sit in its own block below.
 *   node scripts/proposals.test.mjs
 *   node --experimental-strip-types --test scripts/proposals.test.mjs
 * (On a Node that doesn't strip types by default, the first form runs itself again with the flag.)
 */
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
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
const R = await load("content/proposals/index.ts");
const S = await load("app/proposals/_lib/proposal-seo.ts");
const L = await load("app/proposals/_lib/proposal-prices.ts");
const P = await load("content/prices.ts");
const F = await load("lib/price.ts");
const { ORG_ID, isoDate, isoDuration } = await load("lib/seo.ts");
const IT = await import("./lib/it-lint.mjs");

const SLUG = "school-transport-management-system-kuwait";
const kuwait = R.getProposal(SLUG);
const DENTAL = "dental-clinic-management-software";
const dental = R.getProposal(DENTAL);
const PETS = "pet-care-management-software";
const pets = R.getProposal(PETS);
const CONSTRUCTION = "construction-erp-software";
const construction = R.getProposal(CONSTRUCTION);

/* ———————————————— the registry ———————————————— */

test("registry: every proposal has its own file, a unique slug and its path", () => {
  assert.ok(R.proposals.length >= 1);
  const slugs = R.proposals.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length, "duplicate slugs");
  for (const p of R.proposals) {
    assert.match(p.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(existsSync(`${SRC}content/proposals/${p.slug}.ts`), `src/content/proposals/${p.slug}.ts`);
    assert.equal(R.proposalPath(p.slug), `/proposals/${p.slug}`);
    assert.equal(R.getProposal(p.slug), p);
  }
  assert.equal(R.getProposal("no-such-proposal"), undefined);
});

test("registry: the hub stays noindex until it lists 3 proposals", () => {
  assert.equal(R.PROPOSAL_HUB_MIN, 3);
  assert.equal(R.proposalHubIndexable(), R.proposals.length >= 3);
});

test("registry: four proposals, newest first (Lintora, Tailora, Odanta, then SafarDesk); the hub indexable", () => {
  assert.deepEqual(
    R.proposals.map((p) => p.slug),
    [CONSTRUCTION, PETS, DENTAL, SLUG],
  );
  assert.equal(R.proposalHubIndexable(), true, "four proposals: the hub is indexable and in the sitemaps (PROPOSAL_HUB_MIN)");
  assert.equal(R.isOpenProposal(dental), true);
  assert.equal(R.isOpenProposal(pets), true);
  assert.equal(R.isOpenProposal(construction), true);
  assert.equal(R.isOpenProposal(kuwait), false, "SafarDesk is a client proposal (no kind)");
  assert.equal(kuwait.kind, undefined);
  // the price lint's list of open proposals is the registry's
  assert.deepEqual(
    [...IT.OPEN_PROPOSAL_PATHS],
    R.proposals.filter(R.isOpenProposal).map((p) => R.proposalPath(p.slug)),
  );
});

/* ———————————————— the Kuwait proposal: the founder's facts ———————————————— */

test("Kuwait: names, title and the SafarDesk product", () => {
  assert.ok(kuwait, `no proposal "${SLUG}"`);
  assert.equal(kuwait.productName, "SafarDesk");
  assert.equal(kuwait.title, "School Transport Management System, Kuwait: Proposal");
  assert.equal(kuwait.title.length, 52, "no change in SEO release 1 (plan 4.1.2, PP4)");
  // SEO release 1 (plan 4.1.2, PP4): the H1 carries the product's name and its phrase in one line; the old H1 moved
  // to the small line above it, and the old second line is now part of the H1, so there is none
  assert.equal(kuwait.h1, "SafarDesk: a school transport management system for a student transport company in Kuwait");
  assert.equal(kuwait.kicker, "Proposal · Student and Driver Management Platform");
  assert.equal(kuwait.subtitle, "", "the H1 says it all: no second line");
  assert.ok(kuwait.h1.toLowerCase().includes(kuwait.keywords[0]), `the H1 carries the page's main phrase, "${kuwait.keywords[0]}"`);
  assert.equal(kuwait.metaDescription.length, 157, "no change in SEO release 1");
});

test("Kuwait: the 7 needs in their order, the 5 roles, the 9 sample screens", () => {
  const NEEDS = [
    /student registration/i,
    /fee/i,
    /attendance/i,
    /vehicle and driver/i,
    /salary|payroll/i,
    /fuel|maintenance|expenses/i,
    /accounting|financial/i,
  ];
  assert.equal(kuwait.needs.length, 7);
  kuwait.needs.forEach((n, i) => {
    assert.match(n.need, NEEDS[i], `need ${i + 1}: "${n.need}"`);
    assert.ok(n.module && n.youGet.length, `need ${i + 1} has its module and what they get`);
  });
  assert.equal(kuwait.roles.length, 5);
  assert.deepEqual(
    kuwait.screens.map((s) => s.id),
    ["admin-dashboard", "student-login", "student-record", "student-search", "driver-day", "vehicles", "fees", "payroll", "reports"],
  );
});

test("Kuwait: the price block, exactly as set (INR 2,50,000; two payments of INR 1,25,000)", () => {
  const pr = kuwait.price;
  assert.equal(S.parseAmount(pr.total), 250000);
  assert.equal(S.currencyOf(pr.total), "INR");
  assert.equal(pr.payments.length, 2);
  for (const pay of pr.payments) assert.equal(S.parseAmount(pay.amount), 125000, pay.label);
  assert.equal(pr.payments.reduce((a, pay) => a + S.parseAmount(pay.amount), 0), 250000);
  const all = [pr.total, pr.includes, pr.after, pr.maintenance, pr.domain, pr.currencyNote].join(" ");
  assert.match(all, /3 months/);
  assert.match(all, /2,000 to 4,000/);
  assert.match(all, /1,000 to 2,000/);
  assert.match(all, /KWD/);
});

test("Kuwait: the tour's files, its length and the dates read", () => {
  assert.equal(kuwait.tour.src, `/proposals/${SLUG}-tour-16x9.mp4`);
  assert.equal(kuwait.tour.poster, `/proposals/${SLUG}-tour-16x9.jpg`);
  assert.equal(kuwait.tour.name, "SafarDesk product tour");
  assert.equal(S.durationSeconds(kuwait.tour.duration), 58, `tour.duration "${kuwait.tour.duration}" reads 58 s`);
  assert.equal(kuwait.tour.title, "Take the 58-second tour");
  for (const f of [kuwait.tour.src, kuwait.tour.poster, `/proposals/${SLUG}-tour-16x9-720.mp4`, `/proposals/${SLUG}-tour.en.vtt`])
    assert.ok(existsSync(new URL(`../public${f}`, import.meta.url)), `${f} is in public/`);
  for (const f of [`/proposals/${SLUG}-tour.mp4`, `/proposals/${SLUG}-tour.jpg`])
    assert.ok(!existsSync(new URL(`../public${f}`, import.meta.url)), `the silent first cut ${f} is gone`);
  assert.equal(S.isoDay(kuwait.date), "2026-10-10");
  const until = S.isoDay(kuwait.validUntil);
  assert.ok(until && until > "2026-10-10", `validUntil "${kuwait.validUntil}" reads and is after the date`);
  assert.equal(kuwait.pdf.href, `/proposals/${SLUG}.pdf`);
});

test("Kuwait: the two calls to action (WhatsApp naming SafarDesk, then /contact)", () => {
  assert.equal(kuwait.cta.start.label, "Start this project");
  assert.equal(kuwait.cta.contact.label, "Contact us");
  assert.match(kuwait.cta.contact.href, /^\/contact(?:\?[^#]*)?$/, "the contact page (a preset need is fine)");
  const start = new URL(kuwait.cta.start.href);
  assert.equal(start.host, "wa.me");
  assert.match(start.searchParams.get("text") ?? "", /SafarDesk/);
});

test("Kuwait: the maintenance line keeps the founder's words wherever it is shown", () => {
  const tile = kuwait.atAGlance.find((x) => /maintenance/i.test(x.label));
  assert.ok(tile, "an at-a-glance maintenance tile");
  for (const line of [tile.value, kuwait.price.after])
    assert.match(line, /INR 2,000 to 4,000 a month, or less, depending on usage/, `"${line}"`);
});

test("Kuwait: the Branch Accounts CRM stays out until G27c is answered (CONSENT-REGISTER §2)", () => {
  const all = strings(kuwait).map(([, v]) => v).join(" ");
  assert.doesNotMatch(all, /accounts-crm-dashboard|accoundings|branch accounts|accounts CRM/i);
  assert.equal(kuwait.work.length, 4, "ZAJEL, ReelsBuddy, Xale and Skymark");
  for (const w of kuwait.work) assert.doesNotMatch(w.href, /^\/work\//, `${w.name} links ${w.href}`);
});

test("Kuwait: the sample screens' made-up figures add up", async () => {
  const D = await load("components/proposals/transport/data.ts");
  const near = (a, b, what) => assert.ok(Math.abs(a - b) < 1e-6, `${what}: ${a} vs ${b}`);
  assert.equal(D.FLEET.onRoute + D.FLEET.workshop + D.FLEET.standby, D.FLEET.total, "fleet");
  assert.equal(D.FLEET.total, 60);
  const drivers = D.PAYROLL.byRole.find((r) => r.role === "Drivers").count;
  assert.ok(drivers >= D.FLEET.onRoute, `${drivers} drivers for ${D.FLEET.onRoute} buses on route`);
  assert.equal(D.TRIPS_TODAY.morning.total, D.FLEET.onRoute, "a morning trip per bus on route");
  assert.equal(D.TRIPS_TODAY.afternoon.total, D.FLEET.onRoute, "an afternoon trip per bus on route");
  assert.equal(D.PAYROLL.byRole.reduce((a, r) => a + r.count, 0), D.PAYROLL.staff, "staff by role");
  near(D.PAYROLL.basic + D.PAYROLL.allowances - D.PAYROLL.deductions, D.PAYROLL.net, "payroll net");
  near(D.PAYROLL.byRole.reduce((a, r) => a + r.net, 0), D.PAYROLL.net, "net by role");
  assert.equal(D.STUDENTS_TOTAL, 700);
  const att = D.ATTENDANCE_TODAY;
  assert.equal(att.present + att.absent + att.leave, D.STUDENTS_TOTAL, "attendance");
  const f = D.FEES_OCT;
  near(f.collected + f.due, f.billed, "fees billed");
  assert.equal(f.studentsPaid + f.studentsDue, D.STUDENTS_TOTAL, "students paid or due");
  near(D.FEES_BY_WEEK.at(-2).value + D.FEES_BY_WEEK.at(-1).value, f.collected, "October's weeks");
  near(D.REPORT_SEP.ageing[0].value, f.due, "unpaid this month");
  near(D.REPORT_SEP.ageing.slice(1).reduce((a, x) => a + x.value, 0), f.olderDues, "older dues");
});

/* ———————————————— every proposal: the copy rules ———————————————— */

/** Every string in a proposal, with where it sits */
function strings(v, at = "", out = []) {
  if (typeof v === "string") out.push([at, v]);
  else if (Array.isArray(v)) v.forEach((x, i) => strings(x, `${at}[${i}]`, out));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) strings(x, at ? `${at}.${k}` : k, out);
  return out;
}

test("every proposal: title and description fit, and the copy keeps the site's rules", () => {
  for (const p of R.proposals) {
    assert.ok(p.title.length <= 60, `${p.slug}: title ${p.title.length} chars`);
    assert.ok(p.metaDescription.length >= 140 && p.metaDescription.length <= 160, `${p.slug}: description ${p.metaDescription.length} chars`);
    assert.doesNotMatch(`${p.title} ${p.h1}`, /\b(?:best|top)\b|#1/i, `${p.slug}: "best", "top" or "#1" in the title or H1`);
    for (const [at, s] of strings(p)) {
      if (/^cta\.start\.href$/.test(at)) continue; // a URL-encoded message
      assert.doesNotMatch(s, /—|\s–\s/, `${p.slug} ${at}: an em dash or a spaced en dash: "${s}"`);
      assert.doesNotMatch(s, /\bstudio\b/i, `${p.slug} ${at}: "studio"`);
      assert.doesNotMatch(s, /healthy sugar|panashi|\.vercel\.app/i, `${p.slug} ${at}: never on a proposal: "${s}"`);
    }
  }
});

/* ———————————————— the SEO built from the content ———————————————— */

test("JSON-LD: a Service from Marketlube with one Offer, INR 250000, valid until the proposal's date", () => {
  const svc = S.proposalServiceJsonLd(kuwait);
  assert.equal(svc["@type"], "Service");
  assert.deepEqual(svc.provider, { "@id": ORG_ID });
  assert.equal(svc.url, `https://marketlube.in/proposals/${SLUG}`);
  assert.equal(svc.offers["@type"], "Offer");
  assert.equal(svc.offers.price, "250000");
  assert.equal(svc.offers.priceCurrency, "INR");
  assert.equal(svc.offers.priceValidUntil, S.isoDay(kuwait.validUntil));
  assert.equal(svc.offers.url, `https://marketlube.in/proposals/${SLUG}#price`);
  assert.equal(svc.subjectOf["@id"], S.proposalVideoObject(kuwait)["@id"]);
  assert.doesNotMatch(JSON.stringify(svc), /FAQPage|AggregateRating|Review|"Product"/);
  // SEO release 1: the H1 names the product, so the Service's name is the H1 alone (never "SafarDesk: SafarDesk: ...")
  // and its type is that line without the name
  assert.equal(svc.name, "SafarDesk: a school transport management system for a student transport company in Kuwait");
  assert.equal(svc.serviceType, "A school transport management system for a student transport company in Kuwait");
});

test("JSON-LD: the tour's VideoObject (absolute files on marketlube.in, ISO duration, a dated upload)", () => {
  const v = S.proposalVideoObject(kuwait);
  assert.equal(v["@type"], "VideoObject");
  assert.equal(v.name, `${kuwait.productName} tour: ${kuwait.keywords[0]}`); // the VideoObject carries the main phrase for video search
  assert.equal(v.contentUrl, `https://marketlube.in/proposals/${SLUG}-tour-16x9.mp4`);
  assert.equal(v.thumbnailUrl, `https://marketlube.in/proposals/${SLUG}-tour-16x9.jpg`);
  assert.equal(v.duration, "PT58S");
  assert.match(v.duration, /^PT(?:\d+M)?(?:\d+S)?$/);
  assert.equal(v.uploadDate, "2026-10-10T00:00:00+05:30");
  assert.ok(v.name && v.description);
  assert.equal(v.name, "SafarDesk tour: school transport management system", "the product and the main phrase, not the section heading");
  assert.equal(S.proposalVideoObject({ ...kuwait, date: "soon" }), undefined, "no readable date, no VideoObject");
});

test("metadata: the content's title (absolute past 60 with the suffix), canonical, keywords", () => {
  const m = S.proposalMetadata(kuwait);
  assert.deepEqual(m.title, { absolute: kuwait.title });
  assert.equal(m.alternates.canonical, `https://marketlube.in/proposals/${SLUG}`);
  assert.equal(m.description, kuwait.metaDescription);
  assert.deepEqual(m.keywords, kuwait.keywords);
  assert.equal(m.openGraph.images, undefined, "the segment's own share card (opengraph-image.tsx) supplies og:image");
  assert.equal(m.robots, undefined, "indexable");
});

test("readers: days, lengths and amounts as people write them", () => {
  assert.equal(S.isoDay("10 October 2026"), "2026-10-10");
  assert.equal(S.isoDay("October 10, 2026"), "2026-10-10");
  assert.equal(S.isoDay("9 Nov 2026"), "2026-11-09");
  assert.equal(S.isoDay("2026-11-09"), "2026-11-09");
  assert.equal(S.isoDay("next week"), undefined);
  assert.equal(S.durationSeconds("PT48S"), 48);
  assert.equal(S.durationSeconds("PT1M5S"), 65);
  assert.equal(S.durationSeconds("0:48"), 48);
  assert.equal(S.durationSeconds("1 minute 5 seconds"), 65);
  assert.equal(S.durationSeconds("48 seconds"), 48);
  assert.equal(S.durationSeconds("soon"), undefined);
  assert.equal(S.durationWords(48), "48 seconds");
  assert.equal(S.durationWords(65), "1 minute 5 seconds");
  assert.equal(S.durationWords(120), "2 minutes");
  assert.equal(S.parseAmount("INR 2,50,000"), 250000);
  assert.equal(S.parseAmount("₹1.2 lakh"), 120000);
  assert.equal(S.currencyOf("KWD 25.000"), "KWD");
});

/* ———————————————— the price lint: one exemption, and only one ———————————————— */

test("price lint: a client's quote is never held to prices.ts; an open proposal and the list pages are", () => {
  assert.equal(IT.isClientQuotePath(`/proposals/${SLUG}`), true);
  assert.equal(IT.isClientQuotePath("/proposals"), true);
  assert.equal(IT.pricePagePath(`/proposals/${SLUG}`), false);
  assert.equal(IT.pricePagePath("/proposals"), false);
  // the open proposal prints list prices, so it is checked (dental build manifest §6.B item 8)
  assert.equal(IT.isClientQuotePath(`/proposals/${DENTAL}`), false);
  assert.equal(IT.pricePagePath(`/proposals/${DENTAL}`), true);
  for (const p of ["/pricing", "/web-design-company-calicut", "/services/erp-development", "/services/web-development"])
    assert.equal(IT.pricePagePath(p), true, `${p} is still price-checked`);
  assert.equal(IT.isClientQuotePath("/proposalsx"), false);
  assert.equal(IT.isClientQuotePath("/services/proposals"), false);
});

/* ———————————————— SEO release 1, the shared part (12 Oct 2026; product SEO plan 4.1, 4.2 and 8.2) ———————————————— */

const HUB = await load("app/proposals/_lib/hub-copy.ts");
const LT = await load("lib/linked-text.ts");
const BLINT = await import("./lib/buyer-lint.mjs");

/** No rank word in a title or a heading (plan section 6): whole words, so "stop" and "laptop" pass */
const RANK_WORDS = /\b(?:best|top|leading|award-winning)\b|#1|\bNo\. ?1\b/i;

test("release 1, the hub: its title, description and H1 in the plan's exact words (55, absolute; 160), and the four designs it names", () => {
  assert.equal(HUB.HUB_TITLE, "Software We Design and Build: Screens, Scope and Prices");
  assert.equal(HUB.HUB_TITLE.length, 55);
  assert.ok(HUB.HUB_TITLE.length + " | Marketlube".length > 60, "55 characters: the suffix would pass 60, so the title is absolute");
  assert.equal(
    HUB.HUB_DESCRIPTION,
    "Four software designs from Marketlube, built to order: construction ERP, dental clinic, pet care and school transport. See the screens, scope and price of each.",
  );
  assert.equal(HUB.HUB_DESCRIPTION.length, 160);
  assert.equal(`${HUB.HUB_H1} ${HUB.hubKicker(F.countWord(R.proposals.length))}`, "Software we design and build: four ready designs, each with its screens, scope and price");
  // the description names four trades: it is true only while the registry holds exactly these four designs
  assert.deepEqual(R.proposals.map((p) => p.slug).sort(), [CONSTRUCTION, DENTAL, PETS, SLUG].sort(), "a fifth design means a new description for the hub");
  for (const s of [HUB.HUB_TITLE, HUB.HUB_DESCRIPTION, HUB.HUB_H1, HUB.hubKicker("four")]) {
    assert.doesNotMatch(s, RANK_WORDS, s);
    assert.doesNotMatch(s, /—|\s–\s|\bstudio\b/i, s);
    assert.deepEqual(IT.ownBrandHits(s), [], `never "Marketlube products": ${s}`);
  }
  // the pattern bites, and innocent words pass
  assert.match("The best dental software", RANK_WORDS);
  assert.match("Top 10 ERPs", RANK_WORDS);
  assert.doesNotMatch("A one-stop laptop set-up", RANK_WORDS);
});

test("release 1, the footer's list: \"Software we build\", the four pages in the buyer's words, then \"All designs\"", () => {
  assert.equal(R.PROPOSAL_NAV_TITLE, "Software we build");
  const nav = R.proposalNav();
  assert.deepEqual(nav.links, [
    { label: "Construction ERP software", href: `/proposals/${CONSTRUCTION}` },
    { label: "Dental clinic software", href: `/proposals/${DENTAL}` },
    { label: "Pet care software", href: `/proposals/${PETS}` },
    { label: "School transport software", href: `/proposals/${SLUG}` },
  ]);
  assert.deepEqual(nav.all, { label: "All designs", href: "/proposals" }, "the hub, while it is indexable");
  for (const l of [...nav.links, nav.all]) {
    assert.doesNotMatch(l.label, /proposal/i, `no buyer looks for a "proposal": ${l.label}`);
    assert.doesNotMatch(l.label, RANK_WORDS, l.label);
  }
  assert.deepEqual(IT.ownBrandHits(R.PROPOSAL_NAV_TITLE), [], "\"Marketlube products\" fails the own-brand lint, so it is never the heading");
  assert.ok(IT.ownBrandHits("Marketlube products").length > 0, "and the lint does bite on it");
});

test("release 1, a proposal's name in a list: the product's name once, wherever the H1 carries it", () => {
  const at = (h1) => ({ productName: "Lintora", h1 });
  assert.equal(R.proposalListName(at("Lintora: construction ERP for contractors")), "Lintora: construction ERP for contractors");
  // the open pages put the phrase first and the name last (plan 4.1.2): never "Lintora: Custom ... : Lintora"
  assert.equal(R.proposalListName(at("Custom construction ERP software for contractors: Lintora")), "Custom construction ERP software for contractors: Lintora");
  assert.equal(R.proposalListName(at("Student and Driver Management Platform")), "Lintora: Student and Driver Management Platform");
  assert.equal(R.proposalPhrase(at("Lintora: construction ERP for contractors")), "Construction ERP for contractors");
  assert.equal(R.proposalPhrase(at("Custom construction ERP software for contractors: Lintora")), "Custom construction ERP software for contractors");
  assert.equal(R.proposalPhrase(at("pet care management software")), "Pet care management software");
  for (const p of R.proposals) {
    const name = R.proposalListName(p);
    assert.equal(name.split(p.productName).length - 1, 1, `${p.slug}: "${name}" names ${p.productName} once`);
    assert.ok(!R.proposalPhrase(p).includes(p.productName), `${p.slug}: the phrase "${R.proposalPhrase(p)}" has no product name`);
  }
});

/** The ids a proposal page's own sections use: a module block's anchor is never one of them */
const SECTION_IDS = [
  "tour", "at-a-glance", "summary", "fit", "builder", "needs", "ai", "roles", "screens", "a-day", "coverage", "countries", "tech", "customise",
  "other-software", "work", "timeline", "price", "price-gulf-care", "extras", "included", "terms", "questions", "next-steps", "related", "designs",
];
/** The jump row, as plan 4.1.1 F sets it: five links, in this order */
const JUMP = [
  { label: "Who it is for", id: "fit" },
  { label: "Features", id: "needs" },
  { label: "Screens", id: "screens" },
  { label: "Price", id: "price" },
  { label: "Who builds it", id: "builder" },
];
const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;

test("release 1, the module blocks: a renamed heading has its anchor and its \"part of\" line; at most four on a page; the coverage links resolve", () => {
  for (const p of R.proposals) {
    const at = p.slug;
    const anchors = p.needs.flatMap((n) => (n.anchor ? [n.anchor] : []));
    assert.equal(new Set(anchors).size, anchors.length, `${at}: an anchor used twice`);
    for (const a of anchors) {
      assert.match(a, /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/, `${at}: anchor "${a}" (lower case, digits and hyphens)`);
      assert.ok(!SECTION_IDS.includes(a) && !a.endsWith("-title"), `${at}: anchor "${a}" is a section's own id`);
    }
    const renamed = p.needs.filter((n) => n.heading);
    assert.ok(renamed.length <= 4, `${at}: ${renamed.length} renamed headings (plan 4.1.3: at most four on a page)`);
    for (const n of renamed) {
      assert.ok(n.anchor, `${at}: "${n.heading}" has no anchor (each renamed H3 gets one)`);
      assert.ok(n.partOf && /\S/.test(n.partOf), `${at}: "${n.heading}" has no partOf line (its first sentence says it is part of the product)`);
      assert.ok(n.partOf.includes(p.productName) || /\badd-on\b/i.test(n.partOf), `${at}: "${n.partOf}" names the product, or says it is an add-on`);
      assert.doesNotMatch(n.heading, RANK_WORDS, `${at}: a rank word in "${n.heading}"`);
      assert.ok(n.heading.length <= 70, `${at}: "${n.heading}" is ${n.heading.length} characters: a heading reads as a plain label`);
      assert.notEqual(n.heading, n.module, `${at}: "${n.heading}" renames nothing`);
      assert.ok(n.module, `${at}: the short module label stays`);
    }
    // a client proposal keeps its buyer's own headings (PP4: SafarDesk's seven needs are one buyer's words)
    if (!R.isOpenProposal(p)) {
      assert.equal(renamed.length, 0, `${at}: a client's quote keeps its headings`);
      continue;
    }
    for (const r of p.coverage.rows) if (r.anchor) assert.ok(anchors.includes(r.anchor), `${at}: the coverage row "${r.area}" links #${r.anchor}, which no module block has`);
    // each renamed block is linked from the coverage table (plan 4.1.1 C)
    const linked = new Set(p.coverage.rows.flatMap((r) => (r.anchor ? [r.anchor] : [])));
    for (const n of renamed) assert.ok(linked.has(n.anchor), `${at}: no coverage row links "${n.heading}" (#${n.anchor})`);
  }
});

test("release 1, section D (fit): three to five situations, real screens, the other option second, 300 to 450 words, no rank word", () => {
  for (const p of R.proposals.filter(R.isOpenProposal)) {
    const fit = p.fit;
    if (!fit) continue; // nothing renders until the product fills it
    const at = p.slug;
    assert.ok(fit.points.length >= 3 && fit.points.length <= 5, `${at}: ${fit.points.length} situations (three to five)`);
    assert.equal(new Set(fit.points.map((x) => x.title)).size, fit.points.length, `${at}: a situation twice`);
    const ids = new Set(p.screens.map((s) => s.id));
    for (const pt of fit.points) {
      assert.ok(/\S/.test(pt.title) && /\S/.test(pt.body), `${at}: an empty situation`);
      for (const id of pt.screens ?? []) assert.ok(ids.has(id), `${at}: "${pt.title}" names the screen "${id}", which the page does not have`);
      // each with a number from our own design or a sample screen (plan 4.1.1 D)
      assert.ok(/\d/.test(pt.body) || (pt.screens ?? []).length > 0, `${at}: "${pt.title}" has neither a number nor a sample screen`);
    }
    assert.ok(/\S/.test(fit.other.title) && fit.other.body.length >= 1 && fit.other.body.every((b) => /\S/.test(b)), `${at}: the "other option" part is empty`);
    assert.match(fit.other.title, /better buy/i, `${at}: "${fit.other.title}" (plan: "When a monthly plan is the better buy", or its like)`);
    if (fit.other.link) assert.match(fit.other.link.href, /^\/blog\/[a-z0-9-]+$/, `${at}: the decision post, a /blog address`);
    const all = [fit.lead ?? "", ...fit.points.flatMap((x) => [x.title, x.body]), fit.counts ?? "", fit.other.title, ...fit.other.body].join(" ");
    assert.ok(words(all) >= 300 && words(all) <= 450, `${at}: section D is ${words(all)} words (300 to 450)`);
    for (const h of [`Who ${p.productName} is the right choice for`, fit.other.title, ...fit.points.map((x) => x.title)]) assert.doesNotMatch(h, RANK_WORDS, `${at}: a rank word in "${h}"`);
    // our own counts are what we found on the pages we read, never a claim about every product
    if (fit.counts) assert.doesNotMatch(fit.counts, /no other (?:software|product|system)|the only/i, `${at}: "${fit.counts}"`);
  }
});

test("release 1, section E (builder): built before with where to check, new for you, the checks; links sit on the words they name", () => {
  for (const p of R.proposals.filter(R.isOpenProposal)) {
    const b = p.builder;
    if (!b) continue;
    const at = p.slug;
    assert.ok(b.builtBefore.length >= 3, `${at}: ${b.builtBefore.length} "built before" rows`);
    assert.equal(new Set(b.builtBefore.map((r) => r.part)).size, b.builtBefore.length, `${at}: a part twice`);
    for (const r of b.builtBefore) {
      assert.ok(/\S/.test(r.part) && /\S/.test(r.built), `${at}: an empty "built before" row`);
      assert.match(r.built, /Xale|ReelsBuddy|ZAJEL/, `${at}: "${r.built}" names none of the work it rests on`);
      for (const l of r.check ?? [])
        assert.match(l.href, /^(?:\/case-studies\/[a-z0-9-]+|\/services\/[a-z0-9-]+|https:\/\/(?:www\.)?xale\.in(?:\/[a-z0-9-]*)?)$/, `${at}: "${l.label}" → ${l.href} (a case study, a service page or xale.in)`);
    }
    assert.ok(b.newForYou.length >= 3 && b.newForYou.every((x) => /\S/.test(x)), `${at}: "new for you" says what we have never built`);
    assert.ok(b.checks.length >= 3, `${at}: ${b.checks.length} checks`);
    for (const c of b.checks) {
      // the page throws at build time when a link's words are not in its sentence; so does this
      const runs = LT.linkRuns(c.text, (c.links ?? []).map((l) => ({ text: l.label, href: l.href })));
      assert.equal(runs.map((r) => r.text).join(""), c.text);
    }
    const all = JSON.stringify(b);
    assert.doesNotMatch(all, /our (?:own )?product/i, `${at}: Xale is made by Xale Private Limited, never "our product"`);
    assert.doesNotMatch(all, /we sell both kinds/i, `${at}: Marketlube does not sell Xale (plan 4.2.2)`);
    assert.deepEqual(IT.ownBrandHits(strings(b).map(([, v]) => v).join("\n")), [], `${at}: the own-brand lint`);
    // ZAJEL's line is for the pages that carry its card (Odanta's; never Tailora's or Lintora's)
    if (!p.work.some((w) => /zajel/i.test(w.name))) assert.doesNotMatch(all, /zajel/i, `${at}: no ZAJEL card on this page, so no ZAJEL line`);
  }
});

test("release 1, the jump row, the walk-through and the FAQ links, where a proposal has them", () => {
  for (const p of R.proposals.filter(R.isOpenProposal)) {
    const at = p.slug;
    if (p.jump) assert.deepEqual(p.jump, JUMP, `${at}: the jump row is plan 4.1.1 F's five links, in order`);
    // a row with links to sections the page does not have yet would print them missing: fill D and E with it
    if (p.jump) assert.ok(p.fit && p.builder, `${at}: the jump row links "fit" and "builder", so both sections are filled`);
    const w = p.walkthrough;
    if (w) {
      assert.match(w.step, /20-minute/, `${at}: "${w.step}"`);
      assert.match(w.step, /HiLITE Business Park/, `${at}: the office, as the site writes it`);
      assert.ok(/\S/.test(w.cta.label), `${at}: the walk-through's call to action has a label`);
      assert.match(w.cta.href, /^(?:https:\/\/wa\.me\/|\/contact(?:\?|$))/, `${at}: WhatsApp or the contact page: ${w.cta.href}`);
      assert.notEqual(w.cta.label, p.cta.start.label, `${at}: a second call to action, not "Start this project" twice`);
      assert.ok(!p.nextSteps.includes(w.step), `${at}: the template prints the walk-through as step 2; it is not in nextSteps as well`);
      // it comes before the step that asks for the advance (today's step 2)
      assert.match(p.nextSteps[1], /advance/i, `${at}: the advance is the step after the walk-through`);
      assert.doesNotMatch(p.nextSteps[0], /advance/i, `${at}: step 1 asks for no money`);
    }
    const targets = new Set([...SECTION_IDS, ...p.needs.flatMap((n) => (n.anchor ? [n.anchor] : []))]);
    for (const f of p.faqs)
      if (f.link) {
        if (f.link.href.startsWith("#")) assert.ok(targets.has(f.link.href.slice(1)), `${at}: "${f.q}" links ${f.link.href}, which is no section of the page`);
        else assert.match(f.link.href, /^\/[a-z]/, `${at}: "${f.q}" links ${f.link.href}`);
      }
    // one neutral choosing question may carry the buyer's "best" phrase (plan section 6); no other question, and no answer as our own claim
    const best = p.faqs.filter((f) => /\bbest\b/i.test(f.q));
    assert.ok(best.length <= 1, `${at}: "best" in ${best.length} questions (one at most)`);
    for (const f of best) assert.match(f.q, /^How do you choose\b/i, `${at}: "${f.q}" (a neutral choosing question that ranks nobody)`);
  }
  // SafarDesk fills none of the new fields: only its H1 changed in release 1
  assert.equal(kuwait.fit, undefined);
  assert.equal(kuwait.builder, undefined);
  assert.equal(kuwait.jump, undefined);
  assert.equal(kuwait.walkthrough, undefined);
  assert.ok(kuwait.needs.every((n) => !n.heading && !n.anchor && !n.partOf));
  assert.ok(kuwait.faqs.every((f) => !f.link));
});

test("release 1, the screen-heading warning (L16): an <h1> or <h2> inside a sample screen is reported; the section's own heading is not", () => {
  const page = (screens, header = "<h1>Custom construction ERP software: Lintora</h1>") =>
    `<main><div data-proposal=""><header class="pp-cover relative">${header}</header>` +
    `<section id="at-a-glance" class="pp-section container-x"><h2 id="at-a-glance-title">At a glance</h2></section>` +
    `<section id="screens" aria-labelledby="screens-title" class="pp-section container-x"><h2 id="screens-title" class="text-h2">Sample screens</h2>${screens}</section>` +
    `<section id="a-day" class="pp-section container-x"><h2 id="a-day-title">A day with Lintora</h2></section></div></main>`;
  assert.deepEqual(IT.screenHeadingHits(page("<div><p>Good morning, Anil</p><h3>Projects</h3></div>")), [], "a title that is not a heading tag, and H3s, are fine");
  const h2 = IT.screenHeadingHits(page("<div><h2 class=\"t\">Good morning, <b>Anil</b></h2></div>"));
  assert.equal(h2.length, 1);
  assert.match(h2[0], /<h2> inside the sample screens: "Good morning, Anil"/);
  assert.match(IT.screenHeadingHits(page("<div><h1>Today at Sample Pet Care</h1></div>"))[0], /<h1> inside the sample screens/);
  // the hero's picture repeats the first screen: a heading there is reported too, the page's own H1 is not
  const hero = IT.screenHeadingHits(page("", "<h1>Lintora</h1><div><h2>Good morning, Anil</h2></div>"));
  assert.equal(hero.length, 1);
  assert.match(hero[0], /<h2> in the header/);
  assert.match(IT.screenHeadingHits(page("", "<h1>Lintora</h1><h1>Today</h1>"))[0], /second <h1> in the header/);
  // the next section's heading is not inside the screens
  assert.deepEqual(IT.screenHeadingHits(page("")), []);
  assert.deepEqual(IT.screenHeadingHits("<main><h1>No screens here</h1><h2>Nor here</h2></main>"), []);
});

test("release 1, the proposal-reach warning (L10): three indexable pages outside /proposals, counted from their main content", () => {
  assert.equal(IT.REACH_MIN, 3);
  const T = "/proposals/pet-care-management-software";
  const src = (path, links, indexable = true) => ({ path, indexable, links: new Set(links) });
  const sources = [
    src("/services/erp-development", [T, "/proposals"]),
    src("/services/custom-software-development", [T, "/proposals"]),
    src("/pricing", [T], false), // noindex: never counted
    src("/proposals/construction-erp-software", [T]), // inside /proposals: never counted
    src("/proposals", [T]),
    src("/", ["/proposals"]),
    src("/services", ["/proposals"]),
  ];
  const [pet, hub] = IT.proposalReach([T, "/proposals"], sources);
  assert.deepEqual(pet.from, ["/services/custom-software-development", "/services/erp-development"]);
  assert.equal(pet.short, true, "two pages: below three, so the lint warns");
  assert.deepEqual(hub.from, ["/", "/services", "/services/custom-software-development", "/services/erp-development"]);
  assert.equal(hub.short, false);
  assert.equal(IT.proposalReach([T], [...sources, src("/blog/pet-grooming-software-cost-india", [T])])[0].short, false, "a third page clears it");
  assert.equal(IT.isProposalPath("/proposals"), true);
  assert.equal(IT.isProposalPath(T), true);
  assert.equal(IT.isProposalPath("/proposalsx"), false);
  // a footer link is not a main-content link: the lint reads <main> only (buyer-lint.mjs mainLinks)
  const html = `<body><main><nav aria-label="Breadcrumb"><a href="/proposals">Proposals</a></nav><p><a href="/services/erp-development">ERP</a></p></main><footer><a href="${T}">Pet care software</a></footer></body>`;
  assert.deepEqual([...BLINT.mainLinks(html)], ["/services/erp-development"]);
});

/* ———————————————— Odanta, the open proposal (11 Oct 2026; plan §5.9, §9.5) ———————————————— */

const ODANTA_PATH = `/proposals/${DENTAL}`;
/** Every string of Odanta's content but the WhatsApp link's encoded message */
const dentalStrings = () => strings(dental).filter(([at]) => at !== "cta.start.href");

test("Odanta: the strings as SEO release 1 sets them (plan 4.1.2, PP2: title 48 and absolute, meta 160 with dental-core's figure, H1, kicker)", () => {
  assert.ok(dental, `no proposal "${DENTAL}"`);
  assert.equal(dental.kind, "open");
  assert.equal(dental.slug, DENTAL);
  assert.equal(dental.productName, "Odanta");
  // the phrase first and the product's name last, with "custom" (the search this page owns since DN7's retitle)
  assert.equal(dental.title, "Custom Dental Clinic Management Software: Odanta");
  assert.equal(dental.title.length, 48);
  assert.equal(`${dental.title} | Marketlube`.length, 61, "one past 60 with the suffix, so the title is absolute");
  assert.equal(
    dental.metaDescription,
    "Odanta, dental clinic software we build to order, from INR 1,00,000: calendar, billing, stock, reminders, a patient app. No clinic runs it yet. See the screens.",
  );
  assert.equal(dental.metaDescription.length, 160);
  const inr = /from (INR [\d,]+)/.exec(dental.metaDescription)?.[1];
  assert.equal(inr, F.fromIn("dental-core", "INR"), "the meta's figure is dental-core's, from prices.ts");
  assert.equal(dental.h1, "Custom dental clinic management software, built for your clinic: Odanta");
  assert.equal(
    dental.subtitle,
    "Calendar, patients, billing and accounts, stock, a patient app, reminders, and an AI assistant and receptionist, for clinics in India and the Gulf",
  );
  assert.equal(dental.kicker, "Proposal · Custom dental clinic software");
  assert.doesNotMatch(`${dental.title} ${dental.h1}`, /\b(?:best|top)\b|#1/i);
  const m = S.proposalMetadata(dental);
  assert.deepEqual(m.title, { absolute: dental.title }, "61 with the suffix: the title prints as written");
  assert.equal(m.description, dental.metaDescription);
  assert.equal(m.alternates.canonical, `https://marketlube.in${ODANTA_PATH}`);
  // the lists that name the page (the hub, llms.txt) print the product's name once, and the phrase without it
  assert.equal(R.proposalListName(dental), dental.h1);
  assert.equal(R.proposalPhrase(dental), "Custom dental clinic management software, built for your clinic");
});

/** How many times `phrase` is in `text`, whatever its case */
const dentalTimesIn = (text, phrase) => text.toLowerCase().split(phrase.toLowerCase()).length - 1;

test("Odanta, release 1: the main phrase four times and no more (the title, the H1, In short's first paragraph, one H2)", () => {
  const PHRASE = "dental clinic management software";
  assert.equal(dental.keywords[0], PHRASE);
  assert.equal(dentalTimesIn(dental.title, PHRASE), 1, "the title");
  assert.equal(dentalTimesIn(dental.h1, PHRASE), 1, "the H1");
  assert.equal(dentalTimesIn(dental.summary[0], PHRASE), 1, "the first paragraph of \"In short\"");
  assert.equal(dentalTimesIn(dental.headings.needs, PHRASE), 1, "one H2, the module blocks'");
  // nowhere else in what the page prints: the film's name and the keywords are markup (the VideoObject and the
  // keywords meta), never page text
  const MARKUP = /^(?:title|h1|summary\[0\]|headings\.needs|tour\.name|keywords\[\d+\])$/;
  for (const [at, s] of dentalStrings()) if (!MARKUP.test(at)) assert.equal(dentalTimesIn(s, PHRASE), 0, `${at}: "${s}"`);
  // and the page's other H2s do not carry it
  for (const h of [dental.ai.title, dental.coverage.title, dental.markets.title, dental.customise.title, dental.otherSoftware.title, dental.headings.faqs])
    assert.equal(dentalTimesIn(h, PHRASE), 0, h);
});

test("Odanta, release 1: three module blocks in the buyer's words, each with its anchor, its \"part of\" line and its coverage link (plan 4.1.3)", () => {
  const renamed = dental.needs.filter((n) => n.heading).map((n) => [n.module, n.heading, n.anchor]);
  assert.deepEqual(renamed, [
    ["Calendar and front desk", "Dental appointment software: calendar and front desk", "appointments"],
    ["Billing", "Dental billing software: sittings, advances and dues", "dental-billing"],
    ["Stock", "Dental inventory and stock", "dental-inventory"],
  ]);
  for (const n of dental.needs.filter((x) => x.heading)) assert.match(n.partOf, /^Part of Odanta Core\./, `${n.module}: "${n.partOf}"`);
  // each is linked from the coverage row of the same name
  for (const [area, , anchor] of renamed) assert.equal(dental.coverage.rows.find((r) => r.area === area)?.anchor, anchor, area);
  assert.equal(dental.coverage.rows.filter((r) => r.anchor).length, 3);
  // the eleven needs are the founder's, in their order; no module was renamed or dropped
  assert.deepEqual(
    dental.needs.map((n) => n.module),
    ["Calendar and front desk", "Patients", "Chart, plans and prescriptions", "Patient app", "Billing", "Accounts", "Automations", "Stock", "Today's follow-ups", "Ask Odanta", "Odanta Voice"],
  );
});

test("Odanta, release 1: sections D and E, the jump row, the walk-through, where we are, and the one choosing question", async () => {
  const D = await load("components/proposals/dental/data.ts");
  // D: five situations, each showing a real sample screen and a number of the design's or the sample clinic's
  const fit = dental.fit;
  assert.ok(fit, "section D is filled");
  assert.equal(fit.points.length, 5);
  for (const pt of fit.points) {
    assert.ok(/\d/.test(pt.body), `"${pt.title}" carries a number`);
    assert.ok(pt.screens?.length, `"${pt.title}" names its sample screen`);
  }
  const body = (re) => fit.points.find((pt) => re.test(pt.title)).body;
  // the shares are the sample clinic's three visiting dentists' (data.ts SHARES and DENTISTS)
  const shares = D.SHARES.rows.map((r) => r.pct);
  assert.deepEqual(shares, [45, 40, 35]);
  assert.ok(body(/visiting dentists/).includes(`${shares.length} visiting dentists, on 45%, 40% and 35%`));
  assert.equal(Object.values(D.DENTISTS).filter((d) => d.visiting).length, shares.length);
  // one plan paid in three parts; 64 open bills in four age bands (ATHIRA_PLAN, MONEY, AGEING)
  assert.equal(D.ATHIRA_PLAN.payments.length, 3);
  assert.ok(body(/sittings/).includes("paid in 3 parts"));
  assert.ok(body(/sittings/).includes(`${D.MONEY.openBills} open bills into ${D.AGEING.length} age bands`));
  // the main branch's chairs and the clinic's dentists (BRANCHES, DENTISTS); the starter rules as the page counts them
  const main = D.BRANCHES.find((b) => b.main);
  assert.ok(body(/chairs and dentists/).includes(`The sample clinic has ${Object.keys(D.DENTISTS).length} dentists, and its main branch has ${main.chairs} chairs.`));
  assert.ok(body(/chairs and dentists/).includes(F.fromIn("dental-core", "INR")), "the core's figure, from prices.ts");
  assert.ok(body(/WhatsApp/).includes("27 starter rules"));
  assert.ok(dental.included.some((x) => x.includes("27 starter rules")));
  // our own count, as DN7 prints it: what the pages we read say
  assert.match(fit.counts, /^Of 108 ranking pages .* read on 11 October 2026, 10 mention visiting dentists or a share, and 2 work an example\./);
  // the other option second: five years of Core with care, summed from prices.ts (the build, then 57 months of care)
  assert.equal(fit.other.title, "When a monthly plan is the better buy");
  const fiveYears = F.inrCode(F.figureIn("dental-core", "INR") + 57 * F.figureIn("dental-care", "INR"));
  assert.equal(fiveYears, "INR 2,14,000");
  assert.ok(fit.other.body[0].includes(`at least ${fiveYears} before GST`), fit.other.body[0]);
  assert.deepEqual(fit.other.link, { label: "Monthly Plan or Custom Dental Software? How to Decide", href: "/blog/custom-vs-monthly-dental-software" });
  // no vendor is named on the page (the decision post names them)
  const page = dentalStrings().map(([, s]) => s).join(" ");
  assert.doesNotMatch(page, /Aumy|D-Dental|Densmart|DentiSoft|Dentobees|Dentomate|Dentospire|MolarPlus/i);

  // E: what we built before, in the published words, and what is new for us
  const b = dental.builder;
  assert.ok(b, "section E is filled");
  assert.equal(b.builtBefore.length, 7);
  assert.match(b.lead, /^None of this is dental software\./);
  assert.match(b.lead, /Xale CRM, made by Xale Private Limited, is built by the team behind Marketlube\./);
  assert.match(b.lead, /ReelsBuddy is a Marketlube company\./);
  // ZAJEL: designed, development supported, never "built" (CONSENT-REGISTER, section 1)
  const zajel = b.builtBefore.filter((r) => /ZAJEL/.test(r.built));
  assert.equal(zajel.length, 1);
  assert.match(zajel[0].built, /For ZAJEL, a courier in Dubai, we designed the customs portal and the app and supported their development\./);
  assert.doesNotMatch(JSON.stringify(b), /built (?:the|its|ZAJEL's) (?:customs )?(?:portal|app)/i);
  for (const gap of [/We have no dental client/, /NABIDH, Malaffi, Riayati, NPHIES, eClaimLink or Shafafiya/, /Hosting inside the UAE or Saudi Arabia/, /Arabic/, /An AI call that a rule starts/, /The running system/])
    assert.ok(b.newForYou.some((x) => gap.test(x)), `"new for you" says ${gap}`);
  assert.equal(b.checks.length, 4, "the plan's fifth check waits on the founder (PS15): nothing about the advance is added");
  assert.doesNotMatch(JSON.stringify([fit, b, dental.faqs]), /refund|money back/i, "no refund term is invented");
  // it replaced the \"Who builds it\" paragraph of \"In short\", and the FAQ's trust answer is one line and a link
  assert.equal(dental.summary.length, 3);
  assert.doesNotMatch(dental.summary.join(" "), /Xale|ReelsBuddy/);
  const trust = dental.faqs.find((f) => /^Why trust a team/.test(f.q));
  assert.deepEqual(trust.link, { label: "Who builds it: built before, and new for you", href: "#builder" });
  assert.equal(sentences(trust.a).length, 1, "one line");

  // F and L
  assert.deepEqual(dental.jump.map((j) => j.id), ["fit", "needs", "screens", "price", "builder"]);
  assert.equal(dental.walkthrough.step, "See the design on a 20-minute call, or at our office in HiLITE Business Park.");
  const walk = new URL(dental.walkthrough.cta.href);
  assert.equal(walk.host, "wa.me");
  assert.match(walk.searchParams.get("text") ?? "", /20-minute walk-through of Odanta/);
  assert.equal(dental.nextSteps.length, 4, "the template adds the walk-through as step 2: five steps on the page");

  // G and I: where we are and when support runs; never \"in their (own) hours\"
  const WHERE = "We are in Calicut, Kerala. Gulf clients work with us online. Support runs Monday to Saturday, 9:30 am to 6:30 pm India time.";
  assert.ok(dental.summary.at(-1).startsWith(WHERE), dental.summary.at(-1));
  for (const [at, s] of dentalStrings()) assert.doesNotMatch(s, /in their (?:own )?hours|work with us remotely/i, `${at}: "${s}"`);
  assert.ok(
    dental.markets.lead.startsWith(
      "We are in Calicut, Kerala, with no office in the Gulf. No customer in any of these countries runs Odanta yet. This is our reading of each country's rules in October 2026, not legal or tax advice.",
    ),
    dental.markets.lead,
  );
  // the Sunday gap stays explained in the FAQ
  assert.ok(dental.faqs.some((f) => /Sunday is a working day/.test(f.a)));

  // M: one neutral choosing question; \"best\" nowhere else in the content
  const best = dentalStrings().filter(([, s]) => /\bbest\b/i.test(s));
  assert.deepEqual(best.map(([at]) => at.replace(/\[\d+\]/, "[]")), ["faqs[].q"]);
  assert.equal(best[0][1], "How do you choose the best dental software for a clinic in India?");
  const choose = dental.faqs.find((f) => f.q === best[0][1]);
  assert.match(choose.a, /a monthly plan is the better buy/);
  assert.deepEqual(choose.link, { label: "Who Odanta is the right choice for", href: "#fit" });

  // O: the page links the other three designs, and DN7 by its new title
  for (const list of [dental.otherSoftware.links, dental.related])
    assert.deepEqual(
      list.filter((l) => l.href.startsWith("/proposals/")).map((l) => l.href),
      [`/proposals/${PETS}`, `/proposals/${CONSTRUCTION}`, `/proposals/${SLUG}`],
    );
  assert.ok(dental.related.some((l) => l.label === "Monthly Plan or Custom Dental Software? How to Decide"));
  assert.doesNotMatch(page, /Custom Dental Software or a Monthly Plan/, "DN7's old title");
});

test("Odanta: the honesty line (C4), word for word, and the open proposal's wording", () => {
  assert.equal(dental.honesty, "No clinic runs Odanta yet. This is the system we would build for yours: the design, the scope and the price are ready.");
  for (const [at, s] of dentalStrings()) assert.doesNotMatch(s, /you asked for|in your words|in total|valid until/i, `${at}: "${s}"`);
  assert.equal(S.isoDay(dental.validUntil), P.REVIEW_ON, "validUntil is the price review day, printed \"Prices reviewed\"");
  assert.equal(S.isoDay(dental.date), "2026-10-11");
  assert.equal(L.reviewedLine(), "Prices reviewed on 9 January 2027.");
});

/**
 * Plan §12.1's never-list over every string of the content, case-insensitive, with word boundaries where a bare
 * substring would catch innocent words (\bcures?\b never matches "secure"); the call-overclaim patterns skip the AI
 * blocks' Never lists, which are negations by construction (the plan's own "Dials lists in bulk")
 */
const HONESTY = [
  /diagnos/i,
  /\bdetects?\s+(?:caries|decay|cavit)/i,
  /\bAI dentist\b/i,
  /\bsmart diagnosis\b/i,
  /\bcures?\b/i,
  /\bguarantee/i,
  /\bused by\b/i,
  /\btrusted by\b/i,
  /\bclinics (?:use|love|trust)\b/i,
  /\bcustomers love\b/i,
  /\bapproved by\b/i,
  /\bcertified\b/i,
  /\b(?:NABIDH|DHA|ZATCA|ABDM|NPHIES|ADHICS)[ -]?(?:approved|certified|compliant)\b/i,
  /\bHIPAA\b/i,
  /\bTRAI compliant\b/i,
  /\bDPDP certified\b/i,
  /\bnever lose a patient\b/i,
  /\bdata model is ready\b/i,
  /\bready-made software\b/i,
  /\bnever leaves India\b/i,
  /\btrained on your data\b/i,
  /\bodanta\.(?:com|in|app)\b/i,
  /\bstudio\b/i,
];
const CALL_OVERCLAIMS = [/\bbulk\b/i, /\bautodial/i, /\banswers every call\b/i, /\breplaces? your receptionist\b/i];

test("Odanta: plan §12.1's patterns never match a string of the content (the call ones skip the Never lists)", () => {
  // the patterns bite: a sample of each kind fails, and innocent words pass
  assert.ok(HONESTY.some((re) => re.test("Smart diagnosis for every patient")));
  assert.ok(HONESTY.some((re) => re.test("NABIDH-approved software")));
  assert.ok(!HONESTY.some((re) => re.test("Safe logins and a secure record of changes")), "\\bcures?\\b never matches secure");
  assert.ok(CALL_OVERCLAIMS.some((re) => re.test("It answers every call")));
  const isNever = (at) => /^ai\.blocks\[\d+\]\.never\[\d+\]$/.test(at);
  let nevers = 0;
  for (const [at, s] of dentalStrings()) {
    for (const re of HONESTY) assert.doesNotMatch(s, re, `${at}: "${s}"`);
    if (isNever(at)) {
      nevers++;
      continue;
    }
    for (const re of CALL_OVERCLAIMS) assert.doesNotMatch(s, re, `${at}: "${s}"`);
  }
  assert.ok(nevers > 0, "the Never lists were seen (and skipped for the call patterns only)");
  assert.doesNotMatch(dentalStrings().map(([, s]) => s).join(" "), /skymark/i, "Skymark's receptionist is not on this page (C19)");
});

test("Odanta: the receptionist says it is an AI and that the call is recorded", () => {
  const voice = dental.ai.blocks.find((b) => /voice/i.test(b.name));
  assert.ok(voice, "an Odanta Voice block");
  assert.equal(voice.tone, "ai");
  const does = voice.does.join(" ");
  assert.match(does, /\bAI\b/);
  assert.match(does, /recorded/i);
  assert.match(does, /clinic's name/i, "calls open with the clinic's name, never the product's");
  assert.ok(voice.never.some((n) => /pretends to be a person/i.test(n)));
  const ask = dental.ai.blocks.find((b) => /ask/i.test(b.name));
  assert.equal(ask.tone, "accent");
  assert.ok(dental.ai.blocks.filter((b) => b.tone === "plain").length >= 2, "Automations and Today's follow-ups are white cards");
  assert.match(dental.ai.gap, /calls to your own patients about their own visits, bills and follow-ups, inside the hours you set/);
});

/** Xale's approved lines (docs/research/ai-agents-2026-10-09/proof.md), quotes normalised */
const q = (s) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
const AG = {
  P1: "Xale AI, the assistant inside Xale CRM, answers by chat or on a live voice call, as xale.in describes it.",
  P6: "Each answer shows what it looked up and the filters it used, so a number can be checked.",
  P8: "Describe a rule in plain English or Malayalam and Xale AI drafts it in the automation builder for a person to check and save.",
  P14: "Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it.",
  P15a: "Someone on the team opens it on one student and hands the phone over.",
  P15b: "In xale.in's words, 'It is a call with that person, not a list being dialled.'",
  P20: "Xale's customers use Xale AI every day, by text or by voice (reported by our team).",
};
const sentences = (s) => q(s).replace(/"/g, "'").split(/(?<=[.!?]'?)\s+(?=[A-Z'])/);

test("Odanta: Xale's lines only in xale.in's approved words, and AG-P14 never without AG-P15", () => {
  const approvedXaleAi = new Set([AG.P1, AG.P8, AG.P20].map(q));
  const telecaller = new Set([AG.P14, "Xale's telecaller is a call a person starts on one student."].map(q));
  let p14 = 0;
  for (const [at, raw] of dentalStrings()) {
    const s = q(raw).replace(/"/g, "'");
    if (s.includes(q(AG.P14))) {
      p14++;
      assert.ok(s.includes(q(AG.P15a)) && s.includes(q(AG.P15b).replace(/"/g, "'")), `${at}: AG-P14 without AG-P15 beside it`);
    }
    for (const sentence of sentences(raw)) {
      if (/Xale AI\b/.test(sentence)) assert.ok(approvedXaleAi.has(q(sentence)), `${at}: a Xale AI line outside the approved words: "${sentence}"`);
      if (/telecaller/i.test(sentence)) assert.ok(telecaller.has(q(sentence)), `${at}: a telecaller line outside the approved words: "${sentence}"`);
    }
    assert.doesNotMatch(s, /Xale's AI receptionist|Xale answers incoming calls|AI agents for clinics/i, `${at}: never (AG-X3, AG-X11)`);
  }
  assert.ok(p14 >= 1, "the AI block carries the telecaller line");
  assert.ok(dental.ai.proof.some((l) => q(l) === q(AG.P1)), "the AI block carries AG-P1");
});

test("Odanta: every \"from\" figure in its content is one of its prices, in its own currency", () => {
  const allowed = IT.allowedValues(P.prices, [], { path: ODANTA_PATH });
  const blocks = dentalStrings().map(([, s]) => s);
  assert.deepEqual(IT.priceMismatches(blocks, allowed), [], "no \"from\" figure outside prices.ts");
  // and the check reads the proposal's house style in every currency
  let read = 0;
  for (const s of blocks) read += [...s.matchAll(IT.FROM_FIGURE)].length;
  assert.ok(read >= 10, `${read} "from" figures read`);
  const glance = dental.atAGlance.find((x) => x.label === "Price");
  assert.equal(glance.value, `From ${F.marketsLine("dental-core")}`);
  assert.equal(glance.value, "From INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500");
  const ai = dental.atAGlance.find((x) => x.label === "AI");
  assert.equal(ai.value, `Assistant from ${F.fromIn("ai-assistant", "INR")} · receptionist from ${F.fromIn("ai-voice", "INR")}`);
  for (const b of dental.ai.blocks.filter((x) => x.priceIds))
    for (const id of b.priceIds) assert.ok(b.price.includes(F.fromIn(id, "INR")), `${b.name}: its price line prints ${id}`);
  // the next steps' advance: half of Odanta Core's rupee figure, computed
  assert.ok(dental.nextSteps.some((s) => s.includes(L.halfIn("dental-core"))), `an advance of ${L.halfIn("dental-core")}`);
  assert.equal(L.halfIn("dental-core"), "INR 50,000");
});

test("Odanta: the price block's computed lines (the ladder and the call set, plan §6.2 and §6.3)", () => {
  assert.equal(
    L.ladderLine(dental.prices),
    "Core INR 1,00,000 · with Ask Odanta INR 2,50,000 · with Odanta Voice's first flow INR 4,50,000 · with all five call flows INR 6,50,000; in the Gulf AED, QAR or SAR 5,000 · 13,000 · 23,000 · 33,000; KWD 400 · 1,050 · 1,850 · 2,650; OMR or BHD 500 · 1,300 · 2,300 · 3,300",
  );
  assert.match(L.callSetLine(dental.prices), / starts at INR 4,00,000 \(AED 20,000\)$/);
  assert.doesNotMatch(L.callSetLine(dental.prices), /\bfrom\b/, "a sum of rows never follows \"from\"");
  assert.deepEqual(L.tableMarkets([dental.prices.core, ...dental.prices.rows]), ["INR", "AED", "QAR", "SAR", "KWD", "OMR", "BHD"]);
  assert.equal(L.gulfCareCell("dental-care", "KWD"), true);
  assert.equal(L.gulfCareCell("dental-care", "INR"), false);
  assert.equal(L.gulfCareCell("dental-core", "AED"), false);
  assert.equal(dental.prices.core, "dental-core");
  assert.deepEqual(dental.prices.rows, ["dental-branch", "dental-care"]);
});

test("Odanta: seven Offers with minPrice from prices.ts, never price; the Service as plan §5.7 writes it", () => {
  const svc = S.proposalServiceJsonLd(dental);
  assert.equal(svc["@type"], "Service");
  assert.equal(svc.name, "Odanta: dental clinic management software (custom build)");
  assert.equal(svc.serviceType, "Custom software development");
  assert.equal(svc.description, dental.metaDescription);
  assert.deepEqual(svc.provider, { "@id": ORG_ID });
  assert.equal(svc.audience.audienceType, dental.preparedFor);
  assert.deepEqual([...svc.areaServed].sort(), ["Bahrain", "India", "Kuwait", "Oman", "Qatar", "Saudi Arabia", "United Arab Emirates"]);
  assert.equal(svc.offers.length, 7);
  assert.deepEqual(svc.offers.map((o) => o.priceCurrency), ["INR", "AED", "QAR", "SAR", "KWD", "OMR", "BHD"]);
  for (const o of svc.offers) {
    assert.equal(o.price, undefined, "a \"from\" price is a minimum, never price");
    assert.equal(o.priceSpecification["@type"], "PriceSpecification");
    assert.equal(o.priceSpecification.minPrice, F.figureIn("dental-core", o.priceCurrency), o.priceCurrency);
    assert.equal(o.priceSpecification.priceCurrency, o.priceCurrency);
    assert.equal(o.priceSpecification.valueAddedTaxIncluded, false);
    assert.equal(o.priceValidUntil, "2027-01-09");
    assert.equal(o.url, `https://marketlube.in${ODANTA_PATH}#price`);
    assert.deepEqual(o.seller, { "@id": ORG_ID });
    assert.ok(o.areaServed.name, o.priceCurrency);
  }
  assert.deepEqual(IT.proposalLdGaps([svc], { open: true, currencies: [...F.marketsFor("dental-core")] }), []);
  assert.doesNotMatch(JSON.stringify(svc), /FAQPage|AggregateRating|Review|"Product"|SoftwareApplication/);
});

test("Odanta: every Gulf figure it prints sits within -5% and +1% of the AED figure's dollar value, by DINAR_RULE", () => {
  const ids = new Set([
    dental.prices.core,
    ...dental.prices.rows,
    ...dental.prices.ladder.flatMap((s) => s.ids),
    ...(dental.prices.callSet?.ids ?? []),
    ...dental.extras.flatMap((x) => (x.price ? [x.price] : [])),
    ...dental.ai.blocks.flatMap((b) => b.priceIds ?? []),
  ]);
  const PEG = { QAR: 3.64, SAR: 3.75, KWD: P.DINAR_RULE.usdPegs.kwd, OMR: P.DINAR_RULE.usdPegs.omr, BHD: P.DINAR_RULE.usdPegs.bhd };
  for (const id of ids) {
    const p = P.getPrice(id);
    const usd = p.from.aed / 3.6725;
    for (const c of F.marketsFor(id).filter((x) => x !== "INR" && x !== "AED")) {
      const n = F.figureIn(id, c);
      assert.ok(n !== undefined, `${id} ${c}`);
      const spread = n / PEG[c] / usd - 1;
      assert.ok(spread >= -0.05 && spread <= 0.01, `${id} ${c} ${n}: ${(100 * spread).toFixed(2)}%`);
      if (["KWD", "OMR", "BHD"].includes(c)) {
        const exact = usd * PEG[c];
        const want = P.DINAR_RULE.steps.map((st) => Math.floor(exact / st) * st).find((v) => v >= exact * (1 - P.DINAR_RULE.maxBelow));
        assert.equal(n, want, `${id} ${c}: the rule gives ${want}`);
      }
    }
  }
  assert.ok(ids.size >= 10, `${ids.size} rows checked`);
});

test("Odanta: the coverage counts (199 core of 282) and the 26 areas; e-claims and the country packs quoted", () => {
  const c = dental.coverage.counts;
  assert.deepEqual(c, { core: 199, addOn: 33, later: 48, rule: 2, total: 282 });
  assert.equal(c.core + c.addOn + c.later + c.rule, c.total);
  assert.equal(L.coverageCountsLine(c), "199 of 282 features are in the core build; 33 are add-ons, 48 come later, and 2 are standing rules.");
  assert.equal(dental.coverage.rows.length, 26);
  const quoted = (re) => dental.extras.find((x) => re.test(x.name));
  for (const re of [/e-?claims/i, /country'?s? pack/i]) {
    const x = quoted(re);
    assert.ok(x, `an extra matching ${re}`);
    assert.equal(x.quoted, true, `${x.name} is quoted`);
    assert.equal(x.price, undefined, `${x.name} has no "from" price`);
  }
  for (const x of dental.extras) assert.ok(x.quoted || x.price, `${x.name}: priced or quoted`);
  assert.deepEqual(F.marketsFor("dental-arabic"), ["AED", "QAR", "SAR", "KWD", "OMR", "BHD"], "Arabic prints in the six Gulf markets only");
  assert.equal(dental.markets.rows.length, 7, "one country table, seven rows");
  assert.deepEqual(dental.markets.rows.map((r) => r.currency).sort(), ["AED", "BHD", "INR", "KWD", "OMR", "QAR", "SAR"]);
  assert.equal(dental.faqs.length, 16, "15, and the one choosing question of SEO release 1");
});

test("Odanta: the film turns the tour on (its files, the VideoObject's name, date and length); until then no VideoObject", () => {
  const film = S.proposalFilm(dental);
  const v = S.proposalVideoObject(dental);
  const svc = S.proposalServiceJsonLd(dental);
  if (!film) {
    assert.equal(v, undefined, "no film in src/content/films.ts yet: no VideoObject, so no video sitemap entry");
    assert.equal(svc.subjectOf, undefined);
    return;
  }
  for (const f of [film.wide.src, film.wideLite, film.wide.poster, film.captions]) {
    assert.ok(f, "the film names its four files");
    assert.ok(existsSync(new URL(`../public${f}`, import.meta.url)), `${f} is in public/`);
  }
  assert.equal(v.name, "Odanta product tour: dental clinic management software");
  assert.equal(v.name, dental.tour.name);
  assert.equal(v.description, dental.tour.description);
  // the film went up after its page (live without it on 11 Oct 2026): its own first day, never one before the page's
  assert.equal(v.uploadDate, isoDate(film.published ?? S.isoDay(dental.date)), "the film's first public day (else the content's date) at 00:00 +05:30");
  assert.match(v.uploadDate, /^\d{4}-\d{2}-\d{2}T00:00:00\+05:30$/);
  if (film.published) assert.ok(film.published >= S.isoDay(dental.date), `the film's day ${film.published} is not before the page's`);
  assert.equal(film.seconds, 68, "both encodes read 67.87 s (ffprobe)");
  assert.equal(v.duration, isoDuration(film.seconds));
  assert.equal(v.duration, "PT1M8S");
  assert.equal(v.contentUrl, `https://marketlube.in${film.wide.src}`);
  assert.equal(svc.subjectOf["@id"], v["@id"]);
});

test("Odanta: the film lookup reads films.ts by tour.filmId, and a client proposal has none", () => {
  assert.equal(S.proposalFilm(kuwait), undefined, "SafarDesk's film is wired in kits.tsx, not looked up");
  assert.equal(S.proposalFilm({ ...dental, tour: { ...dental.tour, filmId: "safardesk-tour" } })?.id, "safardesk-tour", "a Film export with that id is found");
  assert.equal(S.proposalFilm({ ...dental, tour: { ...dental.tour, filmId: "no-such-film" } }), undefined);
  const withFilm = { ...dental, tour: { ...dental.tour, filmId: "safardesk-tour" } };
  const v = S.proposalVideoObject(withFilm);
  assert.equal(v.duration, "PT58S");
  assert.equal(v.uploadDate, "2026-10-11T00:00:00+05:30");
  assert.equal(S.proposalVideoObject({ ...withFilm, date: "soon" }), undefined, "no readable date, no VideoObject");
});

/* ———————————————— Tailora, the pet care open proposal (11 Oct 2026; docs/research/pets-2026-10-11/plan.md) ———————————————— */

const PETS_PATH = `/proposals/${PETS}`;
/** Every string of Tailora's content but the WhatsApp link's encoded message */
const petsStrings = () => strings(pets).filter(([at]) => at !== "cta.start.href");

test("Tailora: the strings as the product SEO plan sets them (4.1.2, PP3: title 59, absolute; meta 152 with pets-core's figure; H1, kicker)", () => {
  assert.ok(pets, `no proposal "${PETS}"`);
  assert.equal(pets.kind, "open");
  assert.equal(pets.productName, "Tailora");
  // SEO release 1 (12 Oct 2026; plan 4.1.2 and Appendix B): the phrase first and the product's name last
  assert.equal(pets.title, "Pet Care Management Software for Vets and Groomers: Tailora");
  assert.equal(pets.title.length, 59);
  assert.ok(pets.title.length <= 60, `title ${pets.title.length}`);
  assert.equal(
    pets.metaDescription,
    `Tailora, pet care software we build to order, from ${F.fromIn("pets-core", "INR")}: one pet record and one bill across clinic, grooming, boarding and shop. Not in use yet.`,
  );
  assert.equal(pets.metaDescription.length, 152);
  assert.ok(pets.metaDescription.length >= 140 && pets.metaDescription.length <= 160, `meta ${pets.metaDescription.length}`);
  assert.equal(/from (INR [\d,]+)/.exec(pets.metaDescription)?.[1], F.fromIn("pets-core", "INR"), "the meta's figure is pets-core's, from prices.ts");
  assert.equal(pets.h1, "Pet care management software for vet clinics, groomers, boarding and pet shops: Tailora");
  assert.equal(pets.kicker, "Proposal · Custom pet care business software");
  assert.doesNotMatch(`${pets.title} ${pets.h1}`, /\b(?:best|top)\b|#1/i);
  const m = S.proposalMetadata(pets);
  assert.equal(m.title.absolute, pets.title, "59 characters: the suffix would pass 60, so the title is absolute");
  assert.equal(S.isoDay(pets.validUntil), P.REVIEW_ON, "validUntil is the price review day");
  // the review day is still to come, so Tailora's page words it as the next one (the template's default reads as past)
  assert.equal(pets.reviewLabel, "Next price review");
  assert.equal(pets.reviewLine, `Next price review: ${L.dayWords(P.REVIEW_ON)}.`);
  assert.ok(pets.terms.some((t) => t.includes(`until our next price review on ${L.dayWords(P.REVIEW_ON)}`)));
  assert.equal(S.isoDay(pets.date), "2026-10-11");
});

test("Tailora: the honesty line word for word, and the open proposal's wording", () => {
  assert.equal(pets.honesty, "No pet business runs Tailora yet. This is the system we would build for yours: the design, the scope and the price are ready.");
  for (const [at, s] of petsStrings()) assert.doesNotMatch(s, /you asked for|in your words|in total|valid until/i, `${at}: "${s}"`);
});

test("Tailora, SEO release 1: the phrase four times, the four buyers' headings, sections D and E, the true lines and the one choosing question", () => {
  const PHRASE = /pet care management software/gi;
  const count = (s) => (s.match(PHRASE) ?? []).length;
  // plan 4.1.1 B: once each in the title, the H1, the first paragraph of "In short" and one H2 (the module blocks')
  assert.equal(count(pets.title), 1);
  assert.equal(count(pets.h1), 1);
  assert.equal(count(pets.summary[0]), 1);
  assert.equal(pets.headings.needs, "What pet care management software has to do, and where Tailora does it");
  // nowhere else on the page: the tour's name and keywords[0] are markup (the VideoObject's and the Service's names)
  const elsewhere = petsStrings().filter(([at]) => !["title", "h1", "summary[0]", "headings.needs", "tour.name", "keywords[0]"].includes(at));
  for (const [at, s] of elsewhere) assert.equal(count(s), 0, `${at}: the main phrase a fifth time: "${s}"`);
  assert.equal(count(pets.metaDescription), 0);

  // plan 4.1.3: four module blocks in the buyer's words, each with its anchor, linked from its coverage row
  const renamed = pets.needs.filter((n) => n.heading).map((n) => [n.module, n.heading, n.anchor]);
  assert.deepEqual(renamed, [
    ["Clinical", "Veterinary clinic software: visits, vaccines and prescriptions", "veterinary-clinic"],
    ["Grooming", "Pet grooming software: the board from booked to picked up", "pet-grooming"],
    ["Boarding and daycare", "Pet boarding and kennel software", "boarding-kennel"],
    ["Stock and shop", "Pet shop billing and stock", "pet-shop-billing"],
  ]);
  for (const n of pets.needs.filter((x) => x.heading)) {
    assert.match(n.partOf, /^Part of Tailora Core\b/, `${n.module}: its first line says it is part of the core`);
    assert.equal(pets.coverage.rows.find((r) => r.area === n.module)?.anchor, n.anchor, `the coverage row "${n.module}" links #${n.anchor}`);
  }
  // the page is not re-aimed at vet clinics (plan 4.1.4 waits for the Planner run, PS24): the word stays out of
  // the title, the H1, the description, the kicker and every H2 the content writes
  for (const s of [pets.title, pets.h1, pets.metaDescription, pets.kicker, pets.subtitle, pets.headings.needs, pets.headings.faqs, pets.ai.title, pets.coverage.title, pets.markets.title])
    assert.doesNotMatch(s, /veterinar/i, s);

  // section D: the plan's H3, our own numbers, no vendor named and no vendor price (every vendor fact is a search extract)
  assert.equal(pets.fit.points.length, 5);
  assert.equal(pets.fit.other.title, "When a monthly plan is the better buy");
  assert.equal(pets.fit.counts, undefined, "no dated counts of ours yet");
  assert.equal(pets.fit.other.link, undefined, "the decision post (P5) is not written yet");
  assert.ok(pets.fit.points.every((x) => /\d/.test(x.body) && (x.screens ?? []).length > 0), "each situation has a number and a sample screen");
  assert.ok(pets.fit.points.some((x) => x.body.includes(`Tailora Core starts from ${F.fromIn("pets-core", "INR")} for one branch`)), "the core's figure, from prices.ts");
  for (const [at, s] of strings(pets.fit)) assert.doesNotMatch(s, /₹|\bUSD\b|\$\d|a month\b/i, `${at}: no other seller's price is printed: "${s}"`);

  // section E takes the place of the "Who builds it" paragraph in "In short" and of the FAQ's long answer
  assert.equal(pets.summary.length, 3);
  assert.ok(pets.summary.every((s) => !/^Who builds it/.test(s)));
  assert.ok(pets.builder.builtBefore.length >= 6);
  // whose software section E rests on, in the consent register's words (the paragraph "In short" carried said the same)
  assert.match(pets.builder.lead, /Xale CRM, made by Xale Private Limited and built by the team behind Marketlube/);
  assert.match(pets.builder.lead, /ReelsBuddy, a Marketlube company/);
  // the rows whose words Odanta's page prints too are marked, so the family lint counts only what is new here
  assert.deepEqual(
    pets.builder.builtBefore.filter((r) => r.reused).map((r) => r.part),
    ["Bills, money and accounts", "Reminders as rules, each with a run log", "Ask Tailora, the AI assistant (an add-on)", "Tailora Voice, the AI receptionist (an add-on)"],
  );
  assert.deepEqual(
    pets.builder.builtBefore.slice(-2).map((r) => q(r.built)),
    [AG.P1, `${AG.P14} ${AG.P15a} ${AG.P15b}`].map(q),
    "the two AI rows are xale.in's approved sentences, as Odanta's page prints them",
  );
  assert.ok(pets.builder.newForYou.some((l) => /^Tailora itself\. Its base is not built yet/.test(l)));
  // what protects the advance waits for the founder (PS15), and so does the price-gap answer (PS19): nothing is invented
  // (the coverage table's Money row lists refunds on a pet parent's bill, which is a feature, not a term of ours)
  for (const [at, s] of petsStrings().filter(([where]) => !where.startsWith("coverage.rows")))
    assert.doesNotMatch(s, /\brefund|money back|returned in full|\bour price list|custom module/i, `${at}: "${s}"`);
  const trust = pets.faqs.find((f) => /^Why trust a team/.test(f.q));
  assert.deepEqual(trust.link, { label: "Who builds it: built before, and new for you", href: "#builder" });
  assert.equal(sentences(trust.a).length, 1, "one line, then the link");

  // plan 4.1.1 G: the plan's line word for word, as Odanta's page opens its own, then where a pet business can meet us;
  // "in their own hours" is gone from both places
  const WHERE = "We are in Calicut, Kerala. Gulf clients work with us online. Support runs Monday to Saturday, 9:30 am to 6:30 pm India time.";
  assert.equal(pets.summary.at(-1), `${WHERE} Pet businesses in Kozhikode, Kochi and across Kerala can meet us.`);
  for (const [at, s] of petsStrings()) assert.doesNotMatch(s, /in their own hours/i, `${at}: "${s}"`);
  assert.ok(pets.faqs.some((f) => /Sunday is a working day in the Gulf outside the UAE, and it is not one of our support days/.test(f.a)), "the Sunday gap, said plainly");
  // plan 4.1.1 I: the country table's opening line, word for word
  assert.equal(
    pets.markets.lead,
    "We are in Calicut, Kerala, with no office in the Gulf. No customer in any of these countries runs Tailora yet. This is our reading of each country's rules in October 2026, not legal or tax advice.",
  );
  // plan 4.1.1 L: the walk-through, as every open proposal words it
  assert.equal(pets.walkthrough.step, "See the design on a 20-minute call, or at our office in HiLITE Business Park.");
  assert.equal(pets.walkthrough.cta.label, "Ask for a walk-through");
  assert.match(decodeURIComponent(pets.walkthrough.cta.href), /a 20-minute walk-through of Tailora/);
  assert.equal(pets.nextSteps.length, 4, "the template adds the walk-through as step 2 of 5");
  // plan 4.1.1 M and section 6: one neutral choosing question, with the tracker's phrase (K240), that ranks nobody
  const choose = pets.faqs.filter((f) => /\bbest\b/i.test(`${f.q} ${f.a}`));
  assert.equal(choose.length, 1);
  assert.equal(choose[0].q, "How do you choose the best veterinary software in India for a clinic that also grooms and boards?");
  assert.doesNotMatch(choose[0].a, /\bbest\b/i, "the answer is a checklist, not a claim");
  assert.match(choose[0].a, /one app on a monthly plan will serve you well/);
  // plan 4.1.6: the other three products, in the "other software" block and the related links
  for (const slug of [DENTAL, CONSTRUCTION, SLUG]) {
    assert.ok(pets.otherSoftware.links.some((l) => l.href === `/proposals/${slug}`), `"other software" links ${slug}`);
    assert.ok(pets.related.some((l) => l.href === `/proposals/${slug}`), `the related links carry ${slug}`);
  }
});

/** The never-list for Tailora's content: Odanta's patterns where they fit a pet business, and this build's own bans */
const PETS_NEVER = [
  /\bcures?\b/i,
  /\bguarantee/i,
  /\bused by\b/i,
  /\btrusted by\b/i,
  /\b(?:clinics|groomers|owners|businesses) (?:use|love|trust)\b/i,
  /\bapproved by\b/i,
  /\bcertified\b/i,
  /\b(?:AWBI|DM|TAMM|MEWA|ZATCA|TRAI)[ -]?(?:approved|certified|compliant|integrated)\b/i,
  /\bconnected to K-SMART\b/i,
  /\bHIPAA\b/i,
  /\bready-made software\b/i,
  /\btrained on your data\b/i,
  /\b(?:tailora|wagly|faunly)\.(?:com|in|app|pet|ae)\b/i,
  /\bwagly\b/i,
  /\bstudio\b/i,
  /\bodoo partner|\bzoho partner/i,
  /accounts\.marketlube|healthy sugar|panashi|\.vercel\.app|zajel/i,
  // the protected staff name, never written out (the status file's rule): the pattern is built from its letters' codes
  new RegExp(String.fromCharCode(114, 101, 115, 104, 109, 97), "i"),
];
/** Patterns a Never list may carry (it negates them by construction) */
const PETS_NEVER_ONLY = [/diagnos/i, /\bbulk\b/i, /\bautodial/i, /\banswers every call\b/i, /\breplaces? your receptionist\b/i];

test("Tailora: no string breaks the honesty rules (the diagnosis and call words only inside a Never list)", () => {
  for (const [at, s] of petsStrings()) {
    for (const re of PETS_NEVER) assert.doesNotMatch(s, re, `${at}: "${s}"`);
    if (/\.never\[\d+\]$/.test(at)) continue;
    // elsewhere a sentence may name them only to deny them ("They never give a diagnosis")
    for (const sentence of s.split(/(?<=[.!?])\s+/))
      for (const re of PETS_NEVER_ONLY) if (re.test(sentence)) assert.match(sentence, /\b(?:never|not|no)\b/i, `${at}: "${sentence}" names it without denying it`);
  }
});

test("Tailora: the receptionist says it is an AI and that the call is recorded, and keeps the call rules", () => {
  const voice = pets.ai.blocks.find((b) => /voice/i.test(b.name));
  assert.ok(voice, "a Tailora Voice block");
  const does = voice.does.join(" ");
  assert.match(does, /says it is an AI/i);
  assert.match(does, /call is recorded/i);
  assert.match(does, /business's name/i, "calls open with the business's name, never the product's");
  assert.match(does, /9 am and 6 pm/);
  assert.match(voice.never.join(" "), /once a day and twice a week/);
  assert.match(voice.never.join(" "), /marketing calls/);
  const ask = pets.ai.blocks.find((b) => /ask/i.test(b.name));
  assert.match(ask.never.join(" "), /Diagnoses/);
  assert.match(ask.never.join(" "), /without a Confirm/);
  assert.match(pets.ai.gap, /calls to your own pet parents about their own pets' visits, reminders and bills, inside the hours you set/);
  const faq = pets.faqs.find((f) => /say it is an AI/.test(f.q));
  assert.match(faq.a, /once a day and twice a week/);
  // the sample call opens with the business's name and says it is an AI in its second sentence: the answer says so
  assert.match(faq.a, /^Yes, at the start of every call: it opens with your business's name, then says it is an AI assistant/);
  assert.doesNotMatch(faq.a, /first sentence/);
});

test("Tailora: the five call flows are named once and the same everywhere; a grooming reminder is never a call", () => {
  const flows = ["visit confirmations", "vaccine reminders", "boarding pickups", "after-surgery checks"];
  const set = pets.prices.callSet;
  // the call set: the first flow (incoming calls) and four further flows
  assert.deepEqual(set.ids, ["ai-voice", "pets-voice-flow", "pets-voice-flow", "pets-voice-flow", "pets-voice-flow"]);
  assert.match(set.label, /all five pet care flows \(incoming calls, /);
  const further = pets.extras.find((x) => x.price === "pets-voice-flow");
  const scope = P.getPrice("pets-voice-flow").scope;
  for (const f of flows) {
    assert.ok(set.label.includes(f), `the call set names ${f}`);
    assert.ok(further.detail.includes(f), `the extras row names ${f}`);
    assert.ok(scope.includes(f), `prices.ts names ${f}`);
  }
  assert.equal(pets.prices.ladder.at(-1).label, "with all five call flows");
  assert.equal(pets.prices.ladder.at(-1).ids.filter((id) => id === "pets-voice-flow").length, flows.length);
  // what else may be a flow is said once, at the same price; grooming is in none of them (an offer is never an AI call)
  assert.match(further.detail, /Unpaid bill calls and missed-call returns can be further flows, at the same price each/);
  for (const s of [set.label, further.detail, scope]) assert.doesNotMatch(s, /groom/i, s);
  assert.match(further.note, /A grooming reminder goes by WhatsApp, never by an AI call/);
});

test("Tailora: what the page calls later is not sold as an extra, and the stores' fees are stated as the stores state them", () => {
  const c = pets.coverage;
  assert.deepEqual([c.counts.core, c.counts.addOn, c.counts.later, c.counts.rule, c.counts.total], [166, 44, 21, 1, 232]);
  // Arabic is a priced extra (pets-arabic), so no row lists it under "Later"; the same for Saudi e-invoicing (the Saudi pack)
  assert.ok(pets.extras.some((x) => x.price === "pets-arabic"));
  for (const r of c.rows) {
    assert.doesNotMatch(r.later ?? "", /arabic/i, `${r.area}: Arabic is an add-on`);
    assert.doesNotMatch(r.later ?? "", /saudi/i, `${r.area}: Saudi e-invoicing is in the Saudi pack`);
  }
  assert.match(c.rows.find((r) => r.area === "Money").addOn, /e-invoicing in Saudi Arabia \(the Saudi pack, quoted\)/);
  // Google Play charges once and Apple yearly (their own pages, read 12 Oct 2026)
  const apps = pets.extras.find((x) => x.price === "pets-apps");
  assert.match(apps.note, /Apple charges a yearly fee for its developer account and Google a one-time fee/);
  // three cells that rested on pages nobody could open say only what was read
  const row = (name) => pets.markets.rows.find((r) => r.country === name);
  assert.doesNotMatch(row("UAE").records, /its system/);
  assert.doesNotMatch(row("Qatar").records, /ministry/i);
  assert.doesNotMatch(row("Kuwait").records, /PAAAFR/);
});

test("Tailora: the run log the page quotes is a line of the sample's own vaccine rule log", async () => {
  const D = await load("components/proposals/pets/data.ts");
  const auto = pets.ai.blocks.find((b) => b.name === "Automations");
  const quote = auto.does.find((d) => d.startsWith("A run log in plain words"));
  const m = /“(\w[\w ]*) due (\w{3} \d{1,2} \w{3}) for (\w+)\. WhatsApp sent (\d{1,2}:\d{2} [ap]m)\. Booked by the parent for (\w{3} \d{1,2} \w{3})\.”/.exec(quote);
  assert.ok(m, `the example reads as a log line: ${quote}`);
  const [, what, due, pet, at, booked] = m;
  const line = D.VACCINE_RULE.log.find((l) => l.includes(`${pet} (`));
  assert.ok(line, `${pet} is in the vaccine rule's log`);
  assert.ok(line.startsWith(`${at} · `), `sent at ${at}`);
  assert.ok(line.toLowerCase().includes(`${what} due ${due}`.toLowerCase()), `${what} due ${due}`);
  assert.ok(line.includes(`Booked by the parent for ${booked}`), `booked for ${booked}`);
  assert.equal(due, D.VACCINE_RULE.dueToday, "the reminders that went out today are for the day 7 days away");
});

test("Tailora: Xale's lines only in xale.in's approved words, and AG-P14 never without AG-P15", () => {
  const approvedXaleAi = new Set([AG.P1, AG.P8, AG.P20].map(q));
  const telecaller = new Set([AG.P14, "Xale's telecaller is a call a person starts with one student."].map(q));
  let p14 = 0;
  for (const [at, raw] of petsStrings()) {
    const s = q(raw).replace(/"/g, "'");
    if (s.includes(q(AG.P14))) {
      p14++;
      assert.ok(s.includes(q(AG.P15a)) && s.includes(q(AG.P15b).replace(/"/g, "'")), `${at}: AG-P14 without AG-P15 beside it`);
    }
    for (const sentence of sentences(raw)) {
      if (/Xale AI\b/.test(sentence)) assert.ok(approvedXaleAi.has(q(sentence)), `${at}: a Xale AI line outside the approved words: "${sentence}"`);
      if (/telecaller/i.test(sentence)) assert.ok(telecaller.has(q(sentence)), `${at}: a telecaller line outside the approved words: "${sentence}"`);
    }
  }
  assert.ok(p14 >= 1, "the AI block carries the telecaller line");
  assert.ok(pets.ai.proof.some((l) => q(l) === q(AG.P1)), "the AI block carries AG-P1");
});

test("Tailora: every \"from\" figure in its content is one of its prices, in its own currency", () => {
  const allowed = IT.allowedValues(P.prices, [], { path: PETS_PATH });
  const blocks = petsStrings().map(([, s]) => s);
  assert.deepEqual(IT.priceMismatches(blocks, allowed), [], "no \"from\" figure outside prices.ts");
  let read = 0;
  for (const s of blocks) read += [...s.matchAll(IT.FROM_FIGURE)].length;
  assert.ok(read >= 10, `${read} "from" figures read`);
  // a row only Odanta's page prints never passes here
  assert.ok(!IT.proposalRowAllowed(P.getPrice("dental-branch"), PETS_PATH));
  assert.equal(pets.atAGlance.find((x) => x.label === "Price").value, "From INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500");
  for (const b of pets.ai.blocks.filter((x) => x.priceIds))
    for (const id of b.priceIds) assert.ok(b.price.includes(F.fromIn(id, "INR")), `${b.name}: its price line prints ${id}`);
  assert.ok(pets.nextSteps.some((s) => s.includes(L.halfIn("pets-core"))), `an advance of ${L.halfIn("pets-core")}`);
  assert.equal(L.halfIn("pets-core"), "INR 50,000");
});

test("Tailora: the price block's computed lines (the ladder and the call set) and the 50/50 terms", () => {
  assert.equal(
    L.ladderLine(pets.prices),
    "Core INR 1,00,000 · with Ask Tailora INR 2,50,000 · with Tailora Voice's first flow INR 4,50,000 · with all five call flows INR 6,50,000; in the Gulf AED, QAR or SAR 5,000 · 13,000 · 23,000 · 33,000; KWD 400 · 1,050 · 1,850 · 2,650; OMR or BHD 500 · 1,300 · 2,300 · 3,300",
  );
  assert.match(L.callSetLine(pets.prices), / starts at INR 4,00,000 \(AED 20,000\)$/);
  assert.deepEqual(L.tableMarkets([pets.prices.core, ...pets.prices.rows]), ["INR", "AED", "QAR", "SAR", "KWD", "OMR", "BHD"]);
  assert.equal(pets.prices.payment, "Payment: 50% advance to start, and 50% on completion and testing approval.");
  assert.ok(pets.terms.some((t) => t.startsWith("Payment: 50% advance to start, and 50% on completion and testing approval")));
  for (const x of pets.extras) assert.ok(x.quoted || x.price, `${x.name}: priced or quoted`);
});

test("Tailora: seven Offers with minPrice from prices.ts, never price", () => {
  const svc = S.proposalServiceJsonLd(pets);
  assert.equal(svc.name, "Tailora: pet care management software (custom build)");
  assert.equal(svc.offers.length, 7);
  for (const o of svc.offers) {
    assert.equal(o.price, undefined);
    assert.equal(o.priceSpecification.minPrice, F.figureIn("pets-core", o.priceCurrency), o.priceCurrency);
    assert.equal(o.url, `https://marketlube.in${PETS_PATH}#price`);
  }
  assert.deepEqual(IT.proposalLdGaps([svc], { open: true, currencies: [...F.marketsFor("pets-core")] }), []);
});

test("Tailora: the coverage counts add up, seven countries, twelve screens, and the film stays off until it exists", () => {
  const c = pets.coverage.counts;
  assert.equal(c.core + c.addOn + c.later + c.rule, c.total);
  assert.equal(c.total, 232, "features.md §3.17's 232 features");
  assert.equal(pets.markets.rows.length, 7);
  assert.deepEqual(pets.markets.rows.map((r) => r.currency).sort(), ["AED", "BHD", "INR", "KWD", "OMR", "QAR", "SAR"]);
  assert.equal(pets.screens.length, 12);
  assert.deepEqual(
    pets.screens.filter((s) => s.addOn).map((s) => s.id),
    ["ask-tailora", "tailora-voice"],
  );
  assert.ok(pets.needs.filter((n) => n.addOn).length === 2);
  if (!S.proposalFilm(pets)) assert.equal(S.proposalVideoObject(pets), undefined, "no VideoObject before the lead adds the film");
});

/* ———————————————— Lintora, the construction ERP open proposal (11 Oct 2026; docs/research/construction-2026-10-11/) ———————————————— */

// Lintora's own import (the review's check that every construction post is linked from the page), kept in its block
import { readdirSync } from "node:fs";

const CONSTRUCTION_PATH = `/proposals/${CONSTRUCTION}`;
/** Every string of Lintora's content but the WhatsApp link's encoded message */
const constructionStrings = () => strings(construction).filter(([at]) => at !== "cta.start.href");

test("Lintora: the strings as SEO release 1 sets them (product SEO plan 4.1.2: title 57, absolute; meta 159 with construction-core's figure; the H1 with the name last; the kicker)", () => {
  assert.ok(construction, `no proposal "${CONSTRUCTION}"`);
  assert.equal(construction.kind, "open");
  assert.equal(construction.productName, "Lintora");
  assert.equal(construction.title, "Custom Construction ERP Software for Contractors: Lintora");
  assert.equal(construction.title.length, 57, "as the plan's Appendix B measured it");
  assert.equal(
    construction.metaDescription,
    `Lintora, a custom construction ERP we build for your firm, from ${F.fromIn("construction-core", "INR")}: BOQ, RA bills, labour, purchases, accounts. No firm runs it yet. See the screens.`,
  );
  assert.equal(construction.metaDescription.length, 159, "as the plan's Appendix B measured it, with today's figure");
  assert.equal(/from (INR [\d,]+)/.exec(construction.metaDescription)?.[1], F.fromIn("construction-core", "INR"), "the meta's figure is construction-core's, from prices.ts");
  assert.match(construction.metaDescription, /No firm runs it yet\./, "the description says nobody runs it yet");
  assert.equal(construction.h1, "Custom construction ERP software for contractors, builders and interior fit-out firms: Lintora");
  // the H1 opens with the main phrase, so the small line above it stops one word short of it (the phrase stays at four uses)
  assert.equal(construction.kicker, "Proposal · Custom construction ERP");
  assert.doesNotMatch(construction.kicker, /construction erp software/i);
  assert.equal(construction.brand.tagline, "Every site, every rupee, every day.");
  assert.doesNotMatch(`${construction.title} ${construction.h1} ${construction.metaDescription}`, /\b(?:best|top|leading)\b|#1/i);
  const m = S.proposalMetadata(construction);
  assert.equal(m.title.absolute, construction.title, "57 characters: the suffix would pass 60, so the title is absolute");
  assert.equal(S.isoDay(construction.validUntil), P.REVIEW_ON, "validUntil is the price review day, printed \"Prices reviewed\"");
  assert.equal(S.isoDay(construction.date), "2026-10-11");
});

test("Lintora, release 1: \"construction ERP software\" four times and no more (the title, the H1, the first paragraph of \"In short\", one H2)", () => {
  const PHRASE = /construction erp software/gi;
  const count = (s) => (s.match(PHRASE) ?? []).length;
  assert.equal(count(construction.title), 1, "the title");
  assert.equal(count(construction.h1), 1, "the H1");
  assert.equal(count(construction.summary[0]), 1, "the first paragraph of \"In short\"");
  assert.equal(count(construction.headings.needs), 1, "one H2: the needs section's");
  assert.equal(construction.headings.needs, "What construction ERP software has to do, and where Lintora does it");
  // every other string the page prints is free of it. Not printed on the page: the tour's VideoObject name and the
  // first keyword (the Service's name in the JSON-LD), and the WhatsApp link's encoded message
  const markupOnly = new Set(["tour.name", "keywords[0]"]);
  const four = new Set(["title", "h1", "summary[0]", "headings.needs"]);
  for (const [at, s] of constructionStrings()) if (!markupOnly.has(at) && !four.has(at)) assert.equal(count(s), 0, `${at}: a fifth "construction ERP software": "${s}"`);
  // the description says "custom construction ERP" (the near aim), not the head phrase a fifth time
  assert.match(construction.metaDescription, /custom construction ERP\b/);
  // the template's own H2s for this page carry no rank word and not the phrase
  for (const h of ["Who Lintora is the right choice for", "Who builds it: built before, and new for you", "Lintora price, in your currency"]) assert.equal(count(h), 0);
});

test("Lintora, release 1: four module blocks in the buyer's words, each with its anchor, its \"part of\" line and its coverage row (plan 4.1.3)", () => {
  const renamed = construction.needs.filter((n) => n.heading).map((n) => [n.module, n.heading, n.anchor]);
  assert.deepEqual(renamed, [
    ["Estimating and BOQ", "BOQ and estimating software", "boq-estimating"],
    ["Subcontractors and RA bills", "RA bill and contractor billing software", "ra-bills"],
    ["Workforce, attendance and payroll", "Labour management, attendance and payroll", "labour-management"],
    ["Developer sales", "Real estate ERP for builders and developers", "developer-sales"],
  ]);
  const by = Object.fromEntries(construction.needs.filter((n) => n.anchor).map((n) => [n.anchor, n]));
  for (const a of ["boq-estimating", "ra-bills", "labour-management"]) assert.match(by[a].partOf, /^Part of Lintora Core\b/, `#${a} is in the core`);
  // the add-on's first line says so and points at its price, which the extras print from prices.ts. No figure in the
  // line itself: construction-sales and the AI voice agent start at the same rupee figure today, and no string of this
  // content may carry the voice agent's ("Lintora: the AI desk ..." below)
  assert.equal(by["developer-sales"].partOf, "An add-on to Lintora Core, priced with the optional extras below.");
  assert.equal(by["developer-sales"].addOn, true);
  assert.ok(construction.extras.some((x) => x.price === "construction-sales"), "developer sales is priced in the extras");
  // the heading says "contractor billing", and the block is the subcontractors' bills: its first line says where the client's bills are
  assert.match(by["ra-bills"].partOf, /RA bills you raise on clients are in accounts/);
  assert.deepEqual(
    construction.coverage.rows.filter((r) => r.anchor).map((r) => [r.area, r.anchor]),
    [
      ["Estimating and preconstruction", "boq-estimating"],
      ["Subcontractors", "ra-bills"],
      ["Workforce, payroll and HR", "labour-management"],
      ["Developer sales", "developer-sales"],
    ],
  );
});

test("Lintora, release 1: section D's situations rest on the sample company's own numbers and on prices.ts; the other option is a site app", async () => {
  const D = await load("components/proposals/construction/data.ts");
  const fit = construction.fit;
  assert.ok(fit, "section D");
  assert.equal(fit.points.length, 5);
  assert.equal(fit.counts, undefined, "no dated count of other products yet: the vendors' own pages are not read (strengths.md 3.4)");
  const [boards, ra, portal, group, users] = fit.points;
  // the villa's boards and their cards
  assert.deepEqual(boards.screens, ["boards"]);
  assert.ok(boards.body.includes(`${D.BOARDS.length} boards with ${D.BOARD_TOTAL} cards`), boards.body);
  assert.equal(D.BOARDS.reduce((a, b) => a + b.n, 0), D.BOARD_TOTAL);
  // the sample subcontractor bill's deductions
  assert.deepEqual(ra.screens, ["subcontractors", "accounts"]);
  const rate = (id) => `${Math.round(100 * D.RA05.deductions.find((d) => d.id === id).rate)}%`;
  assert.ok(ra.body.includes(`retention of ${rate("retention")}, advance recovery of ${rate("advance")}, TDS of ${rate("tds")} and a back-charge`), ra.body);
  assert.ok(D.RA05.deductions.some((d) => d.id === "backCharge"));
  // the client's phone: the villa's percent done, a lump sum job, a client abroad
  assert.deepEqual(portal.screens, ["client-portal"]);
  assert.ok(portal.body.includes(`${D.PORTAL.done}% done`), portal.body);
  assert.match(D.PROJECTS[D.PORTAL.project].contract, /^Lump sum/);
  assert.match(portal.body, /never your margins/);
  // two companies: the projects in rupees and the one in dirhams
  assert.deepEqual(group.screens, ["today"]);
  const all = D.PROJECT_ORDER.map((id) => D.PROJECTS[id]);
  const india = all.filter((x) => x.company === "india");
  const dubai = all.filter((x) => x.company === "dubai");
  assert.ok(group.body.includes(`${india.length} projects in Kerala in rupees and ${dubai.length} fit-out in Dubai in dirhams`), group.body);
  assert.ok(india.every((x) => x.currency === "INR" && /Kozhikode|Kochi/.test(x.place)) && dubai.every((x) => x.currency === "AED" && /fit-out/.test(x.what)));
  assert.ok(group.body.includes(`from ${F.fromIn("construction-company", "INR")}`), "each further company, from its own row");
  // no fee per user: the core's own figure
  assert.ok(users.body.includes(`from ${F.fromIn("construction-core", "INR")}`), users.body);
  assert.match(users.body, /any number of projects, sites, users, clients, subcontractors and suppliers/);
  assert.ok(construction.included.includes("No fee per user"));
  // the other option, second, and its decision post (held: the page prints the link only once the post is public)
  assert.equal(fit.other.title, "When a site app is the better buy");
  assert.match(fit.other.body[0], /^A small firm that only needs attendance, materials and petty cash pays less for a site app\./);
  assert.match(fit.other.body.join(" "), /no construction company runs Lintora yet/i);
  assert.deepEqual(fit.other.link, { label: "Construction ERP or a Site App? How Contractors Choose", href: "/blog/construction-erp-vs-site-app" });
  // no vendor is named on a product page, and nothing is ranked
  for (const s of strings(fit).map(([, v]) => v)) assert.doesNotMatch(s, /\b(?:best|cheapest|cheaper than|no other)\b/i, s);
});

test("Lintora, release 1: section E says what was built before in the published words, and what is new for us (plan 4.1.1 E and H)", () => {
  const b = construction.builder;
  assert.ok(b, "section E");
  // it replaces the "Who builds it" paragraph of "In short"
  assert.equal(construction.summary.length, 3);
  for (const s of construction.summary) assert.doesNotMatch(s, /^Who builds it|Xale|ReelsBuddy/, `"In short" leaves who builds it to section E: "${s}"`);
  assert.match(b.lead, /^We have not built construction software before\./);
  assert.match(b.lead, /Xale CRM, made by Xale Private Limited, is built by the team behind Marketlube\./);
  assert.match(b.lead, /ReelsBuddy, a Marketlube company, runs on an ERP we built\./);
  // five rows (each costs this heavy page about 2.5 KB, so the hub's shorter rows are folded together by system)
  assert.deepEqual(
    b.builtBefore.map((r) => r.part),
    [
      "Leads, follow-ups and sales",
      "A board that moves work between teams",
      "Accounts, staff and daily attendance",
      "Reports, roles, a client portal and rules with a log",
      "An assistant on your own records (Ask Lintora, an add-on)",
    ],
  );
  const built = Object.fromEntries(b.builtBefore.map((r) => [r.part, r]));
  // ReelsBuddy's dashboard counts only with their day, as its case study prints them
  assert.match(built["Leads, follow-ups and sales"].built, /5,408 leads handled on 28 September 2026/);
  assert.match(built["A board that moves work between teams"].built, /423 cards on it on 28 September 2026/);
  // hiring is not in Lintora's core ("later" in the coverage table), so its count is not borrowed
  assert.doesNotMatch(JSON.stringify(b), /706|job applications|hiring/i);
  assert.match(construction.coverage.rows.find((r) => r.area === "Workforce, payroll and HR").later, /Hiring/);
  // ReelsBuddy's ERP in the words of its card on this page; the invoicing line as the ERP page says it
  const erp = built["Accounts, staff and daily attendance"];
  assert.match(erp.built, /accounts and auditing, staff roles and daily attendance, in one web app made for phones/);
  assert.match(erp.built, /The invoicing we have built so far runs in India\.$/);
  assert.deepEqual(erp.check.map((l) => l.href), ["/case-studies/reelsbuddy", "/services/erp-development"]);
  const card = construction.work.find((w) => w.name === "ReelsBuddy's ERP").what;
  for (const re of [/accounts and auditing/, /Staff roles and daily attendance/, /one web app made for phones/]) assert.match(card, re, "the row says nothing the card on this page does not");
  // Xale's row is its case study's "Control & reporting" list, line for line
  assert.equal(
    built["Reports, roles, a client portal and rules with a log"].built,
    "Xale CRM: a report builder where every number opens the leads behind it. Five-level access per stage, branch and field. A student portal to follow each application. 26 automation actions, retried and logged in plain English.",
  );
  // the assistant: AG-P1 then AG-P6, word for word, checked on xale.in's own page
  const ai = built["An assistant on your own records (Ask Lintora, an add-on)"];
  assert.equal(q(ai.built), q(`${AG.P1} ${AG.P6}`));
  assert.deepEqual(ai.check, [{ label: "xale.in/ai-crm", href: "https://www.xale.in/ai-crm" }]);
  // every row says where to check it
  for (const r of b.builtBefore) assert.ok(r.check?.length, `"${r.part}" has no place to check it`);
  // no voice agent row: Lintora makes no AI phone calls
  assert.doesNotMatch(JSON.stringify(b), /telecaller|voice agent/i);
  // the three rows that are the hub's sentences word for word are marked for the family lint; the two folded rows are this page's own
  assert.deepEqual(b.builtBefore.filter((r) => r.reused).map((r) => r.part), ["Leads, follow-ups and sales", "A board that moves work between teams", "An assistant on your own records (Ask Lintora, an add-on)"]);
  // new for you: what we have never built (strengths.md 3.4)
  assert.equal(b.newForYou.length, 4);
  const fresh = b.newForYou.join(" ");
  for (const re of [/BOQ and estimating, RA bills and retention, equipment and daily site reports/, /no construction software client/, /offline-first site app/, /camera relay/, /Payroll/, /Gulf salary file/, /e-invoicing link outside India/, /Arabic screens/, /base\. It is not built yet/])
    assert.match(fresh, re);
  // the checks: the two case studies and xale.in, the sample screens, the walk-through, the second half; nothing on the advance (PS15)
  assert.equal(b.checks.length, 4);
  assert.deepEqual(b.checks[0].links.map((l) => l.href), ["https://www.xale.in", "/case-studies/xale", "/case-studies/reelsbuddy"]);
  assert.match(b.checks[0].text, /ReelsBuddy's ERP is private: its case study shows screens from the live system with names blurred/);
  assert.ok(b.checks[1].text.includes(`${construction.screens.length} sample screens`), "the count of sample screens is the page's own");
  assert.match(b.checks[1].text, /made-up data, not a running system/);
  assert.deepEqual(b.checks[2].links, [{ label: "20-minute walk-through", href: "#next-steps" }]);
  assert.equal(b.checks[3].text, "Pay the second half only after your own team has tested your system and approved it.");
  for (const s of strings(b).map(([, v]) => v)) assert.doesNotMatch(s, /refund|money back|returned in full/i, `nothing about the advance until the founder sets it (PS15): "${s}"`);
});

test("Lintora, release 1: what is new for us is said where the buyer meets it; the location line, the country line, the walk-through and the two new questions", () => {
  // H: the weak-signal answer and the timeline's camera step
  const weak = construction.faqs.find((f) => f.q === "Does it work on site with a weak signal?");
  assert.match(weak.a, /^That is how it is designed\. /);
  assert.ok(weak.a.endsWith("We have not built an offline-first app before, so this part is new work in your build, and your first draft is where you test it on your own site."));
  const camera = construction.timeline.find((t) => /camera relay/.test(t.what));
  assert.match(camera.what, /We have not built a camera relay before, so this part is new work in your build/);
  // G: the plan's location and support-hours line word for word (the hours site.ts holds), as Odanta's page opens its
  // own, then where a construction firm can meet us
  const WHERE = "We are in Calicut, Kerala. Gulf clients work with us online. Support runs Monday to Saturday, 9:30 am to 6:30 pm India time.";
  assert.equal(construction.summary.at(-1), `${WHERE} A construction firm nearby can meet us at its office or on site.`);
  for (const [at, s] of constructionStrings()) assert.doesNotMatch(s, /in their own hours|at times that suit them/i, `${at}: our support has hours: "${s}"`);
  const support = construction.faqs.find((f) => /^What support follows go-live/.test(f.q));
  assert.match(support.a, /Monday to Saturday, 9:30 am to 6:30 pm India time/);
  assert.match(support.a, /8:00 am to 5:00 pm in the UAE and Oman, and 7:00 am to 4:00 pm in Qatar, Kuwait, Saudi Arabia and Bahrain/);
  assert.match(support.a, /Sunday is a working day in Kuwait, Qatar, Saudi Arabia, Oman and Bahrain but not one of our support days/);
  // I: the country table's opening line, word for word
  assert.ok(
    construction.markets.lead.startsWith(
      "We are in Calicut, Kerala, with no office in the Gulf. No customer in any of these countries runs Lintora yet. This is our reading of each country's rules in October 2026, not legal or tax advice.",
    ),
  );
  // L: the walk-through is the plan's sentence, and a second call to action on WhatsApp
  assert.deepEqual(JUMP, construction.jump);
  assert.equal(construction.walkthrough.step, "See the design on a 20-minute call, or at our office in HiLITE Business Park.");
  assert.equal(construction.walkthrough.cta.label, "Ask for a walk-through");
  assert.match(construction.walkthrough.cta.href, /^https:\/\/wa\.me\/\d+\?text=.*walk-through.*Lintora/);
  // M: the one choosing question, as plan section 6 words it; its answer says when a site app is the better buy and that nobody runs Lintora yet
  const choose = construction.faqs.filter((f) => /\bbest\b/i.test(f.q));
  assert.deepEqual(choose.map((f) => f.q), ["How do you choose the best construction ERP for a contracting company?"]);
  assert.match(choose[0].a, /a site app is the better buy\.$/);
  assert.match(choose[0].a, /No company runs Lintora yet/);
  assert.deepEqual(choose[0].link, { label: "Who Lintora is the right choice for", href: "#fit" });
  for (const f of construction.faqs) assert.doesNotMatch(f.a, /\bbest\b/i, `"best" is never our own claim: "${f.a}"`);
  // E: the "ready product" answer points at section E
  assert.deepEqual(construction.faqs.at(-1).link, { label: "Who builds it, and what is new for us", href: "#builder" });
  assert.equal(construction.faqs.at(-1).q, "Is Lintora a ready product?");
  // nothing that waits on the founder: no refund or advance term (PS15), no price-gap answer (PS19)
  for (const [at, s] of constructionStrings()) assert.doesNotMatch(s, /\brefund|money back|priced below a custom module/i, `${at}: "${s}"`);
  assert.equal(construction.prices.why, "Lintora's design, screens and scope already exist. Your price pays for setting it up around your company, not for inventing it from a blank page.", "today's one-line explanation, until PS19");
});

test("Lintora, release 1: the links out. The other three designs in \"other software\" and in Related pages; the seven links Related pages gave up are still on the page", () => {
  // plan 4.1.6: the other three products, in both lists
  for (const slug of [DENTAL, PETS, SLUG])
    for (const [name, list] of [["other software", construction.otherSoftware.links], ["Related pages", construction.related]])
      assert.ok(list.some((l) => l.href === `/proposals/${slug}`), `${name} links ${slug}`);
  assert.ok(construction.related.some((l) => l.href === "/pricing"), "the price list");
  // the heaviest page of the site pays for sections D and E with links it printed twice (plan 4.1.1, "Size": move, do not add)
  const services = ["erp-development", "custom-software-development", "app-development", "crm-development", "ai-automation"].map((s) => `/services/${s}`);
  const studies = ["/case-studies/xale", "/case-studies/reelsbuddy"];
  for (const href of [...services, ...studies]) assert.ok(!construction.related.some((l) => l.href === href), `Related pages no longer repeats ${href}`);
  for (const href of services) assert.ok(construction.otherSoftware.links.some((l) => l.href === href), `"We build other software too" still links ${href}`);
  const checked = construction.builder.builtBefore.flatMap((r) => r.check ?? []).map((l) => l.href);
  for (const href of studies) {
    assert.ok(checked.includes(href), `section E's "Check it" links carry ${href}`);
    assert.ok(construction.work.some((w) => w.href === href), `and so does its work card`);
  }
});

test("Lintora: the honesty line word for word, and the open proposal's wording and calls to action", () => {
  assert.equal(
    construction.honesty,
    "No construction company runs Lintora yet. This is the system we would build for yours: the design, the scope and the price are ready.",
  );
  for (const [at, s] of constructionStrings()) assert.doesNotMatch(s, /you asked for|in your words|in total|valid until/i, `${at}: "${s}"`);
  assert.equal(construction.cta.start.label, "Start this project");
  assert.match(construction.cta.start.href, /^https:\/\/wa\.me\//);
  assert.deepEqual(construction.cta.contact, { label: "Contact us", href: "/contact?need=build" });
});

/** The never-list for Lintora's content: the honesty bans that fit a construction ERP, and this build's own */
const CONSTRUCTION_NEVER = [
  /(?<!\b(?:bank|performance|advance) )\bguarantee/i, // a promise, never the bank guarantees a contractor tracks (AC-16)
  /\bused by\b/i,
  /\btrusted by\b/i,
  /\b(?:contractors|builders|companies|firms|clients) (?:use|love|trust) Lintora\b/i,
  /\bcertified\b/i,
  /\b(?:GST|VAT|ZATCA|FTA|MOHRE|WPS|RERA|K-RERA|CPWD|PWD|labour code|DPDP|government)[ -]?(?:approved|certified|compliant|accredited)\b/i,
  /\bconnected to K-SMART\b/i,
  /\bfiles? (?:your )?RERA (?:update |report )?for you\b/i,
  /\b24\/7 surveillance\b/i,
  /\bready-made software\b/i,
  /\btrained on your data\b/i,
  /\b(?:lintora|corbely)\.(?:com|in|app|ae|io)\b/i,
  /\bcorbely\b/i,
  /\bstudio\b/i,
  /\bodoo partner|\bzoho partner/i,
  /accounts\.marketlube|healthy sugar|panashi|\.vercel\.app|zajel/i,
  /reshma/i,
  /luxart|hiline/i,
];

test("Lintora: no string breaks the honesty rules or names what the page must never name", () => {
  // the patterns bite: a sample of each kind fails, and innocent words pass
  assert.ok(CONSTRUCTION_NEVER.some((re) => re.test("ZATCA-approved e-invoicing")));
  assert.ok(CONSTRUCTION_NEVER.some((re) => re.test("Trusted by builders across Kerala")));
  assert.ok(CONSTRUCTION_NEVER.some((re) => re.test("We guarantee go-live in 8 weeks")));
  assert.ok(!CONSTRUCTION_NEVER.some((re) => re.test("Your adviser confirms it before go-live, and bank guarantees show their expiry")));
  for (const [at, s] of constructionStrings()) for (const re of CONSTRUCTION_NEVER) assert.doesNotMatch(s, re, `${at}: "${s}"`);
});

test("Lintora: the AI desk keeps money and approvals with people, and makes no AI phone calls", () => {
  const ask = construction.ai.blocks.find((b) => b.name === "Ask Lintora");
  assert.ok(ask, "an Ask Lintora block");
  assert.equal(ask.tone, "accent");
  assert.match(ask.never.join(" "), /Approves a bill, moves money or messages a client by itself/);
  assert.match(ask.never.join(" "), /without a Confirm/);
  assert.deepEqual(
    construction.ai.blocks.flatMap((b) => b.priceIds ?? []).sort(),
    ["ai-assistant", "ai-step", "ai-whatsapp"],
    "the AI rows pricing.md §5.10 puts on the page; the voice agent stays off it (PD14)",
  );
  assert.ok(!constructionStrings().some(([, s]) => s.includes(F.fromIn("ai-voice", "INR"))), "no AI voice agent price on the page");
  assert.match(construction.ai.lead, /no AI phone calls/);
  assert.match(construction.ai.gap, /Lintora makes no AI phone calls at all/);
  const wa = construction.ai.blocks.find((b) => /WhatsApp/.test(b.name));
  assert.match(wa.never.join(" "), /Pretends to be a person/);
  const auto = construction.ai.blocks.find((b) => b.name === "Automations");
  assert.equal(auto.tone, "plain");
  assert.match(auto.never.join(" "), /before the PM approves it/);
  assert.equal(construction.coverage.counts.rule, 1, "AI-08 is the one standing rule");
});

test("Lintora: Xale's lines only in xale.in's approved words, and AG-P14 never without AG-P15", () => {
  const approvedXaleAi = new Set([AG.P1, AG.P8, AG.P20].map(q));
  const telecaller = new Set([AG.P14, "Xale's telecaller is a call a person starts with one student."].map(q));
  let p14 = 0;
  for (const [at, raw] of constructionStrings()) {
    const s = q(raw).replace(/"/g, "'");
    if (s.includes(q(AG.P14))) {
      p14++;
      assert.ok(s.includes(q(AG.P15a)) && s.includes(q(AG.P15b).replace(/"/g, "'")), `${at}: AG-P14 without AG-P15 beside it`);
    }
    for (const sentence of sentences(raw)) {
      if (/Xale AI\b/.test(sentence)) assert.ok(approvedXaleAi.has(q(sentence)), `${at}: a Xale AI line outside the approved words: "${sentence}"`);
      if (/telecaller/i.test(sentence)) assert.ok(telecaller.has(q(sentence)), `${at}: a telecaller line outside the approved words: "${sentence}"`);
    }
    assert.doesNotMatch(s, /Xale's AI receptionist|Xale answers incoming calls|AI agents for construction/i, `${at}: never (AG-X3, AG-X11)`);
  }
  assert.ok(p14 >= 1, "the AI block carries the telecaller line");
  assert.ok(construction.ai.proof.some((l) => q(l) === q(AG.P1)), "the AI block carries AG-P1");
  assert.deepEqual(
    construction.work.map((w) => [w.name, w.label, w.reused]),
    [
      ["Xale CRM", "Built by the team behind Marketlube", true],
      ["ReelsBuddy's ERP", "ReelsBuddy, a Marketlube company", true],
    ],
    "proof only in the words marketlube.in already publishes",
  );
});

test("Lintora: every \"from\" figure in its content is one of its prices, in its own currency", () => {
  const allowed = IT.allowedValues(P.prices, [], { path: CONSTRUCTION_PATH });
  const blocks = constructionStrings().map(([, s]) => s);
  assert.deepEqual(IT.priceMismatches(blocks, allowed), [], "no \"from\" figure outside prices.ts");
  let read = 0;
  for (const s of blocks) read += [...s.matchAll(IT.FROM_FIGURE)].length;
  assert.ok(read >= 10, `${read} "from" figures read`);
  // a row only another proposal's page prints never passes here
  assert.ok(!IT.proposalRowAllowed(P.getPrice("pets-branch"), CONSTRUCTION_PATH));
  assert.ok(IT.proposalRowAllowed(P.getPrice("construction-site-view"), CONSTRUCTION_PATH));
  assert.equal(construction.atAGlance.find((x) => x.label === "Price").value, `From ${F.marketsLine("construction-core")}`);
  assert.equal(construction.atAGlance.find((x) => x.label === "Price").value, "From INR 1,40,000 · AED, QAR or SAR 5,500 · KWD 450 · OMR or BHD 550");
  for (const b of construction.ai.blocks.filter((x) => x.priceIds))
    for (const id of b.priceIds) assert.ok(b.price.includes(F.fromIn(id, "INR")), `${b.name}: its price line prints ${id}`);
  assert.ok(construction.nextSteps.some((s) => s.includes(L.halfIn("construction-core"))), `an advance of ${L.halfIn("construction-core")}`);
  assert.equal(L.halfIn("construction-core"), "INR 70,000");
});

test("Lintora: the price block's computed lines (the ladder, no call set) and the 50/50 terms", () => {
  assert.equal(
    L.ladderLine(construction.prices),
    "Core INR 1,40,000 · with Ask Lintora INR 2,90,000 · with site reports by voice as well INR 3,40,000; in the Gulf AED, QAR or SAR 5,500 · 13,500 · 16,000; KWD 450 · 1,100 · 1,300; OMR or BHD 550 · 1,350 · 1,600",
  );
  assert.equal(L.callSetLine(construction.prices), undefined, "no call flows: Lintora makes no AI phone calls");
  assert.equal(construction.prices.core, "construction-core");
  assert.deepEqual(construction.prices.rows, ["construction-care", "construction-site-view", "construction-branch", "construction-company"]);
  assert.deepEqual(L.tableMarkets([construction.prices.core, ...construction.prices.rows]), ["INR", "AED", "QAR", "SAR", "KWD", "OMR", "BHD"]);
  assert.equal(L.gulfCareCell("construction-care", "AED"), true);
  assert.equal(L.gulfCareCell("construction-site-view", "AED"), false);
  assert.equal(construction.prices.payment, "Payment: 50% advance to start, and 50% on completion and testing approval.");
  assert.ok(construction.terms.some((t) => t.startsWith("Payment: 50% advance to start, and 50% on completion and testing approval")));
  for (const x of construction.extras) assert.ok(x.quoted || x.price, `${x.name}: priced or quoted`);
  for (const x of construction.extras.filter((e) => e.quoted)) assert.equal(x.price, undefined, `${x.name} is quoted, so it has no "from" price`);
  const priced = construction.extras.flatMap((x) => (x.price ? [x.price] : []));
  for (const id of P.PRICE_IDS.filter((i) => i.startsWith("construction-") && i !== "construction-core" && i !== "construction-care"))
    assert.ok(priced.includes(id), `${id} is offered as an extra`);
  assert.deepEqual(F.marketsFor("construction-payroll-gcc"), ["AED", "QAR", "SAR", "KWD", "OMR", "BHD"], "the Gulf payroll pack never prints in rupees");
  assert.deepEqual(F.marketsFor("construction-arabic"), ["AED", "QAR", "SAR", "KWD", "OMR", "BHD"], "Arabic never prints in rupees");
  assert.match(construction.atAGlance.find((x) => x.label === "Go-live").value, /^Within 8 weeks; a first working draft in about 2 weeks$/);
});

test("Lintora: seven Offers with minPrice from prices.ts, never price", () => {
  const svc = S.proposalServiceJsonLd(construction);
  assert.equal(svc.name, "Lintora: construction ERP software (custom build)");
  assert.equal(svc.offers.length, 7);
  for (const o of svc.offers) {
    assert.equal(o.price, undefined);
    assert.equal(o.priceSpecification.minPrice, F.figureIn("construction-core", o.priceCurrency), o.priceCurrency);
    assert.equal(o.url, `https://marketlube.in${CONSTRUCTION_PATH}#price`);
  }
  assert.deepEqual(IT.proposalLdGaps([svc], { open: true, currencies: [...F.marketsFor("construction-core")] }), []);
  assert.doesNotMatch(JSON.stringify(svc), /FAQPage|AggregateRating|Review|"Product"|SoftwareApplication/);
});

test("Lintora: the coverage counts add up, seven countries with their posts, sixteen screens in screens.md's order, and no film yet", () => {
  const c = construction.coverage.counts;
  assert.equal(c.core + c.addOn + c.later + c.rule, c.total);
  assert.deepEqual(c, { core: 279, addOn: 71, later: 29, rule: 1, total: 380 }, "features.md §5.26's 380 after the review, AI-08 counted as the rule");
  assert.equal(L.coverageCountsLine(c), "279 of 380 features are in the core build; 71 are add-ons, 29 come later, and 1 is a standing rule.");
  // the review's fixes (plan.md §9 fix 4): the Gulf core in the core column; §5.27's rows; the core worker languages
  const cov = Object.fromEntries(construction.coverage.rows.map((r) => [r.area, r]));
  assert.match(cov["Reports"].core, /VAT summaries/);
  assert.equal(cov["Reports"].addOn, undefined, "VAT summaries are core");
  assert.match(cov["Accounts"].core, /own currency.*VAT invoices.*three-decimal dinars/);
  assert.match(cov["Accounts"].core, /work in progress and unbilled revenue.*post-dated cheques.*bank guarantees.*GSTR-2B.*TDS certificates.*UAE corporate tax/);
  assert.match(cov["Accounts"].addOn, /percentage of completion schedule \(quoted\)/);
  assert.equal(cov["Accounts"].later, "Saudi zakat fields");
  assert.match(cov["Drawings, RFIs and change orders"].core, /liquidated damages/);
  assert.match(cov["Drawings, RFIs and change orders"].addOn, /price variation claims \(quoted\)/);
  assert.match(cov["Company, roles and audit"].core, /one-time code approval/);
  assert.match(cov["Company, roles and audit"].addOn, /licensed e-signature \(quoted\)/);
  assert.equal(cov["Site app and languages"].addOn, "Bengali, Assamese, Odia, Tamil and other worker languages (quoted); Arabic");
  assert.equal(cov["Site app and languages"].later, undefined);
  assert.match(cov["Workforce, payroll and HR"].core, /wage slips in English, Malayalam or Hindi/);
  assert.match(cov["Settings and country set-up"].core, /for a Gulf company, its currency, VAT codes, weekend/);
  for (const [at, s] of constructionStrings()) assert.doesNotMatch(s, /GCC pack|\b267\b|\b367\b/, `${at}: the old name or counts`);
  assert.equal(construction.markets.rows.length, 7);
  assert.deepEqual(construction.markets.rows.map((r) => r.currency), ["INR", "AED", "SAR", "QAR", "KWD", "OMR", "BHD"]);
  const posts = new Set(construction.markets.rows.map((r) => r.post?.href));
  for (const slug of ["construction-software-kerala", "construction-software-uae", "construction-software-saudi-arabia", "construction-payroll-wps-gcc"])
    assert.ok(posts.has(`/blog/${slug}`), `the country table names /blog/${slug}`);
  // every guide the page names is one of the ten construction posts (CN1 to CN10: the review found CN9 and CN10 linked
  // from nowhere), and each prints its link only once public
  const named = [...construction.related, ...construction.markets.rows.flatMap((r) => (r.post ? [r.post] : []))].filter((l) => l.href.startsWith("/blog/construction") || l.href.startsWith("/blog/ra-bill"));
  assert.deepEqual(
    [...new Set(named.map((l) => l.href.slice(6)))].sort(),
    [
      "construction-crm-contractors",
      "construction-erp-cost-india",
      "construction-erp-vs-site-app",
      "construction-payroll-wps-gcc",
      "construction-site-camera-privacy",
      "construction-software-cost-gcc",
      "construction-software-kerala",
      "construction-software-saudi-arabia",
      "construction-software-uae",
      "ra-bill-retention-contractors",
    ],
  );
  // the page names every construction post there is: none is an orphan
  const held = readdirSync(new URL("../src/content/blog/", import.meta.url)).filter((f) => /^(construction-.*|ra-bill-retention-contractors)\.md$/.test(f)).map((f) => f.replace(/\.md$/, ""));
  assert.deepEqual([...new Set(named.map((l) => l.href.slice(6)))].sort(), held.sort(), "every construction post is linked from the page");
  // Oman's e-invoicing dates are Decision 189/2026's (1 April and 1 October 2027), never the replaced "phases from August 2026"
  const oman = construction.markets.rows.find((r) => r.country === "Oman");
  assert.match(oman.bill, /Fawtara e-invoicing from 1 April 2027 \(yearly supplies above OMR 5 million\) and from 1 October 2027/);
  for (const [at, s] of constructionStrings()) assert.doesNotMatch(s, /phases from August 2026/, `${at}: the replaced Oman schedule`);
  for (const l of named) assert.ok(existsSync(new URL(`../src/content/blog/${l.href.slice(6)}.md`, import.meta.url)), `${l.href} has its post file`);
  assert.deepEqual(
    construction.screens.map((s) => [s.id, s.role, s.title]),
    [
      ["today", "Owner", "Today"],
      ["leads", "Sales", "Leads and sales"],
      ["estimate", "QS and estimator", "Estimate and BOQ"],
      ["schedule", "PM", "Project and schedule"],
      ["boards", "Team lead", "Team boards"],
      ["site-report", "Site engineer", "Daily site report"],
      ["cameras", "Owner and PM", "Site cameras"],
      ["procurement", "Purchase officer", "Procurement and stock"],
      ["subcontractors", "QS", "Subcontractors"],
      ["equipment", "Fleet manager", "Equipment and fleet"],
      ["workforce", "HR and supervisor", "Workforce, attendance and payroll"],
      ["accounts", "Accounts and owner", "Accounts and billing"],
      ["automations", "Owner and PM", "Automations and WhatsApp"],
      ["quality", "QA/QC and safety", "Quality, safety and drawings"],
      ["ask", "Owner", "Ask Lintora"],
      ["client-portal", "Client", "Client portal"],
    ],
    "screens.md §3",
  );
  assert.deepEqual(construction.screens.filter((s) => s.addOn).map((s) => s.id), ["ask"]);
  assert.deepEqual(construction.needs.filter((n) => n.addOn).map((n) => n.module), ["Developer sales", "Ask Lintora"]);
  // seo.md §5.6's fifteen questions, and SEO release 1's two: the choosing question (plan section 6) and the support hours (plan 4.1.1 G)
  assert.equal(construction.faqs.length, 17, "fifteen questions, the choosing question and the support hours");
  assert.equal(construction.faqs.filter((f) => !/^How do you choose\b|^What support follows go-live/.test(f.q)).length, 15, "seo.md §5.6's fifteen are all still there");
  assert.equal(construction.tour.filmId, "lintora-tour");
  assert.ok(construction.tour.description.length <= 160, `tour description ${construction.tour.description.length}`);
  if (!S.proposalFilm(construction)) assert.equal(S.proposalVideoObject(construction), undefined, "no VideoObject before the lead adds the film");
});
