/**
 * "What's included", or the page's own buyer question over the same list
 * (Service.includedTitle, push 25: one question heading per IT page, in
 * eight shapes; the H2 keeps its #included-title anchor): the deliverables
 * as an editorial list (hairline rows:
 * title left, full description right; nothing clamped) beside a sticky
 * column of real work for this discipline: one big picture and two small
 * ones. On phones the pictures follow the list.
 *
 * The pictures are this service's real work, newest first with a fresh
 * head rotating daily (src/lib/work-slides.ts; docs/progress/
 * work-slider-spec.md 8.2), so a new project or brand study shows up here
 * with no change: the three cells relay it, one cell changing at a time, a
 * chip on each picture naming the client. Web and e-commerce show the sites
 * we built scrolling in the big cell (lg up). A cell the feed can't fill
 * keeps looks.ts' curated picture (placeholders stay uncaptioned); IT
 * support and app development keep their curated gallery, still.
 *
 * Phones (mobile plan §6): each part is a fold-out row with its title
 * visible (native <details>, open from md up where the row reads exactly
 * as before) and the pictures run as one strip of three (it relays too).
 *
 * The gallery is server HTML (each cell's first piece, the site's first
 * screen, the Pause); a tiny island (RelayIsland) loads the movers only
 * when the section is about a screen away, so the page's first load
 * carries none of their code. The Pause shows only where something moves.
 *
 * A cell that shows a film (an AI film, a reel or a reel's still) is a link
 * that opens the whole film, with its sound, in the film viewer, named after
 * the film. A cell that relays is a film link only while a film is on show
 * and no link while another piece is (filmListLink, kept in step by
 * FilmViewerHost); the page's films are one set.
 *
 * A deliverable's body may carry one in-body link (Step.link, rendered by
 * LinkedText: a post that isn't public yet stays plain text until its day).
 * A link with a `film` (one of the Xale product films) opens that film in
 * place, in this page's film set, rather than taking the visitor to the page
 * the film lives on (the viewer reads ?film= only when a page loads).
 *
 * The gallery is rendered once (perf P4: a hidden second copy sent every
 * cell's first frame twice in the markup and twice in the flight data).
 * From lg it sits in the sticky column; below lg the column and its sticky
 * wrapper turn into `contents` and the section grid orders the pieces:
 * title, the list, then the pictures (same spacing as before, the grid gap).
 */
import type { ReactNode } from "react";
import type { Service, ServiceSlug, Step } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/ui/Disclosure";
import { LinkedText, type LinkedFilm } from "@/components/ui/LinkedText";
import { RelayIsland } from "@/components/work-slider/RelayIsland";
import { RelayFrame, SiteTile, StaticControl } from "@/components/work-slider/static";
import type { LayerSlide } from "@/components/work-slider/relay";
import { deal, siteProps, sites, slides, toClient, type ClientSite } from "@/lib/work-slides";
import { inSentence } from "@/lib/lower";
import { cn } from "@/lib/cn";
import { numberWord } from "./service-meta";
import type { Look, Pic } from "./looks";
import { Caption, PicFill, picFilm, SERVICE_FILMS } from "./pic";
import { filmLink, filmListLink, watchName, type FilmItem } from "@/components/film/film-link";
import { saasFilm, slideFilm } from "@/components/film/film-items";
import { saasVideo } from "@/content/showcase/saas-videos";

/** A deliverable link that opens one of the Xale product films in place, in this page's set (Step.link.film) */
function linkFilm(link: Step["link"]): LinkedFilm | undefined {
  if (!link?.film) return undefined;
  const props = filmLink(saasFilm(saasVideo(link.film)), SERVICE_FILMS);
  return { "data-film-open": props["data-film-open"], "data-film-set": props["data-film-set"] };
}

/**
 * No real work to show (IT support), a gated service (no mobile website stands in for an app), or work
 * that lives outside the feed (the Xale product films, which open in full): curated, still
 */
