/**
 * Buyer pages under an industry (push 23, spec §4.6 and §4.7): the gate
 * (src/lib/gates.ts), the entries (src/content/industries/segments.ts), the
 * multi-link rules (src/lib/linked-text.ts) and the SEO lint's island,
 * overlap and h2-family checks (scripts/lib/buyer-lint.mjs), each shown to
 * pass on the real content and to fail when it should. Since push 24b
 * (SpiderWorks plan 24b-3, D53d) also the city gates: our own products and
 * ownStake projects never count.
 *   node scripts/segments.test.mjs
 *   node --experimental-strip-types --test scripts/segments.test.mjs
 * (On a Node that doesn't strip types by default, the first form runs
 * itself again with the flag.)
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { getFrontmatter } from "next-mdx-remote-client/utils";

if (!process.features?.typescript) {
  const run = spawnSync(
    process.execPath,
    ["--experimental-strip-types", "--no-warnings", ...process.execArgv, fileURLToPath(import.meta.url), ...process.argv.slice(2)],
    { stdio: "inherit" },
  );
  process.exit(run.status ?? 1);
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { SRC } = await import("./lib/ts-hooks.mjs");
const load = (rel) => import(pathToFileURL(SRC + rel).href);
const G = await load("lib/gates.ts");
const { segments, getSegment, segmentPath, segmentOfPath } = await load("content/industries/segments.ts");
const { TITLE_HEADS } = await load("content/industries/study-abroad-consultancies.ts");
const { caseStudies, getCaseStudy } = await load("content/case-studies.ts");
const { getIndustry } = await load("content/industries.ts");
const { reading } = await load("content/reading.ts");
const { linkRuns, linksByParagraph } = await load("lib/linked-text.ts");
const BL = await import("./lib/buyer-lint.mjs");

const ROUTES = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, "scripts/routes.json"), "utf8")));
const KEYWORDS = fs.readFileSync(path.join(ROOT, "docs/SEO-KEYWORDS.md"), "utf8");
const POSTS = path.join(ROOT, "src/content/blog");
const post = (slug) => getFrontmatter(fs.readFileSync(path.join(POSTS, `${slug}.md`), "utf8"));
const page1 = getSegment("education", "study-abroad-consultancies");
const hub = getIndustry("education");

/** Every string in an entry, with where it sits */
function strings(v, at = "", out = []) {
  if (typeof v === "string") out.push([at, v]);
  else if (Array.isArray(v)) v.forEach((x, i) => strings(x, `${at}[${i}]`, out));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) strings(x, at ? `${at}.${k}` : k, out);
  return out;
}

/** A buyer page's visible copy, in page order, as the template renders it (for the overlap and dash checks) */
function segmentCopy(seg) {
  return [
    seg.tagline,
    seg.h1,
    seg.summary,
    seg.audience.text,
    ...seg.sections.flatMap((s) =>
      s.kind === "text" ? [s.h2, ...s.body] : s.kind === "services" ? [s.h2, s.lead, ...s.items.flatMap((i) => [i.title, i.body])] : [s.h2, s.intro],
    ),
    ...seg.proof.flatMap((p) => [p.eyebrow, p.body, ...p.stats.flatMap((st) => [st.value, st.label, st.source]), ...p.links.map((l) => l.text)]),
    ...(seg.xale ? [seg.xale.text] : []),
    ...seg.faqs.flatMap((f) => [f.question, f.answer]),
    seg.closing.text,
  ].join("\n");
}

/** The hub's content copy, as the industry template renders it */
function hubCopy(ind) {
  return [
    ind.tagline,
    ind.h1,
    ind.summary,
    ...ind.challenges.flatMap((c) => [c.title, c.body]),
    ...ind.solutions.flatMap((c) => [c.title, c.body]),
    ...(ind.buyerSections ? [ind.buyerSections.h2, ind.buyerSections.lead, ...ind.buyerSections.blocks.flatMap((b) => [b.h3, ...b.paragraphs])] : []),
    ...ind.playbook.flatMap((c) => [c.title, c.body]),
    ...ind.benchmarks.flatMap((b) => [b.value, b.label]),
    ...ind.faqs.flatMap((f) => [f.question, f.answer]),
  ].join("\n");
}

/* ———————————————— the gate ———————————————— */

