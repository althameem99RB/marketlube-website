/**
 * Service hero strip — the home work wall in miniature: four tiles of real
 * work for this discipline, one of them the flat colour tile with its
 * craft word. Phones (mobile plan §5.5): one strip of three tiles,
 * ≤ 160 px tall — a placeholder photo is the tile that steps aside (still
 * in the HTML). Four across from sm, desktop a wide · square · tall · tall
 * rhythm on 12 columns. At most one reel, and it only plays while in view
 * (InViewVideo budget).
 *
 * The pictures are this service's real work, newest first with a fresh head
 * rotating daily (src/lib/work-slides.ts serviceSlides), so a new project,
 * brand study, AI film or case-study still shows up here with no change
 * (founder, 30 Sep 2026: the sections showed our old work). The first
 * picture tile is a still (the phone LCP candidate; or the look's own reel
 * or film, which already moves); the other picture tiles relay the rest of
 * the feed, one tile changing at a time every 3.4 s, after the page has
 * loaded (RelayIsland afterLoad), a chip on each picture naming the client.
 * Same tile boxes as before (no layout shift); a tile the feed can't fill
 * keeps looks.ts' curated picture (placeholders stay uncaptioned). IT
 * support (no real work) and app development (gated) keep the curated wall,
 * captioned under each tile as before.
 *
 * The feed's pictures load right after the page's first contentful paint,
 * never with the HTML (RelayFrame `defer`, then AFTER_PAINT, a few bytes of
 * inline script; RelayIsland restores them too, at hydration, after a
 * client-side navigation and in development, where an early change would
 * read as a hydration mismatch). Fetched with the HTML, the local files finished before
 * the hero copy painted and counted against the phone LCP (/services/branding,
 * 2 Oct 2026); a frame later they are still in before the wall's own 0.55 s
 * fade-in. Without JavaScript, <noscript> keeps them.
 *
 * One quiet line under the wall says what the pictures are and holds the
 * Pause (WCAG 2.2.2), only when something moves. The first tile carries
 * data-wall-static: the one tile a living capture may sit over.
 *
 * When that first tile is a still of a website we built (a store's home
 * page, Clarix's BCA guide, Xale's ranking pages; src/lib/live-stills.ts),
 * the site's own page scrolls over it from lg up, where the tile is wide
 * (LiveSlot + LiveStillIsland, after the page has loaded and gone idle; the
 * still stays the poster and the LCP), its chip drawn again over the page.
 * It shares the wall's Pause, or holds its own in the same place when no
 * tile relays.
 *
 * A tile that shows a film (an AI film, a reel or a reel's still) is a link
 * that opens the whole film, with its sound, in the film viewer: on phones
 * these tiles are small thumbnails and the press is the way to watch. A
 * relay cell with films among its pieces is a film link only while a film
 * is on show, named after that film (a hovered or focused cell holds
 * still), and no link while another piece is; every film on the page is
 * one set (SERVICE_FILMS).
 */
import { hasFilm, media } from "@/content/media";
import type { ServiceSlug } from "@/content/types";
import { LiveStillIsland, RelayIsland } from "@/components/work-slider/RelayIsland";
import { ChipText, RelayFrame, StaticControl } from "@/components/work-slider/static";
import { LivePause, LiveSlot } from "@/components/work-slider/LiveStill";
import type { LayerSlide } from "@/components/work-slider/relay";
import ws from "@/components/work-slider/work-slider.classes";
import { daysBetween, FRESH_DAYS, serviceSlides, today, toClient, type WorkSlide } from "@/lib/work-slides";
import { liveMedia, liveStill, type LiveStill } from "@/lib/live-stills";
import { inSentence } from "@/lib/lower";
import { cn } from "@/lib/cn";
import type { Look, Pic } from "./looks";
import { Caption, PicFill, picFilm, SERVICE_FILMS } from "./pic";
import { filmLink, filmListLink, watchName, type FilmItem, type FilmListLinkProps } from "@/components/film/film-link";
import { slideFilm } from "@/components/film/film-items";

