/**
 * The proof moment. Checked rankings as a big-type list (position on a flat
 * colour tile · query · the page that ranked · engine · date), rankings seen
 * on Google with their dated screenshot (verified), the team's reported
 * rankings grouped under their honest label, and counts with their source
 * and as-of date. "Not found" rows never render (they aren't in the
 * content). ReelsBuddy has no checked rows, so its counts lead.
 *
 * Verified rows (a "Seen on Google" block after the checked list, or after
 * the counts when there is none): each is the privacy-safe crop of a real
 * search as a figure (lazy, sized, so nothing shifts), captioned with the
 * result in big type, the query as typed, the page that ranked and where
 * and when it was seen. The screenshot links to its full-size file; below
 * lg a tap opens it full screen to pan and pinch (ZoomShot). Grid: one
 * row of two or three from lg, two from md; one alone sits beside its
 * caption.
 *
 * Phones (< 768): the checked rankings and the verified screenshots become
 * swipe rails (the checked ones small tiles: rank on colour · engine and
 * result · query · the ranked page as a 44 px link); the reported rows fold
 * behind their honest label (still in the HTML, open from md up). The first
 * four counts stay in view (more fold behind one "more numbers" row, open
 * from md up); a long method note shows its first sentence with the rest
 * behind "Read more" (LedeFold: phones and tablets; one paragraph from lg up).
 */
import Image from "next/image";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { CaseRanking, CaseStudy, RankingEvidence } from "@/content/case-studies";
import { Disclosure } from "@/components/ui/Disclosure";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { cn } from "@/lib/cn";
import { Marker } from "./CaseChapters";
import { InView } from "./InView";
import { LedeFold } from "./LedeFold";
import { ZoomShot } from "./ZoomShot";
import s from "./case.module.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;
/** Counts shown before the phone fold, and their grid (the same above and below the fold) */
const STATS_FIRST = 4;
const STATS_GRID = "grid grid-cols-2 gap-x-6 gap-y-7 md:gap-y-10 lg:grid-cols-4 lg:gap-x-8";
// a row that holds a seven-character figure ("60,000+") sizes its figures to the quarter column from lg up: at
// display-l such a figure is about 3.9 em wide and ran into its neighbour between 1024 and 1600 px (Xale's platform
// figures, 12 Oct 2026). Every figure in the row takes the size, so the four still read as one line
const LONG_VALUE = 7;
const STAT_VALUE_FIT = "lg:text-[length:clamp(2.75rem,4.4vw,5.5rem)]";
const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");
/** The ranked page as printed: host + path (a home page is just the host) */
const pageLabel = (site: string, page: string) => `${host(site)}${page === "/" ? "" : page}`;

/**
 * An Instagram handle in a count's label ("@skymark.education") is one
 * unbreakable word, wider than a half-width column on a 344 px phone: let
 * it break after each dot (<wbr>), never mid-word.
 */
function handleBreaks(label: string): ReactNode {
  if (!/@\w+\.\w/.test(label)) return label;
  return label.split(/(@[\w.]*\w)/).map((part, n) =>
    n % 2 === 0
      ? part
      : part.split(".").map((seg, k, all) => (
          <Fragment key={`${n}.${k}`}>
            {seg}
            {k < all.length - 1 ? (
              <>
                .<wbr />
              </>
            ) : null}
          </Fragment>
        )),
  );
}

/**
 * Below md the list is a native snap rail running edge to edge (SwipeRail's
 * recipe). The list is `relative` so the sr-only "Position" spans (absolute)
 * stay inside the scroller instead of widening the page.
 */
const RAIL =
  "no-scrollbar max-md:flex max-md:gap-2.5 max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:overflow-y-hidden max-md:overscroll-x-contain max-md:border-t-0 max-md:-ml-[var(--pad-l)] max-md:-mr-[var(--pad-r)] max-md:pl-[var(--pad-l)] max-md:pr-[var(--pad-r)] max-md:scroll-pl-[var(--pad-l)] max-md:scroll-pr-[var(--pad-r)]";
/** A rail item on phones: one card plus a peek of the next */
const RAIL_ITEM = "max-md:w-[calc(100%-3.5rem)] max-md:shrink-0 max-md:snap-start";

