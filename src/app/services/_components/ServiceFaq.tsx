/**
 * FAQ (native <details> + FAQPage JSON-LD via <FAQ>) with a sticky left
 * rail: the heading, a way to ask directly, and 2–3 services usually bought
 * alongside this one as plain hairline rows — a small real-work thumbnail,
 * the name with its arrow and the one-liner (service ↔ service links,
 * seo-architecture §6). Nothing truncated. On phones the pairs fold behind
 * one "Pairs well with" row (Disclosure openFrom="sm": the links stay in the
 * HTML, and from sm the list shows as before; push 25 final pass). A page
 * that passes `phoneFoldAfter` folds its questions after that many behind one
 * "More questions" row on phones, the same way (FAQ; the SaaS explainer page,
 * after the sixth: push 24b verify round 2).
 */
import type { CSSProperties } from "react";
import Link from "@/components/ui/IntentLink";
import type { Service } from "@/content/types";
import { FAQ } from "@/components/ui/FAQ";
import { Disclosure } from "@/components/ui/Disclosure";
import { relatedServices } from "./service-meta";
import { lookFor, toneVars } from "./looks";
import { PicFill } from "./pic";

export function ServiceFaq({ service, phoneFoldAfter }: { service: Service; phoneFoldAfter?: number }) {
  const related = relatedServices(service);
  const faqs = service.faqs;
  if (!faqs.length && !related.length) return null;

  return (
    <section aria-labelledby="faq-title" className="container-x section-y">
      <div className="grid gap-6 sm:gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <h2 id="faq-title" className="text-display-l text-fg">
              Questions, <span className="text-fg-3">answered.</span>
            </h2>
            <p data-lint-template="" className="mt-3 max-w-[40ch] text-lead text-fg-2 sm:mt-5">
              Something else on your mind?{" "}
              <Link
                href="/contact"
                className="text-fg underline decoration-line-3 underline-offset-4 transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300"
              >
                Ask us directly
              </Link>{" "}
              on WhatsApp, by email or over a call.
            </p>

            {related.length > 0 && (
              <nav aria-label="Related services" data-lint-template="" className="mt-5 sm:mt-12">
                {/* phones: one "Pairs well with" row that opens the list (MOBILE-DESIGN-PLAN §3.3, the service
                    template's FAQ ≤ 1.2 screens; push 25 final pass: the software page within 10.5 at 390); from
                    sm the fold is always open and its row hidden, so the heading and rows show as before */}
                <Disclosure
                  summary={
                    <>
                      Pairs well with <span className="tnum ml-1 font-normal text-fg-3">{related.length}</span>
                    </>
                  }
                  openFrom="sm"
                  className="border-b-0"
                  summaryClassName="border-y border-line supports-[selector(::details-content)]:sm:hidden"
                  contentClassName="pb-0"
                >
                  <h3 className="text-[0.9375rem] text-fg-3 max-sm:sr-only">Pairs well with</h3>
                  <ul className="mt-2 border-b border-line max-sm:mt-0 max-sm:[&>li:first-child]:border-t-0 sm:mt-3">
                    {related.map((r) => {
                      const look = lookFor(r);
                      return (
                        <li key={r.slug} className="border-t border-line" style={toneVars(look.tone) as CSSProperties}>
                          <Link
                            href={`/services/${r.slug}`}
                            className="group/rel flex min-h-11 items-center gap-4 py-3.5 max-sm:py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                          >
                            <span className="relative size-14 shrink-0 overflow-hidden rounded-[6px] bg-surface-1 max-sm:size-12">
                              <span className="absolute inset-0 transition-transform duration-hover-move ease-hover group-hover/rel:scale-[1.06]">
                                <PicFill pic={look.cover} look={look} sizes="56px" decorative />
                              </span>
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-[1.0625rem] font-medium text-fg transition-colors duration-hover ease-hover group-hover/rel:text-[var(--ac)]">
                                {r.name}
                                {" "}
                                <span
                                  aria-hidden
                                  className="inline-block transition-transform duration-hover-move ease-hover group-hover/rel:translate-x-1"
                                >
                                  →
                                </span>
                              </span>
                              <span className="mt-0.5 block text-[0.875rem] leading-snug text-fg-3">{r.short}</span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </Disclosure>
              </nav>
            )}
          </div>
        </div>
        {faqs.length > 0 && (
          <div className="min-w-0 lg:col-span-7">
            <FAQ items={faqs} phoneFoldAfter={phoneFoldAfter} />
          </div>
        )}
      </div>
    </section>
  );
}