test("the study abroad page passes its gate: Skymark and Clarix, six proof points, Xale never counted", () => {
  const { clients, points } = G.segmentProof(page1);
  assert.deepEqual(clients.map((c) => c.slug).sort(), ["clarix", "skymark-education"]);
  for (const p of [
    "/case-studies/skymark-education",
    "/case-studies/clarix",
    "/work/skymark-education-website",
    "/work/skymark-reels",
    "/work/clarix-education-seo",
    "/case-studies/branding/clarix-education",
  ])
    assert.ok(points.includes(p), `${p} should count`);
  assert.ok(!points.some((p) => p.includes("xale")), "Xale is product proof only");
  assert.ok(clients.length >= G.SEGMENT_MIN_CLIENTS && points.length >= G.SEGMENT_MIN_PROOF);
  assert.equal(G.segmentIndexable(page1), true);
});

test("the gate closes below two tagged clients, without an intent check, or in a gated industry", () => {
  // DiYES alone is tagged "schools"; nothing is tagged "colleges"
  for (const slug of ["schools", "colleges"]) {
    const seg = { ...page1, slug };
    assert.ok(G.segmentProof(seg).clients.length < G.SEGMENT_MIN_CLIENTS, slug);
    assert.equal(G.segmentIndexable(seg), false, slug);
  }
  assert.equal(G.segmentIndexable({ ...page1, intentCheck: { date: "", source: "" } }), false, "no intent check");
  assert.equal(G.segmentIndexable({ ...page1, industry: "healthcare" }), false, "a gated industry");
  // the safety net: unpublish one of the two clients and the page closes
  const clarix = caseStudies.find((c) => c.slug === "clarix");
  clarix.noindex = true;
  try {
    assert.equal(G.segmentIndexable(page1), false, "one client left");
  } finally {
    delete clarix.noindex;
  }
  assert.equal(G.segmentIndexable(page1), true);
});

test("tags: published client case studies only, each in its industry; products never tagged", () => {
  const want = {
    "skymark-education": ["study-abroad-consultancies"],
    clarix: ["study-abroad-consultancies"],
    "vona-school-of-design": ["training-institutes"],
    "drillshore-academy": ["training-institutes"],
    "zealous-learning": ["coaching-and-tuition"],
    diyes: ["schools"],
  };
  for (const c of caseStudies) {
    assert.deepEqual(c.segments ?? [], want[c.slug] ?? [], c.slug);
    if (c.segments?.length) assert.equal(c.kind, "Client", c.slug);
  }
});

test("held links: a buyer page below its gate is plain text; an address with no entry fails the build", () => {
  assert.equal(G.isHeldSegmentPath("/industries/education/study-abroad-consultancies"), false);
  assert.equal(G.isHeldSegmentPath("https://marketlube.in/industries/education/study-abroad-consultancies#faq"), false);
  assert.equal(G.isHeldSegmentPath("/industries/education"), false, "the hub is not a buyer page");
  assert.equal(G.isHeldSegmentPath("/industries/education#schools"), false);
  assert.equal(G.isHeldSegmentPath("/blog/digital-marketing-for-schools"), false);
  assert.throws(() => G.isHeldSegmentPath("/industries/education/training-institutes"), /not a buyer page/);
  assert.deepEqual(segmentOfPath("/industries/education/study-abroad-consultancies/"), { industry: "education", slug: "study-abroad-consultancies" });
});

/* ———————————————— the entries ———————————————— */

