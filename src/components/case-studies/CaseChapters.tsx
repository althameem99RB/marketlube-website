/**
 * The story: chapters as an editorial scroll. Full chapters alternate text
 * and a real capture set on a flat colour mat (the colour doubles as the
 * chapter marker — no numbering). Runs of text-only chapters collapse into
 * a three-up row; `compact` chapters (ZAJEL) sit two-up with a photo.
 * Special visuals: a plain cream text block for a chapter whose visual is
 * not ready (`pending`: no "coming soon" label, never a mock), a
 * typographic tile, and the labelled customs concept screen. A lone
 * text-only chapter gets a full-width statement row (SoloChapter).
 *
 * Phones (< 768): each chapter shows its first paragraph; the rest of the
 * copy and any bullet list fold behind one "Read more" row (native
 * <details>, still in the HTML, always open from md up). Runs of short
 * text chapters and the compact photo chapters become a swipe rail (peek +
 * progress) instead of a long stack, and so do the full chapters after the
 * first two (FULL_IN_FLOW): each rides the rail as a card, capture on top,
 * title at h3 size. Desktop never changes. Every chapter carries an id
 * (chapterId) for the ChapterRail jump links.
 */
import type { CSSProperties, ReactNode } from "react";
import type { CaseChapter, CaseImage, CaseStudy, CaseStudySlug } from "@/content/case-studies";
import { Disclosure } from "@/components/ui/Disclosure";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { cn } from "@/lib/cn";
import { CustomsConcept } from "./CustomsConcept";
import { Frame } from "./Frame";
import { InView } from "./InView";
import s from "./case.module.css";

const SECOND: Record<CaseStudySlug, string> = {
  xale: "#4cc9ff",
  clarix: "#280cf2",
  diyes: "#ffd23f",
  "tasheel-moral-academy": "#ffd23f",
  willmount: "#3cd282",
  reelsbuddy: "#ff5b4a",
  zajel: "#4cc9ff",
};
const CREAM = "#f1ece2";

export const inkOn = (bg: string) => (bg.toLowerCase() === "#280cf2" ? "#ffffff" : "#0b0d12");
const i = (n: number) => ({ "--i": n }) as CSSProperties;
const paras = (body: string) => body.split(/\n\n+/).filter(Boolean);

/** Anchor id for a chapter (ChapterRail jump links) */
export const chapterId = (c: Pick<CaseChapter, "eyebrow">) =>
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
  "relative no-scrollbar max-md:flex max-md:items-start max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:overscroll-x-contain max-md:-ml-[var(--pad-l)] max-md:-mr-[var(--pad-r)] max-md:pl-[var(--pad-l)] max-md:pr-[var(--pad-r)] max-md:scroll-pl-[var(--pad-l)] max-md:scroll-pr-[var(--pad-r)]";
const RAIL_ITEM = "max-md:w-[calc(100%-3.5rem)] max-md:shrink-0 max-md:snap-start";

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
 * A chapter's copy: the first paragraph always shows; on phones the rest
 * (and the bullet list) folds behind "Read more". From md up the fold is
 * open and its summary hidden (only where ::details-content works, so
 * older browsers keep a usable fold-out instead of losing the text).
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
          openFrom="md"
          summary="Read more"
          summaryOpen="Show less"
          className="mt-2 md:mt-0"
          summaryClassName={s.phoneOnly}
          contentClassName="md:pt-0"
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
  | { type: "fullRail"; chapters: CaseChapter[]; n: number }
  | { type: "text"; chapters: CaseChapter[]; n: number }
  | { type: "compact"; chapters: CaseChapter[]; n: number };

/** Phones keep this many full chapters in the flow; the ones after ride a rail */
const FULL_IN_FLOW = 2;

function group(chapters: CaseChapter[]): Block[] {
  const blocks: Block[] = [];
  chapters.forEach((c, n) => {
    const visual = c.image || c.tile || c.pending || c.concept;
    const kind: Block["type"] = c.compact ? "compact" : visual ? "full" : "text";
    const last = blocks[blocks.length - 1];
    if (kind === "full") blocks.push({ type: "full", chapter: c, n });
    else if (last && last.type === kind) last.chapters.push(c);
    else blocks.push({ type: kind, chapters: [c], n });
  });
  return railFull(blocks);
}

/**
 * Full chapters past FULL_IN_FLOW that follow one another share one phone
 * rail (a lone one stays a plain chapter: a rail of one is no rail).
 */
