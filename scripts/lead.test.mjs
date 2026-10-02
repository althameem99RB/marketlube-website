/**
 * Lead schema checks (the contact form's resolver core and the API's
 * validation share it), and the brief's text (fallback.ts: the WhatsApp
 * handoff, the "Prefer email?" mailto and the email mode's fallback links;
 * fitBrief also says when a long message was cut and hands back the rest,
 * and handoffLinks cuts WhatsApp's text and the email each on its own):
 *   node scripts/lead.test.mjs
 *   node --experimental-strip-types --test scripts/lead.test.mjs
 * (On a Node that doesn't strip types by default, the first form runs
 * itself again with the flag.)
 */
import test from "node:test";
import assert from "node:assert/strict";
import { register } from "node:module";

if (!process.features?.typescript) {
  const { spawnSync } = await import("node:child_process");
  const again = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", ...process.argv.slice(1)], {
    stdio: "inherit",
  });
  process.exit(again.status ?? 1);
}

// The app imports siblings without an extension (bundler resolution); let
// Node find "./needs" as "./needs.ts"
register(
  "data:text/javascript," +
    encodeURIComponent(
      "export async function resolve(s, c, next) { try { return await next(s, c); } catch (e) { if (s.startsWith('.') && !/\\.[cm]?[jt]sx?$/.test(s)) return next(s + '.ts', c); throw e; } }",
    ),
);
const { validateLead, guessMarket, needList, replyOn, normalisePhone } = await import("../src/app/contact/_components/lead.ts");
const { briefText, fitBrief, encodeText, handoffLinks, BRIEF_OPENING, MAIL_BODY_MAX, MAILTO_MAX, WHATSAPP_TEXT_MAX } =
  await import("../src/app/contact/_components/fallback.ts");

const ok = { services: ["grow"], message: "We sell spices online.", name: "Anjali Menon", phone: "+91 90000 00000", email: "" };

test("an empty submit reports what you need, the message, the name and a reply channel together", () => {
  const r = validateLead({ services: [], message: "", name: "", phone: "", email: "", website: "" });
  assert.equal(r.ok, false);
  assert.deepEqual(Object.keys(r.errors).sort(), ["message", "name", "reach", "services"]);
  assert.equal(r.errors.reach, "Add a WhatsApp number or an email, so we can reply.");
});

test("WhatsApp only, email only and both pass", () => {
  assert.equal(validateLead(ok).ok, true);
  assert.equal(validateLead({ ...ok, phone: "", email: "anjali@teatoday.in" }).ok, true);
  assert.equal(validateLead({ ...ok, email: "anjali@teatoday.in" }).ok, true);
});

test("neither channel fails on reach alone, even with other fields broken", () => {
  assert.deepEqual(Object.keys(validateLead({ ...ok, phone: "", email: "" }).errors), ["reach"]);
  const r = validateLead({ ...ok, name: "", phone: " ", email: "" });
  assert.deepEqual(Object.keys(r.errors).sort(), ["name", "reach"]);
});

test("field messages", () => {
  assert.equal(validateLead({ ...ok, phone: "12345" }).errors.phone, "That number looks too short.");
  assert.equal(validateLead({ ...ok, phone: "call me" }).errors.phone, "Digits, spaces and + only.");
  assert.equal(validateLead({ ...ok, email: "anjali@" }).errors.email, "Enter a valid email, like you@company.com.");
  assert.equal(validateLead({ ...ok, message: "hi" }).errors.message, "Add a line or two, so we know where to start.");
});

test("a stale tab (old slugs, company, market, budget) still parses; extra keys are stripped", () => {
  const r = validateLead({ ...ok, services: ["seo", "branding"], company: "Tea Today", market: "uae", budget: "5l-plus" });
  assert.equal(r.ok, true);
  assert.equal("company" in r.data, false);
});