test("every entry: its title is SEO-KEYWORDS §1.4a's, lengths in range, house rules kept", () => {
  for (const seg of segments) {
    const at = segmentPath(seg);
    assert.equal(getSegment(seg.industry, seg.slug), seg);
    assert.ok(getIndustry(seg.industry), `${at}: unknown industry`);
    const row = KEYWORDS.split("\n").find((l) => l.startsWith(`| \`${at}\` |`));
    assert.ok(row, `${at}: no row in SEO-KEYWORDS §1.4a`);
    assert.ok(row.includes(`*${seg.title}*`), `${at}: the title isn't §1.4a's Title cell`);
    assert.ok(seg.title.length <= 60, `${at}: title ${seg.title.length}`);
    assert.ok(seg.metaDescription.length >= 140 && seg.metaDescription.length <= 160, `${at}: description ${seg.metaDescription.length}`);
    assert.equal(seg.linkName.toLowerCase(), seg.title.toLowerCase(), `${at}: linkName is the title as a sentence`);
    for (const t of [seg.title, seg.h1, seg.tagline]) assert.doesNotMatch(t, /\bbest\b/i, `${at}: "best" in "${t}"`);
    assert.doesNotMatch(`${seg.title} ${seg.h1} ${seg.keyword}`, /\bcrm\b/i, `${at}: "crm" belongs to xale.in`);
    for (const [where, v] of strings(seg)) {
      assert.doesNotMatch(v, /—|\s–\s/, `${at} ${where}: an em dash or spaced en dash`);
      assert.doesNotMatch(v, /\bstudios?\b/i, `${at} ${where}: "studio"`);
      assert.doesNotMatch(v, /two years (?:on|in)|for two years/i, `${at} ${where}: the EQ-2 wording replaces "two years on Xale"`);
    }
    assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(seg.updated) && /^\d{4}-\d{2}-\d{2}$/.test(seg.intentCheck.date), `${at}: dates`);
    assert.ok(reading.segments[`${seg.industry}/${seg.slug}`], `${at}: no reading list in src/content/reading.ts segments`);
    for (const slug of reading.segments[`${seg.industry}/${seg.slug}`].picks) assert.ok(fs.existsSync(path.join(POSTS, `${slug}.md`)), `${at}: reading pick ${slug}`);
  }
});

test("every entry: each link's words sit once in its text, and every internal link is a known route", () => {
  for (const seg of segments) {
    const at = segmentPath(seg);
    const once = (text, l) => assert.equal(text.split(l.text).length - 1, 1, `${at}: "${l.text}" should occur once`);
    once(seg.audience.text, seg.audience.link);
    once(seg.closing.text, seg.closing.link);
    for (const s of seg.sections)
      if (s.kind === "text" && s.links) {
        linksByParagraph(s.body, s.links); // throws on a missing anchor
        for (const l of s.links) once(s.body.join("\n"), l);
      }
    for (const f of seg.faqs) for (const l of [f.link, ...(f.links ?? [])].filter(Boolean)) once(f.answer, l);
    const hrefs = [
      seg.audience.link.href,
      seg.closing.link.href,
      seg.primaryCta.href,
      ...seg.sections.flatMap((s) => (s.kind === "text" ? (s.links ?? []).map((l) => l.href) : [])),
      ...seg.proof.flatMap((p) => p.links.map((l) => l.href)),
      ...(seg.xale?.links ?? []).map((l) => l.href),
      ...seg.faqs.flatMap((f) => [f.link, ...(f.links ?? [])].filter(Boolean).map((l) => l.href)),
    ];
    for (const h of hrefs.filter((x) => x.startsWith("/"))) assert.ok(ROUTES.has(h.split("#")[0]), `${at}: ${h} is not in scripts/routes.json`);
    assert.ok(ROUTES.has(at), `${at} is not in scripts/routes.json`);
    assert.ok(seg.audience.link.href === `/industries/${seg.industry}`, `${at}: the audience line links the hub first`);
  }
});

test("every entry: proof cards name tagged client case studies, and the hero is the case study's own still", () => {
  for (const seg of segments) {
    for (const p of seg.proof) {
      const cs = getCaseStudy(p.caseStudy);
      assert.ok(cs, p.caseStudy);
      assert.equal(cs.kind, "Client", `${p.caseStudy}: products are proof lines, never cards`);
      assert.ok((cs.segments ?? []).includes(seg.slug), `${p.caseStudy} isn't tagged ${seg.slug}`);
    }
    const owner = caseStudies.find((c) => c.hero.src === seg.hero.src);
    assert.ok(owner, `${seg.hero.src}: not a case study's hero`);
    assert.equal(seg.hero.alt, owner.hero.alt, "the case study's alt");
    assert.equal(seg.hero.caption, owner.hero.caption, "the case study's caption");
    assert.equal(seg.faqs.filter((f) => f.informational).length >= 2, true, "FAQPage needs two informational answers");
  }
});

