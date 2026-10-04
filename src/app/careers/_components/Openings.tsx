/**
 * Careers — open roles. Native <details> rows (content stays in the DOM,
 * keyboard-accessible, zero JS): big title + team / type / location with
 * a small flat team-colour square, then responsibilities, requirements
 * and a mailto "Apply" with the role in the subject. Only real, confirmed
 * roles go in company.ts `openings` (SEO-KEYWORDS §1.1), and this page
 * emits NO JobPosting schema until one does (seo-architecture.md §5.3). A
 * flat cream block closes the list (open application); with no roles
 * listed (the state at launch), the heading says so plainly and the five
 * crafts become an editorial index of open-application links instead —
 * nothing here implies a role is open.
 */
import type { ReactNode } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { C, INK } from "@/components/sections/places/markets";
import { disciplines } from "@/app/about/_components/disciplines";
import { site } from "@/content/site";

export interface Opening {
  slug: string;
  title: string;
  team: string;
  type: string;
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const applyHref = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

/** One flat colour per craft (the same signal palette as the home wall) */
const TEAM_COLOR: Record<string, string> = {
  Strategy: C.cream,
  Design: C.sun,
  Video: C.coral,
  Engineering: C.cyan,
  Performance: C.lime,
};

function InkLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="group/ink inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start rounded-pill bg-[#0b0d12] px-5 text-[0.9375rem] font-medium text-white transition-colors duration-hover ease-hover hover:bg-[#262a36] md:self-auto"
    >
      {children}
      <ArrowUpRight
        aria-hidden
        strokeWidth={2}
        className="size-4 transition-transform duration-hover-move ease-hover group-hover/ink:-translate-y-0.5 group-hover/ink:translate-x-0.5"
      />
    </a>
  );
}

/**
 * A meta item with its separator dot. The row's 20 px gap less this item's
 * -12 px margin leaves 8 px either side of the dot; at the start of a
 * wrapped line the dot lands left of the row and is clipped, so no line
 * starts or ends on a dot.
 */
function MetaItem({ children }: { children: ReactNode }) {
  return (
    <span className="-ml-3 flex items-center gap-x-2">
      <span aria-hidden className="w-1 shrink-0 text-center">
        ·
      </span>
      <span>{children}</span>
    </span>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div>
      <h4 className="text-[0.875rem] font-medium text-fg-3">{title}</h4>
      <ul className="mt-3 flex flex-col gap-2.5">
        {items.map((r) => (
          <li key={r} className="flex gap-3 text-[0.9375rem] leading-relaxed text-fg-2">
            <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 bg-fg-4" />
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Openings({ openings }: { openings: Opening[] }) {
  const has = openings.length > 0;

  return (
    <section id="openings" className="container-x section-y border-t border-line">
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <SplitHeading className="max-w-[13ch] text-display-l text-fg lg:col-span-7">
          {has ? (
            <>
              Pick your <span className="text-fg-3">seat.</span>
            </>
          ) : (
            <>
              No roles listed. <span className="text-fg-3">The door&apos;s open.</span>
            </>
          )}
        </SplitHeading>
        <p className="max-w-[44ch] leading-relaxed text-fg-2 lg:col-span-5 lg:justify-self-end">
          {has
            ? "Every role sits at our head office in Calicut and works on brands across Kerala, India and the GCC. Open one to see the work and what you'd bring."
            : "There are no open roles today. If you're a strategist, designer, film-maker, engineer or media buyer, send your work and a few lines on what you want to build next."}
        </p>
      </div>

      {has && (
        <Reveal stagger={0.05} className="mt-10 border-t border-line-2 md:mt-14">
          {openings.map((o) => (
            <details key={o.slug} id={o.slug} className="group/role scroll-mt-28 border-b border-line-2">
              <summary className="flex cursor-pointer list-none items-center gap-5 py-6 md:gap-8 md:py-8 [&::-webkit-details-marker]:hidden">
                <div className="grid min-w-0 flex-1 gap-2.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-baseline lg:gap-10">
                  <h3 className="text-[clamp(1.5rem,1.15rem+1.2vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-fg transition-colors duration-hover ease-hover group-hover/role:text-[#c6f432]">
                    {o.title}
                  </h3>
                  <p className="flex flex-wrap items-center gap-x-5 overflow-x-clip text-[0.9375rem] text-fg-3">
                    <span className="flex items-center gap-x-2">
                      <span
                        aria-hidden
                        className="size-2.5 shrink-0"
                        style={{ backgroundColor: TEAM_COLOR[o.team] ?? C.cream }}
                      />
                      <span className="text-fg-2">{o.team}</span>
                    </span>
                    <MetaItem>{o.type}</MetaItem>
                    <MetaItem>{o.location}</MetaItem>
                  </p>
                </div>
                <Plus
                  aria-hidden
                  strokeWidth={1.75}
                  className="size-6 shrink-0 text-fg-2 transition-transform duration-hover-move ease-hover group-open/role:rotate-45"
                />
              </summary>

              <div className="grid gap-8 pb-10 md:grid-cols-2 md:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
                <p className="max-w-[64ch] text-lead text-fg-2 md:col-span-2 lg:col-span-3">{o.summary}</p>
                <List title="What you'll do" items={o.responsibilities} />
                <List title="What you'll bring" items={o.requirements} />
                <div className="md:col-span-2 lg:col-span-1 lg:self-end">
                  <Button href={applyHref(`Application: ${o.title}`)} arrow>
                    Apply for this role
                  </Button>
                </div>
              </div>
            </details>
          ))}
        </Reveal>
      )}

      {has ? (
        <Reveal className="mt-10 md:mt-14">
          <div
            className="flex flex-col gap-6 rounded-[8px] p-6 md:flex-row md:items-end md:justify-between md:p-8"
            style={{ backgroundColor: C.cream, color: INK }}
          >
            <div>
              <p className="text-[clamp(1.5rem,1.2rem+1vw,2.125rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
                Don&apos;t see your role?
              </p>
              <p className="mt-2 max-w-[52ch] text-[0.9375rem] leading-relaxed text-[#0b0d12]/75">
                Send your work anyway. We&apos;re always glad to meet good people across all five crafts.
              </p>
            </div>
            <InkLink href={applyHref("Open application")}>Send an open application</InkLink>
          </div>
        </Reveal>
      ) : (
        <Reveal as="ul" stagger={0.05} className="mt-10 border-t border-line-2 md:mt-14">
          {disciplines.map((d) => (
            <li key={d.name} className="border-b border-line-2">
              <a
                href={applyHref(`Open application: ${d.name}`)}
                className="group flex min-h-16 items-center justify-between gap-6 py-5"
              >
                <span className="flex items-center gap-4">
                  <span aria-hidden className="size-3 shrink-0" style={{ backgroundColor: TEAM_COLOR[d.name] ?? C.cream }} />
                  <span className="text-[clamp(1.5rem,1.15rem+1.2vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em] text-fg transition-colors duration-hover ease-hover group-hover:text-[#c6f432]">
                    {d.name}
                  </span>
                </span>
                <span className="hidden text-[0.9375rem] text-fg-3 sm:block">{d.owns.join(" · ")}</span>
              </a>
            </li>
          ))}
        </Reveal>
      )}
    </section>
  );
}