test("market guess", () => {
  assert.deepEqual(guessMarket("+971 50 123 4567", ""), { market: "uae", from: "phone" });
  assert.deepEqual(guessMarket("00966 5 1234 5678", ""), { market: "ksa", from: "phone" });
  assert.deepEqual(guessMarket("+968 9123 4567", ""), { market: "other-gcc", from: "phone" });
  assert.deepEqual(guessMarket("+44 20 7946 0000", ""), { market: "other", from: "phone" });
  assert.deepEqual(guessMarket("9061663675", ""), { market: "india", from: "phone" });
  assert.deepEqual(guessMarket("050 123 4567", "a@b.ae"), { market: "uae", from: "email" });
  assert.deepEqual(guessMarket("", "a@tea.co.in"), { market: "india", from: "email" });
  assert.deepEqual(guessMarket("", "a@gmail.com"), { market: "not-given", from: "none" });
});

test("need list and reply channel", () => {
  assert.equal(needList(["brand"]), "Brand");
  assert.equal(needList(["brand", "build"]), "Brand and Build");
  assert.equal(needList(["grow", "brand", "build"]), "Grow, Brand and Build");
  assert.equal(replyOn({ phone: "+91 9", email: "" }), "whatsapp");
  assert.equal(replyOn({ phone: "", email: "a@b.in" }), "email");
  assert.equal(replyOn({ phone: "+91 9", email: "a@b.in" }), "both");
});

test("a country code typed without its + still counts (market guess and reply link)", () => {
  assert.deepEqual(guessMarket("91 98470 12345", ""), { market: "india", from: "phone" });
  assert.deepEqual(guessMarket("919847012345", ""), { market: "india", from: "phone" });
  assert.deepEqual(guessMarket("971 50 123 4567", ""), { market: "uae", from: "phone" });
  assert.deepEqual(guessMarket("971501234567", ""), { market: "uae", from: "phone" });
  assert.deepEqual(guessMarket("966 51 234 5678", ""), { market: "ksa", from: "phone" });
  assert.deepEqual(guessMarket("974 3312 3456", ""), { market: "qatar", from: "phone" });
  assert.equal(normalisePhone("971501234567"), "+971501234567");
  // a bare Indian mobile that starts 97 or 96 is still a bare Indian mobile
  assert.equal(normalisePhone("9715012345"), "9715012345");
  assert.deepEqual(guessMarket("9715012345", ""), { market: "india", from: "phone" });
  assert.deepEqual(guessMarket("9656123456", ""), { market: "india", from: "phone" });
});

test("a phone number has at most 15 digits", () => {
  assert.equal(validateLead({ ...ok, phone: "+971 50 123 4567 8901" }).errors?.phone, "That number looks too long.");
  assert.equal(validateLead({ ...ok, phone: "+919000000000000000000000000000000000000" }).errors?.phone, "That number looks too long.");
  assert.equal(validateLead({ ...ok, phone: "+971 50 123 4567" }).ok, true);
});

const brief = (message) => ({ name: "Anjali Menon", services: ["build"], phone: "+971 50 123 4567", email: "", message });
const SHORT_MARK = " (shortened to fit)";
/** A lone surrogate: half an emoji */
const LONE = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/;
const WA = "https://wa.me/919061663675?text=";

test("brief text: the handoff opens naturally and carries every field, each need with its block's line, and the page", () => {
  const t = briefText({
    name: "Anjali Menon",
    services: ["grow", "build"],
    phone: "+971 50 123 4567",
    email: "anjali@teatoday.in",
    message: "We sell spices online and need a new store.",
    page: "/services/seo-company-kerala",
  });
  assert.equal(
    t,
    [
      "Hi Marketlube, I'd like to start a project. My details from your website:",
      "",
      "Name: Anjali Menon",
      "Needs: Grow (ads, social, SEO) and Build (websites, CRMs, apps)",
      "WhatsApp: +971 50 123 4567",
      "Email: anjali@teatoday.in",
      "Page: /services/seo-company-kerala",
      "",
      "We sell spices online and need a new store.",
    ].join("\n"),
  );
  assert.ok(!/couldn.t send/.test(t));
  const all = briefText({ ...brief("We sell spices online."), services: ["grow", "brand", "build", "not-sure"] });
  assert.match(
    all,
    /^Needs: Grow \(ads, social, SEO\), Brand \(identity, packaging, video\), Build \(websites, CRMs, apps\) and Not sure yet \(help me choose\)$/m,
  );
  // email only, no page: those lines are left out, not printed empty
  const emailOnly = briefText({ ...brief("We sell spices online."), phone: "", email: "anjali@teatoday.in" });
  assert.ok(!emailOnly.includes("WhatsApp:") && !emailOnly.includes("Page:") && emailOnly.includes("Email: anjali@teatoday.in"));
});

