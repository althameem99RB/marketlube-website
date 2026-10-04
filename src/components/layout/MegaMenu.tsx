"use client";

/**
 * Desktop mega menu (lg and up): one floating glass shell for Services and
 * Industries, with a slider of real work on the right.
 *
 * Built to feel instant (before numbers + spec: docs/progress/navbar.md):
 * - The Header mounts the shell on first intent, then keeps it mounted.
 *   Open/close is `data-open` + `inert`; `data-menu` crossfades the two
 *   panels. The panels are memoised, so opening, closing and switching
 *   re-render only the shell's two wrapper divs.
 * - The row highlight never goes through React. A delegated pointerover /
 *   focus handler writes `data-active` in the event itself, and the CSS has
 *   no transition, so the highlight paints on the event's own frame.
 * - The preview is the only React state (inside the memoised <Preview>),
 *   fed through an imperative show(id). It has two layers at most and swaps
 *   only once the new picture has decoded (the module registry below),
 *   changing the caption in the same render. Until then the old picture
 *   stays, so the frame is never empty.
 * - Every link is prefetch={false}. A row is prefetched after 150 ms of
 *   dwell, or on pointerdown, so opening the menu fires no requests.
 * - Glass: one static backdrop-filter layer (the shell). Its blur is never
 *   animated; only the shell's opacity/transform are.
 *
 * The preview is a slider (founder, 30 Sep and 2 Oct 2026: "make it a slider
 * too"). Its pieces are real work chosen on the server (navPreviews() in
 * src/lib/work-slides.ts: up to eight per item, newest first, every client
 * before any repeats). Opening a menu lights no row: the preview slides
 * through recent work. A row (pointer or keyboard focus) shows its item's
 * first piece at once, exactly as before; the slider moves on after 0.8 s,
 * then every 2 s: the next piece pushes in from the right (transform and
 * opacity only) and the caption changes with it. One thin bar per piece
 * shows where it is. The clock is the bar's own CSS animation (its
 * `animationend` steps the slider), so it runs only on the panel on show,
 * with the menu open and the tab visible, and holds while the pointer is on
 * the preview or the keyboard is in it; the pointer on the lists keeps it
 * moving. Holding shows small previous/next arrows (keyboard: the rows are
 * one tab stop walked with the arrow keys, so Tab reaches the lit row's
 * slider and its arrows; ←/→ on the preview; a step by hand is announced).
 * On its way to the preview the pointer crosses other rows: menu aim keeps
 * them from taking the preview over (Panel, AIM_MS). The next piece loads
 * 150 ms after a row change and at once after a step (one image at a time,
 * low priority, never awaited by a row change; the idle slider's second
 * piece comes with the menu's warm-up). Closing the menu returns both panels to
 * the idle slider, out of sight. Reduced motion, ?motion=off, Data Saver
 * and devices with 2 GB of memory or less: no auto-advance; the arrows and
 * the bars still work (the site-wide lite flag, 4 cores or 4 GB, no longer
 * stops it: an ordinary laptop on battery slides).
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type AnimationEvent,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { pillars, type PillarKey } from "@/content/site";
import imageLoader from "@/lib/image-loader";
import { unpackSrc } from "@/components/work-slider/pack";
import { WHOLE_OVER, type MenuKey, type NavIndustry, type NavMarket, type NavPreviews, type NavService, type NavSlide, type NavWord } from "./navTypes";
import s from "./mega.module.css";

/* ———————————————— Previews (real work, or a colour word) ———————————————— */

const INK = "#0b0d12";

/** The idle slider's id (no row lit): recent work */
const IDLE = "~recent";

/**
 * One piece of work in a preview: the exact 640 px URL the registry decodes
 * and the <img> shows; `whole`: a landscape piece (brand pages at 1.56, site
 * stills at 1.6) that the 4:5 frame shows whole instead of cropping its words;
 * `style`: built once per piece, its mat colours when whole, else its focus.
 */
type Pic = { src: string; title: string; cat: string; href: string; whole?: boolean; style?: CSSProperties };

interface Feature {
  id: string;
  /** names the slider for assistive tech ("Branding work", "Recent work") */
  name: string;
  /** newest first; the first shows on a row change, the rest slide in */
  pics: Pic[];
  /** an item with no real work: a flat colour word */
  word?: NavWord;
}

type FeatureMap = ReadonlyMap<string, Feature>;

/** Displayed at 272 CSS px: w_640 covers dpr 2 (≈ 25–40 KB each) */
const PREVIEW_W = 640;

const pic = ([src, title, cat, href, ratio, focus, mat]: NavSlide): Pic => {
  // Wider than WHOLE_OVER, a piece shows whole on a mat: the bands above and below take its own
  // top and bottom edge colours, sampled once on the server (route.ts), so they continue the
  // picture; a cropped piece keeps its focus point
  const whole = !!ratio && ratio > WHOLE_OVER;
  const [top, bottom = top] = whole && mat ? mat.split(" ") : [];
  const style = top
    ? ({ "--mat-t": top, "--mat-b": bottom } as CSSProperties)
    : !whole && focus
      ? { objectPosition: focus }
      : undefined;
  return {
    src: imageLoader({ src: unpackSrc(src), width: PREVIEW_W }),
    title,
    cat,
    href,
    ...(whole ? { whole } : {}),
    ...(style ? { style } : {}),
  };
};

