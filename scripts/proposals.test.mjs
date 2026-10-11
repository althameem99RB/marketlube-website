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
  assert.equal(kuwait.h1, "Student and Driver Management Platform");
  assert.equal(kuwait.subtitle, "A transport management system for a student transport company in Kuwait");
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

/* ———————————————— Odanta, the open proposal (11 Oct 2026; plan §5.9, §9.5) ———————————————— */

const ODANTA_PATH = `/proposals/${DENTAL}`;
/** Every string of Odanta's content but the WhatsApp link's encoded message */
const dentalStrings = () => strings(dental).filter(([at]) => at !== "cta.start.href");

test("Odanta: the strings as the plan measured them (title 41, meta 140 to 160 with dental-core's figure, H1, kicker)", () => {
  assert.ok(dental, `no proposal "${DENTAL}"`);
  assert.equal(dental.kind, "open");
  assert.equal(dental.slug, DENTAL);
  assert.equal(dental.productName, "Odanta");
  assert.equal(dental.title, "Odanta: Dental Clinic Management Software");
  assert.equal(dental.title.length, 41);
  assert.equal(`${dental.title} | Marketlube`.length, 54, "the suffix fits (60 at most)");
  assert.ok(dental.metaDescription.length >= 140 && dental.metaDescription.length <= 160, `meta ${dental.metaDescription.length}`);
  const inr = /from (INR [\d,]+)/.exec(dental.metaDescription)?.[1];
  assert.equal(inr, F.fromIn("dental-core", "INR"), "the meta's figure is dental-core's, from prices.ts");
  assert.equal(dental.h1, "Odanta: dental clinic management software, built for your clinic");
  assert.equal(
    dental.subtitle,
    "Calendar, patients, billing and accounts, stock, a patient app, reminders, and an AI assistant and receptionist, for clinics in India and the Gulf",
  );
  assert.equal(dental.kicker, "Proposal · Custom dental clinic software");
  assert.doesNotMatch(`${dental.title} ${dental.h1}`, /\b(?:best|top)\b|#1/i);
  const m = S.proposalMetadata(dental);
  assert.equal(m.title, dental.title, "54 with the suffix: no absolute title");
  assert.equal(m.alternates.canonical, `https://marketlube.in${ODANTA_PATH}`);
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
  assert.equal(dental.faqs.length, 15);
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

test("Tailora: the strings as the plan sets them (title at most 60, meta 140 to 160 with pets-core's figure, H1, kicker)", () => {
  assert.ok(pets, `no proposal "${PETS}"`);
  assert.equal(pets.kind, "open");
  assert.equal(pets.productName, "Tailora");
  assert.equal(pets.title, "Tailora: Pet Care Management Software for Vets and Groomers");
  assert.ok(pets.title.length <= 60, `title ${pets.title.length}`);
  assert.ok(pets.metaDescription.length >= 140 && pets.metaDescription.length <= 160, `meta ${pets.metaDescription.length}`);
  assert.equal(/from (INR [\d,]+)/.exec(pets.metaDescription)?.[1], F.fromIn("pets-core", "INR"), "the meta's figure is pets-core's, from prices.ts");
  assert.match(pets.h1, /^Tailora: pet care management software/);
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

test("Lintora: the strings as seo.md §5.2 sets them (title 54, absolute; meta 140 to 160 with construction-core's figure; H1, kicker)", () => {
  assert.ok(construction, `no proposal "${CONSTRUCTION}"`);
  assert.equal(construction.kind, "open");
  assert.equal(construction.productName, "Lintora");
  assert.equal(construction.title, "Lintora: Construction ERP for Contractors and Builders");
  assert.ok(construction.title.length <= 60, `title ${construction.title.length}`);
  assert.ok(construction.metaDescription.length >= 140 && construction.metaDescription.length <= 160, `meta ${construction.metaDescription.length}`);
  assert.equal(/from (INR [\d,]+)/.exec(construction.metaDescription)?.[1], F.fromIn("construction-core", "INR"), "the meta's figure is construction-core's, from prices.ts");
  assert.equal(construction.h1, "Lintora: construction ERP for contractors, builders and interior fit-out firms");
  assert.equal(construction.kicker, "Proposal · Custom construction ERP software");
  assert.equal(construction.brand.tagline, "Every site, every rupee, every day.");
  assert.doesNotMatch(`${construction.title} ${construction.h1}`, /\b(?:best|top)\b|#1/i);
  const m = S.proposalMetadata(construction);
  assert.equal(m.title.absolute, construction.title, "54 characters: the suffix would pass 60, so the title is absolute");
  assert.equal(S.isoDay(construction.validUntil), P.REVIEW_ON, "validUntil is the price review day, printed \"Prices reviewed\"");
  assert.equal(S.isoDay(construction.date), "2026-10-11");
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
  assert.equal(construction.faqs.length, 15, "seo.md §5.6's fifteen questions");
  assert.equal(construction.tour.filmId, "lintora-tour");
  assert.ok(construction.tour.description.length <= 160, `tour description ${construction.tour.description.length}`);
  if (!S.proposalFilm(construction)) assert.equal(S.proposalVideoObject(construction), undefined, "no VideoObject before the lead adds the film");
});
