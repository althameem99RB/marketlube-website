/**
 * The consultation form's rules (src/components/consult/consult.ts):
 * routing, the live line, the WhatsApp message, the checks, deep links, the
 * honeypot, the analytics event and the fragment list the post validator
 * mirrors.
 *   node scripts/consult.test.mjs
 *   node --experimental-strip-types --test scripts/consult.test.mjs
 * (On a Node that doesn't strip types by default, the first form runs
 * itself again with the flag.)
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { register } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

if (!process.features?.typescript) {
  const { spawnSync } = await import("node:child_process");
  const again = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", ...process.argv.slice(1)], {
    stdio: "inherit",
  });
  process.exit(again.status ?? 1);
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = pathToFileURL(path.join(ROOT, "src") + path.sep).href;

// The app imports "@/..." (tsconfig paths) and siblings without an extension (bundler resolution); let Node find both
register(
  "data:text/javascript," +
    encodeURIComponent(
      `const SRC = ${JSON.stringify(SRC)};
export async function resolve(s, c, next) {
  if (s.startsWith("@/")) s = new URL(s.slice(2), SRC).href;
  try { return await next(s, c); } catch (e) {
    if ((s.startsWith(".") || s.startsWith("file:")) && !/\\.[cm]?[jt]sx?$/.test(s)) return next(s + ".ts", c);
    throw e;
  }
}`,
    ),
);

const {
  TOPICS,
  GROUPS,
  CONSULT_FRAGMENTS,
  CONSULT_OPENING,
  ERRORS,
  LIMITS,
  consultantsFor,
  liveLine,
  topicFromHash,
  validateConsult,
  shouldCount,
  consultText,
  consultLinks,
  consultEvent,
  consultSubject,
  tileBody,
  topicId,
} = await import("../src/components/consult/consult.ts");
const { WHATSAPP_TEXT_MAX, MAIL_BODY_MAX, MAILTO_MAX } = await import("../src/app/contact/_components/fallback.ts");

const WA = "https://wa.me/919061663675";
const EMAIL = "hello@marketlube.in";

/** A valid request, as the form holds it */
const form = {
  topics: ["marketing", "ads-audit", "leads"],
  brand: "Tea Today",
  age: "1-3",
  website: "teatoday.in",
  crm: "yes",
  crmTools: ["zoho", "tally"],
  crmOther: "",
  team: "11-50",
  session: "online",
  client: false,
  name: "Anjali Menon",
  note: "",
  ml_trap: "",
};
const parsed = (over = {}) => {
  const r = validateConsult({ ...form, ...over });
  assert.equal(r.ok, true, JSON.stringify(r.errors));
  return r.data;
};

/* ———————————————— topics and routing ———————————————— */

test("every topic has its owner (the founder's routing)", () => {
  const owners = Object.fromEntries(TOPICS.map((t) => [t.slug, t.owner]));
  assert.deepEqual(owners, {
    marketing: "fidal",
    "ads-audit": "fidal",
    social: "fidal",
    branding: "fidal",
    systems: "althameem",
    leads: "althameem",
    "crm-erp": "althameem",
    ai: "althameem",
    projects: "althameem",
    tech: "althameem",
    seo: "althameem",
    scaling: "althameem",
    sales: "both",
    ecommerce: "both",
    "not-sure": "undecided",
  });
  // each chip sits in its owner's group, "Not sure yet" in none; the groups in order
  for (const t of TOPICS) assert.equal(t.group, t.owner === "undecided" ? null : t.owner);
  assert.deepEqual(
    GROUPS.map((g) => g.legend),
    ["Marketing and brand (Fidal P)", "Systems, AI and growth (Althameem Ali)", "Both of us"],
  );
  for (const t of TOPICS) assert.equal(consultantsFor([t.slug]), t.owner);
});

