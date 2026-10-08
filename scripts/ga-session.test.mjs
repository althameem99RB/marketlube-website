/**
 * GA4 session guard (src/components/analytics/ga-session.ts): every GA4
 * session opens with a page_view, so no landing page reads "(not set)", and
 * nothing is sent without consent. Runs in Node with a fake clock, cookie
 * and window; no browser and no network (nothing reaches Google).
 *   node scripts/ga-session.test.mjs
 *   node --experimental-strip-types --test scripts/ga-session.test.mjs
 * The browser check (DebugView, a simulated 31-minute gap) is in
 * docs/launch/measurement-setup.md §6.
 */
import test from "node:test";
import assert from "node:assert/strict";

if (!process.features?.typescript) {
  const { spawnSync } = await import("node:child_process");
  const again = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", ...process.argv.slice(1)], { stdio: "inherit" });
  process.exit(again.status ?? 1);
}

const { SESSION_TIMEOUT_MS, guardedGtag, lastHitFromCookies, sessionCookieName, sessionGuard, watchSessionEdges } = await import(
  "../src/components/analytics/ga-session.ts"
);

const ID = "G-AB12CD34EF";
const MIN = 60_000;
const T0 = Date.parse("2026-10-08T10:00:00+05:30");
const sec = (ms) => Math.floor(ms / 1000);

/** A page with GA4 started at T0 (the config call), a fake clock and gtag.js's cookie */
function page({ consent = true } = {}) {
  const p = { now: T0, cookie: "", consent, hits: [] };
  p.guard = sessionGuard({
    now: () => p.now,
    lastHit: () => lastHitFromCookies(p.cookie, ID),
    allowed: () => p.consent,
    pageView: () => p.gtag("event", "page_view", { page_location: "https://marketlube.in/blog/ai-in-crm" }),
  });
  p.gtag = guardedGtag((args) => p.hits.push(args), p.guard);
  p.gtag("config", ID, { anonymize_ip: true });
  /** gtag.js's own hit (user_engagement, scroll…): it never passes through gtag(), only the cookie shows it */
  p.gtagJsHit = () => {
    p.cookie = `_ga=GA1.1.1234567890.${sec(T0)}; ${sessionCookieName(ID)}=GS2.1.s${sec(T0)}$o1$g1$t${sec(p.now)}$j0$l0$h0`;
  };
  p.names = () => p.hits.map((a) => (a[0] === "event" ? a[1] : a[0]));
  return p;
}

test("the session cookie: GS1 and GS2 give gtag.js's last hit; other cookies and junk give nothing", () => {
  const t = 1759900123;
  assert.equal(sessionCookieName(ID), "_ga_AB12CD34EF");
  assert.equal(lastHitFromCookies(`_ga_AB12CD34EF=GS1.1.1759900000.3.1.${t}.60.0.0`, ID), t * 1000);
  assert.equal(lastHitFromCookies(`_ga=GA1.1.99.1759000000; _ga_AB12CD34EF=GS2.1.s1759900000$o3$g1$t${t}$j60$l0$h0; ml=1`, ID), t * 1000);
  assert.equal(lastHitFromCookies(`_ga_OTHER123=GS2.1.s1759900000$o3$g1$t${t}$j60$l0$h0`, ID), undefined);
  assert.equal(lastHitFromCookies(`_ga=GA1.1.99.${t}`, ID), undefined);
  assert.equal(lastHitFromCookies("", ID), undefined);
  assert.equal(lastHitFromCookies("_ga_AB12CD34EF=GS9.1.whatever", ID), undefined);
  assert.equal(lastHitFromCookies("_ga_AB12CD34EF=GS2.1.s1759900000$o3$g1$tsoon", ID), undefined);
  assert.equal(lastHitFromCookies("_ga_AB12CD34EF=GS1.1.1759900000.3", ID), undefined);
});

test("GA4 starting (at load, or mid-page on Accept): config sends the page_view, the guard sends nothing extra", () => {
  const p = page();
  assert.deepEqual(p.names(), ["config"]);
  const config = p.hits[0];
  assert.equal(Object.prototype.toString.call(config), "[object Arguments]", "gtag.js reads only the real arguments object");
  assert.notEqual(config[2]?.send_page_view, false, "config keeps its page_view for the page in view");
  p.now += 5 * MIN;
  assert.equal(p.guard.check(), false);
  p.gtag("event", "whatsapp_click", { link_location: "header" });
  assert.deepEqual(p.names(), ["config", "whatsapp_click"]);
});

test("after 30 minutes without a hit, our next event goes out behind a page_view", () => {
  const p = page();
  p.now += 29 * MIN;
  p.gtag("event", "call_click", {});
  p.now += SESSION_TIMEOUT_MS; // 30 minutes after the last hit
  p.gtag("event", "whatsapp_click", { link_location: "footer" });
  assert.deepEqual(p.names(), ["config", "call_click", "page_view", "whatsapp_click"]);
  for (const a of p.hits) assert.equal(Object.prototype.toString.call(a), "[object Arguments]");
  p.now += MIN;
  p.gtag("event", "film_open", {});
  assert.deepEqual(p.names().slice(-1), ["film_open"], "one page_view per session");
});

test("a tab left open: the guard counts gtag.js's own hits from its cookie, then opens the next session itself", () => {
  const p = page();
  p.now += 20 * MIN;
  p.gtagJsHit(); // user_engagement as the tab was hidden
  p.now += 25 * MIN; // back after 25 minutes: 45 since our last hit, 25 since gtag.js's
  assert.equal(p.guard.check(), false, "the session is still open");
  p.now += 6 * MIN; // 31 minutes since gtag.js's hit
  assert.equal(p.guard.check(), true);
  assert.deepEqual(p.names(), ["config", "page_view"]);
  assert.equal(p.hits[1][2].page_location, "https://marketlube.in/blog/ai-in-crm");
  assert.equal(p.guard.check(), false);
});

test("never without consent: a withdrawn choice sends no page_view, however long the gap", () => {
  const p = page();
  p.consent = false;
  p.now += 3 * SESSION_TIMEOUT_MS;
  assert.equal(p.guard.check(), false);
  assert.deepEqual(p.names(), ["config"]);
  p.consent = true;
  assert.equal(p.guard.check(), true);
  assert.deepEqual(p.names(), ["config", "page_view"]);
});

test("the page_view the guard sends doesn't loop back through it", () => {
  const p = page();
  p.now += 40 * MIN;
  p.gtag("event", "page_view", { page_location: "https://marketlube.in/work" }); // e.g. sent by hand
  p.gtag("event", "share", {});
  assert.deepEqual(p.names(), ["config", "page_view", "share"]);
});

test("the edges before gtag.js's own hits: shown or hidden, a back/forward restore, a press, a key, a scroll", () => {
  const win = new EventTarget();
  let n = 0;
  const stop = watchSessionEdges(win, () => n++);
  for (const type of ["visibilitychange", "pointerdown", "keydown", "scroll"]) win.dispatchEvent(new Event(type));
  assert.equal(n, 4);
  const show = (persisted) => Object.assign(new Event("pageshow"), { persisted });
  win.dispatchEvent(show(false)); // a normal load: GA4's config covers it
  assert.equal(n, 4);
  win.dispatchEvent(show(true)); // restored from the back/forward cache
  assert.equal(n, 5);
  stop();
  for (const type of ["visibilitychange", "pointerdown", "keydown", "scroll"]) win.dispatchEvent(new Event(type));
  win.dispatchEvent(show(true));
  assert.equal(n, 5);
});