/** Built once per props object (the server layout hands the same objects every render) */
const mapCache = new WeakMap<object, FeatureMap>();

function featureMap(
  ids: { slug: string; name: string }[],
  items: NavPreviews["services"] | undefined,
  table: NavSlide[] | undefined,
  idle: number[] | undefined,
  idleFrom: string,
  fallback: (slug: string, name: string) => NavWord,
): FeatureMap {
  const key = (items ?? ids) as object;
  let map = mapCache.get(key) as Map<string, Feature> | undefined;
  if (!map) {
    const pics = (list: number[]) => (table ? list.map((i) => table[i]).filter(Boolean).map(pic) : []);
    map = new Map(
      ids.map(({ slug, name }): [string, Feature] => {
        const entry = items?.[slug];
        if (Array.isArray(entry)) {
          const list = pics(entry);
          if (list.length) return [slug, { id: slug, name: `${name} work`, pics: list }];
        }
        return [
          slug,
          { id: slug, name: `${name} work`, pics: [], word: entry && !Array.isArray(entry) ? entry : fallback(slug, name) },
        ];
      }),
    );
    // No row lit: recent work (until the menus' data lands, the default item's card)
    const recent = idle ? pics(idle) : [];
    const from = map.get(idleFrom);
    map.set(IDLE, recent.length ? { id: IDLE, name: "Recent work", pics: recent } : { ...(from ?? { pics: [] }), id: IDLE, name: "Recent work" });
    mapCache.set(key, map);
  }
  return map;
}

function servicesMap(services: NavService[], previews?: NavPreviews): FeatureMap {
  return featureMap(services, previews?.services, previews?.slides, previews?.idle?.services, serviceDefault(services), (slug, name) => ({
    word: name.toLowerCase().split(/\s/)[0],
    bg: "#4cc9ff",
    title: name,
    cat: "See the service",
    href: `/services/${slug}`,
  }));
}

function industriesMap(industries: NavIndustry[], previews?: NavPreviews): FeatureMap {
  return featureMap(industries, previews?.industries, previews?.slides, previews?.idle?.industries, industryDefault(industries), (slug, name) => ({
    word: name.toLowerCase().split(/\s/)[0],
    bg: "#4cc9ff",
    title: `${name} playbook`,
    cat: "Channels, budget and the first 90 days",
    href: `/industries/${slug}`,
  }));
}

const DEFAULT_SERVICE = "branding";
const serviceDefault = (services: NavService[]) =>
  services.some((sv) => sv.slug === DEFAULT_SERVICE) ? DEFAULT_SERVICE : (services[0]?.slug ?? "");
const industryDefault = (industries: NavIndustry[]) => industries[0]?.slug ?? "";

/** The action line under the preview, by destination (internal links → →, never ↗) */
function actionFor(href: string) {
  if (href.startsWith("/work") || href.startsWith("/case-studies")) return "View the case";
  if (href.startsWith("/industries/")) return "Open the playbook";
  if (href.startsWith("/ai-videos")) return "Watch the showcase";
  return "See the service";
}

/* ———————————————— Preload registry (survives close/reopen) ———————————————— */

interface Entry {
  /** Held so the decoded bitmap stays in the image cache */
  img: HTMLImageElement;
  ready: Promise<void>;
  done: boolean;
}
const REGISTRY = new Map<string, Entry>();

function load(src: string, high: boolean): Entry {
  const hit = REGISTRY.get(src);
  if (hit) return hit;
  const img = new Image();
  img.decoding = "async";
  img.setAttribute("fetchpriority", high ? "high" : "low");
  img.src = src;
  const entry: Entry = { img, done: false, ready: Promise.resolve() };
  // A failed load still settles: the swap goes ahead (caption right, frame
  // shows its flat fill) instead of pinning the old picture forever.
  const settle = () => {
    entry.done = true;
  };
  entry.ready = img.decode().then(settle, settle);
  REGISTRY.set(src, entry);
  return entry;
}

/**
 * Warm one menu's pictures: the idle slider's first piece at high priority,
 * then each item's FIRST piece at low (the rest load one at a time while
 * the slider shows them). Called on the first pointerenter / focus of a
 * trigger (before the open delay) and at idle for the other menu.
 * Idempotent.
 */
export function preloadMenu(key: MenuKey, services: NavService[], industries: NavIndustry[], previews?: NavPreviews) {
  if (typeof window === "undefined") return;
  const map = key === "services" ? servicesMap(services, previews) : industriesMap(industries, previews);
  const idle = map.get(IDLE)?.pics ?? [];
  if (idle[0]) load(idle[0].src, true);
  for (const f of map.values()) if (f.pics[0]) load(f.pics[0].src, false);
  // the idle slider moves on 0.8 s after the open: its second piece is ready by then
  if (idle[1]) load(idle[1].src, false);
}