const SLOT = [
  { cls: "lg:col-span-5", sizes: "(min-width: 1360px) 540px, (min-width: 1024px) 40vw, (min-width: 640px) 24vw, 32vw", video: 720 },
  { cls: "lg:col-span-3", sizes: "(min-width: 1360px) 330px, (min-width: 640px) 24vw, 32vw", video: 540 },
  { cls: "lg:col-span-2", sizes: "(min-width: 1360px) 220px, (min-width: 1024px) 16vw, (min-width: 640px) 24vw, 32vw", video: 480 },
  { cls: "lg:col-span-2", sizes: "(min-width: 1360px) 220px, (min-width: 1024px) 16vw, (min-width: 640px) 24vw, 32vw", video: 480 },
] as const;

/**
 * Each slot's shape at lg (wide about 1.8:1, square about 1.1:1, tall about 0.7:1); below lg
 * every tile is portrait (3:4, 5:6 on phones). A piece that suits its slot goes there first;
 * any piece may fill a slot rather than leave new work out (the tile crops it to its centre).
 */
type Shape = "wide" | "square" | "tall";
const SHAPE: Shape[] = ["wide", "square", "tall", "tall"];
const suits = (shape: Shape, r: number) => (shape === "tall" ? r <= 1.35 : r >= 0.95);

/**
 * No real work to show (IT support), a gated service (no mobile website stands in for an app), or work
 * that lives outside the feed (the Xale product films on the SaaS videos and AI automation pages, each
 * tile a film that opens in full): the curated wall
 */
const CURATED: ServiceSlug[] = ["it-support", "app-development", "saas-explainer-videos", "ai-automation"];

/** The look's own reel or film that plays in place: it keeps its tile (the wall's one video; a lost film's still never plays) */
function plays(pic: Pic): boolean {
  if (pic.kind === "film") return Boolean(pic.play);
  return pic.kind === "media" && hasFilm(media[pic.id]);
}

/** The feed id of a curated picture, so the relay never shows it beside itself */
function feedId(pic: Pic): string | undefined {
  if (pic.kind === "media" || pic.kind === "still") return `p:${pic.id}`;
  if (pic.kind === "film") return `f:${pic.id}`;
  return undefined;
}

/** "Client · what" for real curated work; nothing for a placeholder or the colour tile */
function picLabel(pic: Pic): string | undefined {
  if (pic.kind === "word" || pic.kind === "photo") return undefined;
  return pic.client ? `${pic.client} · ${pic.what}` : pic.what.charAt(0).toUpperCase() + pic.what.slice(1);
}

type Tile =
  | { kind: "pic"; pic: Pic; label?: string }
  | { kind: "still"; slide: LayerSlide; film?: FilmItem }
  | { kind: "relay"; i: number; slides: LayerSlide[]; films: (FilmItem | null)[] };

/**
 * A tile's film link, named after its film (undefined when it shows no film). A relay cell's
 * link follows the piece on show: a film link while a film is on show, no link while another
 * piece is (filmListLink; FilmViewerHost keeps it in step as the cell changes).
 */
function tileLink(t: Tile): FilmListLinkProps | undefined {
  if (t.kind === "relay") return filmListLink(t.films, SERVICE_FILMS);
  const film = t.kind === "still" ? t.film : picFilm(t.pic);
  return film && { ...filmLink(film, SERVICE_FILMS), "aria-label": watchName(film) };
}

const layer = (s: WorkSlide, alt: boolean): LayerSlide => toClient(s, { href: false, ratio: false, alt });

/**
 * The wall from the feed: the word tile stays where the look puts it; the first picture slot is
 * a still (the newest piece that suits it), the others relay the rest in turn, each taking the
 * next piece that suits its shape and whose client the tiles beside it aren't showing.
 */