test("brief text: the 'couldn't send it' opening is only the email mode's fallback", () => {
  const t = briefText(brief("We sell spices online and need a new store."), WHATSAPP_TEXT_MAX, BRIEF_OPENING.fallback);
  assert.equal(
    t,
    "Hi Marketlube, here's my brief (the website form couldn't send it):\n\nName: Anjali Menon\nNeed: Build (websites, CRMs, apps)\nWhatsApp: +971 50 123 4567\n\nWe sell spices online and need a new store.",
  );
  assert.ok(briefText(brief("We sell spices online.")).startsWith(`${BRIEF_OPENING.handoff}\n\nName: Anjali Menon\n`));
});

test("brief text: an emoji or a lone surrogate at the cut never breaks the encoding", () => {
  // the emoji is the 5,000th character: the most a message can keep
  const emojiAt4999 = "Hello there. " + "a".repeat(4986) + "\u{1F600}" + "b".repeat(60);
  assert.equal(Array.from(emojiAt4999).indexOf("\u{1F600}"), 4999);
  for (const max of [WHATSAPP_TEXT_MAX, MAIL_BODY_MAX]) {
    const t = briefText(brief(emojiAt4999), max);
    assert.doesNotThrow(() => encodeURIComponent(t));
    assert.ok(encodeURIComponent(t).length <= max);
    assert.ok(t.endsWith(SHORT_MARK));
    assert.ok(!LONE.test(t));
  }
  // WhatsApp has room for all 5,000: the emoji is kept whole, the b's go
  assert.ok(briefText(brief(emojiAt4999)).endsWith("a\u{1F600}" + SHORT_MARK));
  const lone = "We need a site \uD83D and a CRM, thanks.";
  assert.doesNotThrow(() => encodeURIComponent(briefText(brief(lone))));
  assert.doesNotThrow(() => encodeText("Project brief from Anjali \uDE00"));
  // browsers without String.prototype.toWellFormed (Safari before 16.4)
  const native = String.prototype.toWellFormed;
  delete String.prototype.toWellFormed;
  try {
    assert.doesNotThrow(() => encodeURIComponent(briefText(brief(emojiAt4999), MAIL_BODY_MAX)));
    assert.equal(encodeText("a\uD83Db"), encodeURIComponent("a�b"));
    assert.equal(encodeText("a\u{1F600}b"), encodeURIComponent("a\u{1F600}b"));
  } finally {
    String.prototype.toWellFormed = native;
  }
});

test("brief text: short briefs go whole, long ones are cut at a space and marked", () => {
  const t = briefText(brief("We sell spices online and need a new store."));
  assert.equal(
    t,
    "Hi Marketlube, I'd like to start a project. My details from your website:\n\nName: Anjali Menon\nNeed: Build (websites, CRMs, apps)\nWhatsApp: +971 50 123 4567\n\nWe sell spices online and need a new store.",
  );
  const words = Array.from({ length: 1200 }, (_, i) => `word${i}`).join(" ");
  for (const max of [WHATSAPP_TEXT_MAX, MAIL_BODY_MAX]) {
    const cut = briefText(brief(words), max);
    assert.ok(encodeURIComponent(cut).length <= max);
    assert.ok(!cut.includes("…"));
    assert.match(cut, /word\d+ \(shortened to fit\)$/);
  }
});

