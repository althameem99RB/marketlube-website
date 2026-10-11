/**
 * What we delivered (a plain editorial list, no cards), then the credits:
 * services used → /services/<slug> (and, beside them, the city-service page
 * the study is a counted proof of while that page is indexable: "Web design
 * in Calicut" on Clarix, Luxart Builders, Hiline Developers and Skymark
 * Education, SpiderWorks plan 24b-4; it leaves by itself if the gate drops
 * below 3), industry → /industries/<slug> (and,
 * under it, the buyer page the study is tagged for while that page is
 * indexable: "Study abroad and admission consultancies" on Skymark and
 * Clarix, push 23), markets → location pages, the live site, a related
 * study when there is one (Clarix → its brand identity study), the post that
 * uses the study as proof ("Read next", SpiderWorks plan 24b-11) — and the
 * next story, image-led. A market page held out of Google (Riyadh, Qatar
 * today) shows as plain text, never a link, until it passes its gate
 * (SpiderWorks plan 24b-2, D53k).
 *
 * Phones (< 768): each feature group folds into a 56 px row (native
 * <details>, still in the HTML, open from md up), and so do the credits,
 * behind one "Credits" row (push 24b verify round 1: "Read next" and the
 * Calicut credit took VONA and Skymark over the 11-screen budget at 390);
 * inside, every credit link is a ≥ 44 px row (services and markets two to
 * a row, separators hidden).
 * md up: the editorial list and inline credits, unchanged.
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";
import { getService } from "@/content/services";
import { cityPages } from "@/content/city-pages";
import type { Market } from "@/content/types";
import { Disclosure } from "@/components/ui/Disclosure";
import { cn } from "@/lib/cn";
import { isHeldPost } from "@/lib/blog";
import { cityPageIndexable, cityPageProof, industryIndexable, segmentIndexable } from "@/lib/gates";
import { locationPathLinkable } from "@/lib/held-links";
import { getSegment, segmentPath } from "@/content/industries/segments";
import { InView } from "./InView";
import s from "./case.module.css";

const MARKETS: Record<Market, { label: string; href?: string }> = {
  kerala: { label: "Kerala", href: "/digital-marketing-agency-kerala" },
  india: { label: "India" },
  uae: { label: "UAE", href: "/digital-marketing-agency-dubai" },
  ksa: { label: "Saudi Arabia", href: "/digital-marketing-agency-riyadh" },
  qatar: { label: "Qatar", href: "/digital-marketing-agency-qatar" },
  oman: { label: "Oman", href: "/digital-marketing-agency-gcc" },
  bahrain: { label: "Bahrain", href: "/digital-marketing-agency-gcc" },
  kuwait: { label: "Kuwait", href: "/digital-marketing-agency-gcc" },
};

const i = (n: number) => ({ "--i": n }) as CSSProperties;
const LINK =
  "underline decoration-white/25 underline-offset-[0.25em] transition-colors duration-150 hover:text-fg hover:decoration-white";
/**
 * Phones: a credit link (or plain value) is a 44 px row. Touch tablets (md
 * up, coarse pointer): the same links stay inline but get a 44 px box.
 */
const ROW =
  "max-md:flex max-md:min-h-11 max-md:min-w-11 max-md:items-center md:pointer-coarse:inline-flex md:pointer-coarse:min-h-11 md:pointer-coarse:min-w-11 md:pointer-coarse:items-center";

/** "A, B and C" on md up; on phones each item is its own row (separators hidden, still in the HTML) */
function joinNodes(nodes: ReactNode[]) {
  return nodes.map((node, n) => (
    <span key={n} className="min-w-0">
      {n > 0 ? <span className="max-md:hidden">{n === nodes.length - 1 ? " and " : ", "}</span> : null}
      {node}
    </span>
  ));
}