test("mixes: one person's topics book that person; a mix or a shared topic books both", () => {
  assert.equal(consultantsFor([]), "none");
  assert.equal(consultantsFor(undefined), "none");
  assert.equal(consultantsFor(["marketing", "social", "branding"]), "fidal");
  assert.equal(consultantsFor(["ai", "crm-erp", "scaling"]), "althameem");
  assert.equal(consultantsFor(["marketing", "ai"]), "both");
  assert.equal(consultantsFor(["sales"]), "both");
  assert.equal(consultantsFor(["ecommerce", "seo"]), "both");
  assert.equal(consultantsFor(["ads-audit", "ecommerce"]), "both");
  assert.equal(consultantsFor(["unknown-topic"]), "none");
  assert.equal(consultantsFor(["unknown-topic", "seo"]), "althameem");
});

test('"Not sure yet" alone asks us to suggest, and drops out beside anything else', () => {
  assert.equal(consultantsFor(["not-sure"]), "undecided");
  assert.equal(consultantsFor(["not-sure", "branding"]), "fidal");
  assert.equal(consultantsFor(["not-sure", "ai"]), "althameem");
  assert.equal(consultantsFor(["not-sure", "ai", "social"]), "both");
});

test("the live line", () => {
  assert.equal(liveLine("none"), "Tick what you need, and we'll show who you'll meet.");
  assert.equal(liveLine("fidal"), "You're booking a consultation with Fidal P.");
  assert.equal(liveLine("althameem"), "You're booking a consultation with Althameem Ali.");
  assert.equal(liveLine("both"), "You're booking a combined consultation with Fidal P and Althameem Ali.");
  assert.equal(liveLine("undecided"), "We'll suggest who you meet once we've read your answers.");
});

/* ———————————————— deep links ———————————————— */

test("deep links: a known #topic- fragment ticks its topic; unknown ones, #consult and #book tick nothing", () => {
  assert.equal(topicFromHash("#topic-ads-audit"), "ads-audit");
  assert.equal(topicFromHash("#topic-ai"), "ai");
  assert.equal(topicFromHash("#topic-not-sure"), "not-sure");
  assert.equal(topicFromHash("#topic-crm"), undefined);
  assert.equal(topicFromHash("#topic-"), undefined);
  assert.equal(topicFromHash("#consult"), undefined);
  assert.equal(topicFromHash("#book"), undefined);
  assert.equal(topicFromHash(""), undefined);
  assert.equal(topicFromHash(undefined), undefined);
  assert.equal(topicFromHash("?topic=ai"), undefined);
});