/** The ranked page as a quiet link; phones and touch tablets get a 44 px box, pulled up and in so the text sits where it did */
const PAGE_LINK =
  "mt-1.5 inline-block max-w-full break-words text-[0.8125rem] text-fg-3 underline decoration-white/0 underline-offset-[0.25em] transition-colors duration-150 hover:text-fg-2 hover:decoration-white/50 max-md:-mb-3 max-md:-mt-1.5 max-md:inline-flex max-md:min-h-11 max-md:items-center max-md:decoration-white/25 md:pointer-coarse:-mb-3 md:pointer-coarse:-mt-1.5 md:pointer-coarse:inline-flex md:pointer-coarse:min-h-11 md:pointer-coarse:items-center md:pointer-coarse:decoration-white/25";

/** "2 Oct 2026, 10:16 IST" → "10:16 IST" (the date is already in the row's label) */
const clock = (captured: string) => captured.match(/\d{1,2}:\d{2}(?:\s?[AP]M)?(?:\s?IST)?/)?.[0];

/**
 * Phones: the section's placeholder height while it waits to render on the
 * first load (CvDefer, globals.css .cv-defer), added up from what it holds
 * (one flat 54 rem was half of Xale's real height). It sizes the content
 * box; the section's padding comes on top. Parts measured at 360 to 412 px
 * (2 Oct 2026), gaps included: heading and note about 18 rem, the counts
 * 28.5, the checked rail 15, "Seen on Google" 37.5, the reported row 5.5.
 * Content in all: Xale 102, Clarix 112, ReelsBuddy 85, counts alone 40 to 51.
 */
const deferHeight = (n: { stats: number; found: number; verified: number; reported: number }) =>
  ({
    "--cv-h": `${18 + (n.stats ? 28.5 : 0) + (n.found ? 15 : 0) + (n.verified ? 37.5 : 0) + (n.reported ? 5.5 : 0)}rem`,
  }) as CSSProperties;

