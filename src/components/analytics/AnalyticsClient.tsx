"use client";

/**
 * Analytics runtime (live site only — mounted by <Analytics>, which checks
 * IS_LIVE on the server; this file must never import @/lib/env).
 *
 *  1. First touch: on the first page view of a browser session, store
 *     { utm_*, gclid, fbclid, referrer (external only), landing } in
 *     sessionStorage "ml-attrib". The contact form sends it with a brief
 *     (lead register: source, UTM, referrer, market). Not a cookie; never
 *     sent anywhere else.
 *  2. Tags, only after consent ("granted" in localStorage "ml-consent"):
 *     gtag.js with Consent Mode v2 (analytics granted; ad_storage,
 *     ad_user_data, ad_personalization denied) and Microsoft Clarity with
 *     its consent signal. Nothing is injected before that. Withdrawing
 *     (Decline via "Cookie settings") disables GA4, tells both tags, deletes
 *     their cookies and reloads once, so no tag runs from then on.
 *     Every GA4 session starts with a page_view, so no landing page reads
 *     "(not set)": the config call's own when GA4 starts (at load, or the
 *     moment the visitor accepts mid-page), then, after 30 minutes without a
 *     hit, one sent by the session guard before any other hit (ga-session.ts).
 *  3. Events (sent only while consent is "granted" and a tag is loaded): one
 *     delegated click listener for our WhatsApp number (wa.me/<digits>) →
 *     whatsapp_click, share-to-WhatsApp (wa.me/?text=) → share, tel: →
 *     call_click, mailto: → email_click, each with link_location (a link
 *     marked data-track-skip is not counted); window "ml:whatsapp" (fired by
 *     the contact form when Send hands the brief to WhatsApp, the form's
 *     WhatsApp mode) → whatsapp_click { link_location: "contact-form" }: intent,
 *     not a lead, because nobody has pressed send yet. It counts once per
 *     handoff: the submit button is no link, so the click listener never sees
 *     it, and the handoff tile's "Open WhatsApp" link is data-track-skip.
 *     Window "ml:lead" (fired by the contact form when the server accepted
 *     the brief, the form's email mode) → generate_lead
 *     { market, services, budget } and a Clarity "lead" event (since the 30 Sep
 *     2026 contact redesign: market is guessed from the phone code or email
 *     ending, services are the need picks grow / brand / build / not-sure,
 *     budget is "not-given"). Clicks are proxies: a lead is a submitted
 *     form, a WhatsApp conversation or a call (SEO-PRACTICES §9).
 *     Window "ml:film" (fired by the film viewer, FilmViewerHost, for every
 *     film it shows) → film_open { film_id, film_set, method: click | link |
 *     next | previous | swipe | key, page_path }: "link" is a shared
 *     ?film= link opening its film.
 *     Window "ml:consult" (fired by the consultation form when it hands a
 *     request to WhatsApp, beside its ml:whatsapp "consult-form"; never for
 *     a filled honeypot) → consult_request { consult_with, topic_count,
 *     topics, business_age, team_size, crm, crm_tools, session, client,
 *     page_path } and a Clarity "consult" event. The choices ticked only,
 *     never the name, brand, website, the other tool's name or the note
 *     (src/components/consult/consult.ts consultEvent; known keys only,
 *     each value cut to 100 characters). Intent, like whatsapp_click:
 *     nobody has pressed send yet.
 *  4. window.mlConsent.open() — and any [data-consent-open] element — shows
 *     the banner again so a visitor can change their mind.
 * All of it runs only on the canonical host (`host`, from the server).
 */
import { useEffect } from "react";
import { CONSENT_EVENT, openConsent, readConsent, type Consent } from "./consent";
import { guardedGtag, lastHitFromCookies, sessionGuard, watchSessionEdges } from "./ga-session";

type Gtag = (...args: unknown[]) => void;
type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    clarity?: ClarityFn;
    mlConsent?: { open: () => void; get: () => Consent | null };
  }
}

/** Same key the contact form reads (src/app/contact/_components/lead.ts) */
const ATTRIB_KEY = "ml-attrib";
const ATTRIB_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;
const MAX = 500;

function recordFirstTouch() {
  try {
    const store = window.sessionStorage;
    if (store.getItem(ATTRIB_KEY)) return;
    const url = new URL(window.location.href);
    const touch: Record<string, string> = {};
    for (const key of ATTRIB_PARAMS) {
      const v = url.searchParams.get(key);
      if (v) touch[key] = v.slice(0, MAX);
    }
    // External referrers only (internal navigation says nothing about the source)
    const ref = document.referrer;
    if (ref) {
      try {
        if (new URL(ref).host !== window.location.host) touch.referrer = ref.slice(0, MAX);
      } catch {
        // malformed referrer: skip it
      }
    }
    touch.landing = (url.pathname + url.search).slice(0, MAX);
    store.setItem(ATTRIB_KEY, JSON.stringify(touch));
  } catch {
    // storage blocked: the lead still goes, just without a source
  }
}

function injectScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadGa4(id: string) {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  // Every GA4 session opens with a page_view (ga-session.ts): config's, below, for the page in view;
  // after 30 minutes without a hit, the guard's, before anything else goes out. Consent only.
  const guard = sessionGuard({
    now: () => Date.now(),
    lastHit: () => lastHitFromCookies(document.cookie, id),
    allowed: () => granted(),
    pageView: () => window.gtag?.("event", "page_view", { page_location: window.location.href, page_title: document.title }),
  });
  // gtag must push the real `arguments` object (gtag.js ignores plain arrays); our events pass the guard first
  window.gtag = guardedGtag((args) => window.dataLayer!.push(args), guard);
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  // send_page_view stays on: the page_view for the page in view, the session's first hit, whether the
  // visitor said yes on an earlier visit (this load) or just now, mid-page (Accept, onConsent → load)
  window.gtag("config", id, { anonymize_ip: true });
  injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
  // ahead of gtag.js's own listeners: a tab back after the timeout, or hidden (user_engagement), a restore, a tap
  watchSessionEdges(window, () => guard.check());
}

function loadClarity(id: string) {
  if (window.clarity) return;
  // The official snippet's queue: calls made before the tag loads are replayed
  const clarity: ClarityFn = function () {
    // eslint-disable-next-line prefer-rest-params
    (clarity.q = clarity.q || []).push(arguments);
  };
  window.clarity = clarity;
  injectScript(`https://www.clarity.ms/tag/${encodeURIComponent(id)}`);
  // Consent API v2: analytics yes, ads no
  clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
}

/** GA4's documented kill switch: gtag.js sends nothing for this ID while it is true */
const gaDisableKey = (id: string) => `ga-disable-${id}`;
const flags = () => window as unknown as Record<string, boolean | undefined>;

/** First-party cookies GA4 (_ga, _ga_<ID>, _gid, _gat) and Clarity (_clck, _clsk) set on this site */
function clearAnalyticsCookies() {
  const h = window.location.hostname;
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat|_clck|_clsk)/.test(name)) continue;
    // A cookie is removed only with the same domain attribute it was set with
    for (const d of ["", `;domain=${h}`, `;domain=.${h}`]) document.cookie = `${name}=;Max-Age=0;path=/${d}`;
  }
}

/**
 * Withdrawal (privacy policy: "withdrawing stops the analytics from then
 * on"). A consent update alone leaves gtag.js and Clarity running in this
 * document, and the site never reloads between pages, so: kill GA4's
 * sending, tell both tags, delete their cookies, then reload once if a tag
 * was loaded. The fresh document reads "denied" and never loads a tag.
 */
function revoke(ga4Id?: string) {
  const loaded = Boolean(window.gtag || window.clarity);
  if (loaded && ga4Id) flags()[gaDisableKey(ga4Id)] = true;
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  window.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
  clearAnalyticsCookies();
  if (loaded) window.location.reload();
}

/**
 * The choice made on this page view. Storage wins (a Decline in another tab
 * counts here too); this only matters when storage is blocked, where the
 * choice holds for the current page view (consent.ts).
 */
let pageChoice: Consent | null = null;
const granted = () => (readConsent() ?? pageChoice) === "granted";

/** Every sender checks consent first, not just whether a tag happens to exist */
function track(name: string, params: Record<string, string | number>) {
  if (!granted()) return;
  window.gtag?.("event", name, params);
}

/** The consult_request parameters the consultation form may send (consult.ts consultEvent): choices, never personal data */
const CONSULT_PARAMS = ["consult_with", "topic_count", "topics", "business_age", "team_size", "crm", "crm_tools", "session", "client"] as const;

/** A contact link to our own WhatsApp number (the lead-intent proxy), not a share link */
const WHATSAPP_CONTACT = [/^https:\/\/wa\.me\/\d/, /^https:\/\/api\.whatsapp\.com\/send\?phone=\d/];
/** Share-to-WhatsApp (wa.me/?text=…, e.g. the blog's share row): a share, never a lead */
const WHATSAPP_SHARE = /^https:\/\/wa\.me\/\?/;

