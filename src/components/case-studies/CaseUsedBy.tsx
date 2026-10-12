/**
 * "Used by" — organisations using a product, as reported by its maker
 * (content/case-studies `usedBy` + `usedByNote`). Sits right under the
 * hero: one flat block in the product's colour, the names set as our own
 * typographic wordmarks (Skymark, a Marketlube client, keeps its supplied
 * logo file), small kind · place captions, the source line, then the
 * product's own site. It is never a client list, an endorsement or a
 * result: orgs that are ALSO our clients are named in one line under the
 * block, with a link to the work we did for each.
 *
 * Phones (< 768): one swipe rail of the names (a wide cell and the next
 * one peeking, hairlines between, progress + counter in the block's ink),
 * an h3-size title and the source line beside a compact site pill — about
 * half a screen. Tablets (md): two to a row; lg up: four, split by
 * hairlines. The first name takes the spare columns so every row is full
 * (seven names: the first across the row, then pairs; at lg 2 + 1 + 1,
 * then four). Nothing folds away. Server component; the only JS is
 * <InView> arming a one-off CSS entrance and the rail's progress leaf.
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { cn } from "@/lib/cn";
import { XALE_REL, isXaleHref } from "@/lib/xale-links";
import { InView } from "./InView";
import s from "./case.module.css";

type Org = NonNullable<CaseStudy["usedBy"]>[number];

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/** Big line of a lockup: never wider than its cell (19cqw of the <li>, the widest mark ≈ 5em) */
const BIG =
  "block whitespace-nowrap leading-none text-[length:min(clamp(1.875rem,1.35rem+1.5vw,2.625rem),19cqw)]";
/** BIG for a long single word (Campusways ≈ 6.6em): a lower cap, 14cqw, so it fits a phone cell */
const BIG_LONG =
  "block whitespace-nowrap leading-none text-[length:min(clamp(1.625rem,1.2rem+1.3vw,2.375rem),14cqw)]";
/** Small caps line under it (11 px floor); wraps in narrow cells */
const SUB = "mt-2 block text-balance text-[0.6875rem] font-semibold uppercase leading-[1.35] tracking-[0.16em]";

/** Our own type treatments, each in its own voice — never their logos */
const MARKS: Record<string, ReactNode> = {
  "JAIN (Deemed-to-be University)": (
    <>
      <span className={cn(BIG, "font-bold uppercase tracking-[0.2em]")}>Jain</span>
      <span className={SUB}>
        <span className="whitespace-nowrap">Deemed-to-be</span> University
      </span>
    </>
  ),
  "Sterling Study Abroad": (
    <>
      <span className={cn(BIG, "font-serif italic tracking-[-0.02em]")}>Sterling</span>
      <span className={SUB}>Study Abroad</span>
    </>
  ),
  "Adi Group of Institutions": (
    <>
      <span className={cn(BIG, "font-bold lowercase tracking-[-0.06em]")}>adi</span>
      <span className={SUB}>Group of Institutions</span>
    </>
  ),
  "Grow Learn": (
    <span className={cn(BIG, "lowercase tracking-[-0.045em]")}>
      <span className="font-bold">grow</span> <span className="font-normal">learn</span>
    </span>
  ),
  Campusways: (
    <span className={cn(BIG_LONG, "tracking-[-0.04em]")}>
      <span className="font-normal">Campus</span>
      <span className="font-bold">ways</span>
    </span>
  ),
  "Clarix Education": (
    <>
      <span className={cn(BIG, "font-semibold lowercase tracking-[-0.04em]")}>clarix</span>
      <span className={SUB}>Education</span>
    </>
  ),
  "VONA School of Design": (
    <>
      <span className={cn(BIG, "font-normal uppercase tracking-[0.18em]")}>Vona</span>
      <span className={SUB}>School of Design</span>
    </>
  ),
};

/** Grid columns from lg up (tablets: 2; phones: a rail) */
const LG_COLS = 4;
const LG_SPAN = ["", "lg:col-span-1", "lg:col-span-2", "lg:col-span-3", "lg:col-span-4"];

/**
 * Where cell n sits in a grid of `cols` whose first cell spans `lead`
 * columns, chosen so the last row is full: does it start or end a row?
 */
