/**
 * The story: chapters as an editorial scroll. Full chapters alternate text
 * and a real capture set on a flat colour mat (the colour doubles as the
 * chapter marker — no numbering). Runs of text-only chapters collapse into
 * a three-up row; `compact` chapters sit two-up with a photo.
 * Special visuals: a plain cream text block for a chapter whose visual is
 * not ready (`pending`: no "coming soon" label, never a mock) and a
 * typographic tile. A lone
 * text-only chapter gets a full-width statement row (SoloChapter). A
 * chapter with `reels` (VONA's Meta ads) gets its own block: the copy beside
 * the lead pair of muted 9:16 previews, then the other cuts (ReelsChapter,
 * CaseReels + ReelPlayer). Bosq's chapters add three more: `films` (whole
 * product films across the mat, each with its full film a tap away:
 * FilmsChapter, FilmMat + FullFilm), `gallery` (a captioned row of stills,
 * GalleryChapter) and `pair` (two tall frames side by side on the mat).
 * Skymark adds `clip`: one muted landscape preview on the mat in place of
 * an image (ClipMat, its own ReelPlayer). Every reel, film and clip opens
 * in the site-wide film viewer, the case study's films as one set (the
 * client's name, `who`, leads the viewer's line). A chapter may carry one
 * text `link` (an https one opens in a new tab).
 *
 * Phones (< 768): each chapter shows its first paragraph; the rest of the
 * copy and any bullet list fold behind one "Read more" row (native
 * <details>, still in the HTML; tablets keep the fold too, open from lg
 * up). Runs of short
 * text chapters and the compact photo chapters become a swipe rail (peek +
 * progress) instead of a long stack, and so do the full chapters after the
 * first two (FULL_IN_FLOW): each rides the rail as a card, capture on top,
 * title at h3 size. Desktop never changes. Every chapter carries an id
 * (chapterId) for the ChapterRail jump links.
 *
 * Below sm only (the Xale platform release, 12 Oct 2026; MOBILE-DESIGN-PLAN
 * 3.3): a short chapter's list of links (two or more) in the rail folds with
 * its copy, behind the same "Read more" (LINKS_FOLD); a tile named in
 * PHONE_TILE_OFF is left out; a link label that wraps keeps its arrow after
 * its last word (ChapterLink). All three stay in the HTML. On a study that
 * other pages link by a chapter's address (/case-studies/xale#built-on-xale),
 * the chapter the address names opens its "Read more" (STORY_ID,
 * src/lib/open-on-hash.ts), on the first load and on every later jump.
 */
import type { CSSProperties, ReactNode } from "react";
import type { CaseChapter, CaseImage, CaseStudy, CaseStudySlug } from "@/content/case-studies";
import { Disclosure } from "@/components/ui/Disclosure";
import { OpenOnHash } from "@/components/ui/OpenOnHash";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { cn } from "@/lib/cn";
import { isHeldPost } from "@/lib/blog";
import { openOnHashScript } from "@/lib/open-on-hash";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "@/components/ui/IntentLink";
import { MotionControl, MotionGroup } from "@/components/work-slider/MotionGroup";
import { SiteScroll } from "@/components/work-slider/SiteScroll";
import { SiteScrollGroup } from "@/components/work-slider/SiteScrollGroup";
import { captureFor, siteProps } from "@/lib/work-slides";
import { ClipMat, FilmMat, ReelMat, ReelStrip } from "./CaseReels";
import { ReelPlayer } from "./ReelPlayer";
import { Frame } from "./Frame";
import { InView } from "./InView";
import s from "./case.module.css";

/** Third mat colour per story (a new slug falls back to cyan) */
const SECOND: Partial<Record<CaseStudySlug, string>> = {
  xale: "#4cc9ff",
  // the yellow of the hooks on Clarix's video covers, beside Clarix Purple (not a second purple)
  clarix: "#ffd23f",
  diyes: "#ffd23f",
  "tasheel-moral-academy": "#ffd23f",
  willmount: "#3cd282",
  reelsbuddy: "#ff5b4a",
  // ZAJEL's own deep green beside its bright green (the story colour) and cream
  zajel: "#0a4d26",
  "vona-school-of-design": "#4cc9ff",
  bosq: "#4cc9ff",
  // the sun yellow of the labels in Big Deals' films, beside its blue (not a second blue)
  "big-deals-realtors": "#ffd23f",
  // Skymark's own green beside its blue (the story colour) and cream
  "skymark-education": "#6cb640",
  // laterite red beside Luxart's gold: the stone its reels explain
  "luxart-builders": "#a0492d",
  // the blue of Yesjay's own YJ monogram, beside its yellow
  yesjay: "#00a2e3",
  // sun yellow beside the teal of the first website we designed for it (Hiline's own navy was about
  // 1.5:1 on the page and vanished as a marker; a mat has to read as a colour block)
  "hiline-developers": "#ffd23f",
};
const CREAM = "#f1ece2";