test("chip ids are unique, and the post validator's fragment list matches TOPICS plus consult and book", () => {
  const ids = TOPICS.map((t) => topicId(t.slug));
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(ids.length, 15);
  assert.deepEqual(CONSULT_FRAGMENTS, [...ids, "consult", "book"]);
  const validator = fs.readFileSync(path.join(ROOT, "scripts/validate-posts.mjs"), "utf8");
  const block = /const CONSULT_FRAGMENTS = new Set\(\[([\s\S]*?)\]\);/.exec(validator);
  assert.ok(block, "scripts/validate-posts.mjs has no CONSULT_FRAGMENTS list");
  const mirrored = [...block[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(mirrored, CONSULT_FRAGMENTS);
});

/* ———————————————— checks ———————————————— */

test("an empty request reports every required answer, each with its message", () => {
  const r = validateConsult({});
  assert.equal(r.ok, false);
  assert.deepEqual(r.errors, {
    topics: ERRORS.topics,
    brand: ERRORS.brand,
    age: ERRORS.age,
    team: ERRORS.team,
    name: ERRORS.name,
  });
  assert.equal(ERRORS.topics, "Pick at least one topic, or Not sure yet.");
  assert.equal(ERRORS.brand, "Add your brand or business name (a working name is fine).");
  assert.equal(ERRORS.age, "Pick how old the business is.");
  assert.equal(ERRORS.team, "Pick your team size.");
  assert.equal(ERRORS.crmOther, "Name the other tool, or untick Other.");
  assert.equal(ERRORS.name, "Add your name.");
});

test("field rules: brand and name 2 to 120, optional fields optional, unknown values refused", () => {
  assert.equal(validateConsult({ ...form, brand: "A" }).errors.brand, ERRORS.brand);
  assert.equal(validateConsult({ ...form, brand: "   " }).errors.brand, ERRORS.brand);
  assert.equal(validateConsult({ ...form, name: "x" }).errors.name, ERRORS.name);
  assert.equal(validateConsult({ ...form, brand: "b".repeat(121) }).errors.brand, ERRORS.tooLong);
  assert.equal(validateConsult({ ...form, age: "ancient" }).errors.age, ERRORS.age);
  assert.equal(validateConsult({ ...form, team: "" }).errors.team, ERRORS.team);
  assert.equal(validateConsult({ ...form, topics: ["nonsense"] }).errors.topics, ERRORS.topics);
  assert.equal(validateConsult({ ...form, note: "n".repeat(LIMITS.note + 1) }).errors.note, ERRORS.tooLong);
  // website, CRM, session, client and note may all be left out
  const minimal = validateConsult({ topics: ["seo"], brand: "Tea Today", age: "pre-launch", team: "1", name: "Anjali" });
  assert.equal(minimal.ok, true);
  assert.equal(minimal.data.crm, "");
  assert.equal(minimal.data.session, "");
  assert.equal(minimal.data.client, false);
});

test("CRM: Other needs a name only while it is ticked under Yes; Not yet clears the tools", () => {
  assert.equal(validateConsult({ ...form, crmTools: ["other"], crmOther: "" }).errors.crmOther, ERRORS.crmOther);
  assert.equal(validateConsult({ ...form, crmTools: ["other"], crmOther: " x " }).errors.crmOther, ERRORS.crmOther);
  assert.equal(validateConsult({ ...form, crmTools: ["other"], crmOther: "Bitrix24" }).ok, true);
  // Other unticked, or the answer is Not yet: its text is ignored
  assert.equal(validateConsult({ ...form, crmTools: ["zoho"], crmOther: "" }).ok, true);
  const notYet = parsed({ crm: "not-yet", crmTools: ["other", "zoho"], crmOther: "" });
  assert.deepEqual(notYet.crmTools, []);
  assert.equal(notYet.crmOther, "");
  // the other tool's name doesn't stick around once Other is unticked
  assert.equal(parsed({ crmTools: ["zoho"], crmOther: "Bitrix24" }).crmOther, "");
});

test("control characters are stripped from every field; the note keeps its line breaks", () => {
  const c = parsed({ brand: "Tea\u0000 Today\u0007", name: "Anjali\nMenon", note: "Line one\r\nLine two\u0008", website: "tea\ttoday.in" });
  assert.equal(c.brand, "Tea  Today");
  assert.equal(c.name, "Anjali Menon");
  assert.equal(c.website, "tea today.in");
  assert.equal(c.note, "Line one\nLine two");
});

test("the honeypot never blocks a request, and a filled one isn't counted", () => {
  const trapped = validateConsult({ ...form, ml_trap: "https://spam.example" });
  assert.equal(trapped.ok, true);
  assert.equal(shouldCount(trapped.data), false);
  assert.equal(shouldCount(parsed()), true);
  assert.equal(shouldCount({ ml_trap: "   " }), true);
  assert.equal(validateConsult({ ...form, ml_trap: "x".repeat(5000) }).ok, true);
});

/* ———————————————— the message ———————————————— */

test("the message: lines and order for a combined session", () => {
  assert.equal(
    consultText(parsed({ note: "We'd like to sell in the Gulf." }), "/people/fidal-p"),
    [
      CONSULT_OPENING,
      "",
      "Consultation: combined, with Fidal P and Althameem Ali",
      "Help with: Marketing strategy, Ads audit (Meta, Google), Leads and follow-up",
      "Brand: Tea Today",
      "Business age: 1 to 3 years",
      "Website: teatoday.in",
      "CRM or ERP: Zoho, Tally",
      "Team size: 11 to 50",
      "Session: online",
      "Marketlube client: no",
      "Name: Anjali Menon",
      "Page: /people/fidal-p",
      "",
      "We'd like to sell in the Gulf.",
    ].join("\n"),
  );
  assert.equal(CONSULT_OPENING, "Hi Marketlube, I'd like to book a consultation. My details from marketlube.in:");
});

test("the message: one person, and undecided", () => {
  const fidal = consultText(parsed({ topics: ["branding"], age: "pre-launch", team: "1", session: "office", client: true }), "/business-consultation");
  assert.match(fidal, /^Consultation: with Fidal P$/m);
  assert.match(fidal, /^Help with: Branding and packaging$/m);
  assert.match(fidal, /^Business age: not launched yet$/m);
  assert.match(fidal, /^Team size: just me$/m);
  assert.match(fidal, /^Session: at the Calicut office$/m);
  assert.match(fidal, /^Marketlube client: yes$/m);
  assert.match(fidal, /^Page: \/business-consultation$/m);
  // no note: the text ends on the page line
  assert.ok(fidal.endsWith("Page: /business-consultation"));

  const thameem = consultText(parsed({ topics: ["seo", "ai"] }), "/people/althameem-ali");
  assert.match(thameem, /^Consultation: with Althameem Ali$/m);
  assert.match(thameem, /^Help with: AI in your business, SEO and AI search$/m);

  const unsure = consultText(parsed({ topics: ["not-sure"], session: "", website: "" }), "/people/althameem-ali?utm_source=x#topic-ai");
  assert.match(unsure, /^Consultation: please suggest who I should meet$/m);
  assert.match(unsure, /^Help with: Not sure yet$/m);
  assert.match(unsure, /^Website: not given$/m);
  assert.match(unsure, /^Session: no preference$/m);
  assert.match(unsure, /^Page: \/people\/althameem-ali$/m);
  // "Not sure yet" leaves the list once anything else is ticked
  assert.match(consultText(parsed({ topics: ["not-sure", "sales"] }), "/"), /^Help with: Sales$/m);
});

test('the message: "CRM or ERP:" for Yes with tools, Yes alone, Not yet, Other and unanswered', () => {
  const crm = (over) => /^CRM or ERP: (.*)$/m.exec(consultText(parsed(over), "/people/fidal-p"))[1];
  assert.equal(crm({ crm: "yes", crmTools: ["tally", "zoho"] }), "Zoho, Tally");
  assert.equal(crm({ crm: "yes", crmTools: [] }), "yes");
  assert.equal(crm({ crm: "not-yet", crmTools: [] }), "not yet");
  assert.equal(crm({ crm: "", crmTools: [] }), "not given");
  assert.equal(crm({ crm: "yes", crmTools: ["xale", "other"], crmOther: "Bitrix24" }), "Xale, Other: Bitrix24");
  assert.equal(crm({ crm: "yes", crmTools: ["custom", "salesforce", "hubspot", "odoo"] }), "HubSpot, Salesforce, Odoo, Custom-built");
});

test("the 6,000-character cap cuts only the note, and marks it", () => {
  const ml = "ഞങ്ങൾക്ക് ഒരു പുതിയ വെബ്സൈറ്റ് വേണം ".repeat(40).slice(0, LIMITS.note);
  const c = parsed({ note: ml, brand: "ടീ ടുഡേ", name: "അഞ്ജലി" });
  const text = consultText(c, "/people/fidal-p");
  assert.ok(encodeURIComponent(text).length <= WHATSAPP_TEXT_MAX, `${encodeURIComponent(text).length}`);
  assert.ok(text.endsWith(" (shortened to fit)"));
  // every line above the note is whole
  const head = consultText({ ...c, note: "" }, "/people/fidal-p");
  assert.ok(text.startsWith(`${head}\n\n`));
  assert.ok(text.includes("Brand: ടീ ടുഡേ") && text.includes("Name: അഞ്ജലി"));
  // an English note of 1,000 characters reaches WhatsApp whole
  const english = "We run a spice brand in Calicut and want to sell across the Gulf next year. ".repeat(14).slice(0, LIMITS.note).trim();
  const whole = consultText(parsed({ note: english }), "/people/fidal-p");
  assert.ok(whole.endsWith(english));
});

test("the links: WhatsApp and the email carry the request, each cut for its own channel", () => {
  const long = "We run a spice brand in Calicut and want to sell across the Gulf next year. ".repeat(14).slice(0, LIMITS.note).trim();
  const c = parsed({ note: long });
  const links = consultLinks(c, "/people/fidal-p", WA, EMAIL);
  assert.ok(links.wa.startsWith(`${WA}?text=`));
  assert.equal(decodeURIComponent(links.wa.slice(WA.length + 6)), consultText(c, "/people/fidal-p"));
  assert.equal(links.shortened, false);
  assert.ok(links.mail.startsWith(`mailto:${EMAIL}?subject=${encodeURIComponent("Consultation request from Anjali Menon")}&body=`));
  assert.ok(links.mail.length <= MAILTO_MAX);
  // the email holds less: a long note is cut there, and the rest is handed back
  assert.equal(links.mailShortened, true);
  assert.ok(links.mailRest.length > 0);
  const body = decodeURIComponent(links.mail.split("&body=")[1]);
  assert.ok(encodeURIComponent(body).length <= MAIL_BODY_MAX);
  assert.ok(body.endsWith(" (shortened to fit)"));
  assert.equal(consultSubject(c), "Consultation request from Anjali Menon");
});

/* ———————————————— after the hand-off ———————————————— */

test("the tile's body names who the times suit, and a client's free session", () => {
  assert.equal(tileBody("fidal", false), "Press send in WhatsApp. We reply within one working day with the fee and a few times that suit Fidal.");
  assert.equal(tileBody("althameem", false), "Press send in WhatsApp. We reply within one working day with the fee and a few times that suit Thameem.");
  assert.equal(tileBody("both", false), "Press send in WhatsApp. We reply within one working day with the fee and a few times that suit both of them.");
  assert.equal(tileBody("undecided", false), "Press send in WhatsApp. We reply within one working day with the fee and a few times that suit the right person.");
  assert.equal(
    tileBody("fidal", true),
    "Press send in WhatsApp. We reply within one working day with a few times that suit Fidal. As a Marketlube client, your session is free.",
  );
});

/* ———————————————— analytics ———————————————— */

test("consult_request: choices and counts only, never the brand, website, name, other tool or note", () => {
  const c = parsed({ crmTools: ["zoho", "other"], crmOther: "Bitrix24", note: "secret plans", client: true });
  const e = consultEvent(c);
  assert.deepEqual(e, {
    consult_with: "both",
    topic_count: 3,
    topics: "marketing,ads-audit,leads",
    business_age: "1-3",
    team_size: "11-50",
    crm: "yes",
    crm_tools: "zoho,other",
    session: "online",
    client: "yes",
  });
  const sent = JSON.stringify(e);
  for (const secret of ["Tea Today", "teatoday", "Anjali", "Bitrix24", "secret plans"]) assert.ok(!sent.includes(secret), secret);
  // unanswered choices read "unset"; every topic at once is too long a list to send (topic_count still says 14)
  const all = consultEvent(
    parsed({ topics: TOPICS.map((t) => t.slug), crm: "", crmTools: [], session: "" }),
  );
  assert.equal(all.topic_count, 14);
  assert.equal("topics" in all, false);
  assert.equal(all.crm, "unset");
  assert.equal("crm_tools" in all, false);
  assert.equal(all.session, "unset");
  assert.equal(all.client, "no");
  assert.equal(consultEvent(parsed({ topics: ["not-sure"] })).consult_with, "undecided");
});