const CURATED: ServiceSlug[] = ["it-support", "app-development", "saas-explainer-videos", "ai-automation"];

type GalleryFeed = {
  cells: [LayerSlide[], LayerSlide[], LayerSlide[]];
  /** each cell's films, in step with its slides (null: not a film) */
  films: (FilmItem | null)[][];
  sites?: ClientSite[];
};

function galleryFeed(service: Service): GalleryFeed | null {
  if (CURATED.includes(service.slug)) return null;
  const list = slides({ services: [service.slug] }, { salt: `included:${service.slug}`, head: 3, max: 12, perClient: 3 });
  if (!list.length) return null;
  const [a, b, c] = deal(list, ["wide", "square", "square"]);
  const pic = (x: (typeof list)[number]) => toClient(x, { href: false, ratio: false });
  const kind = service.slug === "web-development" ? "website" : service.slug === "ecommerce-development" ? "store" : null;
  const caps = kind ? sites({ kind, salt: `included:${service.slug}`, max: 6 }).map((c) => siteProps(c, "desktop")) : [];
  // nothing suits the cells (all portrait reels, say): the curated gallery shows with its own captions,
  // never under "Our work for …, newest first"
  if (!a.length && !b.length && !c.length && !caps.length) return null;
  const films = [a, b, c].map((cell) => cell.map((x) => slideFilm(x) ?? null));
  return { cells: [a.map(pic), b.map(pic), c.map(pic)], films, sites: caps.length ? caps : undefined };
}

// one set of sizes per cell for every width: the sticky column (lg up), two across (sm to lg), the strip of three (phones)
const BIG = "(min-width: 1360px) 520px, (min-width: 1024px) 38vw, (min-width: 640px) 100vw, 32vw";
const SMALL = "(min-width: 1360px) 255px, (min-width: 1024px) 19vw, (min-width: 640px) 50vw, 32vw";
/** the living site shows from lg only */
const BIG_LG = "(min-width: 1360px) 520px, 38vw";

/**
 * One big picture over two small ones; below sm the three sit in one row
 * of equal tiles (captions from sm up). Web and e-commerce: the big cell
 * shows the living sites from lg and its relay cell (or curated picture)
 * below; the hidden one loads nothing (lazy images, the movers run only
 * in view).
 */