function buildWall(look: Look, feed: WorkSlide[]): { tiles: Tile[]; cells: LayerSlide[][]; first?: number } {
  const wall = look.wall;
  const slots = wall.map((_, i) => i).filter((i) => wall[i].kind !== "word");
  const [first, ...rest] = slots;
  const tiles: Tile[] = wall.map((pic) => ({ kind: "pic", pic, label: picLabel(pic) }));
  let pool = [...feed];
  let still: WorkSlide | undefined;

  // the first picture tile: the look's playing reel or film, else the newest piece that suits it
  // (among the first three; one whose website comes alive over it first, live-stills.ts, so the
  // wall's one still tile moves where it can), else the look's own named work, else the newest piece
  if (first != null) {
    const own = wall[first];
    const head = pool.slice(0, 3);
    const fits = (s: WorkSlide) => suits(SHAPE[first], s.ratio);
    let k = head.findIndex((s) => fits(s) && liveStill(s.src));
    if (k < 0) k = head.findIndex(fits);
    // real work the look names (a client-less key visual or a placeholder never holds the tile)
    const ownNamed = own.kind !== "word" && own.kind !== "photo" && Boolean(own.client);
    if (plays(own) || (k < 0 && ownNamed)) {
      // the same picture never shows again in a relay beside it (a media key, a film, or a /public file)
      const ownSrc = own.kind === "file" ? own.src : undefined;
      pool = pool.filter((s) => s.id !== feedId(own) && s.src !== ownSrc);
    } else if (pool.length) {
      [still] = pool.splice(Math.max(0, k), 1);
      tiles[first] = { kind: "still", slide: layer(still, true), film: slideFilm(still) };
    }
  }

  // the still's client never shows in the other tiles while the feed has enough other work
  if (still?.client) {
    const others = pool.filter((s) => s.client !== still!.client);
    if (others.length >= rest.length * 2) pool = others;
  }

  // the other picture tiles: the rest of the feed in turn, round by round
  const day = today();
  const fresh = (s: WorkSlide) => daysBetween(s.added, day) <= FRESH_DAYS;
  const lists: WorkSlide[][] = rest.map(() => []);
  while (pool.length && lists.length) {
    for (let c = 0; c < lists.length && pool.length; c++) {
      const r = lists[c].length;
      // what can sit beside this piece: the still, this tile's last piece, the other tiles' rounds r - 1 and r
      const near = new Set<string>();
      if (still?.client) near.add(still.client);
      const prev = lists[c][r - 1]?.client;
      if (prev) near.add(prev);
      lists.forEach((l, o) => {
        if (o === c) return;
        for (const x of [l[r - 1], l[r]]) if (x?.client) near.add(x.client);
      });
      const shape = SHAPE[rest[c]];
      const window = pool.slice(0, 6);
      const free = (s: WorkSlide) => !(s.client && near.has(s.client));
      let i = window.findIndex((s) => suits(shape, s.ratio) && free(s));
      // a tall tile looks further for new work that suits it before it crops a landscape piece
      if (i < 0 && shape === "tall") i = pool.findIndex((s) => fresh(s) && suits(shape, s.ratio) && free(s));
      if (i < 0) i = window.findIndex(free);
      if (i < 0) i = window.findIndex((s) => suits(shape, s.ratio));
      lists[c].push(pool.splice(Math.max(0, i), 1)[0]);
    }
  }

  const cells: LayerSlide[][] = [];
  rest.forEach((slot, c) => {
    const list = lists[c];
    if (!list.length) return; // the feed can't fill it: the curated picture stays
    if (list.length === 1) {
      tiles[slot] = { kind: "still", slide: layer(list[0], true), film: slideFilm(list[0]) };
      return;
    }
    const slides = list.map((s, k) => layer(s, k === 0));
    tiles[slot] = { kind: "relay", i: cells.length, slides, films: list.map((s) => slideFilm(s) ?? null) };
    cells.push(slides);
  });
  return { tiles, cells, first };
}