/**
 * Just the two idle pictures, at high priority: the pointer has entered
 * the nav, so a menu may be next. Gives the first open a head start of a
 * few hundred ms without fetching whole menus for every pass over the bar.
 */
export function preloadDefaults(services: NavService[], industries: NavIndustry[], previews?: NavPreviews) {
  if (typeof window === "undefined") return;
  for (const map of [servicesMap(services, previews), industriesMap(industries, previews)]) {
    const src = map.get(IDLE)?.pics[0]?.src;
    if (src) load(src, true);
  }
}

/* ———————————————— Open state, for the sliders (no React re-render) ———————————————— */

const menuSignal = {
  open: false,
  shown: "services" as MenuKey,
  subs: new Set<() => void>(),
  set(open: boolean, shown: MenuKey) {
    if (open === this.open && shown === this.shown) return;
    this.open = open;
    this.shown = shown;
    for (const fn of this.subs) fn();
  },
};

/* ———————————————— Shell ———————————————— */

export interface MegaMenuProps {
  open: boolean;
  /** The panel on show (stays set while the shell fades out) */
  shown: MenuKey;
  /** Opened from closed: swap panels without the crossfade */
  fresh: boolean;
  services: NavService[];
  industries: NavIndustry[];
  markets: NavMarket[];
  /** Real work per item, built on the server (layout → Header) */
  previews?: NavPreviews;
  pathname: string;
  /** Close now (a link was followed, or focus left the menu) */
  onNavigate: () => void;
  /** Pointer entered the shell: cancel a pending close */
  onHold: () => void;
  /** Pointer left the shell: close after the grace period */
  onRelease: () => void;
  /** Tab past the last link ("next") or Shift+Tab before the first ("prev") */
  onTabOut: (dir: "next" | "prev") => void;
}

export const MegaMenu = memo(function MegaMenu({
  open,
  shown,
  fresh,
  services,
  industries,
  markets,
  previews,
  pathname,
  onNavigate,
  onHold,
  onRelease,
  onTabOut,
}: MegaMenuProps) {
  // the sliders sleep while closed or while the other panel shows (no panel re-render)
  useEffect(() => {
    menuSignal.set(open, shown);
  }, [open, shown]);
  useEffect(() => () => menuSignal.set(false, menuSignal.shown), []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const slot = e.currentTarget.querySelector<HTMLElement>(`[data-key="${shown}"]`);
    // the rows are one tab stop (the lit row, else the first): only what Tab can reach counts
    const all = Array.from(slot?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []).filter(
      (el) => el.tabIndex >= 0,
    );
    if (!all.length) return;
    if (!e.shiftKey && e.target === all[all.length - 1]) {
      e.preventDefault();
      onTabOut("next");
    } else if (e.shiftKey && e.target === all[0]) {
      e.preventDefault();
      onTabOut("prev");
    }
  };
  // Focus leaving the menu (not to a trigger) closes it
  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    const to = e.relatedTarget as HTMLElement | null;
    if (!to || e.currentTarget.contains(to) || to.closest("[data-mega-trigger]")) return;
    onNavigate();
  };

  return (
    <div
      data-mega
      className={s.shell}
      data-open={open ? "" : undefined}
      data-menu={shown}
      data-fresh={fresh ? "" : undefined}
      inert={!open}
      onPointerEnter={(e) => e.pointerType !== "touch" && onHold()}
      onPointerLeave={(e) => e.pointerType !== "touch" && onRelease()}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
    >
      <div id="mega-services" data-key="services" className={s.slot} inert={shown !== "services"}>
        <ServicesPanel services={services} previews={previews} pathname={pathname} onNavigate={onNavigate} />
      </div>
      <div id="mega-industries" data-key="industries" className={s.slot} inert={shown !== "industries"}>
        <IndustriesPanel
          industries={industries}
          markets={markets}
          previews={previews}
          pathname={pathname}
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
});

/* ———————————————— Panels ———————————————— */

/** Column 1: Grow, then Brand. Column 2: Build. */
const SERVICE_COLUMNS: PillarKey[][] = [["grow", "brand"], ["build"]];