function railFull(blocks: Block[]): Block[] {
  const out: Block[] = [];
  let seen = 0;
  for (const b of blocks) {
    if (b.type !== "full") {
      out.push(b);
      continue;
    }
    seen += 1;
    const last = out[out.length - 1];
    if (seen <= FULL_IN_FLOW) out.push(b);
    else if (last?.type === "fullRail") last.chapters.push(b.chapter);
    else out.push({ type: "fullRail", chapters: [b.chapter], n: b.n });
  }
  return out.map((b) =>
    b.type === "fullRail" && b.chapters.length === 1 ? { type: "full", chapter: b.chapters[0], n: b.n } : b,
  );
}

export function CaseChapters({ cs }: { cs: CaseStudy }) {
  const palette = [cs.color, CREAM, SECOND[cs.slug]];
  const blocks = group(cs.chapters);
  let full = 0;

  return (
    <section aria-label={`The ${cs.name} story`} className="container-wide section-y">
      <div className="flex flex-col gap-12 md:gap-[clamp(4.5rem,9vw,8.5rem)]">
        {blocks.map((b) => {
          if (b.type === "full") {
            const color = palette[full % palette.length];
            const flip = full % 2 === 1;
            full += 1;
            return <FullChapter key={b.n} c={b.chapter} color={color} flip={flip} />;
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
                  return <FullChapter key={c.title} c={c} color={color} flip={flip} railed />;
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
                      pClassName="mt-4 max-w-[52ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2"
                    />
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
        })}
      </div>
    </section>
  );
}

/**
 * A lone text chapter (DiYES, TasHeel and Willmount close on "What's next"):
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
      </div>
    </InView>
  );
}

function FullChapter({
  c,
  color,
  flip,
  railed = false,
}: {
  c: CaseChapter;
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
      </div>
      <div className={cn(s.rise, "lg:col-span-7", railed && "max-md:order-first")} style={i(1)}>
        <Visual c={c} color={color} />
      </div>
    </InView>
  );
}

const MAT = "p-[clamp(0.75rem,2.6vw,2.25rem)]";

function Visual({ c, color }: { c: CaseChapter; color: string }) {
  const ink = inkOn(color);

  if (c.concept === "customs-portal") {
    return (
      <figure>
        <div className={cn("rounded-[12px]", MAT)} style={{ background: color, color: ink }}>
          <p className="mb-3 text-[0.8125rem] font-semibold sm:mb-4">Concept screen · sample data</p>
          <CustomsConcept />
        </div>
        <figcaption className="mt-3 text-[0.8125rem] leading-snug text-fg-3">
          An illustrative concept with sample data, not ZAJEL&apos;s live system.
        </figcaption>
      </figure>
    );
  }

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

  if (!c.image) return null;
  const second = c.second;
  const phone = second ? isPortrait(second) : false;

  return (
    <figure>
      <div
        className={cn("relative rounded-[12px]", MAT, second && !phone && "pb-[18%]")}
        style={{ background: color }}
      >
        <Frame
          img={c.image}
          caption={false}
          aspect={clampRatio(c.image)}
          sizes="(min-width: 1600px) 820px, (min-width: 1024px) 52vw, 92vw"
          className={second ? (phone ? "w-[78%]" : "w-[84%]") : undefined}
          boxClassName="rounded-[6px] ring-black/10"
        />
        {second ? (
          <div
            className={cn(
              "absolute bottom-[clamp(0.5rem,2vw,1.75rem)] right-[clamp(0.5rem,2vw,1.75rem)] rounded-[9px] p-1 sm:p-1.5",
              phone ? "w-[26%]" : "w-[52%]",
            )}
            style={{ background: color }}
          >
            <Frame
              img={second}
              caption={false}
              aspect={phone ? "9/17" : "16/10"}
              sizes={phone ? "(min-width: 1024px) 200px, 24vw" : "(min-width: 1024px) 420px, 46vw"}
              boxClassName="rounded-[6px] ring-black/10"
            />
          </div>
        ) : null}
      </div>
      <figcaption className="mt-3 text-[0.8125rem] leading-snug text-fg-3">
        {c.image.caption}
        {second?.caption ? <span className="text-fg-4"> · Inset: </span> : null}
        {second?.caption}
      </figcaption>
    </figure>
  );
}

const isPortrait = (img: CaseImage) => !!img.width && !!img.height && img.height > img.width;

/** Keep very tall captures from towering over their text column */
function clampRatio(img: CaseImage): string | undefined {
  if (!img.width || !img.height) return "16/10";
  return img.height / img.width > 0.9 ? "10/9" : `${img.width}/${img.height}`;
}
