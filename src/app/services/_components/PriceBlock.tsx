/**
 * #pricing: a service's published "from" price (release 16: the SaaS
 * explainer videos' three-video pack, founder, 4 Oct 2026, the first fixed
 * pack price on a service page). One flat block in the service's tone with ink type, the
 * price as real HTML text (no image, no glass, no glow, no "was" price), the
 * dirham figure as one sentence (never a heading: KEYWORDS rule 0.4), and
 * the honest scope line: what the founder hasn't fixed (length, formats,
 * rounds of changes, delivery dates, tax) is agreed in the client's brief,
 * in writing, before work starts, never printed as a term here.
 *
 * Every figure comes from Service.pricing through src/lib/price.ts, the same
 * numbers as the hero's price line, the capsule, the FAQs, llms.txt and the
 * JSON-LD Offers. WhatsApp first (the site's contact habit), with a
 * prefilled pack message; the brief form as the second way in. Links carry
 * data-track-location="pricing" (GA4 whatsapp_click link_location).
 *
 * Phones (< 640): the two paragraphs fold behind one "What the pack covers"
 * row (push 24b verify round 1); from sm the block reads as before.
 */
import type { CSSProperties } from "react";
import Link from "@/components/ui/IntentLink";
import type { Service, ServicePricing } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Disclosure } from "@/components/ui/Disclosure";
import { SocialIcon } from "@/components/ui/Icon";
import { aed, countWord, inr } from "@/lib/price";
import { inSentence } from "@/lib/lower";
import { whatsappHref } from "@/lib/whatsapp";
import { TONES, type Look } from "./looks";

/** "the three-video pack for SaaS explainer videos": the WhatsApp topic, shared with the hero */
export function packTopic(service: Service, pricing: ServicePricing): string {
  return `${pricing.name.charAt(0).toLowerCase()}${pricing.name.slice(1)} for ${inSentence(service.name)}`;
}

export function PriceBlock({ service, pricing, look }: { service: Service; pricing: ServicePricing; look: Look }) {
  const tone = TONES[look.tone];
  const units = countWord(pricing.units);
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      data-track-location="pricing"
      className="container-x section-y-tight"
    >
      <div
        className="grid gap-8 rounded-[12px] p-6 sm:p-8 md:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12"
        style={{ background: tone.c, color: tone.ink } as CSSProperties}
      >
        <div className="min-w-0 lg:col-span-7">
          <p className="text-[0.875rem] font-medium opacity-75">{pricing.name}</p>
          <h2 id="pricing-title" className="mt-3 max-w-[20ch] text-balance text-h2">
            What do {units} {inSentence(service.name)} cost?
          </h2>
          {/* Phones: what the pack covers folds behind one row under the question (MOBILE-DESIGN-PLAN §3.3, a
              service page within 10.5 screens at 390; push 24b verify round 1, when 24b-1's question heading took
              this page from 10.83 to 10.91). The hero's price line and the closing band still say that lengths,
              formats and dates are agreed in the brief. Fold, never delete: both paragraphs stay in the HTML, and
              from sm the fold is always open with its row hidden (Disclosure openFrom="sm"), so tablets and
              desktops show the block as before. */}
          <Disclosure
            variant="more"
            summary="What the pack covers"
            openFrom="sm"
            className="mt-2 sm:mt-0"
            summaryClassName="text-current decoration-current/40 supports-[selector(::details-content)]:sm:hidden"
            contentClassName="sm:pt-0"
          >
            {/* one string: multi-line JSX text after an {expression} loses its leading space in this build
                ("Threeshort motion videos", caught on the r16 build, as "searchfrom Kerala" was on 2 Oct) */}
            <p className="mt-4 max-w-[52ch] text-pretty text-[1.0625rem] leading-relaxed opacity-90 max-sm:mt-0">
              {`${cap(units)} short motion videos made from your product’s own screens, like the ten above, for ads, your website, sales decks and WhatsApp.`}
            </p>
            <p className="mt-5 max-w-[56ch] text-pretty text-[0.9375rem] leading-relaxed opacity-80">
              Each video&rsquo;s length, format, voice-over and rounds of changes, the delivery date and the tax are
              agreed in your brief, in writing, before we start.
            </p>
          </Disclosure>
        </div>
        <div className="flex min-w-0 flex-col justify-between gap-8 lg:col-span-5">
          <div>
            <p className="text-[clamp(3rem,2.2rem+3.4vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
              <span className="text-[0.45em] font-medium tracking-[-0.02em]">From </span>
              {inr(pricing.from.inr)}
            </p>
            <p className="mt-3 text-[1.0625rem] font-medium">
              for {units} {pricing.unitName}
            </p>
            <p className="mt-4 text-[0.9375rem] leading-snug opacity-85">
              In the UAE and GCC: from {aed(pricing.from.aed)}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={whatsappHref(packTopic(service, pricing))} variant="ink" size="lg">
              <span className="flex items-center gap-2">
                <SocialIcon name="whatsapp" className="size-4" /> Book the pack on WhatsApp
              </span>
            </Button>
            <Link
              href="/contact?need=brand"
              className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold underline underline-offset-[5px]"
            >
              Send a brief instead
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
