/**
 * "What's included": the deliverables as an editorial list (hairline rows:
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
 */
import type { Service, ServiceSlug } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/ui/Disclosure";
import { RelayIsland } from "@/components/work-slider/RelayIsland";
import { RelayFrame, SiteTile, StaticControl } from "@/components/work-slider/static";
import type { LayerSlide } from "@/components/work-slider/relay";
import { deal, siteProps, sites, slides, toClient, type ClientSite } from "@/lib/work-slides";
import { inSentence } from "@/lib/lower";
import { cn } from "@/lib/cn";
import { numberWord } from "./service-meta";
import type { Look } from "./looks";
import { Caption, PicFill } from "./pic";

/** No real work to show (IT support) or a gated service (no mobile website stands in for an app): curated, still */
const CURATED: ServiceSlug[] = ["it-support", "app-development"];

type GalleryFeed = { cells: [LayerSlide[], LayerSlide[], LayerSlide[]]; sites?: ClientSite[] };

function galleryFeed(service: Service): GalleryFeed | null {
  if (CURATED.includes(service.slug)) return null;
  const list = slides({ services: [service.slug] }, { salt: `included:${service.slug}`, head: 3, max: 12, perClient: 3 });
  if (!list.length) return null;
  const [a, b, c] = deal(list, ["wide", "square", "square"]);
  const pic = (x: (typeof list)[number]) => toClient(x, { href: false, ratio: false });
  const kind = service.slug === "web-development" ? "website" : service.slug === "ecommerce-development" ? "store" : null;
  const caps = kind ? sites({ kind, salt: `included:${service.slug}`, max: 6 }).map((c) => siteProps(c, "desktop")) : [];
  return { cells: [a.map(pic), b.map(pic), c.map(pic)], sites: caps.length ? caps : undefined };
}

const BIG = "(min-width: 1360px) 520px, (min-width: 1024px) 38vw, 100vw";
const SMALL = "(min-width: 1360px) 255px, (min-width: 1024px) 19vw, 50vw";
const STRIP_BIG = "(min-width: 640px) 100vw, 32vw";
const STRIP_SMALL = "(min-width: 640px) 50vw, 32vw";

/**
 * One big picture over two small ones. `strip`: below sm the three sit in
 * one row of equal tiles (captions from sm up), the copy under the list.
 */
function Gallery({
  look,
  feed,
  service,
  className,
  strip = false,
}: {
  look: Look;
  feed: GalleryFeed | null;
  service: Service;
  className?: string;
  strip?: boolean;
}) {
  const [big, ...small] = look.gallery;
  const cell = (i: number, sizes: string) => {
    const list = feed?.cells[i] ?? [];
    return list.length ? <RelayFrame i={i} slides={list} sizes={sizes} direction="left" /> : null;
  };
  const living = !strip && feed?.sites?.length ? feed.sites : null;
  // a Pause only where something moves (a cell with two or more pieces, or a living site)
  const moves = Boolean(living) || (feed?.cells.some((c, i) => c.length > 1 && !(living && i === 0)) ?? false);
  const name = inSentence(service.name);
  return (
    <div className={cn("grid-cols-2 gap-x-3 gap-y-5", strip && "max-sm:grid-cols-3 max-sm:gap-x-2", className)}>
      <div className={cn("col-span-2", strip && "max-sm:col-span-1")}>
        <div
          className={cn(
            "relative aspect-[16/10] overflow-hidden rounded-[10px] bg-surface-1",
            strip && "max-sm:aspect-[5/6] max-sm:rounded-[8px]",
          )}
        >
          {living ? (
            <SiteTile i={0} sites={living} sizes={BIG} />
          ) : (
            (cell(0, strip ? STRIP_BIG : BIG) ?? <PicFill pic={big} look={look} sizes={strip ? STRIP_BIG : BIG} />)
          )}
        </div>
        {!feed?.cells[0].length && !living && <Caption pic={big} className={cn("mt-2.5", strip && "max-sm:hidden")} />}
      </div>
      {small.map((pic, i) => {
        const moving = cell(i + 1, strip ? STRIP_SMALL : SMALL);
        return (
          <div key={i} className="min-w-0">
            <div
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-[10px] bg-surface-1",
                strip && "max-sm:aspect-[5/6] max-sm:rounded-[8px]",
              )}
            >
              {moving ?? <PicFill pic={pic} look={look} sizes={strip ? STRIP_SMALL : SMALL} />}
            </div>
            {!moving && <Caption pic={pic} className={cn("mt-2.5", strip && "max-sm:hidden")} />}
          </div>
        );
      })}
      {feed && (
        <div className={cn("col-span-2 -mt-2 flex min-h-5 items-center justify-between gap-4", strip && "max-sm:col-span-3")}>
          <p className="text-[0.8125rem] leading-snug text-fg-3">Our work for {name}, newest first</p>
          {moves && <StaticControl label={`the work for ${name}`} />}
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
          <div className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <h2 id="included-title" className="text-display-l text-fg">
                What&rsquo;s included
              </h2>
              <p className="mt-4 max-w-[40ch] text-lead text-fg-2">
                {numberWord(items.length)} parts, scoped to what you need and quoted before anything starts.
              </p>
              <Gallery look={look} feed={feed} service={service} className="mt-10 hidden lg:grid" />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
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
                    <p className="text-[1rem] leading-relaxed text-fg-2">{d.body}</p>
                  </Disclosure>
                </li>
              ))}
            </Reveal>
            <Gallery look={look} feed={feed} service={service} strip className="mt-8 grid md:mt-10 lg:hidden" />
          </div>
        </div>
    </section>
  );
}