/** sRGB relative luminance of "#rrggbb" (WCAG 2) */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((n) => {
    const c = parseInt(hex.slice(n, n + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Ink for type on a flat colour block: white or near-black, whichever
 * contrasts more (the blue #280cf2 and VONA's red #a62b33 take white; every
 * light accent keeps the dark ink).
 */
export const inkOn = (bg: string) => {
  const l = luminance(bg.toLowerCase());
  return 1.05 / (l + 0.05) > (l + 0.05) / (luminance("#0b0d12") + 0.05) ? "#ffffff" : "#0b0d12";
};
const i = (n: number) => ({ "--i": n }) as CSSProperties;
const paras = (body: string) => body.split(/\n\n+/).filter(Boolean);

/**
 * Anchor id for a chapter (ChapterRail jump links): its own `id` when the chapter needs a fixed
 * address that other pages link (/case-studies/xale#built-on-xale), else "ch-" + its eyebrow
 */
export const chapterId = (c: Pick<CaseChapter, "eyebrow" | "id">) =>
  c.id ??
  `ch-${c.eyebrow
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;

/** Jumps land below the header + chapter rail */
const JUMP = "scroll-mt-[calc(var(--nav-h)+4.5rem)]";

/**
 * Phones: a block of chapters as a native snap rail, edge to edge
 * (SwipeRail's recipe). `relative` keeps absolutely positioned bits
 * (sr-only) inside the scroller.
 */
const RAIL =
  "relative no-scrollbar max-md:flex max-md:items-start max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:overflow-y-hidden max-md:overscroll-x-contain max-md:-ml-[var(--pad-l)] max-md:-mr-[var(--pad-r)] max-md:pl-[var(--pad-l)] max-md:pr-[var(--pad-r)] max-md:scroll-pl-[var(--pad-l)] max-md:scroll-pr-[var(--pad-r)]";
const RAIL_ITEM = "max-md:w-[calc(100%-3.5rem)] max-md:shrink-0 max-md:snap-start";

/** The story section's id: the scope in which the chapter an address names may open (src/lib/open-on-hash.ts) */
const STORY_ID = "story";

/**
 * Chapters whose typographic tile is left off phones (below sm; it stays in the HTML and shows from sm up).
 * Xale's platform chapter: the tile repeats the heading above it ("The platform underneath", "Xale") and cost
 * 245 px at 390 on the one chapter every other page links for its copy. Every other tile shows on phones as before.
 */
const PHONE_TILE_OFF = new Set(["built-on-xale"]);

/**
 * Below sm: a link row that follows a closed "Read more" (the <details> straight before it) folds with it, and
 * shows again when the fold opens. CSS only, the row never leaves the HTML; with no fold before it, it shows.
 */
const LINKS_FOLD = "max-sm:[details:not([open])+&]:hidden";

function RailBlock({
  id,
  label,
  count,
  className,
  reveal = true,
  children,
}: {
  id: string;
  label: string;
  count: number;
  className: string;
  /** false: the items bring their own entrance (full chapters) */
  reveal?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <InView id={id} attrs={{ "data-rail-track": "", "aria-label": label }} className={cn(reveal && s.reveal, RAIL, className)}>
        {children}
      </InView>
      <SwipeRailControls
        count={count}
        listId={id}
        label={label}
        progress
        counter
        arrows={false}
        estimate={Math.min(1, 1.2 / count)}
        className="md:hidden"
      />
    </div>
  );
}

/**
 * A chapter's copy: the first paragraph always shows; on phones and
 * tablets (< 1024) the rest (and the bullet list) folds behind "Read
 * more", so a long study stays about as long on an iPad as on a phone.
 * From lg up the fold is open and its summary hidden (only where
 * ::details-content works, so older browsers keep a usable fold-out
 * instead of losing the text).
 */
function ChapterBody({
  body,
  points,
  color,
  pClassName,
}: {
  body: string;
  points?: string[];
  color?: string;
  pClassName: string;
}) {
  const [first, ...rest] = paras(body);
  const list = points?.length ? (
    <ul className="mt-7 border-t border-line">
      {points.map((pt) => (
        <li key={pt} className="flex gap-3 border-b border-line py-3 text-[0.9375rem] leading-snug text-fg-2">
          <span aria-hidden className="mt-[0.6em] h-[2px] w-3 shrink-0" style={{ background: color }} />
          {pt}
        </li>
      ))}
    </ul>
  ) : null;

  return (
    <>
      {first ? <p className={pClassName}>{first}</p> : null}
      {rest.length || list ? (
        <Disclosure
          variant="more"
          openFrom="lg"
          summary="Read more"
          summaryOpen="Show less"
          className="mt-2 lg:mt-0"
          summaryClassName={s.phoneOnly}
          contentClassName="lg:pt-0"
        >
          {rest.map((p) => (
            <p key={p.slice(0, 24)} className={pClassName}>
              {p}
            </p>
          ))}
          {list}
        </Disclosure>
      ) : null}
    </>
  );
}

export function Marker({ color, children, className }: { color: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-2.5 text-[0.875rem] font-medium text-fg-3", className)}>
      <span aria-hidden className="size-2.5 shrink-0" style={{ background: color }} />
      {children}
    </p>
  );
}

type Block =
  | { type: "full"; chapter: CaseChapter; n: number }
  | { type: "reels"; chapter: CaseChapter; n: number }
  | { type: "films"; chapter: CaseChapter; n: number }
  | { type: "gallery"; chapter: CaseChapter; n: number }
  | { type: "fullRail"; chapters: CaseChapter[]; n: number }
  | { type: "text"; chapters: CaseChapter[]; n: number }
  | { type: "compact"; chapters: CaseChapter[]; n: number };

/** Phones keep this many full chapters in the flow; the ones after ride a rail */
const FULL_IN_FLOW = 2;

/**
 * Phones: a block's placeholder height while it waits to render on the first
 * load (CvDefer, globals.css .cv-defer). Typical heights at 412 px across the
 * 14 studies (1 Oct 2026); only the scrollbar sees them, and only until the
 * block first renders or the page releases it.
 */
const DEFER_H: Record<Block["type"], string> = {
  full: "40rem",
  reels: "56rem",
  films: "50rem",
  gallery: "44rem",
  fullRail: "46rem",
  text: "28rem",
  compact: "36rem",
};
const deferHeight = (b: Block) => ({ "--cv-h": DEFER_H[b.type] }) as CSSProperties;

function group(chapters: CaseChapter[], inFlow = FULL_IN_FLOW): Block[] {
  const blocks: Block[] = [];
  chapters.forEach((c, n) => {
    const visual = c.image || c.tile || c.pending || c.pair || c.clip;
    const kind: Block["type"] = c.reels
      ? "reels"
      : c.films
        ? "films"
        : c.gallery
          ? "gallery"
          : c.compact
            ? "compact"
            : visual
              ? "full"
              : "text";
    const last = blocks[blocks.length - 1];
    if (kind === "full" || kind === "reels" || kind === "films" || kind === "gallery")
      blocks.push({ type: kind, chapter: c, n });
    else if (last && last.type === kind) last.chapters.push(c);
    else blocks.push({ type: kind, chapters: [c], n });
  });
  return railFull(blocks, inFlow);
}

/**
 * Full chapters past FULL_IN_FLOW that follow one another share one phone
 * rail (a lone one stays a plain chapter: a rail of one is no rail).
 */
function railFull(blocks: Block[], inFlow: number): Block[] {
  const out: Block[] = [];
  let seen = 0;
  for (const b of blocks) {
    if (b.type !== "full") {
      out.push(b);
      continue;
    }
    seen += 1;
    const last = out[out.length - 1];
    if (seen <= inFlow) out.push(b);
    else if (last?.type === "fullRail") last.chapters.push(b.chapter);
    else out.push({ type: "fullRail", chapters: [b.chapter], n: b.n });
  }
  return out.map((b) =>
    b.type === "fullRail" && b.chapters.length === 1 ? { type: "full", chapter: b.chapters[0], n: b.n } : b,
  );
}

export function CaseChapters({ cs }: { cs: CaseStudy }) {
  const palette = [cs.color, CREAM, SECOND[cs.slug] ?? "#4cc9ff"];
  const blocks = group(cs.chapters, cs.phoneInFlow);
  let full = 0;

  // One story block; called in order, since the mat colours follow `full`
  const storyBlock = (b: Block): ReactNode => {
    if (b.type === "full") {
      const color = palette[full % palette.length];
      const flip = full % 2 === 1;
      full += 1;
      return <FullChapter key={b.n} c={b.chapter} who={cs.name} color={color} flip={flip} />;
    }
    if (b.type === "reels") {
      // takes the next mat colour in the cycle, like a full chapter
      const color = palette[full % palette.length];
      const flip = full % 2 === 1;
      full += 1;
      return <ReelsChapter key={b.n} c={b.chapter} who={cs.name} color={color} flip={flip} />;
    }
    if (b.type === "films") {
      // the films sit on the next mat colour in the cycle, like a full chapter
      const color = palette[full % palette.length];
      full += 1;
      return <FilmsChapter key={b.n} c={b.chapter} who={cs.name} color={color} />;
    }
    if (b.type === "gallery") {
      return <GalleryChapter key={b.n} c={b.chapter} color={palette[(b.n + 1) % palette.length]} />;
    }
    if (b.type === "fullRail") {
      return (
        <RailBlock
          key={b.n}
          id={`story-${b.n}`}
          label={`${cs.name}: more of the story`}
          count={b.chapters.length}
          reveal={false}
          // md up: the same column and gap as the chapters around it
          className="max-md:gap-4 md:flex md:flex-col md:gap-[clamp(4.5rem,9vw,8.5rem)]"
        >
          {b.chapters.map((c) => {
            const color = palette[full % palette.length];
            const flip = full % 2 === 1;
            full += 1;
            return <FullChapter key={c.title} c={c} who={cs.name} color={color} flip={flip} railed />;
          })}
        </RailBlock>
      );
    }
    const color = palette[(b.n + 1) % palette.length];
    if (b.type === "text" && b.chapters.length === 1) {
      return <SoloChapter key={b.n} c={b.chapters[0]} color={color} />;
    }
    if (b.type === "text") {
      // two or four chapters sit two-up; three or more (not four) three-up — no half-empty rows
      const threeUp = b.chapters.length !== 2 && b.chapters.length !== 4;
      return (
        <RailBlock
          key={b.n}
          id={`story-${b.n}`}
          label={`${cs.name}: more chapters`}
          count={b.chapters.length}
          className={cn(
            "grid gap-x-8 gap-y-12 max-md:gap-5 md:grid-cols-2 md:border-t md:border-line md:pt-10",
            threeUp && "lg:grid-cols-3",
          )}
        >
          {b.chapters.map((c, j) => (
            <div
              key={c.title}
              id={chapterId(c)}
              className={cn(s.rise, JUMP, RAIL_ITEM, "max-md:border-t max-md:border-line max-md:pt-5")}
              style={i(j)}
            >
              <Marker color={palette[(b.n + j) % palette.length]}>{c.eyebrow}</Marker>
              <h2 className="mt-4 max-w-[20ch] text-balance text-h3 text-fg">{c.title}</h2>
              <ChapterBody
                body={c.body}
                points={c.points}
                color={palette[(b.n + j) % palette.length]}
                pClassName="mt-4 max-w-[52ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2"
              />
              {/* phones: a list of links folds with the copy, so the rail's cards stay close in height */}
              <ChapterLink c={c} fold />
            </div>
          ))}
        </RailBlock>
      );
    }
    return (
      <RailBlock
        key={b.n}
        id={`story-${b.n}`}
        label={`${cs.name}: more chapters`}
        count={b.chapters.length}
        className="grid gap-x-8 gap-y-16 max-md:gap-2.5 md:grid-cols-2"
      >
        {b.chapters.map((c, j) => (
          <article key={c.title} id={chapterId(c)} className={cn(s.rise, JUMP, RAIL_ITEM)} style={i(j % 2)}>
            {c.image ? (
              <Frame img={c.image} aspect="3/2" sizes="(min-width: 1600px) 760px, (min-width: 768px) 46vw, 100vw" />
            ) : null}
            <Marker color={j % 2 ? color : cs.color} className="mt-4 md:mt-7">
              {c.eyebrow}
            </Marker>
            <h2 className="mt-4 max-w-[22ch] text-balance text-h3 text-fg">{c.title}</h2>
            <ChapterBody
              body={c.body}
              pClassName="mt-4 max-w-[56ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2"
            />
          </article>
        ))}
      </RailBlock>
    );
  };

  // A study with a chapter that has a fixed address is one other pages link by that address (Xale's
  // #built-on-xale, "the platform underneath, and what we build on it"). A reader who follows it on a phone
  // would land on a heading, one sentence and "Read more": there, the chapter the address names (any chapter of
  // the story, so the short ones after it too) opens its fold. Nothing opens on a plain visit.
  const addressed = cs.chapters.some((c) => c.id);

  return (
    <>
      <section id={STORY_ID} aria-label={`The ${cs.name} story`} className="container-wide section-y">
        <div className="flex flex-col gap-12 md:gap-[clamp(4.5rem,9vw,8.5rem)]">
          {/* phones: on the first load each block lays out and loads as it nears the screen (CvDefer) */}
          {blocks.map((b) => (
            <div key={b.n} className="cv-defer cv-bleed" style={deferHeight(b)}>
              {storyBlock(b)}
            </div>
          ))}
        </div>
      </section>
      {addressed ? (
        <>
          {/* first load: the fold opens as the HTML is parsed, before the first paint; after that, OpenOnHash */}
          <script dangerouslySetInnerHTML={{ __html: openOnHashScript(STORY_ID) }} />
          <OpenOnHash scope={STORY_ID} />
        </>
      ) : null}
    </>
  );
}

/**
 * A lone text chapter (DiYES closes on "What's next", TasHeel on "For the next academy"):
 * a full-width statement row, title left and copy right, instead of one
 * narrow column in a three-up grid with two empty slots beside it.
 */
function SoloChapter({ c, color }: { c: CaseChapter; color: string }) {
  return (
    <InView
      id={chapterId(c)}
      className={cn(s.reveal, JUMP, "grid gap-x-12 border-t border-line pt-6 md:pt-10 lg:grid-cols-12")}
    >
      <div className={cn(s.rise, "lg:col-span-5")} style={i(0)}>
        <Marker color={color}>{c.eyebrow}</Marker>
        <h2 className="mt-4 max-w-[18ch] text-balance text-h2 text-fg md:mt-5">{c.title}</h2>
      </div>
      {/* lg: the first paragraph lines up with the title, under the marker */}
      <div className={cn(s.rise, "lg:col-span-7 lg:pt-5")} style={i(1)}>
        <ChapterBody
          body={c.body}
          points={c.points}
          color={color}
          pClassName="mt-4 max-w-[60ch] text-pretty text-[1rem] leading-relaxed text-fg-2 md:mt-5 md:text-[1.0625rem]"
        />
        <ChapterLink c={c} />
      </div>
    </InView>
  );
}

/**
 * A chapter's text link (e.g. VONA → the Xale case study), or a few in a row (Xale's product videos:
 * the page that plays them and V1, push 24b), under its copy; an https link opens in a new tab. A link
 * to a blog post that is not public yet (isHeldPost) is left out until its day (the row is only its
 * link): the page's daily regeneration brings it in.
 *
 * `fold` (a short chapter's card in the phone rail): below sm a list of two or more links folds with the copy
 * (LINKS_FOLD). One link is the card's next step and stays in view; a list of three or four cost 150 to 200 px
 * and left the rail's cards uneven (Xale's platform chapters, four on 12 Oct 2026 and six since the 13th; 197 px at 390).
 *
 * Below sm the words and the arrow share one line box (as the hub's "Read next" links do, BuyerSections), so
 * a label that wraps in a 298 px rail card ("SafarDesk, school transport in Kuwait") keeps its arrow after
 * its last word, not alone at the card's edge. The arrow can't drop to a line of its own either: the label
 * ends in padding as wide as the gap and the arrow, and the arrow is pulled back over it, so it takes no
 * room on the line. From sm up the wrapper is display: contents, so the label and the arrow are the link's
 * two flex items exactly as before.
 */
function ChapterLink({ c, fold = false }: { c: CaseChapter; fold?: boolean }) {
  const links = (c.link ? [c.link].flat() : []).filter((l) => !isHeldPost(l.href));
  if (!links.length) return null;
  const cls = cn(s.hover, "inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-fg");
  const text = (label: string, Arrow: typeof ArrowRight) => (
    <span className="sm:contents">
      <span className={cn(s.name, "max-sm:pr-[1.375rem]")}>{label}</span>
      <Arrow aria-hidden className={cn(s.nudge, "size-4 shrink-0 max-sm:-ml-4 max-sm:align-[-0.2em]")} />
    </span>
  );
  return (
    <p className={cn("mt-5 flex flex-wrap gap-x-6 md:mt-6", fold && links.length > 1 && LINKS_FOLD)}>
      {links.map((l) =>
        /^https?:/.test(l.href) ? (
          <a key={l.href} href={l.href} target="_blank" rel="noopener" className={cls}>
            {text(l.label, ArrowUpRight)}
          </a>
        ) : (
          <Link key={l.href} href={l.href} className={cls}>
            {text(l.label, ArrowRight)}
          </Link>
        ),
      )}
    </p>
  );
}

function FullChapter({
  c,
  who,
  color,
  flip,
  railed = false,
}: {
  c: CaseChapter;
  /** the case study's client (the film viewer's line) */
  who: string;
  color: string;
  flip: boolean;
  /** a card in the phone rail: capture first, h3-size title (md up: unchanged) */
  railed?: boolean;
}) {
  return (
    <InView
      id={chapterId(c)}
      className={cn(
        s.reveal,
        JUMP,
        "grid items-center gap-6 md:gap-9 lg:grid-cols-12 lg:gap-12",
        railed && [s.railCard, RAIL_ITEM, "max-md:gap-5"],
      )}
    >
      <div className={cn(s.rise, "lg:col-span-5", flip && "lg:order-last")} style={i(0)}>
        <Marker color={color}>{c.eyebrow}</Marker>
        <h2
          className={cn(
            "mt-4 max-w-[17ch] text-balance text-h2 text-fg md:mt-5",
            railed && "max-md:max-w-[22ch] max-md:text-h3",
          )}
        >
          {c.title}
        </h2>
        <ChapterBody
          body={c.body}
          points={c.points}
          color={color}
          pClassName="mt-4 max-w-[56ch] text-pretty text-[1rem] leading-relaxed text-fg-2 md:mt-5 md:text-[1.0625rem]"
        />
        <ChapterLink c={c} />
      </div>
      {/* below sm a tile in PHONE_TILE_OFF is left out (the grid then has one item: no gap either) */}
      <div
        className={cn(
          s.rise,
          "lg:col-span-7",
          railed && "max-md:order-first",
          c.tile && PHONE_TILE_OFF.has(chapterId(c)) && "max-sm:hidden",
        )}
        style={i(1)}
      >
        <Visual c={c} who={who} color={color} />
      </div>
    </InView>
  );
}

/**
 * A chapter whose visual is a set of vertical ad creatives (VONA): the copy
 * beside the lead pair on its colour mat, then the other cuts as a titled
 * row. One ReelPlayer drives every preview in it (play in view, at most two
 * at once; under reduced motion and Save-Data nothing plays on its own). A
 * press opens the film in the film viewer. Phones: copy, the pair (two-up),
 * then the other cuts as a swipe rail.
 */
function ReelsChapter({ c, who, color, flip }: { c: CaseChapter; who: string; color: string; flip: boolean }) {
  const reels = c.reels;
  if (!reels) return null;
  const id = chapterId(c);
  return (
    <div id={id} className={JUMP}>
      <ReelPlayer className="flex flex-col gap-10 md:gap-16">
        <InView className={cn(s.reveal, "grid items-center gap-6 md:gap-9 lg:grid-cols-12 lg:gap-12")}>
          <div className={cn(s.rise, "lg:col-span-5", flip && "lg:order-last")} style={i(0)}>
            <Marker color={color}>{c.eyebrow}</Marker>
            <h2 className="mt-4 max-w-[17ch] text-balance text-h2 text-fg md:mt-5">{c.title}</h2>
            <ChapterBody
              body={c.body}
              points={c.points}
              color={color}
              pClassName="mt-4 max-w-[56ch] text-pretty text-[1rem] leading-relaxed text-fg-2 md:mt-5 md:text-[1.0625rem]"
            />
            <ChapterLink c={c} />
          </div>
          <div className={cn(s.rise, "lg:col-span-7")} style={i(1)}>
            <ReelMat reels={reels} who={who} color={color} ink={inkOn(color)} />
            {/* no strip of other cuts (Big Deals' two films): the note sits under the pair */}
            {!reels.more?.length && reels.note ? (
              <p className="mt-3 max-w-[70ch] text-pretty text-[0.8125rem] leading-snug text-fg-3">{reels.note}</p>
            ) : null}
          </div>
        </InView>
        {reels.more?.length ? (
          <InView className={cn(s.reveal)}>
            <div className={s.rise}>
              <ReelStrip reels={reels} who={who} id={id} color={color} />
            </div>
          </InView>
        ) : null}
      </ReelPlayer>
    </div>
  );
}

/**
 * The head of a wide block (films, gallery): title on the left, the copy on
 * the right (lg), like a statement row; stacked below lg.
 */
function WideHead({ c, color }: { c: CaseChapter; color: string }) {
  return (
    <InView className={cn(s.reveal, "grid gap-x-12 lg:grid-cols-12")}>
      <div className={cn(s.rise, "lg:col-span-5")} style={i(0)}>
        <Marker color={color}>{c.eyebrow}</Marker>
        <h2 className="mt-4 max-w-[17ch] text-balance text-h2 text-fg md:mt-5">{c.title}</h2>
      </div>
      <div className={cn(s.rise, "lg:col-span-7 lg:pt-5")} style={i(1)}>
        <ChapterBody
          body={c.body}
          points={c.points}
          color={color}
          pClassName="mt-4 max-w-[60ch] text-pretty text-[1rem] leading-relaxed text-fg-2 md:mt-5 md:text-[1.0625rem]"
        />
        <ChapterLink c={c} />
      </div>
    </InView>
  );
}

/**
 * Whole films (Bosq): the head, then the films across the chapter's colour
 * mat (FilmMat), each with its full film a tap away (FullFilm). One
 * ReelPlayer drives the previews: all three together from 768 px (they are
 * one set), one at a time on phones; under reduced motion and Save-Data
 * nothing plays on its own. A press opens the film in the film viewer.
 */
function FilmsChapter({ c, who, color }: { c: CaseChapter; who: string; color: string }) {
  const films = c.films;
  if (!films) return null;
  const id = chapterId(c);
  return (
    <div id={id} className={JUMP}>
      <ReelPlayer maxWide={films.items.length} className="flex flex-col gap-8 md:gap-12">
        <WideHead c={c} color={color} />
        <InView className={s.reveal}>
          <div className={s.rise}>
            <FilmMat films={films} who={who} id={id} color={color} ink={inkOn(color)} />
            {films.note ? (
              <p className="mt-3 max-w-[70ch] text-pretty text-[0.8125rem] leading-snug text-fg-3">{films.note}</p>
            ) : null}
          </div>
        </InView>
      </ReelPlayer>
    </div>
  );
}

/**
 * A captioned row of stills (Bosq: frames from our films). lg: one row of
 * six; md: three to a row; phones: a snap rail, two and a peek, with
 * progress. Plain frames on the page, no mat: the stills carry the colour.
 */
function GalleryChapter({ c, color }: { c: CaseChapter; color: string }) {
  const gallery = c.gallery;
  if (!gallery) return null;
  const id = chapterId(c);
  const listId = `${id}-stills`;
  const label = `${c.eyebrow}: stills`;
  const cols = gallery.items.length >= 6 ? "lg:grid-cols-6" : "lg:grid-cols-4";
  return (
    <div id={id} className={cn(JUMP, "flex flex-col gap-8 md:gap-12")}>
      <WideHead c={c} color={color} />
      <InView className={cn(s.reveal, "relative")}>
        <ul
          id={listId}
          data-rail-track=""
          aria-label={label}
          className={cn(RAIL, "max-md:gap-2.5 md:grid md:grid-cols-3 md:gap-x-3 md:gap-y-8", cols)}
        >
          {gallery.items.map((img, n) => (
            <li key={img.src} className={cn(s.rise, "max-md:w-[44%] max-md:shrink-0 max-md:snap-start")} style={i(n)}>
              <Frame
                img={img}
                aspect="9/16"
                sizes="(min-width: 1600px) 250px, (min-width: 1024px) 16vw, (min-width: 768px) 31vw, 44vw"
                boxClassName="rounded-[8px]"
              />
            </li>
          ))}
        </ul>
        <SwipeRailControls
          count={gallery.items.length}
          listId={listId}
          label={label}
          progress
          counter
          arrows={false}
          estimate={0.44}
          className="md:hidden"
        />
        {gallery.note ? (
          <p className="mt-4 text-pretty text-[0.8125rem] leading-snug text-fg-3 md:mt-6">{gallery.note}</p>
        ) : null}
      </InView>
    </div>
  );
}

const MAT = "p-[clamp(0.75rem,2.6vw,2.25rem)]";

function Visual({ c, who, color }: { c: CaseChapter; who: string; color: string }) {
  const ink = inkOn(color);

  if (c.tile) {
    return (
      <div
        className="@container flex aspect-[16/10] flex-col justify-between rounded-[12px] p-[clamp(1rem,3vw,2.25rem)]"
        style={{ background: color, color: ink }}
      >
        <p className="text-[0.875rem] font-medium opacity-75">{c.tile.small}</p>
        <p aria-hidden className="whitespace-nowrap text-[19cqw] font-semibold leading-[0.9] tracking-[-0.04em]">
          {c.tile.big}
        </p>
      </div>
    );
  }

  if (c.pending) {
    return (
      <div
        className="flex aspect-[16/10] flex-col justify-end rounded-[12px] p-[clamp(1.25rem,3.4vw,2.75rem)]"
        style={{ background: CREAM, color: "#0b0d12" }}
      >
        <p className="text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          {c.pending.title}
        </p>
        <p className="mt-3 max-w-[44ch] text-[0.9375rem] leading-relaxed text-[#0b0d12]/70">{c.pending.body}</p>
      </div>
    );
  }

  if (c.clip) {
    // one landscape preview on the mat (Skymark's conclave film); its own player: play in view, pause off screen
    return (
      <ReelPlayer>
        <ClipMat clip={c.clip} who={who} color={color} ink={ink} />
      </ReelPlayer>
    );
  }

  if (c.pair) {
    const [one, two] = c.pair;
    return (
      <figure>
        <div
          className={cn("grid grid-cols-2 gap-[clamp(0.5rem,1.6vw,1.25rem)] rounded-[12px]", MAT)}
          style={{ background: color }}
        >
          {[one, two].map((img) => (
            <Frame
              key={img.src}
              img={img}
              caption={false}
              aspect="3/4"
              sizes="(min-width: 1600px) 400px, (min-width: 1024px) 26vw, 44vw"
              boxClassName="rounded-[6px] ring-black/10"
            />
          ))}
        </div>
        <figcaption className="mt-3 text-[0.8125rem] leading-snug text-fg-3">
          {one.caption} · {two.caption}
          {one.kind === "frame" ? <span> · Frames from the films</span> : null}
        </figcaption>
      </figure>
    );
  }

  if (!c.image) return null;
  const second = c.second;
  const phone = second ? isPortrait(second) : false;
  // a still of a website we built (`live`, H19) becomes the site itself, scrolling (captureFor applies the ZAJEL gate)
  const mainCap = liveCapture(c.image);
  const secondCap = second ? liveCapture(second) : undefined;
  const mainSizes = second
    ? phone
      ? "(min-width: 1600px) 640px, (min-width: 1024px) 41vw, 72vw"
      : "(min-width: 1600px) 690px, (min-width: 1024px) 44vw, 77vw"
    : "(min-width: 1600px) 820px, (min-width: 1024px) 52vw, 92vw";
  const secondSizes = phone ? "(min-width: 1024px) 200px, 24vw" : "(min-width: 1024px) 420px, 46vw";
  // one Pause for the figure, on its caption line (the phone inset would cover a browser bar's control)
  const alive = Boolean(mainCap || secondCap);

  const figure = (
    <figure>
      <div
        className={cn("relative rounded-[12px]", MAT, second && !phone && "pb-[18%]")}
        style={{ background: color }}
      >
        {mainCap ? (
          <SiteScroll
            site={siteProps(mainCap, deviceOf(c.image), { alt: true, domain: true })}
            frame={isPortrait(c.image) ? "phone" : "browser"}
            sizes={mainSizes}
            className={second ? (phone ? "w-[78%]" : "w-[84%]") : undefined}
          />
        ) : (
          <Frame
            img={c.image}
            caption={false}
            aspect={clampRatio(c.image)}
            sizes="(min-width: 1600px) 820px, (min-width: 1024px) 52vw, 92vw"
            className={second ? (phone ? "w-[78%]" : "w-[84%]") : undefined}
            boxClassName="rounded-[6px] ring-black/10"
          />
        )}
        {second ? (
          <div
            className={cn(
              "absolute bottom-[clamp(0.5rem,2vw,1.75rem)] right-[clamp(0.5rem,2vw,1.75rem)]",
              // a living phone brings its own black bezel; a still sits on a mat-coloured edge
              secondCap && phone ? "" : "rounded-[9px] p-1 sm:p-1.5",
              phone ? "w-[26%]" : "w-[52%]",
            )}
            style={secondCap && phone ? undefined : { background: color }}
          >
            {secondCap ? (
              <SiteScroll
                site={siteProps(secondCap, deviceOf(second), { alt: true, domain: true })}
                frame={phone ? "phone" : "browser"}
                // the inset keeps the still's shape, so the mat never grows
                aspect={phone ? 9 / 17 : "viewport"}
                sizes={secondSizes}
              />
            ) : (
              <Frame
                img={second}
                caption={false}
                aspect={phone ? "9/17" : "16/10"}
                sizes={secondSizes}
                boxClassName="rounded-[6px] ring-black/10"
              />
            )}
          </div>
        ) : null}
      </div>
      <figcaption
        className={cn(
          "mt-3 text-[0.8125rem] leading-snug text-fg-3",
          alive && "flex items-start justify-between gap-4",
        )}
      >
        <span>
          {c.image.caption}
          {second?.caption ? <span> · Inset: </span> : null}
          {second?.caption}
        </span>
        {alive ? <MotionControl label="the site preview" /> : null}
      </figcaption>
    </figure>
  );

  if (!alive) return figure;
  // one Pause for the figure; a desktop and a phone frame of the same site scroll in step
  return (
    <MotionGroup>
      {mainCap && secondCap ? <SiteScrollGroup mode="sync">{figure}</SiteScrollGroup> : figure}
    </MotionGroup>
  );
}

const isPortrait = (img: CaseImage) => !!img.width && !!img.height && img.height > img.width;
const deviceOf = (img: CaseImage): "desktop" | "mobile" => (isPortrait(img) ? "mobile" : "desktop");
const liveCapture = (img: CaseImage) => (img.live ? captureFor({ caseStudy: img.live }) : undefined);

/** Keep very tall captures from towering over their text column */
function clampRatio(img: CaseImage): string | undefined {
  if (!img.width || !img.height) return "16/10";
  return img.height / img.width > 0.9 ? "10/9" : `${img.width}/${img.height}`;
}