export function CaseProof({ cs }: { cs: CaseStudy }) {
  const found = cs.rankings.filter((r) => r.status === "checked-found");
  // a verified row always has its screenshot (case-studies.ts fails the build otherwise)
  const verified = cs.rankings.filter((r) => r.status === "verified" && r.evidence);
  const reported = cs.rankings.filter((r) => r.status === "reported");
  const stats = cs.stats ?? [];
  if (!found.length && !verified.length && !reported.length && !stats.length) return null;

  const fit = stats.some((st) => st.value.length >= LONG_VALUE);
  const stat = (st: (typeof stats)[number], n: number) => (
    <div key={st.label} className={cn(s.rise, "border-t border-line pt-5")} style={i(n)}>
      <dt className="sr-only">{st.label}</dt>
      <dd>
        <span className={cn(s.tnum, "block text-display-l text-fg", fit && STAT_VALUE_FIT)}>{st.value}</span>
        <span className="mt-3 block text-[0.9375rem] leading-snug text-fg-2 [overflow-wrap:anywhere]">
          {handleBreaks(st.label)}
        </span>
        <span className="mt-2 block text-[0.75rem] leading-snug text-fg-3">
          {st.source} · {st.asOf}
        </span>
      </dd>
    </div>
  );
  // phones show the first four counts; the rest (Clarix's channels, ReelsBuddy) fold behind one row
  // (still in the HTML, open from md up, where the grid reads as one: four is a whole row at 2 and 4 columns)
  const rest = stats.slice(STATS_FIRST);
  const statsBlock = stats.length ? (
    <InView className={cn(s.reveal, "mt-10 md:mt-20")}>
      {cs.statsTitle ? <p className={cn(s.rise, "text-[0.875rem] font-medium text-fg-3")}>{cs.statsTitle}</p> : null}
      <dl className={cn("mt-5", STATS_GRID)}>{stats.slice(0, STATS_FIRST).map(stat)}</dl>
      {rest.length ? (
        <Disclosure
          variant="more"
          openFrom="md"
          className="mt-4 md:mt-10"
          contentClassName="max-md:pt-4 md:pt-0"
          summary={`${rest.length} more numbers`}
          summaryOpen="Fewer numbers"
        >
          <dl className={STATS_GRID}>{rest.map((st, n) => stat(st, n + STATS_FIRST))}</dl>
        </Disclosure>
      ) : null}
    </InView>
  ) : null;

  return (
    <section
      id="proof"
      aria-labelledby="proof-title"
      // phones: lays out and loads as it nears the screen on the first load (CvDefer)
      className="cv-defer container-wide section-y scroll-mt-[calc(var(--nav-h)+1rem)]"
      style={deferHeight({
        stats: stats.length,
        found: found.length,
        verified: verified.length,
        reported: reported.length,
      })}
    >
      <InView className={cn(s.reveal, "grid gap-6 lg:grid-cols-12 lg:gap-12")}>
        <div className={cn(s.rise, "lg:col-span-8")}>
          <Marker color={cs.color}>
            {found.length
              ? // two kinds of search proof, each with its own date on every row
                verified.length
                ? "Search proof"
                : `Search proof · checked ${found[0].checked ?? ""}`
              : "Proof"}
          </Marker>
          <h2 id="proof-title" className="mt-5 max-w-[19ch] text-balance text-display-l text-fg">
            {cs.proofTitle ?? "The proof"}
          </h2>
        </div>
        <div
          className={cn(s.rise, "max-w-[52ch] text-pretty text-[0.875rem] leading-relaxed text-fg-3 lg:col-span-4 lg:self-end")}
          style={i(1)}
        >
          {cs.proofNote ? <LedeFold text={cs.proofNote} /> : null}
        </div>
      </InView>

      {found.length ? (
        <div className="relative mt-8 md:mt-16">
          <InView
            as="ol"
            id="proof-list"
            attrs={{ "data-rail-track": "", "aria-label": "Checked rankings" }}
            className={cn(s.reveal, RAIL, "relative border-t border-line")}
          >
            {found.map((r, n) => (
              <Found key={r.query + r.engine} r={r} site={cs.url} color={cs.color} ink={cs.ink} n={n} />
            ))}
          </InView>
          <SwipeRailControls
            count={found.length}
            listId="proof-list"
            label="Checked rankings"
            progress
            counter
            arrows={false}
            estimate={Math.min(1, 1.2 / found.length)}
            className="md:hidden"
          />
        </div>
      ) : null}

      {found.length ? null : statsBlock}

      {verified.length ? <SeenOnGoogle rows={verified} cs={cs} /> : null}

      {reported.length ? (
        <InView className={cn(s.reveal, "mt-8 md:mt-16")}>
          <Disclosure
            openFrom="md"
            className={cn(s.rise, "border-t border-line md:border-y-0")}
            summaryClassName="text-[0.9375rem] text-fg-2 md:min-h-0 md:py-0 md:text-[0.875rem] md:tracking-normal"
            contentClassName="pb-0"
            summary={
              <span className="flex items-center gap-2.5">
                <span aria-hidden className="size-2.5 shrink-0 bg-[#f1ece2]" />
                <span>
                  Reported by our team
                  <span className="tnum ml-2 text-fg-3 md:hidden">{reported.length}</span>
                </span>
              </span>
            }
          >
            <ul className="border-line max-md:[&>li:last-child]:border-b-0 md:mt-4 md:border-t">
              {reported.map((r, n) => (
                <li
                  key={r.query + r.engine}
                  className={cn(
                    s.rise,
                    "grid gap-x-6 gap-y-1 border-b border-line py-4 md:grid-cols-[minmax(0,1fr)_14rem] md:items-baseline",
                  )}
                  style={i(n)}
                >
                  <div>
                    <p className="text-pretty text-[clamp(1.125rem,0.95rem+0.7vw,1.5rem)] font-medium leading-snug tracking-[-0.02em] text-fg-2">
                      &ldquo;{r.query}&rdquo;
                    </p>
                    {r.note ? (
                      <p className="mt-1.5 max-w-[70ch] text-pretty text-[0.8125rem] leading-snug text-fg-3">{r.note}</p>
                    ) : null}
                  </div>
                  <p className="text-[0.8125rem] leading-snug text-fg-3 md:text-right">{r.engine}</p>
                </li>
              ))}
            </ul>
          </Disclosure>
        </InView>
      ) : null}

      {found.length ? statsBlock : null}
    </section>
  );
}

