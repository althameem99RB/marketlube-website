/**
 * Consent state shared by <ConsentBanner> and <AnalyticsClient> (both client
 * components). Stored per browser in localStorage "ml-consent"; every
 * storage access is wrapped, because private windows and blocked site data
 * throw. No storage → no decision → the banner asks again, nothing loads.
 */
export type Consent = "granted" | "denied";

export const CONSENT_KEY = "ml-consent";
/** window event: the visitor made (or changed) a choice — detail: Consent */
export const CONSENT_EVENT = "ml:consent";
/** window event: something asked to show the banner again */
export const CONSENT_OPEN_EVENT = "ml:consent-open";

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: Consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // storage blocked: the choice holds for this page view only
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: value }));
}

export function openConsent() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
