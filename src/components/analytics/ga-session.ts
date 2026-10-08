/**
 * GA4 sessions that always start with a page_view (Cowork check-up 2, 8 Oct
 * 2026: GA4 showed 4 of 50 sessions with landing page "(not set)" and one
 * blank). GA4 reports a session's landing page from its page_view; a session
 * that begins with any other hit has none. Two moments start a session:
 *
 *  1. GA4 starting on a page, at load for a returning visitor who said yes,
 *     or mid-page when the visitor presses Accept: the gtag("config") call in
 *     AnalyticsClient sends the page_view for the page in view, as the first
 *     hit. Nothing here runs before consent: the guard and its listeners are
 *     set up by loadGa4, which only runs after "granted".
 *  2. The next hit after 30 minutes without one (GA4's session timeout, the
 *     property default; change SESSION_TIMEOUT_MS with it). The site is one
 *     document from the first page to the last (client-side navigation), so
 *     a tab left open, or restored from the back/forward cache, comes back to
 *     a running gtag.js, whose next hit (a scroll, an outbound click,
 *     user_engagement when the tab is hidden, or one of our own events)
 *     would open the new session without a page_view. So, while consent
 *     holds, the guard sends the page_view first: before each of our events
 *     (the gtag() wrapper) and on the moments that come before gtag.js's own
 *     hits (the tab shown or hidden, a back/forward restore, a pointer press,
 *     a key, a scroll).
 *
 * When was the last hit? The later of the last hit this page sent through
 * gtag() (config, page_view, events) and the one gtag.js wrote into its
 * session cookie _ga_<ID> (it updates the cookie on every hit, its automatic
 * ones too): "GS1.1.<session>.<count>.<engaged>.<last hit>.…" or, since
 * 2025, "GS2.1.s<session>$o<count>$g<engaged>$t<last hit>$…" (seconds). An
 * unreadable cookie falls back to this page's own record, which at worst
 * adds a page_view to a session that was still open, never one before
 * consent.
 *
 * Pure apart from the listeners in watchSessionEdges (no React, no DOM
 * globals at import), so scripts/ga-session.test.mjs runs it in Node.
 */

/** GA4's session timeout (Admin → Data streams → web stream → Configure tag settings → Adjust session timeout; default 30 minutes) */
export const SESSION_TIMEOUT_MS = 30 * 60_000;

/** gtag.js's session cookie for a measurement ID: _ga_<ID without "G-"> */
export const sessionCookieName = (ga4Id: string) => `_ga_${ga4Id.replace(/^G-/i, "")}`;

/** The time (ms since the epoch) of gtag.js's last hit for this stream, from document.cookie; undefined when absent or unreadable */
export function lastHitFromCookies(cookies: string, ga4Id: string): number | undefined {
  const name = sessionCookieName(ga4Id);
  for (const part of cookies.split(";")) {
    const eq = part.indexOf("=");
    if (eq < 0 || part.slice(0, eq).trim() !== name) continue;
    const fields = part.slice(eq + 1).trim().split(".");
    let seconds: string | undefined;
    if (fields[0] === "GS1") seconds = fields[5];
    else if (fields[0] === "GS2") seconds = fields.slice(2).join(".").split("$").find((f) => /^t\d+$/.test(f))?.slice(1);
    // a Unix time in seconds (9 or 10 digits)
    return seconds && /^\d{9,10}$/.test(seconds) ? Number(seconds) * 1000 : undefined;
  }
  return undefined;
}

export interface SessionGuard {
  /** A hit just went out (a page_view or an event): the session runs from now */
  sent(): void;
  /** Before something that makes GA4 send a hit: if the session has ended, open the next with a page_view. True when it sent one */
  check(): boolean;
}

export function sessionGuard(opts: {
  /** the clock (Date.now) */
  now: () => number;
  /** gtag.js's last hit, from its cookie (lastHitFromCookies) */
  lastHit: () => number | undefined;
  /** whether consent holds right now: never a hit without it */
  allowed: () => boolean;
  /** send a page_view for the page in view */
  pageView: () => void;
  timeout?: number;
}): SessionGuard {
  const timeout = opts.timeout ?? SESSION_TIMEOUT_MS;
  // created by loadGa4 next to the config call, whose page_view is the first hit
  let last = opts.now();
  return {
    sent() {
      last = opts.now();
    },
    check() {
      const now = opts.now();
      if (now - last < timeout) return false;
      // gtag.js may have sent hits of its own since (user_engagement, scroll): the session is still open
      const hit = opts.lastHit();
      if (hit !== undefined && hit > last) last = hit;
      if (now - last < timeout || !opts.allowed()) return false;
      last = now;
      opts.pageView();
      return true;
    },
  };
}

type Gtag = (...args: unknown[]) => void;

/**
 * The gtag() function: pushes its real `arguments` object (gtag.js ignores
 * plain arrays) and tells the guard about every event, so one of our events
 * never opens a session without a page_view.
 */
export function guardedGtag(push: (args: IArguments) => void, guard: SessionGuard): Gtag {
  return function gtag() {
    // eslint-disable-next-line prefer-rest-params
    const args = arguments;
    if (args[0] === "event") {
      if (args[1] !== "page_view") guard.check();
      guard.sent();
    }
    push(args);
  };
}

/**
 * The moments that come before gtag.js's own hits: the tab shown or hidden
 * (user_engagement goes when it hides), a back/forward cache restore, and the
 * first press, key or scroll after a long idle. Capture listeners on window,
 * added before gtag.js loads, so they run ahead of its own. Returns a cleanup.
 */
export function watchSessionEdges(win: EventTarget, check: () => void): () => void {
  const opts = { capture: true, passive: true };
  const onShow = (e: Event) => {
    if ((e as Event & { persisted?: boolean }).persisted) check();
  };
  const types = ["visibilitychange", "pointerdown", "keydown", "scroll"];
  for (const t of types) win.addEventListener(t, check, opts);
  win.addEventListener("pageshow", onShow, opts);
  return () => {
    for (const t of types) win.removeEventListener(t, check, opts);
    win.removeEventListener("pageshow", onShow, opts);
  };
}