test("the study abroad page: the title switch's two heads, and the FAQs moved from the hub", () => {
  for (const [name, h] of Object.entries(TITLE_HEADS)) {
    assert.ok(h.title.length <= 60, `${name}: title ${h.title.length}`);
    assert.ok(h.metaDescription.length >= 140 && h.metaDescription.length <= 160, `${name}: description ${h.metaDescription.length}`);
    assert.equal(h.linkName.toLowerCase(), h.title.toLowerCase(), name);
    assert.doesNotMatch(`${h.title} ${h.h1}`, /\bbest\b/i, name);
  }
  assert.equal(page1.title, TITLE_HEADS.primary.title, "the primary title ships (decision of 8 Oct 2026)");
  assert.ok(page1.summary.startsWith(TITLE_HEADS.primary.capsuleOpening));
  // moved word for word: on the page, off the hub
  const spend = "What does a study-abroad consultancy spend on ads?";
  assert.ok(page1.faqs.some((f) => f.question === spend));
  assert.ok(!hub.faqs.some((f) => f.question === spend), "the spend FAQ left the hub");
  assert.ok(!hub.benchmarks.some((b) => b.value === "6–9 months"), "the 6–9 months benchmark left the hub");
  assert.deepEqual(
    page1.faqs.filter((f) => f.informational).map((f) => f.question),
    [spend, "How early should we start marketing for an intake?"],
  );
});

test("the hub's buyer blocks: six unique ids, the card links an indexable buyer page, Read next links resolve", () => {
  const b = hub.buyerSections;
  assert.ok(b, "the education entry has buyerSections");
  assert.deepEqual(
    b.blocks.map((x) => x.id),
    ["consultancies", "training-institutes", "coaching-and-tuition", "schools", "colleges", "edtech"],
  );
  for (const block of b.blocks) {
    linksByParagraph(block.paragraphs, block.links);
    for (const r of block.readNext ?? []) if (r.href.startsWith("/")) assert.ok(ROUTES.has(r.href), `#${block.id}: ${r.href}`);
    if (block.card) {
      assert.ok(block.button, `#${block.id}: a card has its button`);
      assert.equal(G.isHeldSegmentPath(block.button.href), false, `#${block.id}: the card's page is open`);
      assert.doesNotMatch(block.paragraphs.join(" "), /\d/, `#${block.id}: names only on the card, no figures`);
    }
    for (const p of block.paragraphs) {
      assert.doesNotMatch(p, /—|\s–\s/, `#${block.id}: dash`);
      assert.doesNotMatch(p, /zealous[^.]*coaching centre/i, `#${block.id}: Zealous is tuition, never a coaching centre`);
    }
  }
  // the hub links the study abroad page from its own copy too (the timing FAQ), and the academies FAQ its sections
  const timing = hub.faqs.find((f) => f.question === "When should we start admission campaigns?");
  assert.equal(timing.link?.href, "/industries/education/study-abroad-consultancies");
  const academies = hub.faqs.find((f) => f.question === "Do you market academies and coaching centres too?");
  const runs = linkRuns(academies.answer, [academies.link, ...academies.links]);
  assert.deepEqual(
    runs.filter((r) => r.href).map((r) => r.href),
    ["/blog/coaching-centre-marketing-strategy", "#training-institutes", "#coaching-and-tuition"],
  );
});

/* ———————————————— multi-link rules ———————————————— */

test("linkRuns: links in order of their words, the rest plain; a missing or overlapping anchor throws", () => {
  const text = "Read the calendar, then the guide, then the calendar again.";
  const runs = linkRuns(text, [
    { text: "the guide", href: "/b" },
    { text: "calendar", href: "/a" },
  ]);
  assert.deepEqual(runs, [
    { text: "Read the " },
    { text: "calendar", href: "/a" },
    { text: ", then " },
    { text: "the guide", href: "/b" },
    { text: ", then the calendar again." },
  ]);
  assert.equal(runs.map((r) => r.text).join(""), text, "the words never change");
  assert.throws(() => linkRuns(text, [{ text: "the map", href: "/c" }]), /is not in/);
  assert.throws(() => linkRuns(text, [{ text: "the guide", href: "/b" }, { text: "guide, then", href: "/c" }]), /overlap/);
  assert.deepEqual(linksByParagraph(["one a", "two b", "three a"], [{ text: "a", href: "/x" }, { text: "b", href: "/y" }]), [
    [{ text: "a", href: "/x" }],
    [{ text: "b", href: "/y" }],
    [],
  ]);
  assert.throws(() => linksByParagraph(["one"], [{ text: "two", href: "/z" }]), /none of the paragraphs/);
});

/* ———————————————— the lint's checks (scripts/lib/buyer-lint.mjs) ———————————————— */

