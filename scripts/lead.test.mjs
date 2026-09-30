/**
 * Lead schema checks (the contact form's resolver core and the API's
 * validation share it):
 *   node --experimental-strip-types --test scripts/lead.test.mjs
 */
import test from "node:test";
import assert from "node:assert/strict";
import { register } from "node:module";

// The app imports siblings without an extension (bundler resolution); let
// Node find "./needs" as "./needs.ts"
register(
  "data:text/javascript," +
    encodeURIComponent(
      "export async function resolve(s, c, next) { try { return await next(s, c); } catch (e) { if (s.startsWith('.') && !/\\.[cm]?[jt]sx?$/.test(s)) return next(s + '.ts', c); throw e; } }",
    ),
);
const { validateLead, guessMarket, needList, replyOn, normalisePhone } = await import("../src/app/contact/_components/lead.ts");
const { briefText, encodeText, MAIL_BODY_MAX, WHATSAPP_TEXT_MAX } = await import("../src/app/contact/_components/fallback.ts");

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

test("fallback text: an emoji or a lone surrogate at the cut never breaks the encoding", () => {
  const emojiAt1199 = "Hello there. " + "a".repeat(1186) + "\u{1F600}" + "b".repeat(60);
  assert.equal(Array.from(emojiAt1199).indexOf("\u{1F600}"), 1199);
  for (const max of [WHATSAPP_TEXT_MAX, MAIL_BODY_MAX]) {
    const t = briefText(brief(emojiAt1199), max);
    assert.doesNotThrow(() => encodeURIComponent(t));
    assert.ok(encodeURIComponent(t).length <= max);
    assert.ok(t.endsWith(" (shortened to fit)"));
  }
  const lone = "We need a site \uD83D and a CRM, thanks.";
  assert.doesNotThrow(() => encodeURIComponent(briefText(brief(lone))));
  assert.doesNotThrow(() => encodeText("Project brief from Anjali \uDE00"));
  // browsers without String.prototype.toWellFormed (Safari before 16.4)
  const native = String.prototype.toWellFormed;
  delete String.prototype.toWellFormed;
  try {
    assert.doesNotThrow(() => encodeURIComponent(briefText(brief(emojiAt1199), MAIL_BODY_MAX)));
    assert.equal(encodeText("a\uD83Db"), encodeURIComponent("a\uFFFDb"));
    assert.equal(encodeText("a\u{1F600}b"), encodeURIComponent("a\u{1F600}b"));
  } finally {
    String.prototype.toWellFormed = native;
  }
});

test("fallback text: short briefs go whole, long ones are cut at a space and marked", () => {
  const t = briefText(brief("We sell spices online and need a new store."));
  assert.equal(t, "Hi Marketlube, here's my brief (the website form couldn't send it):\n\nName: Anjali Menon\nNeed: Build\nWhatsApp: +971 50 123 4567\n\nWe sell spices online and need a new store.");
  const words = Array.from({ length: 300 }, (_, i) => `word${i}`).join(" ");
  const cut = briefText(brief(words));
  assert.ok(cut.endsWith(" (shortened to fit)"));
  assert.ok(!cut.includes("\u2026"));
  assert.match(cut, /word\d+ \(shortened to fit\)$/);
});

test("fallback text: Malayalam or Arabic is cut until the encoded link fits", () => {
  const ml = "ഞങ്ങൾക്ക് ഒരു പുതിയ വെബ്സൈറ്റ് വേണം ".repeat(60);
  for (const max of [WHATSAPP_TEXT_MAX, MAIL_BODY_MAX]) {
    const t = briefText(brief(ml), max);
    assert.ok(encodeURIComponent(t).length <= max, `${max}: ${encodeURIComponent(t).length}`);
    assert.ok(t.endsWith(" (shortened to fit)"));
    assert.ok(t.includes("ഞങ്ങൾക്ക്"));
  }
});