test("brief text: a long English brief reaches WhatsApp whole (no more 1,200-character cut)", () => {
  const sentence = "We are a family spice business in Calicut, selling online across India and the Gulf. ";
  const long = sentence.repeat(Math.floor(3800 / sentence.length));
  assert.ok(long.length > 3700);
  const t = briefText({ ...brief(long), email: "anjali@teatoday.in", page: "/services/web-development" });
  assert.ok(t.endsWith(long.trim()) || t.endsWith(long), "whole message");
  assert.ok(!t.includes(SHORT_MARK));
  assert.ok((WA + encodeText(t)).length <= WA.length + WHATSAPP_TEXT_MAX);
});

test("brief text: Malayalam or Arabic is cut until the encoded link fits", () => {
  const ml = "ഞങ്ങൾക്ക് ഒരു പുതിയ വെബ്സൈറ്റ് വേണം ".repeat(60);
  const ar = "نحتاج إلى موقع جديد ومتجر إلكتروني لعلامتنا التجارية ".repeat(60);
  for (const max of [WHATSAPP_TEXT_MAX, MAIL_BODY_MAX]) {
    for (const [text, word] of [
      [ml, "ഞങ്ങൾക്ക്"],
      [ar, "نحتاج"],
    ]) {
      const t = briefText(brief(text), max);
      assert.ok(encodeURIComponent(t).length <= max, `${max}: ${encodeURIComponent(t).length}`);
      assert.ok(t.endsWith(SHORT_MARK));
      assert.ok(t.includes(word));
    }
  }
});

test("brief text: Malayalam with an emoji at the length limit stays whole, well-formed and inside both caps", () => {
  const emoji = "\u{1F60A}";
  // no spaces, so the cut lands on an exact character (never back at a word break)
  const run = Array.from("ഞങ്ങൾക്ക്ഒരുപുതിയവെബ്സൈറ്റ്വേണം".repeat(200));
  const full = run.join("").slice(0, 5000);
  // the form's limit, counted as the schema and the textarea count it (UTF-16 units)
  assert.equal(validateLead({ ...ok, message: full }).ok, true);
  assert.equal(validateLead({ ...ok, message: `${full}a` }).errors?.message, "Keep it under 5,000 characters.");
  const lead = (message) => ({ ...brief(message), email: "anjali@teatoday.in", page: "/industries/education" });
  for (const max of [WHATSAPP_TEXT_MAX, MAIL_BODY_MAX]) {
    // where a message of the full 5,000 is cut for this channel...
    const plain = briefText(lead(full), max);
    const kept = Array.from(plain.slice(plain.lastIndexOf("\n") + 1, -SHORT_MARK.length)).length;
    assert.ok(kept > 100, `${max}: kept ${kept}`);
    // ...then an emoji right there: the last character kept (d = -1), the
    // first one left out (d = 0), and either side
    for (let d = -2; d <= 2; d++) {
      const message = [...run.slice(0, kept + d), emoji, ...run.slice(kept + d)].join("").slice(0, 5000);
      assert.equal(message.length, 5000);
      assert.equal(validateLead({ ...ok, message }).ok, true);
      const t = briefText(lead(message), max);
      assert.doesNotThrow(() => encodeURIComponent(t));
      assert.ok(encodeURIComponent(t).length <= max, `${max}/${d}: ${encodeURIComponent(t).length}`);
      assert.ok(!LONE.test(t), `${max}/${d}: half an emoji`);
      assert.ok(!t.includes("�"), `${max}/${d}: replacement character`);
      assert.ok(t.endsWith(SHORT_MARK));
      assert.ok(t.includes("ഞങ്ങൾ") && t.includes("Page: /industries/education"));
      // whole when it fits, gone when it doesn't: never half
      assert.equal((t.match(/\u{1F60A}/gu) ?? []).length, d < 0 ? 1 : 0, `${max}/${d}: emoji`);
      if (d === -1) assert.ok(t.endsWith(emoji + SHORT_MARK));
      // ...and the part left out (the tile's "Copy the rest") starts where the text stops: the
      // emoji is in one or the other, whole, and the two make the message again
      const f = fitBrief(lead(message), max);
      assert.equal(f.text, t);
      assert.equal(f.shortened, true);
      assert.ok(!LONE.test(f.rest) && !f.rest.includes("\uFFFD"), `${max}/${d}: rest well-formed`);
      assert.equal((f.rest.match(/\u{1F60A}/gu) ?? []).length, d < 0 ? 0 : 1, `${max}/${d}: emoji in the rest`);
      const keptText = t.slice(t.lastIndexOf("\n") + 1, -SHORT_MARK.length);
      assert.equal(keptText + f.rest, message, `${max}/${d}: kept + rest`);
      // the URL the form opens stays inside the cap too
      if (max === WHATSAPP_TEXT_MAX) assert.ok((WA + encodeText(t)).length <= WA.length + max);
    }
  }
});