/** A chip over a curated picture (the same look as a relay cell's), hidden in a narrow tile */
function TileChip({ label }: { label: string }) {
  return (
    <span aria-hidden className={cn(ws.relay, "pointer-events-none")}>
      <span className={ws.chips}>
        <span className={ws.chip}>
          <ChipText label={label} />
        </span>
      </span>
    </span>
  );
}

/** Phone strip: the tile to fold away — a placeholder photo if there is one, else the last */
function phoneHidden(tiles: Tile[]): number {
  const photo = tiles.findIndex((t) => t.kind === "pic" && t.pic.kind === "photo");
  return photo >= 0 ? photo : tiles.length - 1;
}

const BOX =
  "relative aspect-[5/6] overflow-hidden rounded-[8px] bg-surface-1 sm:aspect-[3/4] sm:rounded-[10px] lg:aspect-auto lg:h-[17rem] xl:h-[20rem]";
const GRID = "grid grid-cols-3 gap-x-2 sm:grid-cols-4 sm:gap-x-3 sm:gap-y-5 md:gap-x-4 lg:grid-cols-12";

/** The curated wall, captioned under each tile (IT support, app development, or no feed at all) */
function CuratedWall({ look }: { look: Look }) {
  const tiles: Tile[] = look.wall.map((pic) => ({ kind: "pic", pic }));
  const hide = phoneHidden(tiles);
  return (
    // four across from sm (Fold open, small tablets): a 2 × 2 of 4:5 tiles was ~800 px of pictures there
    <ul className={GRID}>
      {look.wall.map((pic, i) => {
        const fill = <PicFill pic={pic} look={look} sizes={SLOT[i].sizes} videoWidth={SLOT[i].video} />;
        const link = tileLink({ kind: "pic", pic });
        return (
          <li key={i} className={cn("min-w-0", SLOT[i].cls, i === hide && "max-sm:hidden")}>
            {link ? (
              <a {...link} className={cn(BOX, "block")}>
                {fill}
              </a>
            ) : (
              <div className={BOX}>{fill}</div>
            )}
            <Caption pic={pic} className="mt-2.5 max-sm:hidden" />
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The wall's pieces: the still and up to five that relay (two or three tiles, two or three
 * each). The relay's slides ride in the page's HTML, so the pool stays small (the
 * /services/branding phone LCP budget, 2 Oct 2026); the fresh head still rotates daily,
 * so over the days every recent piece takes its turn here.
 */
const WALL_MAX = 6;

/**
 * The wall's deferred pictures (img[data-src], RelayFrame `defer`) get their sources two frames
 * after the page's first contentful paint (the Paint Timing entry; the load event if that never
 * comes), so they never compete with the hero copy, and are in well before the wall fades in.
 * Animation frames alone are not enough: the first frames can paint nothing yet (fonts), and
 * pictures fetched then still finished before the copy painted. Inline on purpose: it needs no
 * bundle and runs before hydration. The wall is the <ul> just before it. A 3 s timer is the backstop
 * (18 Nov 2026: two wall tiles showed the broken-image icon on the live site): a load event held up
 * by a slow file, or no paint entry, never leaves a tile without its picture.
 */
const AFTER_PAINT = `(()=>{var w=document.currentScript&&document.currentScript.previousElementSibling;if(!w)return;var done=0;function go(){if(done)return;done=1;w.querySelectorAll("img[data-src]").forEach(function(i){var d=i.dataset;if(d.sizes)i.sizes=d.sizes;if(d.srcset)i.srcset=d.srcset;i.src=d.src||"";i.removeAttribute("data-src");i.removeAttribute("data-srcset");i.removeAttribute("data-sizes")})}function later(){requestAnimationFrame(function(){requestAnimationFrame(go)})}try{var o=new PerformanceObserver(function(l){if(l.getEntriesByName("first-contentful-paint").length){o.disconnect();later()}});o.observe({type:"paint",buffered:true})}catch(e){}addEventListener("load",go,{once:true});setTimeout(go,3000)})()`;

export function HeroWall({ look }: { look: Look }) {
  const slug = look.slug;
  const feed =
    slug && !CURATED.includes(slug) ? serviceSlides(slug, { salt: `hero:${slug}`, head: 3, max: WALL_MAX, perClient: 3 }) : [];
  if (!feed.length) return <CuratedWall look={look} />;

  const { tiles, cells, first } = buildWall(look, feed);
  const hide = phoneHidden(tiles);
  const moves = cells.length > 0;
  // the first tile, when it shows a website we built: alive from lg (wide there; a narrow portrait tile
  // below lg would shrink a desktop page to a thumbnail), its chip drawn again over the page
  const lead = first != null ? tiles[first] : undefined;
  const firstLive: { live: LiveStill; chip?: string } | undefined = (() => {
    if (lead?.kind === "still") {
      const live = liveStill(lead.slide.src);
      return live ? { live, chip: lead.slide.label } : undefined;
    }
    if (lead?.kind !== "pic") return undefined;
    const pic = lead.pic;
    const live = pic.kind === "file" ? liveStill(pic.src) : pic.kind === "media" ? liveMedia(pic.id) : undefined;
    return live ? { live, chip: lead.label } : undefined;
  })();
  // mid-sentence: "e-commerce development" (inSentence keeps a capital before a hyphen)
  const name = inSentence(look.name ?? "this service").replace(/^E-commerce\b/, "e-commerce");
  // a placeholder photo the feed couldn't replace: the line never calls it our work
  const photo = tiles.some((t) => t.kind === "pic" && t.pic.kind === "photo");
  return (
    <div data-motion-group="">
      {moves && <RelayIsland cells={cells} afterLoad />}
      {firstLive && <LiveStillIsland />}
      {/* four across from sm (Fold open, small tablets): a 2 × 2 of 4:5 tiles was ~800 px of pictures there */}
      <ul className={GRID}>
        {tiles.map((t, i) => {
          const fill = (
            <>
              {t.kind === "relay" ? (
                <RelayFrame i={t.i} slides={t.slides} sizes={SLOT[i].sizes} direction="left" defer />
              ) : t.kind === "still" ? (
                <RelayFrame i={-1} slides={[t.slide]} sizes={SLOT[i].sizes} defer={moves} />
              ) : (
                <>
                  <PicFill pic={t.pic} look={look} sizes={SLOT[i].sizes} videoWidth={SLOT[i].video} />
                  {t.label && <TileChip label={t.label} />}
                </>
              )}
              {i === first && firstLive && (
                <LiveSlot live={firstLive.live} sizes={SLOT[i].sizes} chip={firstLive.chip} className="max-lg:hidden" />
              )}
            </>
          );
          const still = i === first && t.kind !== "relay" ? "" : undefined;
          // a living website never shares a tile with a film: the film link only wraps a tile without one
          const link = i === first && firstLive ? undefined : tileLink(t);
          return (
            <li key={i} className={cn("min-w-0", SLOT[i].cls, i === hide && "max-sm:hidden")}>
              {link ? (
                <a {...link} className={cn(BOX, "block")} data-wall-static={still}>
                  {fill}
                </a>
              ) : (
                <div className={BOX} data-wall-static={still}>
                  {fill}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {/* production only: in development an attribute changed before hydration reads as a mismatch */}
      {moves && process.env.NODE_ENV === "production" && <script dangerouslySetInnerHTML={{ __html: AFTER_PAINT }} />}
      {(moves || !photo || firstLive) && (
        <div className={cn("mt-2.5 flex min-h-5 items-center justify-between gap-4 sm:mt-3", !moves && "max-sm:hidden")}>
          {!photo && <p className="text-[0.8125rem] leading-snug text-fg-3 max-sm:hidden">Our work for {name}, newest first</p>}
          {moves && <StaticControl label={`the work for ${name}`} className="ml-auto" />}
          {/* nothing relays: the living first tile (lg up) holds its own Pause in the same place */}
          {!moves && firstLive && <LivePause label={`the work for ${name}`} from="lg" className="ml-auto" />}
        </div>
      )}
    </div>
  );
}