const ServicesPanel = memo(function ServicesPanel({
  services,
  previews,
  pathname,
  onNavigate,
}: {
  services: NavService[];
  previews?: NavPreviews;
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <Panel
      panel="services"
      features={servicesMap(services, previews)}
      onNavigate={onNavigate}
      foot={
        <>
          <Link href="/services" prefetch={false} onClick={onNavigate} className={s.all}>
            All services
            <ArrowRight aria-hidden className={s.arrow} />
          </Link>
          <p className={s.note}>
            Not sure which?{" "}
            <Link href="/contact" prefetch={false} onClick={onNavigate} className={s.noteLink}>
              Tell us the goal
            </Link>
          </p>
        </>
      }
    >
      <div className={s.cols}>
        {SERVICE_COLUMNS.map((group, col) => {
          let row = 0;
          return (
            <div key={col}>
              {group.map((p) => (
                <div key={p} className={s.group}>
                  <p id={`mega-pillar-${p}`} className={s.label}>
                    {pillars[p].label}
                  </p>
                  <ul aria-labelledby={`mega-pillar-${p}`} className={s.list}>
                    {services
                      .filter((sv) => sv.pillar === p)
                      .map((sv) => {
                        const href = `/services/${sv.slug}`;
                        return (
                          <li key={sv.slug}>
                            <Row
                              href={href}
                              id={sv.slug}
                              col={col}
                              row={row++}
                              current={pathname === href}
                              onNavigate={onNavigate}
                            >
                              {sv.name}
                            </Row>
                          </li>
                        );
                      })}
                  </ul>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </Panel>
  );
});

const IndustriesPanel = memo(function IndustriesPanel({
  industries,
  markets,
  previews,
  pathname,
  onNavigate,
}: {
  industries: NavIndustry[];
  markets: NavMarket[];
  previews?: NavPreviews;
  pathname: string;
  onNavigate: () => void;
}) {
  const half = Math.ceil(industries.length / 2);
  const columns = [industries.slice(0, half), industries.slice(half)];
  return (
    <Panel
      panel="industries"
      features={industriesMap(industries, previews)}
      onNavigate={onNavigate}
      foot={
        <>
          <Link href="/industries" prefetch={false} onClick={onNavigate} className={s.all}>
            All industries
            <ArrowRight aria-hidden className={s.arrow} />
          </Link>
          <p className={s.note}>Real work where we have it, a playbook for every industry.</p>
        </>
      }
    >
      <div className={s.cols}>
        {columns.map((list, col) => (
          <ul key={col} aria-label={col === 0 ? "Industry playbooks" : undefined} className={s.list}>
            {list.map((ind, row) => {
              const href = `/industries/${ind.slug}`;
              return (
                <li key={ind.slug}>
                  <Row href={href} id={ind.slug} col={col} row={row} current={pathname === href} onNavigate={onNavigate}>
                    {ind.name}
                  </Row>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
      <div className={s.markets}>
        <p id="mega-markets" className={s.label}>
          Markets
        </p>
        <ul aria-labelledby="mega-markets" className={s.marketList}>
          {markets.map((mk) => (
            <li key={mk.href}>
              <Link
                href={mk.href}
                prefetch={false}
                onClick={onNavigate}
                aria-current={pathname === mk.href ? "page" : undefined}
                className={s.market}
              >
                {mk.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
});

function Row({
  href,
  id,
  col,
  row,
  current,
  onNavigate,
  children,
}: {
  href: string;
  id: string;
  col: number;
  row: number;
  current: boolean;
  onNavigate: () => void;
  children: string;
}) {
  // One tab stop for all the rows (Panel moves it to the focused row): the arrows walk them, and
  // Tab goes on to the preview with that row's slider and its arrows
  return (
    <Link
      href={href}
      prefetch={false}
      onClick={onNavigate}
      aria-current={current ? "page" : undefined}
      className={s.row}
      tabIndex={-1}
      data-id={id}
      data-col={col}
      data-row={row}
    >
      {children}
    </Link>
  );
}

/** Closed this long, a panel goes back to no row lit and the idle slider (the shell has faded out by then) */
const RESET_MS = 260;

/**
 * Menu aim: on its way from the lit row to the preview (its arrows), the pointer crosses other
 * rows. While it is moving towards the preview those wait, and light once it slows, turns or
 * stops for this long; so the slider it reaches is still the lit row's. Moving up or down the
 * lists is never held back (the classic slope test against the preview's near corners).
 */
const AIM_MS = 150;

/**
 * Shared panel behaviour: highlight + preview + prefetch + arrow keys, the
 * rows as one tab stop (the row focused last; Tab goes on to the preview and
 * its arrows) and menu aim (AIM_MS). All handlers are delegated (one per panel)
 * and touch the DOM directly; nothing here calls setState.
 */
function Panel({
  panel,
  features,
  onNavigate,
  foot,
  children,
}: {
  panel: MenuKey;
  features: FeatureMap;
  onNavigate: () => void;
  foot: ReactNode;
  children: ReactNode;
}) {
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);
  const listsRef = useRef<HTMLDivElement>(null);
  const preview = useRef<PreviewHandle>(null);
  const active = useRef<HTMLElement | null>(null);
  const dwell = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** The rows' one tab stop: the row focused last, else the first */
  const stop = useRef<HTMLElement | null>(null);
  /** Menu aim: the pointer's last three points, the row waiting to light, the preview's box (read once an open) */
  const trail = useRef<{ x: number; y: number }[]>([]);
  const aimed = useRef<{ el: HTMLElement | null; timer?: ReturnType<typeof setTimeout> }>({ el: null });
  const pbox = useRef<DOMRect | null>(null);
  const settle = useCallback(() => {
    clearTimeout(aimed.current.timer);
    aimed.current = { el: null };
  }, []);

  const rove = useCallback((el: HTMLElement | null) => {
    const to = el ?? listsRef.current?.querySelector<HTMLElement>("[data-row]") ?? null;
    if (to === stop.current) return;
    if (stop.current) stop.current.tabIndex = -1;
    if (to) to.tabIndex = 0;
    stop.current = to;
  }, []);

  // The first row is the tab stop until a row lights
  useLayoutEffect(() => {
    if (!stop.current) rove(null);
  }, [rove]);

  // Closed: no row lit and the idle slider again, out of sight (a reopen shows it at once)
  useEffect(() => {
    let reset: ReturnType<typeof setTimeout> | undefined;
    const onSignal = () => {
      clearTimeout(reset);
      settle();
      trail.current = [];
      // the preview's box is read again on the next aim (the window may have changed size)
      pbox.current = null;
      if (menuSignal.open) return;
      reset = setTimeout(() => {
        clearTimeout(dwell.current);
        active.current?.removeAttribute("data-active");
        active.current = null;
        rove(null);
        preview.current?.show(IDLE);
      }, RESET_MS);
    };
    menuSignal.subs.add(onSignal);
    return () => {
      menuSignal.subs.delete(onSignal);
      clearTimeout(reset);
      clearTimeout(dwell.current);
      settle();
    };
  }, [rove, settle]);

  const activate = (el: HTMLElement) => {
    if (el === active.current) return;
    active.current?.removeAttribute("data-active");
    el.setAttribute("data-active", "");
    active.current = el;
    if (el.dataset.id) preview.current?.show(el.dataset.id);
    clearTimeout(dwell.current);
    const href = el.getAttribute("href");
    if (href) dwell.current = setTimeout(() => router.prefetch(href), 150);
  };

  /** The pointer is on its way from the lit row to the preview (no layout read but the preview's box, once an open) */
  const towardPreview = () => {
    const t = trail.current;
    if (!active.current || t.length < 2) return false;
    pbox.current ??= panelRef.current?.querySelector(`.${s.preview}`)?.getBoundingClientRect() ?? null;
    const r = pbox.current;
    if (!r) return false;
    const now = t[t.length - 1];
    const then = t[0];
    if (now.x >= r.left || now.x <= then.x) return false;
    const slope = (a: { x: number; y: number }, y: number) => (y - a.y) / (r.left - a.x);
    // closer to both near corners: inside the cone from the pointer to the preview
    return slope(now, r.top - 24) < slope(then, r.top - 24) && slope(now, r.bottom + 24) > slope(then, r.bottom + 24);
  };
  const note = (e: PointerEvent<HTMLDivElement>) => {
    const t = trail.current;
    t.push({ x: e.clientX, y: e.clientY });
    if (t.length > 3) t.shift();
  };

  /** A row crossed on the way to the preview: it lights only once the pointer has stopped AIM_MS on it */
  const defer = (el: HTMLElement) => {
    clearTimeout(aimed.current.timer);
    aimed.current = {
      el,
      timer: setTimeout(() => {
        const row = aimed.current.el;
        settle();
        if (row) activate(row);
      }, AIM_MS),
    };
  };

  const onOver = (e: PointerEvent<HTMLDivElement>) => {
    const el = (e.target as Element).closest<HTMLElement>("[data-id]");
    if (!el) return;
    const mouse = e.pointerType === "mouse";
    if (mouse) note(e);
    if (el === active.current) return settle();
    if (mouse && towardPreview()) return defer(el);
    settle();
    activate(el);
  };
  // still on its way: the wait starts over; turned or slowed: the row under the pointer lights now
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    note(e);
    if (!aimed.current.el) return;
    const under = (e.target as Element).closest<HTMLElement>("[data-id]");
    if (towardPreview()) {
      defer(under && under !== active.current ? under : aimed.current.el);
      return;
    }
    settle();
    if (under) activate(under);
  };
  // reached the preview: the rows crossed on the way never light
  const onPanelOver = (e: PointerEvent<HTMLDivElement>) => {
    if (aimed.current.el && (e.target as Element).closest(`.${s.preview}`)) settle();
  };
  // the tab stop follows focus, not the pointer: Tab and Shift+Tab always start from the focused row
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const el = (e.target as Element).closest<HTMLElement>("[data-id]");
    if (!el) return;
    rove(el);
    activate(el);
  };
  // Pressing a link: fetch its route now (the click lands ~100 ms later)
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    const href = (e.target as Element).closest("a[href]")?.getAttribute("href");
    if (href) router.prefetch(href);
  };
  // ↓/↑ reading order, ←/→ same row in the next column, Home/End
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const el = (e.target as Element).closest<HTMLElement>("[data-row]");
    const box = listsRef.current;
    if (!el || !box) return;
    const rows = Array.from(box.querySelectorAll<HTMLElement>("[data-row]"));
    const i = rows.indexOf(el);
    let next: HTMLElement | undefined;
    switch (e.key) {
      case "ArrowDown":
        next = rows[i + 1];
        break;
      case "ArrowUp":
        next = rows[i - 1];
        break;
      case "Home":
        next = rows[0];
        break;
      case "End":
        next = rows[rows.length - 1];
        break;
      case "ArrowLeft":
      case "ArrowRight": {
        const col = Number(el.dataset.col) + (e.key === "ArrowRight" ? 1 : -1);
        const same = rows.filter((r) => Number(r.dataset.col) === col);
        next = same[Math.min(Number(el.dataset.row), same.length - 1)];
        break;
      }
      default:
        return;
    }
    e.preventDefault();
    next?.focus({ preventScroll: true });
  };

  return (
    <div ref={panelRef} className={s.panel} onPointerDown={onDown} onPointerOver={onPanelOver}>
      <div
        ref={listsRef}
        className={s.lists}
        onPointerOver={onOver}
        onPointerMove={onMove}
        onFocus={onFocus}
        onKeyDown={onKey}
      >
        <div className={s.body}>{children}</div>
        <div className={s.foot}>{foot}</div>
      </div>
      <Preview ref={preview} panel={panel} features={features} onNavigate={onNavigate} />
    </div>
  );
}

/* ———————————————— Preview: the slider (the one piece of React state) ———————————————— */

interface PreviewHandle {
  show: (id: string) => void;
}

/** How a piece arrived: a row change fades in, a step slides in from its side */
type How = "swap" | "next" | "prev";
/** A picture layer: which item, which of its pieces, how and when it arrived */
type Layer = { k: number; id: string; j: number; how: How; at: number };

/** A slide's travel (mega.module.css .layer[data-in]); the one it covers eases out only once it has finished arriving */
const SLIDE_MS = 600;
/**
 * After a row change the next piece loads once the first has stayed this long (a sweep down the
 * lists loads nothing extra, and the first step at 0.8 s finds it ready); after a step, at once
 */
const AHEAD_MS = 150;

let reduceMq: MediaQueryList | null = null;
const reduced = () => (reduceMq ??= window.matchMedia("(prefers-reduced-motion: reduce)")).matches;

/**
 * No auto-advance on this device: ?motion=off (the verifiers' switch), Data
 * Saver, or 2 GB of memory or less. Reduced motion is the CSS's own media
 * query. Ordinary laptops and phones slide (the site-wide lite flag, 4 cores
 * or 4 GB, does not stop it).
 */
function deviceStill(): boolean {
  try {
    const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    return (
      Boolean(n.connection?.saveData) ||
      (n.deviceMemory ?? 8) <= 2 ||
      new URLSearchParams(window.location.search).get("motion") === "off"
    );
  } catch {
    return false;
  }
}

const Preview = memo(function Preview({
  ref,
  panel,
  features,
  onNavigate,
}: {
  ref: Ref<PreviewHandle>;
  panel: MenuKey;
  features: FeatureMap;
  onNavigate: () => void;
}) {
  // `id` + `j` drive the caption, link and bars, `layers` the picture: they change together
  const [view, setView] = useState<{ id: string; j: number; layers: Layer[] }>({ id: IDLE, j: 0, layers: [] });
  const root = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLSpanElement>(null);
  /** The item asked for last (a row change waiting for its picture counts) */
  const want = useRef<string | null>(null);
  /** Bumped by every row change and step: a stale decode never commits */
  const token = useRef(0);
  const seq = useRef(0);
  /** What shows now (read by the handlers) */
  const cur = useRef({ id: IDLE, j: 0 });
  /** The idle slider's place, kept while an item shows */
  const idleJ = useRef(0);
  const ahead = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** How the piece on show arrived (a row change waits AHEAD_MS before loading the next one) */
  const arrived = useRef<How>("swap");
  /** Holds: the pointer on the preview, the keyboard in it; `due`: the bar ran out while held */
  const hold = useRef({ pointer: false, focus: false, due: false });
  const still = useRef(false);

  // Mark this device's still rule on the root (CSS stops the bar's clock under it)
  useLayoutEffect(() => {
    still.current = deviceStill();
    root.current?.toggleAttribute("data-still", still.current);
  }, []);

  /** Put piece `j` of item `id` on top; false when a newer row change or step won */
  const commit = useCallback((id: string, j: number, how: How, t: number) => {
    if (t !== token.current) return false;
    cur.current = { id, j };
    arrived.current = how;
    if (id === IDLE) idleJ.current = j;
    const k = ++seq.current;
    const at = performance.now();
    setView((v) => {
      const top = v.layers[v.layers.length - 1];
      if (top?.id === id && top.j === j) return v.id === id && v.j === j ? v : { id, j, layers: v.layers };
      // Front + back only: the new picture comes in over the old one
      return { id, j, layers: top ? [top, { k, id, j, how, at }] : [{ k, id, j, how, at }] };
    });
    return true;
  }, []);

  const running = useCallback(() => menuSignal.open && menuSignal.shown === panel && !document.hidden, [panel]);

  /** Load the piece after the one on show (AHEAD_MS after a row change, at once after a step): one image, low priority */
  const arm = useCallback(() => {
    clearTimeout(ahead.current);
    const { id, j } = cur.current;
    const f = features.get(id);
    const n = f?.pics.length ?? 0;
    if (!f || n < 2 || still.current || reduced()) return;
    ahead.current = setTimeout(
      () => {
        if (running() && cur.current.id === id && cur.current.j === j) load(f.pics[(j + 1) % n].src, false);
      },
      arrived.current === "swap" ? AHEAD_MS : 0,
    );
  }, [features, running]);

  /** The next or previous piece of the item on show, in once it has decoded (the bar's end, or an arrow) */
  const step = useCallback(
    (dir: 1 | -1, byHand: boolean) => {
      const { id, j } = cur.current;
      const f = features.get(id);
      const n = f?.pics.length ?? 0;
      // a row change still waiting for its picture wins
      if (!f || n < 2 || want.current !== id) return;
      hold.current.due = false;
      const nj = (j + dir + n) % n;
      const next = f.pics[nj];
      const t = ++token.current;
      const go = () => {
        if (!commit(id, nj, dir > 0 ? "next" : "prev", t) || !byHand || !live.current) return;
        live.current.textContent = `${nj + 1} of ${n}: ${next.title}, ${next.cat}`;
      };
      const entry = load(next.src, byHand);
      if (entry.done) go();
      else void entry.ready.then(go);
    },
    [features, commit],
  );

  /** A row change (or the idle slider again): its first piece, in once decoded; the old one stays until then */
  const show = useCallback(
    (id: string) => {
      if (id === want.current) return;
      const f = features.get(id);
      if (!f) return;
      want.current = id;
      hold.current.due = false;
      // a new item: the next step by hand is announced afresh
      if (live.current) live.current.textContent = "";
      const t = ++token.current;
      const n = f.pics.length;
      let j = 0;
      if (id === IDLE && n) {
        // back to the idle slider: its next piece if that has loaded, else where it stopped
        j = idleJ.current % n;
        const nj = (j + 1) % n;
        if (n > 1 && REGISTRY.get(f.pics[nj].src)?.done) j = nj;
      }
      const src = f.pics[j]?.src;
      if (!src) return void commit(id, j, "swap", t);
      const entry = load(src, false);
      if (entry.done) commit(id, j, "swap", t);
      else void entry.ready.then(() => commit(id, j, "swap", t));
    },
    [features, commit],
  );

  useImperativeHandle(ref, () => ({ show }), [show]);

  // First picture (and again when the menus' data lands): the item on show, or the idle slider
  useEffect(() => {
    const id = want.current ?? IDLE;
    want.current = null;
    show(id);
  }, [show]);

  // Each piece on show loads the one after it (once it has stayed AHEAD_MS)
  useEffect(() => {
    arm();
    return () => clearTimeout(ahead.current);
  }, [view.id, view.j, arm]);

  // Asleep while closed, while the other panel shows or in a hidden tab (the CSS pauses the bar)
  useEffect(() => {
    let was = running();
    const onSignal = () => {
      root.current?.toggleAttribute("data-asleep", document.hidden);
      // a closed menu holds nothing (Esc with the pointer still on the preview sends no pointerleave)
      if (!menuSignal.open) {
        hold.current = { pointer: false, focus: false, due: false };
        root.current?.removeAttribute("data-held");
      }
      const now = running();
      if (now === was) return;
      was = now;
      if (now) arm();
      else clearTimeout(ahead.current);
    };
    menuSignal.subs.add(onSignal);
    document.addEventListener("visibilitychange", onSignal);
    return () => {
      menuSignal.subs.delete(onSignal);
      document.removeEventListener("visibilitychange", onSignal);
      clearTimeout(ahead.current);
    };
  }, [running, arm]);

  const setHold = (k: "pointer" | "focus", on: boolean) => {
    const h = hold.current;
    if (h[k] === on) return;
    h[k] = on;
    const held = h.pointer || h.focus;
    root.current?.toggleAttribute("data-held", held);
    if (held) {
      // the arrows' neighbours, so a press shows at once
      const { id, j } = cur.current;
      const f = features.get(id);
      const n = f?.pics.length ?? 0;
      if (f && n > 1) for (const d of [1, n - 1]) load(f.pics[(j + d) % n].src, false);
    } else if (h.due) step(1, false);
  };

  // The bar on show ran out: the next piece (unless the pointer or the keyboard holds the slider)
  const onBarEnd = (e: AnimationEvent<HTMLSpanElement>) => {
    if (e.target !== e.currentTarget) return;
    if (hold.current.pointer || hold.current.focus) hold.current.due = true;
    else step(1, false);
  };

  const onFocusIn = (e: FocusEvent<HTMLDivElement>) => {
    let keyboard = true;
    try {
      keyboard = (e.target as Element).matches(":focus-visible");
    } catch {}
    if (keyboard) setHold("focus", true);
  };
  const onFocusOut = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold("focus", false);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1, true);
  };

  const f = features.get(view.id) ?? features.get(IDLE);
  if (!f) return null;
  const n = f.pics.length;
  const slider = n > 1;
  const layers = view.layers;
  const top = layers[layers.length - 1];
  const p = f.pics[view.j] ?? f.pics[0];
  const title = p?.title ?? f.word?.title ?? "";
  const cat = p?.cat ?? f.word?.cat ?? "";
  const href = p?.href ?? f.word?.href ?? "/";
  const action = actionFor(href);

  return (
    <div
      ref={root}
      role="group"
      aria-roledescription={slider ? "carousel" : undefined}
      aria-label={f.name}
      className={s.preview}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold("pointer", true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHold("pointer", false)}
      onFocus={onFocusIn}
      onBlur={onFocusOut}
      onKeyDown={slider ? onKey : undefined}
    >
      <Link href={href} prefetch={false} onClick={onNavigate} className={s.link}>
        <span aria-hidden className={s.frame}>
          {view.id === IDLE && slider && <span className={s.tag}>Recent work</span>}
          {layers.map((l, i) => {
            const lf = features.get(l.id);
            if (!lf) return null;
            // the piece being covered by a slide eases out to its side, once it has finished arriving
            const out = i < layers.length - 1 && top.how !== "swap" && top.at - l.at >= SLIDE_MS ? top.how : undefined;
            return (
              <span key={l.k} className={s.layer} data-in={out ? undefined : l.how} data-out={out}>
                <LookFill f={lf} j={l.j} />
              </span>
            );
          })}
        </span>
        {/* One bar per piece: where the slider is; the one on show fills, and its end steps the slider.
            Keyed by item and count: another item mounts fresh bars instead of resizing these (no layout shift) */}
        <span aria-hidden className={s.bars}>
          {slider &&
            f.pics.map((_, i) => (
              <span key={`${view.id}-${n}-${i}`} className={s.bar} data-past={i < view.j ? "" : undefined}>
                {i === view.j && (
                  <span
                    key={top?.k ?? 0}
                    className={s.fill}
                    data-first={!top || top.how === "swap" ? "" : undefined}
                    onAnimationEnd={onBarEnd}
                  />
                )}
              </span>
            ))}
        </span>
        <span className={s.cap}>
          <span className={s.capTitle}>{title}</span>
          <span className={s.capCat}>{cat}</span>
          {/* Keyed by the label: a longer or shorter one mounts a fresh line, so its arrow never shifts */}
          <span key={action} className={s.capGo}>
            {action}
            <ArrowRight aria-hidden className={s.arrow} />
          </span>
        </span>
      </Link>
      {slider && (
        <div className={s.ctrls}>
          <button type="button" className={s.ctrl} aria-label="Previous piece of work" onClick={() => step(-1, true)}>
            <ChevronLeft aria-hidden className={s.chev} strokeWidth={2.25} />
          </button>
          <button type="button" className={s.ctrl} aria-label="Next piece of work" onClick={() => step(1, true)}>
            <ChevronRight aria-hidden className={s.chev} strokeWidth={2.25} />
          </button>
        </div>
      )}
      <span ref={live} aria-live="polite" aria-atomic="true" className="sr-only" />
    </div>
  );
});

/** Word widths in em (Poppins 600, −0.06em tracking) for the word blocks */
const WORD_EM: Record<string, number> = {
  seo: 1.62,
  gold: 2.03,
  health: 2.92,
  beauty: 3.27,
  apps: 2.35,
  "ai video": 3.52,
  portals: 3.19,
  "it support": 4.3,
  saas: 2.21,
  workflows: 4.58,
};

function LookFill({ f, j }: { f: Feature; j: number }) {
  const p = f.pics[j] ?? f.pics[0];
  if (!p) {
    const w = f.word;
    if (!w) return null;
    const em = WORD_EM[w.word] ?? w.word.length * 0.52;
    return (
      <span className="@container absolute inset-0 block" style={{ background: w.bg, color: w.fg ?? INK }}>
        <span
          className="absolute left-[7cqw] whitespace-nowrap font-semibold leading-none tracking-[-0.06em]"
          style={{
            fontSize: `min(58cqw, ${(86 / em).toFixed(2)}cqw)`,
            // Poppins descenders hang 0.27em below the baseline
            bottom: /[gjpqy]/.test(w.word) ? "0.14em" : "0.05em",
          }}
        >
          {w.word}
        </span>
      </span>
    );
  }
  // A plain <img> on purpose: the exact URL the registry decoded, so it
  // paints from memory the moment it mounts (next/image would pick its own
  // srcset candidate and miss the preload).
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={p.src}
      alt=""
      decoding="async"
      draggable={false}
      className={p.whole ? `${s.img} ${s.whole}` : s.img}
      style={p.style}
    />
  );
}