export function CaseCredits({ cs, next }: { cs: CaseStudy; next: CaseStudy }) {
  const services = cs.services
    .map((slug) => ({ slug, name: getService(slug)?.name }))
    .filter((x): x is { slug: CaseStudy["services"][number]; name: string } => !!x.name);
  // the city-service pages this study is a counted proof of, linked beside the services while each is indexable (24b-4)
  const cityLinks = cityPages.filter((p) => cityPageIndexable(p) && cityPageProof(p).some((r) => r.caseStudy === cs.slug));
  // the buyer pages this study counts toward, linked under its industry while each is indexable (gates.ts)
  const buyers = cs.industry.slug
    ? (cs.segments ?? []).flatMap((slug) => {
        const seg = getSegment(cs.industry.slug!, slug);
        return seg && segmentIndexable(seg) ? [seg] : [];
      })
    : [];

  return (
    <section
      id="credits"
      aria-labelledby="credits-title"
      // phones: lays out and loads as it nears the screen on the first load (CvDefer); the placeholder is the
      // folded section's height at 390 (about 43rem with the delivered groups, 24rem without; 68rem before the fold)
      className="cv-defer container-wide section-y scroll-mt-[calc(var(--nav-h)+1rem)]"
      style={{ "--cv-h": cs.features ? "43rem" : "24rem" } as CSSProperties}
    >
      {cs.features ? (
        <InView className={cn(s.reveal, "grid gap-6 md:gap-10 lg:grid-cols-12 lg:gap-12")}>
          <h2 id="credits-title" className={cn(s.rise, "max-w-[12ch] text-balance text-h2 text-fg lg:col-span-4")}>
            {cs.features.title}
          </h2>
          <div className="grid border-t border-line md:grid-cols-3 md:gap-8 md:border-t-0 lg:col-span-8">
            {cs.features.groups.map((g, n) => (
              <Disclosure
                key={g.title}
                openFrom="md"
                headingAs="h3"
                className={cn(s.rise, "md:border-b-0")}
                summaryClassName="md:min-h-0 md:py-0 md:text-[0.9375rem] md:font-semibold md:tracking-normal"
                contentClassName="pb-3 md:pb-0"
                summary={
                  <>
                    {g.title}
                    <span className="tnum ml-2 font-normal text-fg-3 md:hidden">{g.items.length}</span>
                  </>
                }
              >
                <ul className="border-line md:mt-3 md:border-t">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="border-b border-line py-3 text-[0.9375rem] leading-snug text-fg-2 max-md:border-b-0 max-md:py-1.5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Disclosure>
            ))}
          </div>
        </InView>
      ) : (
        <h2 id="credits-title" className="sr-only">
          Credits
        </h2>
      )}

      <InView
        className={cn(
          s.reveal,
          "grid gap-8 md:gap-12 lg:grid-cols-12 lg:gap-12",
          // phones: the "Credits" row below draws its own hairlines
          cs.features && "mt-10 border-line md:mt-24 md:border-t md:pt-10",
        )}
      >
        {/* Phones: the credits fold behind one "Credits" row (MOBILE-DESIGN-PLAN §3.3, a case study within 11
            screens at 390; push 24b verify round 1, when "Read next" and the Calicut credit took VONA and Skymark
            over). Fold, never delete: every credit and link stays in the HTML, and from md the fold is always
            open with its row hidden (Disclosure openFrom="md"), so tablets and desktops show the credits as before. */}
        <Disclosure
          summary="Credits"
          openFrom="md"
          className={cn(s.rise, "min-w-0 border-b-0 lg:col-span-7")}
          summaryClassName="border-y border-line supports-[selector(::details-content)]:md:hidden"
          contentClassName="pb-0"
        >
          <dl className="grid grid-cols-2 content-start gap-x-4 sm:gap-x-8">
            <div className="col-span-2 border-b border-line py-3 md:py-4">
              <dt className="text-[0.8125rem] text-fg-3">Services on this project</dt>
              <dd className="mt-1.5 text-pretty text-[1.0625rem] leading-relaxed text-fg-2 max-md:mt-0.5 max-md:grid max-md:grid-cols-2 max-md:gap-x-4">
                {joinNodes([
                  ...services.map((sv) => (
                    <Link key={sv.slug} href={`/services/${sv.slug}`} className={cn(LINK, ROW)}>
                      {sv.name}
                    </Link>
                  )),
                  ...cityLinks.map((p) => (
                    <Link key={p.slug} href={`/${p.slug}`} className={cn(LINK, ROW)}>
                      {p.navLabel}
                    </Link>
                  )),
                ])}
              </dd>
            </div>
            <div className="min-w-0 border-b border-line py-3 md:py-4">
              <dt className="text-[0.8125rem] text-fg-3">Industry</dt>
              <dd className="mt-1.5 text-[1.0625rem] text-fg-2 max-md:mt-0.5">
                {/* the industry page only while it passes its gate (24b-2's rule; push 26 holds logistics this way) */}
                {cs.industry.slug && industryIndexable(cs.industry.slug) ? (
                  <Link href={`/industries/${cs.industry.slug}`} className={cn(LINK, ROW)}>
                    {cs.industry.label}
                  </Link>
                ) : (
                  <span className={ROW}>{cs.industry.label}</span>
                )}
                {buyers.map((seg) => (
                  <span key={seg.slug} className="mt-1 block text-[0.9375rem] max-md:mt-0">
                    <Link href={segmentPath(seg)} className={cn(LINK, ROW)}>
                      {seg.creditLabel}
                    </Link>
                  </span>
                ))}
              </dd>
            </div>
            <div className="min-w-0 border-b border-line py-3 md:py-4">
              <dt className="text-[0.8125rem] text-fg-3">Markets</dt>
              <dd className="mt-1.5 text-[1.0625rem] text-fg-2 max-md:mt-0.5 max-md:flex max-md:flex-wrap max-md:gap-x-4">
                {joinNodes(
                  cs.markets.map((m) => {
                    const mk = MARKETS[m];
                    return mk.href && locationPathLinkable(mk.href) ? (
                      <Link key={m} href={mk.href} className={cn(LINK, ROW)}>
                        {mk.label}
                      </Link>
                    ) : (
                      <span key={m} className={ROW}>
                        {mk.label}
                      </span>
                    );
                  }),
                )}
              </dd>
            </div>
            <div className="col-span-2 border-b border-line py-3 md:py-4">
              <dt className="text-[0.8125rem] text-fg-3">
                {cs.urlTitle ??
                  (cs.status === "Live" ? "Live at" : cs.status === "Delivered" ? "Client's site" : "Current site")}
              </dt>
              <dd className="mt-1.5 text-[1.0625rem] text-fg-2 max-md:mt-0.5">
                <a
                  href={cs.url}
                  target="_blank"
                  rel="noopener"
                  className={cn(LINK, "inline-flex items-center gap-1 max-md:min-h-11 pointer-coarse:min-h-11")}
                >
                  {cs.urlLabel}
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
                <span className="text-fg-3">
                  {" "}
                  · {cs.kind === "Product" ? `made by ${cs.org}` : `client: ${cs.org}`}
                </span>
              </dd>
            </div>
            {/* a related link to a blog post that is not public yet stays out until its day (isHeldPost) */}
            {cs.related && !isHeldPost(cs.related.href) ? (
              <div className="col-span-2 border-b border-line py-3 md:py-4">
                <dt className="text-pretty text-[0.8125rem] text-fg-3">{cs.related.text}</dt>
                <dd className="mt-1.5 text-[1.0625rem] text-fg-2 max-md:mt-0.5">
                  <Link
                    href={cs.related.href}
                    className={cn(LINK, "inline-flex items-center gap-1.5 max-md:min-h-11 pointer-coarse:min-h-11")}
                  >
                    {cs.related.label}
                    <ArrowRight aria-hidden className="size-4 shrink-0" />
                  </Link>
                </dd>
              </div>
            ) : null}
            {/* the post that uses this study as proof (24b-11); plain text until the post is public (isHeldPost) */}
            {cs.readNext ? (
              <div className="col-span-2 border-b border-line py-3 md:py-4">
                <dt className="text-[0.8125rem] text-fg-3">Read next</dt>
                <dd className="mt-1.5 text-[1.0625rem] text-fg-2 max-md:mt-0.5">
                  {isHeldPost(cs.readNext.href) ? (
                    <span className={ROW}>{cs.readNext.label}</span>
                  ) : (
                    <Link
                      href={cs.readNext.href}
                      className={cn(LINK, "inline-flex items-center gap-1.5 max-md:min-h-11 pointer-coarse:min-h-11")}
                    >
                      {cs.readNext.label}
                      <ArrowRight aria-hidden className="size-4 shrink-0" />
                    </Link>
                  )}
                </dd>
              </div>
            ) : null}
          </dl>
        </Disclosure>

        <Link
          href={`/case-studies/${next.slug}`}
          className={cn(s.rise, s.hover, "group grid grid-cols-[minmax(0,1fr)_40%] gap-2 lg:col-span-5")}
          style={i(1)}
        >
          {/* the name never outgrows its card: the viewport size, capped at 15% of the card
              ("International" is about 6.1 em), never under 20 px */}
          <span
            className="@container flex flex-col justify-between rounded-[10px] p-5 sm:p-6"
            style={{ background: next.color, color: next.ink }}
          >
            <span className="text-[0.8125rem] font-medium opacity-70">Next story</span>
            <span>
              <span className="block text-[length:max(1.25rem,min(clamp(1.5rem,1.1rem+1.4vw,2.25rem),15cqi))] font-semibold leading-[1.02] tracking-[-0.04em]">
                <span className={s.name}>{next.name}</span>
              </span>
              <span className="mt-2 flex items-center gap-1.5 text-[0.875rem] font-medium">
                Read the case study
                <ArrowRight aria-hidden className={cn(s.nudge, "size-4")} />
              </span>
            </span>
          </span>
          <span className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-bg-2">
            <Image
              src={next.cover.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 18vw, 40vw"
              className={cn(s.zoom, "object-cover")}
              style={{ objectPosition: next.cover.position ?? (next.cover.kind === "photo" ? "center" : "left top") }}
            />
          </span>
        </Link>
      </InView>
    </section>
  );
}
