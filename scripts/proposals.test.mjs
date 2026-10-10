/**
 * The proposals (docs/research/proposals-2026-10-10/plan.md): the registry (src/content/proposals), the Kuwait
 * proposal's facts as the founder set them (the 7 needs, the 9 sample screens, the price block), the SEO built
 * from them (src/app/proposals/_lib/proposal-seo.ts: the Service's Offer, the tour's VideoObject, the dates), the
 * copy rules every proposal keeps, and the price lint's one exemption (a client's quote is never a list price).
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
const { ORG_ID } = await load("lib/seo.ts");
const IT = await import("./lib/it-lint.mjs");

const SLUG = "school-transport-management-system-kuwait";
const kuwait = R.getProposal(SLUG);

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

test("price lint: a proposal's quote is never held to prices.ts; the list pages still are", () => {
  assert.equal(IT.isClientQuotePath(`/proposals/${SLUG}`), true);
  assert.equal(IT.isClientQuotePath("/proposals"), true);
  assert.equal(IT.pricePagePath(`/proposals/${SLUG}`), false);
  assert.equal(IT.pricePagePath("/proposals"), false);
  for (const p of ["/pricing", "/web-design-company-calicut", "/services/erp-development", "/services/web-development"])
    assert.equal(IT.pricePagePath(p), true, `${p} is still price-checked`);
  assert.equal(IT.isClientQuotePath("/proposalsx"), false);
  assert.equal(IT.isClientQuotePath("/services/proposals"), false);
});