test("fitBrief: says when the message was cut, and hands back exactly the part left out", () => {
  const short = brief("We sell spices online and need a new store.");
  assert.deepEqual(fitBrief(short), { text: briefText(short), shortened: false, rest: "" });
  // the visitor's own words may end like the marker: still whole, not "shortened"
  const own = fitBrief(brief("Our last agency sent our brief back (shortened to fit)"));
  assert.equal(own.shortened, false);
  assert.equal(own.rest, "");
  const sentence = "We are a family spice business in Calicut, selling online across India and the Gulf. ";
  const long = sentence.repeat(60).slice(0, 5000).trim();
  for (const max of [WHATSAPP_TEXT_MAX, MAIL_BODY_MAX]) {
    const lead = { ...brief(long), email: "anjali@teatoday.in", page: "/services/web-development" };
    const f = fitBrief(lead, max);
    assert.equal(f.shortened, true);
    assert.equal(f.text, briefText(lead, max));
    assert.ok(encodeURIComponent(f.text).length <= max);
    // cut at a space: the first part in the text, the rest handed back, nothing lost or doubled
    const kept = f.text.slice(f.text.lastIndexOf("\n") + 1, -SHORT_MARK.length);
    assert.ok(long.startsWith(kept) && kept.length > 900, `${max}: kept ${kept.length}`);
    assert.equal(`${kept} ${f.rest}`, long);
    assert.ok(/^\S/.test(f.rest) && long.endsWith(f.rest));
  }
  // the email mode's fallback opening shortens the same way
  const fb = fitBrief(brief(long), MAIL_BODY_MAX, BRIEF_OPENING.fallback);
  assert.ok(fb.shortened && fb.text.startsWith(BRIEF_OPENING.fallback) && long.endsWith(fb.rest));
});