function Found({ r, site, color, ink, n }: { r: CaseRanking; site: string; color: string; ink: string; n: number }) {
  return (
    <li
      className={cn(
        s.rise,
        // phones: a tile — [rank | engine · result] over the query and its page
        "grid grid-cols-[3.25rem_minmax(0,1fr)] content-start items-center gap-x-4 gap-y-3 rounded-[10px] bg-bg-2 p-4 max-md:w-[calc(100%-3.5rem)] max-md:shrink-0 max-md:snap-start",
        "md:grid-cols-[4.75rem_minmax(0,1fr)_17.5rem] md:gap-x-6 md:gap-y-2 md:rounded-none md:border-b md:border-line md:bg-transparent md:px-0 md:py-5",
      )}
      style={i(Math.min(n, 6))}
    >
      <span
        className={cn(
          s.tnum,
          "grid aspect-square place-items-center rounded-[6px] text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-semibold tracking-[-0.04em]",
        )}
        style={{ background: color, color: ink }}
      >
        <span className="sr-only">Position </span>#{r.position}
      </span>
      <div className="min-w-0 max-md:col-span-2 max-md:row-start-2">
        <p className="text-pretty text-[clamp(1.1875rem,0.9rem+1.2vw,2rem)] font-medium leading-[1.15] tracking-[-0.03em] text-fg">
          {r.query}
        </p>
        {r.page ? (
          <a href={`${site}${r.page}`} target="_blank" rel="noopener" className={PAGE_LINK}>
            {pageLabel(site, r.page)}
          </a>
        ) : r.note ? (
          <p className="mt-1.5 text-[0.8125rem] text-fg-3">{r.note}</p>
        ) : null}
      </div>
      <p className="col-start-2 row-start-1 text-[0.8125rem] leading-snug text-fg-3 md:col-start-auto md:row-start-auto md:text-right">
        <span className="text-fg-2">{r.engine}</span>
        <span className="block md:mt-0.5">
          {r.result}
          {r.checked ? ` · checked ${r.checked}` : ""}
        </span>
      </p>
    </li>
  );
}

/**
 * Screenshot sizes. "wide": a row with an exact position (or the only one),
 * its screenshot on 7 of 12 columns from lg, full width on tablets · "cell":
 * a first-page row, two to a row from md · both a rail card on phones.
 */
const SHOT_SIZES = {
  wide: "(min-width: 1600px) 880px, (min-width: 1024px) 56vw, (min-width: 768px) 92vw, 84vw",
  cell: "(min-width: 1600px) 760px, (min-width: 768px) 46vw, 84vw",
} as const;

/**
 * Rankings seen on a real Google search, each with its dated screenshot.
 * The heading names the evidence; every row repeats where and when, since
 * signed-in results differ by person, place and day. A row with an exact
 * position (its screenshot shows the top of the results) gets the wide
 * layout; first-page rows (scrolled screenshots) sit two to a row. Each
 * row reads claim first, then the screenshot.
 */