const shell = (main, head = "") => `<html><head>${head}</head><body><header><a href="/industries/education">nav</a></header><main id="main">${main}</main><footer><a href="/industries/education/study-abroad-consultancies">f</a></footer></body></html>`;
const crumbs = `<nav aria-label="Breadcrumb"><ol><li><a href="/industries/education">Education</a></li><li><a href="/industries/education/study-abroad-consultancies">Study abroad</a></li></ol></nav>`;

test("island: both links from <main> pass; a link only in the breadcrumb, nav or footer fails", () => {
  const buyer = "/industries/education/study-abroad-consultancies";
  const hubPath = "/industries/education";
  const good = BL.islandGaps(
    buyer,
    shell(`${crumbs}<p>One part of our <a href="/industries/education">education marketing work</a>.</p>`),
    hubPath,
    shell(`<article id="consultancies"><a href="${buyer}">Marketing for study abroad consultancies</a></article>`),
  );
  assert.deepEqual(good, []);
  const islandHub = BL.islandGaps(buyer, shell(`<p><a href="/industries/education#schools">schools</a></p>`), hubPath, shell(`${crumbs}<p>no card</p>`));
  assert.equal(islandHub.length, 1);
  assert.match(islandHub[0], /^\/industries\/education doesn't link/);
  const islandPage = BL.islandGaps(buyer, shell(`${crumbs}<p>no way back</p>`), hubPath, shell(`<a href="${buyer}">card</a>`));
  assert.equal(islandPage.length, 1);
  assert.match(islandPage[0], /study-abroad-consultancies doesn't link/);
  assert.equal(BL.islandGaps(buyer, shell(""), hubPath, undefined).length, 2, "no hub at all");
});

test("overlap: visible main text only; over 20% of the smaller page's 8-word sequences fails", () => {
  const html = shell(
    `${crumbs}<h1>Title</h1><p>own words here</p><section data-lint-template=""><p>Every rupee you spend with us has to earn its keep and more</p></section><script>self.__next_f.push("hidden words")</script>`,
  );
  assert.equal(BL.visibleMainText(html), "Title own words here");
  const base = "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty";
  assert.equal(BL.overlap(base, base).share, 1);
  assert.equal(BL.overlap(base, "alpha beta gamma delta epsilon zeta eta theta iota kappa").share, 0);
  // a quarter of a page copied into another fails; a short shared phrase doesn't
  const own = Array.from({ length: 300 }, (_, i) => `w${i}`).join(" ");
  const copied = `${own.split(" ").slice(0, 90).join(" ")} ${Array.from({ length: 210 }, (_, i) => `x${i}`).join(" ")}`;
  assert.ok(BL.overlap(own, copied).share > BL.OVERLAP_MAX, "28% shared fails");
  const phrase = `${own.split(" ").slice(0, 12).join(" ")} ${Array.from({ length: 288 }, (_, i) => `y${i}`).join(" ")}`;
  assert.ok(BL.overlap(own, phrase).share <= BL.OVERLAP_MAX, "one shared sentence passes");
});

test("overlap on the real copy: the study abroad page against the hub and E2, the hub's blocks against E7 if written", () => {
  const pageText = segmentCopy(page1);
  const vsHub = BL.overlap(pageText, hubCopy(hub));
  const vsE2 = BL.overlap(pageText, BL.markdownText(post("education-consultancy-marketing-strategy").strippedSource));
  assert.ok(vsHub.share <= BL.OVERLAP_MAX, `hub ${(100 * vsHub.share).toFixed(1)}%`);
  assert.ok(vsE2.share <= BL.OVERLAP_MAX, `E2 ${(100 * vsE2.share).toFixed(1)}%`);
  const e7 = path.join(POSTS, "digital-marketing-for-educational-institutions.md");
  if (fs.existsSync(e7)) {
    const blocks = hub.buyerSections.blocks.flatMap((b) => [b.h3, ...b.paragraphs]).join("\n");
    const vsE7 = BL.overlap(blocks, BL.markdownText(post("digital-marketing-for-educational-institutions").strippedSource));
    assert.ok(vsE7.share <= BL.OVERLAP_MAX, `E7 ${(100 * vsE7.share).toFixed(1)}%`);
  }
});

test("h2-family: the spec's normaliser; three alike H2s fail, two are a note, template headings are skipped", () => {
  assert.deepEqual([...BL.h2Tokens("How should a nursing or paramedical college market itself?")], ["market", "itself"]);
  assert.deepEqual([...BL.h2Tokens("What do Kerala's schools post on Instagram?")], ["post", "instagram"]);
  const a = { name: "a", h2s: ["How do schools choose a CRM?", "What should ads say?", "Which channels work best?", "FAQ"] };
  const b = { name: "b", h2s: ["How do colleges choose a CRM?", "What should our ads say?", "Which channels work best for colleges?", "Frequently asked questions"] };
  const fam = BL.h2Family([a, b]);
  assert.equal(fam.worst, 3);
  assert.equal(fam.fails.length, 1);
  assert.equal(BL.h2Family([a, { ...b, h2s: b.h2s.slice(1) }]).notes.length, 1, "exactly two is a note");
  const html = shell(`<h2 data-split="">Which kinds of institutions do you market?</h2><h2 data-lint-h2="skip">Questions consultancies ask us</h2><h2>Plan your <span>next</span> intake.</h2>`);
  assert.deepEqual(BL.htmlH2s(html), ["Which kinds of institutions do you market?", "Plan your next intake."]);
  assert.deepEqual(BL.markdownH2s("## One\n```\n## not a heading\n```\n## [Two](/x) **bold**\n### three"), ["One", "Two bold"]);
});

test("h2-family on the real copy: the hub, the study abroad page and every education post share at most two H2s pairwise", () => {
  const members = [
    { name: "/industries/education", h2s: [hub.buyerSections.h2] },
    ...segments.map((s) => ({ name: segmentPath(s), h2s: s.sections.map((x) => x.h2) })),
  ];
  for (const f of fs.readdirSync(POSTS).filter((x) => x.endsWith(".md"))) {
    const { frontmatter, strippedSource } = post(f.replace(/\.md$/, ""));
    if ((frontmatter?.industries ?? []).includes("education")) members.push({ name: f, h2s: BL.markdownH2s(strippedSource) });
  }
  const fam = BL.h2Family(members);
  assert.deepEqual(fam.fails, [], JSON.stringify(fam.fails));
  assert.ok(fam.worst <= BL.H2_LIMIT);
});

/* ———————————————— push 24b (SpiderWorks plan 24b-3, D53d): our own ventures never count toward a city gate ———————————————— */

const { getCityPage } = await load("content/city-pages.ts");
const { realProjects } = await load("content/projects/real.ts");
const { locations } = await load("content/locations.ts");

test("city gates: the Calicut web page counts its four client studies; Xale, ReelsBuddy and ownStake projects never count", () => {
  const calicut = getCityPage("web-design-company-calicut");
  assert.ok(calicut, "the Calicut web design page exists");
  assert.deepEqual(
    G.cityPageProof(calicut).map((r) => r.caseStudy).sort(),
    ["clarix", "hiline-developers", "luxart-builders", "skymark-education"],
  );
  assert.equal(G.cityPageIndexable(calicut), true, "the page stays indexable");

  // a copy whose rows name our two products, each listing the page's service, with a Malabar place: none counts
  for (const slug of ["xale", "reelsbuddy"]) {
    const cs = getCaseStudy(slug);
    assert.equal(cs.kind, "Product", `${slug} is one of our own products`);
    assert.ok(cs.services.includes(calicut.service), `${slug} lists ${calicut.service}, so only its kind keeps it out`);
  }
  const ours = {
    ...calicut,
    proof: [
      { ...calicut.proof[0], caseStudy: "xale", place: "Kozhikode, Kerala" },
      { ...calicut.proof[1], caseStudy: "reelsbuddy", place: "Calicut (Kozhikode)" },
    ],
  };
  assert.equal(G.cityPageProof(ours).length, 0);

  // The Healthy Sugar Company (a co-founder's stake) and Xale's /work row (our venture) carry ownStake, so neither
  // ever counts toward localProof, even once its client location is verified
  for (const slug of ["healthy-sugar-company-ecommerce", "xale-crm-seo"]) {
    const p = realProjects.find((x) => x.slug === slug);
    assert.ok(p, `${slug} is a real project row`);
    assert.equal(p.ownStake, true, `${slug} carries ownStake`);
    assert.equal(G.countsTowardLocalGate({ ...p, locationVerified: true }), false, `${slug} never counts`);
    assert.equal(G.hasVerifiedLocation({ ...p, locationVerified: true }), true, "only the flag keeps it out");
  }
  const kochi = locations.find((l) => l.slug === "digital-marketing-agency-kochi");
  assert.ok(G.localProof(kochi).every((p) => !p.ownStake), "localProof for Kochi never returns HSC");
});