/** Where on the page a contact link sits: data-track-location, else header / footer / section / main */
function linkLocation(a: Element): string {
  const tagged = a.closest("[data-track-location]")?.getAttribute("data-track-location");
  if (tagged) return tagged;
  if (a.closest("header")) return "header";
  if (a.closest("footer")) return "footer";
  const section = a.closest("section[id]")?.id;
  return section ? `section:${section}` : "main";
}

export function AnalyticsClient({ host, ga4Id, clarityId }: { host: string; ga4Id?: string; clarityId?: string }) {
  useEffect(() => {
    // Only the canonical host counts (the review alias may serve the same build)
    if (window.location.hostname !== host) return;
    recordFirstTouch();

    const load = () => {
      if (ga4Id) loadGa4(ga4Id);
      if (clarityId) loadClarity(clarityId);
    };
    if (readConsent() === "granted") load();

    const onConsent = (e: Event) => {
      const value = (e as CustomEvent<Consent>).detail;
      pageChoice = value;
      if (value === "granted") {
        if (ga4Id) flags()[gaDisableKey(ga4Id)] = false;
        if (window.gtag) window.gtag("consent", "update", { analytics_storage: "granted" });
        if (window.clarity) window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
        load();
      } else {
        revoke(ga4Id);
      }
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      if (target.closest("[data-consent-open]")) {
        e.preventDefault();
        openConsent();
        return;
      }
      const a = target.closest("a[href]");
      if (!a || a.hasAttribute("data-track-skip")) return;
      const href = a.getAttribute("href") ?? "";
      const where = { link_location: linkLocation(a), page_path: window.location.pathname };
      if (WHATSAPP_CONTACT.some((re) => re.test(href))) track("whatsapp_click", where);
      else if (WHATSAPP_SHARE.test(href))
        track("share", { method: "whatsapp", content_type: "article", item_id: window.location.pathname });
      else if (href.startsWith("tel:")) track("call_click", where);
      else if (href.startsWith("mailto:")) track("email_click", where);
    };

    const onLead = (e: Event) => {
      const d = ((e as CustomEvent).detail ?? {}) as { market?: unknown; services?: unknown; budget?: unknown };
      const list = Array.isArray(d.services) ? d.services.join(",") : String(d.services ?? "");
      track("generate_lead", {
        market: String(d.market ?? ""),
        services: list.slice(0, 100),
        budget: String(d.budget ?? ""),
      });
      if (granted()) window.clarity?.("event", "lead");
    };

    /** The film viewer showed a film (opened from a tile or a shared link, or moved to) */
    const onFilm = (e: Event) => {
      const d = ((e as CustomEvent).detail ?? {}) as { id?: unknown; set?: unknown; how?: unknown };
      track("film_open", {
        film_id: String(d.id ?? "").slice(0, 100),
        film_set: String(d.set ?? "").slice(0, 100),
        method: String(d.how ?? ""),
        page_path: window.location.pathname,
      });
    };

    /** The contact form handed a brief to WhatsApp (WhatsApp mode): intent, never generate_lead */
    const onHandoff = (e: Event) => {
      const d = ((e as CustomEvent).detail ?? {}) as { location?: unknown };
      const where = typeof d.location === "string" && d.location ? d.location.slice(0, 100) : "contact-form";
      track("whatsapp_click", { link_location: where, page_path: window.location.pathname });
    };

    /** The consultation form handed a request to WhatsApp: its choices, never personal data */
    const onConsult = (e: Event) => {
      const d = ((e as CustomEvent).detail ?? {}) as Record<string, unknown>;
      const params: Record<string, string | number> = {};
      for (const key of CONSULT_PARAMS) {
        const v = d[key];
        if (typeof v === "number" && Number.isFinite(v)) params[key] = v;
        else if (typeof v === "string" && v) params[key] = v.slice(0, 100);
      }
      track("consult_request", { ...params, page_path: window.location.pathname });
      if (granted()) window.clarity?.("event", "consult");
    };

    window.mlConsent = { open: openConsent, get: readConsent };
    window.addEventListener(CONSENT_EVENT, onConsent);
    window.addEventListener("ml:lead", onLead);
    window.addEventListener("ml:whatsapp", onHandoff);
    window.addEventListener("ml:consult", onConsult);
    window.addEventListener("ml:film", onFilm);
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      window.removeEventListener(CONSENT_EVENT, onConsent);
      window.removeEventListener("ml:lead", onLead);
      window.removeEventListener("ml:whatsapp", onHandoff);
      window.removeEventListener("ml:consult", onConsult);
      window.removeEventListener("ml:film", onFilm);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, [host, ga4Id, clarityId]);

  return null;
}
