/**
 * Measurement (SEO-BUILD-BRIEF A7, SEO-PRACTICES §9): GA4 + Microsoft
 * Clarity behind a consent banner, lead events and first-touch attribution.
 *
 * Server component. Renders NOTHING unless this is the live site
 * (IS_LIVE, src/lib/env.ts), so review and preview traffic never reaches
 * GA4 or Clarity. On the live site:
 *   - <AnalyticsClient> always runs: it records the session's first touch
 *     (UTM tags, click IDs, external referrer, landing page) in
 *     sessionStorage "ml-attrib" for the contact form's lead register, and
 *     forwards click / lead events to the tags once they exist.
 *   - the tags and the banner exist only when their IDs are configured:
 *     NEXT_PUBLIC_GA4_ID (G-XXXXXXX) and/or NEXT_PUBLIC_CLARITY_ID. Until the
 *     founder sets them, nothing loads and nobody is asked for consent.
 *   - no tag script loads before the visitor accepts (Consent Mode v2,
 *     basic mode), so a visitor who declines pays no JavaScript for it.
 *   - and only on the canonical host: after cutover the review alias
 *     (marketlube-redesign.vercel.app) serves the same live build, and
 *     review visits must not count as traffic. Static pages can't know the
 *     host at build time, so the client checks window.location.hostname.
 * The privacy policy (/privacy-policy#cookies) states the legal basis.
 */
import { CANONICAL_HOST, IS_LIVE } from "@/lib/env";
import { AnalyticsClient } from "./AnalyticsClient";
import { ConsentBanner } from "./ConsentBanner";

/** GA4 measurement IDs look like G-XXXXXXXXXX; Clarity project IDs are short alphanumerics */
const clean = (v: string | undefined, re: RegExp) => (v && re.test(v.trim()) ? v.trim() : undefined);

export function Analytics() {
  if (!IS_LIVE) return null;
  const ga4Id = clean(process.env.NEXT_PUBLIC_GA4_ID, /^G-[A-Z0-9]{4,20}$/i);
  const clarityId = clean(process.env.NEXT_PUBLIC_CLARITY_ID, /^[a-z0-9]{6,20}$/i);
  const tools = [ga4Id && "Google Analytics", clarityId && "Microsoft Clarity"].filter((t): t is string => Boolean(t));
  return (
    <>
      <AnalyticsClient host={CANONICAL_HOST} ga4Id={ga4Id} clarityId={clarityId} />
      {tools.length > 0 && <ConsentBanner host={CANONICAL_HOST} tools={tools} />}
    </>
  );
}