test("handoff links: the email is cut on its own, says so, and its rest starts where the email stops", () => {
  const OUR_WA = "https://wa.me/919061663675";
  const OUR_EMAIL = "hello@marketlube.in";
  const lead = (message, name = "Anjali Menon") => ({ ...brief(message), name, email: "anjali@teatoday.in", page: "/about" });
  /** What each link carries, decoded, and the message part it kept (marker cut off) */
  const opened = (l) => {
    const text = new URL(l.wa).searchParams.get("text");
    const body = decodeURIComponent(l.mail.slice(l.mail.indexOf("&body=") + 6));
    const subject = decodeURIComponent(l.mail.slice(l.mail.indexOf("?subject=") + 9, l.mail.indexOf("&body=")));
    const kept = (t) => t.slice(t.lastIndexOf("\n") + 1).replace(/ \(shortened to fit\)$/, "");
    return { text, body, subject, waKept: kept(text), mailKept: kept(body) };
  };

  // a short brief: both links carry the same whole text, nothing to copy
  const short = handoffLinks(lead("We sell spices online and need a new store."), OUR_WA, OUR_EMAIL);
  assert.ok(short.wa.startsWith(`${OUR_WA}?text=`) && short.mail.startsWith(`mailto:${OUR_EMAIL}?subject=`));
  assert.deepEqual([short.shortened, short.rest, short.mailShortened, short.mailRest], [false, "", false, ""]);
  const s = opened(short);
  assert.equal(s.body, s.text);
  assert.equal(s.subject, "Project brief from Anjali Menon");
  assert.ok(s.text.startsWith(BRIEF_OPENING.handoff) && s.text.includes("Page: /about"));

  // about 2,000 English characters: whole on WhatsApp, cut for the email, which says so on its own
  const sentence = "We are a family spice business in Calicut, selling online across India and the Gulf. ";
  const medium = sentence.repeat(24).trim();
  assert.ok(medium.length > 2000 && medium.length < 4000);
  const m = handoffLinks(lead(medium), OUR_WA, OUR_EMAIL);
  assert.deepEqual([m.shortened, m.rest, m.mailShortened], [false, "", true]);
  const mo = opened(m);
  assert.ok(mo.text.endsWith(`\n\n${medium}`) && !mo.text.includes(SHORT_MARK));
  assert.ok(mo.body.endsWith(SHORT_MARK) && mo.mailKept.length > 900);
  // the email's rest follows the email's first part: nothing lost, nothing doubled
  assert.equal(`${mo.mailKept} ${m.mailRest}`, medium);
  assert.ok(m.mail.length <= MAILTO_MAX);

  // a long one: both cut, each rest starts where its own link stops
  const long = sentence.repeat(60).slice(0, 5000).trim();
  const l = handoffLinks(lead(long), OUR_WA, OUR_EMAIL);
  assert.ok(l.shortened && l.mailShortened);
  const lo = opened(l);
  assert.equal(lo.text, briefText(lead(long)));
  assert.equal(lo.body, briefText(lead(long), MAIL_BODY_MAX));
  assert.equal(`${lo.waKept} ${l.rest}`, long);
  assert.equal(`${lo.mailKept} ${l.mailRest}`, long);
  // WhatsApp's rest would leave a gap in the email: the email's own rest starts sooner
  assert.ok(l.mailRest.length > l.rest.length && l.mailRest.endsWith(l.rest));
  assert.ok((OUR_WA + "?text=" + encodeText(lo.text)).length === l.wa.length && l.mail.length <= MAILTO_MAX);

  // Malayalam with an emoji, 5,000 characters: the email's rest is well-formed and completes it exactly
  const ml = Array.from("ഞങ്ങൾക്ക്ഒരുപുതിയവെബ്സൈറ്റ്വേണം\u{1F60A}".repeat(200)).join("").slice(0, 5000);
  const k = handoffLinks(lead(ml), OUR_WA, OUR_EMAIL);
  const ko = opened(k);
  assert.ok(k.shortened && k.mailShortened && k.mail.length <= MAILTO_MAX);
  assert.ok(!LONE.test(k.mailRest) && !LONE.test(ko.body) && !ko.body.includes("�"));
  assert.equal(ko.mailKept + k.mailRest, ml);
  assert.equal(ko.waKept + k.rest, ml);

  // a long name in Malayalam takes room in the subject: the body gets less, the whole link stays
  // within MAILTO_MAX (Windows), and the rest still starts where the email stops
  const mlName = "അഞ്ജലി മേനോൻ കോഴിക്കോട്";
  const n = handoffLinks(lead(long, mlName), OUR_WA, OUR_EMAIL);
  const no = opened(n);
  const plainMailto = `mailto:${OUR_EMAIL}?subject=${encodeText(`Project brief from ${mlName}`)}&body=${encodeText(
    briefText(lead(long, mlName), MAIL_BODY_MAX),
  )}`;
  assert.ok(plainMailto.length > MAILTO_MAX, "the body cap alone would pass the limit here");
  assert.ok(n.mail.length <= MAILTO_MAX, `${n.mail.length}`);
  assert.equal(no.subject, `Project brief from ${mlName}`);
  assert.ok(no.body.includes(`Name: ${mlName}`) && no.body.endsWith(SHORT_MARK));
  assert.equal(`${no.mailKept} ${n.mailRest}`, long);
});