function SeenOnGoogle({ rows, cs }: { rows: CaseRanking[]; cs: CaseStudy }) {
  const one = rows.length === 1;
  // "from Kerala" only when every screenshot shows Google's location as Kerala: Xale's 7 Oct 2026 crop
  // shows no location line, so its row names none, and neither may the intro over it
  const kerala = rows.every((r) => /from Kerala/.test(r.evidence?.where ?? ""));
  // one string: JSX text that runs over several lines after an {expression} loses its leading space
  const intro = `${one ? "A screenshot of our own search" : "Screenshots of our own searches"}${kerala ? " from Kerala" : ""}, in Chrome on a laptop signed in to Google, cropped from the search box down to the brand's result.${kerala ? "" : " Each row says when it was seen, and names a place only where the screenshot shows one."} Signed-in results can differ by person, place and day.`;
  const which = one ? "the" : "a";
  return (
    <InView className={cn(s.reveal, "mt-10 md:mt-16")}>
      <div className={cn(s.rise, "max-w-[68ch]")}>
        <h3 className="flex items-center gap-2.5 text-[0.9375rem] font-medium text-fg-2 md:text-[0.875rem]">
          <span aria-hidden className="size-2.5 shrink-0" style={{ background: cs.color }} />
          Seen on Google
        </h3>
        <p className="mt-2 text-pretty text-[0.8125rem] leading-snug text-fg-3">
          {intro}
          <span className="lg:hidden"> Tap {which} screenshot to read it full size.</span>
          <span className="max-lg:hidden"> Click {which} screenshot to open it full size.</span>
        </p>
      </div>
      <div className="relative mt-6 md:mt-8">
        <ol
          id="seen-list"
          // one screenshot needs no rail: it sits in the flow at full width
          data-rail-track={one ? undefined : ""}
          aria-label="Rankings seen on Google, with screenshots"
          className={cn("relative grid gap-x-6 gap-y-12 md:grid-cols-2", one ? null : cn(RAIL, "max-md:items-start"))}
        >
          {rows.map((r, n) => (
            <Verified
              key={r.query + r.engine}
              r={r}
              e={r.evidence as RankingEvidence}
              site={cs.url}
              color={cs.color}
              n={n}
              wide={one || r.position != null}
              rail={!one}
            />
          ))}
        </ol>
        {one ? null : (
          <SwipeRailControls
            count={rows.length}
            listId="seen-list"
            label="Rankings seen on Google"
            progress
            counter
            arrows={false}
            estimate={Math.min(1, 1.2 / rows.length)}
            className="md:hidden"
          />
        )}
      </div>
    </InView>
  );
}

function Verified({
  r,
  e,
  site,
  color,
  n,
  wide,
  rail,
}: {
  r: CaseRanking;
  e: RankingEvidence;
  site: string;
  color: string;
  n: number;
  /** a whole row: screenshot on 7 columns from lg with the claim beside it */
  wide: boolean;
  rail: boolean;
}) {
  const time = clock(e.captured);
  return (
    <li className={cn(s.rise, rail && RAIL_ITEM, wide && "md:col-span-2")} style={i(Math.min(n, 6))}>
      <figure className={cn(wide && "lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12")}>
        <figcaption className={cn(wide && "lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:pt-1")}>
          <p
            className={cn(
              "font-semibold leading-[1.1] tracking-[-0.03em] text-fg",
              wide ? "text-[clamp(1.5rem,1.1rem+1.4vw,2.5rem)]" : "text-[clamp(1.375rem,1.1rem+0.8vw,1.875rem)]",
            )}
          >
            {r.result}
          </p>
          <p className="mt-2 text-pretty text-[1.0625rem] font-medium leading-snug text-fg-2">&ldquo;{r.query}&rdquo;</p>
          {r.page ? (
            <a href={`${site}${r.page}`} target="_blank" rel="noopener" className={PAGE_LINK}>
              {pageLabel(site, r.page)}
            </a>
          ) : null}
          <p className="mt-3 flex items-start gap-2 text-[0.8125rem] leading-snug text-fg-2">
            <span aria-hidden className="mt-[0.4em] size-2 shrink-0" style={{ background: color }} />
            <span>
              {e.seen}
              {time ? <span className="text-fg-3"> · {time}</span> : null}
            </span>
          </p>
          {r.note ? <p className="mt-1.5 text-pretty text-[0.8125rem] leading-snug text-fg-3">{r.note}</p> : null}
        </figcaption>
        <ZoomShot
          image={e}
          label={`Open the screenshot of Google's results for “${r.query}”`}
          className={cn(
            s.hover,
            "mt-5 block overflow-hidden rounded-[10px] bg-bg-2 ring-1 ring-white/10",
            wide && "lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:mt-0",
          )}
        >
          <Image
            src={e.src}
            alt={e.alt}
            width={e.width}
            height={e.height}
            sizes={wide ? SHOT_SIZES.wide : SHOT_SIZES.cell}
            className={cn(s.zoom, "block h-auto w-full")}
          />
        </ZoomShot>
      </figure>
    </li>
  );
}
