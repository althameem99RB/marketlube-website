/**
 * Calicut and Malabar proof (SpiderWorks plan 24b-7 and 24b-8, D53a): on the
 * video and social pillars, a buyer-question H2, a lead, and one row per
 * local client: the client's name linking its case study, its place as the
 * case study prints it (after a middle dot), and one line in the case study's own words and
 * labels (CONSENT-REGISTER §1). A row whose case study isn't published (or
 * may not be linked) drops out by itself. No VideoObject: the section says
 * how each case study shows the work, never that the films play here.
 *
 * Phones (MOBILE-DESIGN-PLAN §3.3: a service page within 10.5 screens at
 * 390): the rows fold behind one "Seven Calicut and Malabar clients" row
 * (native <details>: every word stays in the HTML), and from md the list is
 * always open with that row hidden, as the service pages' "More proof" fold.
 */
import Link from "@/components/ui/IntentLink";
import type { Service } from "@/content/types";
import { getCaseStudy } from "@/content/case-studies";
import { isCaseStudyLinkable } from "@/components/case-studies/linkable";
import { Disclosure } from "@/components/ui/Disclosure";
import { numberWord } from "@/components/home/format";
import { caseStudyIndexable } from "@/lib/gates";

const NAME =
  "inline-flex min-h-11 items-center text-[1.0625rem] font-semibold text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300 md:min-h-0";

export function LocalProof({ service }: { service: Service }) {
  const local = service.localProof;
  if (!local) return null;
  const rows = local.items.flatMap((it) => {
    const cs = getCaseStudy(it.caseStudy);
    return cs && caseStudyIndexable(cs) && isCaseStudyLinkable(cs.slug) ? [{ ...it, name: cs.name }] : [];
  });
  if (!rows.length) return null;
  const count = numberWord(rows.length) || String(rows.length);

  return (
    <section aria-labelledby="local-proof-title" className="container-x section-y-tight">
      <div className="grid gap-6 md:gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <h2 id="local-proof-title" className="max-w-[24ch] text-pretty text-h2 text-fg">
            {local.h2}
          </h2>
          <p className="mt-4 max-w-[52ch] text-pretty text-lead text-fg-2">{local.lead}</p>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <Disclosure
            summary={
              <>
                {count} Calicut and Malabar clients
              </>
            }
            openFrom="md"
            className="border-b-0"
            summaryClassName="border-y border-line supports-[selector(::details-content)]:md:hidden"
            contentClassName="pb-0"
          >
            <ul className="border-b border-line">
              {rows.map((r) => (
                <li key={r.caseStudy} className="border-t border-line py-3 first:max-md:border-t-0 md:py-5">
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <Link href={`/case-studies/${r.caseStudy}`} className={NAME}>
                      {r.name}
                    </Link>
                    {/* a middle dot, not brackets: places such as "Kozhikode (Calicut)" carry their own */}
                    <span className="text-[0.9375rem] text-fg-3">· {r.place}</span>
                  </p>
                  <p className="mt-1 max-w-[62ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2">{r.line}</p>
                </li>
              ))}
            </ul>
          </Disclosure>
        </div>
      </div>
    </section>
  );
}