function slot(n: number, count: number, cols: number) {
  const lead = cols - ((count - 1) % cols);
  const col = n === 0 ? 0 : (lead + n - 1) % cols;
  const span = n === 0 ? lead : 1;
  return { lead, start: col === 0, end: col + span === cols || n === count - 1 };
}

/** Supplied logo files (white PNGs, /public/clients) — only for orgs that are our clients */
const LOGOS: Record<string, { src: string; width: number; height: number }> = {
  "Skymark Education": { src: "/clients/skymark.png", width: 724, height: 184 },
};

function Mark({ org, darkInk }: { org: Org; darkInk: boolean }) {
  const logo = LOGOS[org.name];
  if (logo) {
    return (
      <Image
        src={logo.src}
        alt=""
        width={logo.width}
        height={logo.height}
        sizes="180px"
        className="block h-auto w-[clamp(8rem,6.5rem+4vw,11rem)] max-w-full"
        // white file → the block's ink colour
        style={darkInk ? { filter: "brightness(0)" } : undefined}
      />
    );
  }
  return MARKS[org.name] ?? <span className={cn(BIG, "font-semibold tracking-[-0.03em]")}>{org.name}</span>;
}

export function CaseUsedBy({ cs, orgs }: { cs: CaseStudy; orgs: NonNullable<CaseStudy["usedBy"]> }) {
  const darkInk = cs.ink.toLowerCase() !== "#ffffff";
  const alsoClients = orgs.filter((o) => o.work);
  const many = alsoClients.length > 1;
  const listId = `used-by-${cs.slug}`;
  // the rail's progress + counter take the block's ink, not the page's white
  const railInk = {
    "--color-fg": cs.ink,
    "--color-fg-3": `color-mix(in srgb, ${cs.ink} 72%, transparent)`,
    "--color-line-2": `color-mix(in srgb, ${cs.ink} 22%, transparent)`,
  } as CSSProperties;

  return (
    <section
      id="used-by"
      aria-labelledby="used-by-title"
      className="container-wide scroll-mt-[calc(var(--nav-h)+1rem)] pt-7 md:pt-20"
    >
      <InView
        // --bx: the block's side padding, which the phone rail bleeds through
        className={cn(
          s.reveal,
          "rounded-[12px] px-[var(--bx)] pt-5 pb-4 [--bx:1.25rem] sm:[--bx:2rem] md:pt-10 md:pb-7 md:[--bx:2.5rem]",
        )}
        style={{ background: cs.color, color: cs.ink }}
      >
        <h2
          id="used-by-title"
          className={cn(s.rise, "max-w-[18ch] text-balance text-h2 max-md:max-w-[26ch] max-md:text-h3")}
        >
          Used by education teams across Kerala and South India.
        </h2>

        <div className="relative mt-4 md:mt-10" style={railInk}>
        <ul
          id={listId}
          data-rail-track=""
          aria-label={`Organisations using ${cs.name}`}
          tabIndex={0}
          className={cn(
            "relative md:grid md:grid-cols-2 lg:grid-cols-4",
            // phones: a native snap rail through the block's side padding
            "no-scrollbar max-md:-mx-[var(--bx)] max-md:flex max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:overflow-y-hidden max-md:overscroll-x-contain max-md:px-[var(--bx)] max-md:scroll-px-[var(--bx)]",
            "focus-visible:rounded-[4px]! focus-visible:shadow-none! focus-visible:outline-offset-[-2px]!",
          )}
        >
          {orgs.map((o, n) => {
            const caption = [o.kind, o.place].filter(Boolean).join(" · ");
            const sm = slot(n, orgs.length, 2);
            const lg = slot(n, orgs.length, LG_COLS);
            const body = (
              <>
                <span className="sr-only">{o.name}</span>
                <span aria-hidden className="flex min-h-[3.75rem] flex-col justify-end md:min-h-[4.25rem]">
                  <Mark org={o} darkInk={darkInk} />
                </span>
                {caption ? (
                  <span className="mt-3 block text-[0.8125rem] font-medium leading-snug opacity-75 md:mt-4">
                    {caption}
                    {o.href ? <ArrowUpRight aria-hidden className="ml-1 inline size-3.5 align-[-0.15em]" /> : null}
                  </span>
                ) : null}
              </>
            );
            return (
              <li
                key={o.name}
                className={cn(
                  s.rise,
                  "@container min-w-0 border-t border-current/20 md:py-7",
                  // phones: rail cells, a hairline before every one but the first
                  "max-md:w-[calc(58%-0.5rem)] max-md:shrink-0 max-md:snap-start max-md:py-3.5 max-md:pr-4",
                  n > 0 && "max-md:border-l max-md:pl-4",
                  // md: hairline + gutter before every cell but a row's first, gutter after all but its last
                  n === 0 && sm.lead === 2 && "md:col-span-2",
                  n === 0 && LG_SPAN[lg.lead],
                  !sm.start && "md:border-l md:pl-6",
                  !sm.end && "md:pr-4",
                  lg.start ? "lg:border-l-0 lg:pl-0" : "lg:border-l lg:pl-6",
                  lg.end ? "lg:pr-0" : "lg:pr-6",
                )}
                style={i(n + 1)}
              >
                {o.href ? (
                  <a
                    href={o.href}
                    target="_blank"
                    // an organisation's own site: nofollow, as ever. A xale.in page (its customer story) is
                    // followed and keeps the referrer, like every Xale link (src/lib/xale-links.ts)
                    rel={isXaleHref(o.href) ? XALE_REL : "nofollow noopener noreferrer"}
                    className="block min-h-11 transition-opacity duration-150 hover:opacity-70"
                  >
                    {body}
                  </a>
                ) : (
                  body
                )}
              </li>
            );
          })}
        </ul>
        <SwipeRailControls
          count={orgs.length}
          listId={listId}
          label={`Organisations using ${cs.name}`}
          progress
          counter
          arrows={false}
          estimate={Math.min(1, 1.7 / orgs.length)}
          className="mt-1 mb-3.5 md:hidden"
        />
        </div>

        <div
          className={cn(
            s.rise,
            // phones: the source line beside a compact pill; md up: a row, the full pill
            "flex items-center justify-between gap-3 border-t border-current/20 pt-3.5 md:gap-8 md:pt-6",
          )}
          style={i(orgs.length + 1)}
        >
          <p className="max-w-[48ch] text-[0.8125rem] leading-snug opacity-75">{cs.usedByNote}</p>
          <a
            href={cs.url}
            target="_blank"
            rel="noopener"
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-pill bg-[var(--k)] px-4 text-[0.9375rem] font-medium text-[var(--c)] transition-colors duration-150 hover:bg-white hover:text-[var(--k)] md:min-h-12 md:px-5"
            style={{ "--c": cs.color, "--k": cs.ink } as CSSProperties}
          >
            <span className="max-md:sr-only">See {cs.name} at </span>
            {cs.urlLabel}
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </InView>

      {/* one sentence for all of them, then a link to our work for each */}
      {alsoClients.length > 0 && (
        <p className={cn("mt-3 flex flex-wrap items-center text-[0.875rem] text-fg-3", many ? "gap-x-5" : "gap-x-2")}>
          <span className={cn(many && "basis-full sm:basis-auto sm:pr-1")}>
            {/* phones: the links below already name them, so the sentence shortens to a label (read out in full) */}
            <span className={cn(many && "max-md:sr-only")}>
              Separately,{" "}
              {alsoClients.map((o, k) => (
                <Fragment key={o.name}>
                  {k > 0 ? (k === alsoClients.length - 1 ? " and " : ", ") : null}
                  <span className="text-fg-2">{o.name}</span>
                </Fragment>
              ))}{" "}
              {many ? "are also Marketlube clients." : "is also a Marketlube client."}
            </span>
            {many ? (
              <span aria-hidden className="md:hidden">
                Also Marketlube clients:
              </span>
            ) : null}
          </span>
          {alsoClients.map((o) => (
            <Link
              key={o.name}
              href={o.work!}
              className={cn(s.hover, "inline-flex min-h-11 items-center gap-1.5 font-medium text-fg")}
            >
              <span className={s.name}>
                {many ? (
                  <>
                    {/* phones: the names alone fit one row; the link keeps its full name */}
                    <span className="max-md:sr-only">Our work for </span>
                    {o.name}
                  </>
                ) : (
                  "See our work for them"
                )}
              </span>
              <ArrowRight aria-hidden className={cn(s.nudge, "size-4")} />
            </Link>
          ))}
        </p>
      )}
    </section>
  );
}