function Gallery({
  look,
  feed,
  service,
  className,
}: {
  look: Look;
  feed: GalleryFeed | null;
  service: Service;
  className?: string;
}) {
  const [big, ...small] = look.gallery;
  const cell = (i: number, sizes: string) => {
    const list = feed?.cells[i] ?? [];
    return list.length ? <RelayFrame i={i} slides={list} sizes={sizes} direction="left" defer /> : null;
  };
  /** A cell's frame: a film link when the cell shows a film (its relay's piece on show, or the curated picture's) */
  const frame = (i: number, pic: Pic, className: string, children: ReactNode) => {
    const films = feed?.cells[i].length ? feed.films[i] : null;
    const one = films ? undefined : picFilm(pic);
    const props = films
      ? filmListLink(films, SERVICE_FILMS)
      : one && { ...filmLink(one, SERVICE_FILMS), "aria-label": watchName(one) };
    if (!props) return <div className={className}>{children}</div>;
    return (
      <a {...props} className={cn(className, "block")}>
        {children}
      </a>
    );
  };
  const living = feed?.sites?.length ? feed.sites : null;
  const first = cell(0, BIG) ?? <PicFill pic={big} look={look} sizes={BIG} />;
  // a Pause only where something moves (a cell with two or more pieces, or a living site from lg)
  const cellsMove = feed?.cells.some((c) => c.length > 1) ?? false;
  // mid-sentence: "e-commerce development" (inSentence keeps a capital before a hyphen)
  const name = inSentence(service.name).replace(/^E-commerce\b/, "e-commerce");
  return (
    <div className={cn("grid-cols-2 gap-x-3 gap-y-5 max-sm:grid-cols-3 max-sm:gap-x-2", className)}>
      <div className="col-span-2 max-sm:col-span-1">
        {living ? (
          <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-surface-1 max-sm:aspect-[5/6] max-sm:rounded-[8px]">
            <div className="hidden lg:contents">
              <SiteTile i={0} sites={living} sizes={BIG_LG} />
            </div>
            <div className="contents lg:hidden">{first}</div>
          </div>
        ) : (
          frame(
            0,
            big,
            "relative aspect-[16/10] overflow-hidden rounded-[10px] bg-surface-1 max-sm:aspect-[5/6] max-sm:rounded-[8px]",
            first,
          )
        )}
        {!feed?.cells[0].length && <Caption pic={big} className={cn("mt-2.5 max-sm:hidden", living && "lg:hidden")} />}
      </div>
      {small.map((pic, i) => {
        const moving = cell(i + 1, SMALL);
        return (
          <div key={i} className="min-w-0">
            {frame(
              i + 1,
              pic,
              "relative aspect-[4/3] overflow-hidden rounded-[10px] bg-surface-1 max-sm:aspect-[5/6] max-sm:rounded-[8px]",
              moving ?? <PicFill pic={pic} look={look} sizes={SMALL} />,
            )}
            {!moving && <Caption pic={pic} className="mt-2.5 max-sm:hidden" />}
          </div>
        );
      })}
      {feed && (
        <div className="col-span-2 -mt-2 flex min-h-5 items-center justify-between gap-4 max-sm:col-span-3">
          <p className="text-[0.8125rem] leading-snug text-fg-3">Our work for {name}, newest first</p>
          {(living || cellsMove) && <StaticControl label={`the work for ${name}`} from={cellsMove ? undefined : "lg"} />}
        </div>
      )}
    </div>
  );
}

export function Included({ service, look }: { service: Service; look: Look }) {
  const items = service.deliverables;
  if (!items.length) return null;
  const feed = galleryFeed(service);

  return (
    <section aria-labelledby="included-title" className="container-x section-y" data-motion-group="">
      {feed && <RelayIsland cells={feed.cells} sites={feed.sites ? [feed.sites] : undefined} />}
        <div className="grid gap-8 md:gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 max-lg:contents lg:col-span-5">
            <div className="max-lg:contents lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <div className="min-w-0 max-lg:order-1">
                {/* push 25: the page's buyer question when it has one (Service.includedTitle), set a size down so a
                    ten-word question stays a few lines beside the list; the anchor stays */}
                <h2 id="included-title" className={cn("text-fg", service.includedTitle ? "text-h2 text-pretty" : "text-display-l")}>
                  {service.includedTitle ?? "What\u2019s included"}
                </h2>
                <p data-lint-template="" className="mt-4 max-w-[40ch] text-lead text-fg-2">
                  {numberWord(items.length)} parts, scoped to what you need and quoted before anything starts.
                </p>
              </div>
              {/* the pictures' captions name other pages' work: the sibling-overlap lint leaves them out */}
              <div data-lint-template="" className="contents">
                <Gallery look={look} feed={feed} service={service} className="grid min-w-0 max-lg:order-3 lg:mt-10" />
              </div>
            </div>
          </div>

          <div className="min-w-0 max-lg:order-2 lg:col-span-7">
            <Reveal as="ul" stagger={0.06} className="border-b border-line">
              {items.map((d) => (
                <li key={d.title} className="border-t border-line">
                  <Disclosure
                    summary={d.title}
                    headingAs="h3"
                    openFrom="md"
                    name="included"
                    className="border-b-0 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8 md:py-6"
                    summaryClassName="text-h4 font-semibold md:min-h-0 md:items-start md:py-0"
                    contentClassName="pb-5 md:pb-0"
                  >
                    <p className="text-[1rem] leading-relaxed text-fg-2">
                      <LinkedText text={d.body} link={d.link} film={linkFilm(d.link)} />
                    </p>
                  </Disclosure>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
    </section>
  );
}
