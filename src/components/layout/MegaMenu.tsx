"use client";

/**
 * Desktop mega menu (lg and up): one floating glass shell for Services and
 * Industries, with the real-work preview on the right.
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
 *   fed through an imperative show(id). It has two slots at most and swaps
 *   only once the new picture has decoded (the module registry below),
 *   changing the caption in the same render. Until then the old picture
 *   stays, so the frame is never empty.
 * - Every link is prefetch={false}. A row is prefetched after 150 ms of
 *   dwell, or on pointerdown, so opening the menu fires no requests.
 * - Glass: one static backdrop-filter layer (the shell). Its blur is never
 *   animated; only the shell's opacity/transform are.
 * - The pictures are real work chosen on the server (navPreviews() in
 *   src/lib/work-slides.ts: each item's newest work, up to five pieces). A
 *   row change shows the item's first piece exactly as before; resting on
 *   an item for 2.2 s starts a quiet relay through its other pieces (one
 *   every 2.6 s, each loaded 1.4 s ahead, one image at a time, only for that
 *   item). It holds under the pointer and on the preview's keyboard focus,
 *   sleeps while the menu is closed or the other panel shows, and never runs
 *   under reduced motion or on lite devices (docs/progress/work-slider-spec.md 6).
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
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from "react";
import { ArrowRight } from "lucide-react";
import { pillars, type PillarKey } from "@/content/site";
import imageLoader from "@/lib/image-loader";
import { unpackSrc } from "@/components/work-slider/pack";
import { WHOLE_OVER, type MenuKey, type NavIndustry, type NavMarket, type NavPreviews, type NavService, type NavSlide, type NavWord } from "./navTypes";
import s from "./mega.module.css";

/* ———————————————— Previews (real work, or a colour word) ———————————————— */

const INK = "#0b0d12";

/**
 * One piece of work in a preview: the exact 640 px URL the registry decodes
 * and the <img> shows; `whole`: a landscape piece (brand pages at 1.56, site
 * stills at 1.6) that the 4:5 frame shows whole instead of cropping its words;
 * `style`: built once per piece, its mat colours when whole, else its focus.
 */
type Pic = { src: string; title: string; cat: string; href: string; whole?: boolean; style?: CSSProperties };

interface Feature {
  id: string;
  /** newest first; the first shows on a row change, the rest relay on a dwell */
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
  fallback: (slug: string, name: string) => NavWord,
): FeatureMap {
  const key = (items ?? ids) as object;
  let map = mapCache.get(key);
  if (!map) {
    map = new Map(
      ids.map(({ slug, name }): [string, Feature] => {
        const entry = items?.[slug];
        if (Array.isArray(entry) && table) {
          const pics = entry.map((i) => table[i]).filter(Boolean).map(pic);
          if (pics.length) return [slug, { id: slug, pics }];
        }
        return [slug, { id: slug, pics: [], word: entry && !Array.isArray(entry) ? entry : fallback(slug, name) }];
      }),
    );
    mapCache.set(key, map);
  }
  return map;
}

function servicesMap(services: NavService[], previews?: NavPreviews): FeatureMap {
  return featureMap(services, previews?.services, previews?.slides, (slug, name) => ({
    word: name.toLowerCase().split(/\s/)[0],
    bg: "#4cc9ff",
    title: name,
    cat: "See the service",
    href: `/services/${slug}`,
  }));
}

function industriesMap(industries: NavIndustry[], previews?: NavPreviews): FeatureMap {
  return featureMap(industries, previews?.industries, previews?.slides, (slug, name) => ({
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
 * Warm one menu's pictures: each item's FIRST piece only (the relay's later
 * pieces load only while resting on an item), the default item first at
 * high priority, the rest low. Called on the first pointerenter / focus of
 * a trigger (before the open delay) and at idle for the other menu.
 * Idempotent.
 */
export function preloadMenu(key: MenuKey, services: NavService[], industries: NavIndustry[], previews?: NavPreviews) {
  if (typeof window === "undefined") return;
  const map = key === "services" ? servicesMap(services, previews) : industriesMap(industries, previews);
  const first = map.get(key === "services" ? serviceDefault(services) : industryDefault(industries));
  if (first?.pics[0]) load(first.pics[0].src, true);
  for (const f of map.values()) if (f.pics[0]) load(f.pics[0].src, false);
}

/**
 * Just the two default pictures, at high priority: the pointer has entered
 * the nav, so a menu may be next. Gives the first open a head start of a
 * few hundred ms without fetching whole menus for every pass over the bar.
 */
export function preloadDefaults(services: NavService[], industries: NavIndustry[], previews?: NavPreviews) {
  if (typeof window === "undefined") return;
  const pairs: [FeatureMap, string][] = [
    [servicesMap(services, previews), serviceDefault(services)],
    [industriesMap(industries, previews), industryDefault(industries)],
  ];
  for (const [map, id] of pairs) {
    const src = map.get(id)?.pics[0]?.src;
    if (src) load(src, true);
  }
}

/* ———————————————— Open state, for the previews' relay (no React re-render) ———————————————— */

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
  // the previews' relay sleeps while closed or while the other panel shows (no panel re-render)
  useEffect(() => {
    menuSignal.set(open, shown);
  }, [open, shown]);
  useEffect(() => () => menuSignal.set(false, menuSignal.shown), []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const slot = e.currentTarget.querySelector<HTMLElement>(`[data-key="${shown}"]`);
    const all = slot?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    if (!all?.length) return;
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
      initial={serviceDefault(services)}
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
      initial={industryDefault(industries)}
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
  return (
    <Link
      href={href}
      prefetch={false}
      onClick={onNavigate}
      aria-current={current ? "page" : undefined}
      className={s.row}
      data-id={id}
      data-col={col}
      data-row={row}
    >
      {children}
    </Link>
  );
}

/**
 * Shared panel behaviour: highlight + preview + prefetch + arrow keys.
 * All handlers are delegated (one per panel) and touch the DOM directly;
 * nothing here calls setState.
 */
function Panel({
  panel,
  features,
  initial,
  onNavigate,
  foot,
  children,
}: {
  panel: MenuKey;
  features: FeatureMap;
  initial: string;
  onNavigate: () => void;
  foot: ReactNode;
  children: ReactNode;
}) {
  const router = useRouter();
  const listsRef = useRef<HTMLDivElement>(null);
  const preview = useRef<PreviewHandle>(null);
  const active = useRef<HTMLElement | null>(null);
  const dwell = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Light the default row once; from then on only the events move data-active
  useLayoutEffect(() => {
    if (!active.current) {
      const el = listsRef.current?.querySelector<HTMLElement>(`[data-id="${initial}"]`);
      if (el) {
        el.setAttribute("data-active", "");
        active.current = el;
      }
    }
    return () => clearTimeout(dwell.current);
  }, [initial]);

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

  const onOver = (e: PointerEvent<HTMLDivElement>) => {
    const el = (e.target as Element).closest<HTMLElement>("[data-id]");
    if (el) activate(el);
  };
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const el = (e.target as Element).closest<HTMLElement>("[data-id]");
    if (el) activate(el);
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
    <div className={s.panel} onPointerDown={onDown}>
      <div ref={listsRef} className={s.lists} onPointerOver={onOver} onFocus={onFocus} onKeyDown={onKey}>
        <div className={s.body}>{children}</div>
        <div className={s.foot}>{foot}</div>
      </div>
      <Preview ref={preview} panel={panel} features={features} initial={initial} onNavigate={onNavigate} />
    </div>
  );
}

/* ———————————————— Preview (the one piece of React state) ———————————————— */

interface PreviewHandle {
  show: (id: string) => void;
}

/** A picture layer: which item, which of its pieces, and how it arrived */
type Layer = { k: number; id: string; j: number; relay?: boolean };

/** Resting on one item: its second piece loads at 0.9 s and enters at 2.2 s, then one every 2.6 s */
const DWELL_LOAD = 900;
const DWELL_FIRST = 2200;
const STEP = 2600;
const STEP_LOAD = 1400;

/** Reduced motion or a lite device: the first piece only, as before */
let reduceMq: MediaQueryList | null = null;
const still = () => {
  reduceMq ??= window.matchMedia("(prefers-reduced-motion: reduce)");
  return reduceMq.matches || document.documentElement.dataset.perf === "lite";
};

const Preview = memo(function Preview({
  ref,
  panel,
  features,
  initial,
  onNavigate,
}: {
  ref: Ref<PreviewHandle>;
  panel: MenuKey;
  features: FeatureMap;
  initial: string;
  onNavigate: () => void;
}) {
  // `id` + `j` drive the caption + link, `layers` the picture: they change together
  const [view, setView] = useState<{ id: string; j: number; layers: Layer[] }>({ id: initial, j: 0, layers: [] });
  const want = useRef<string | null>(null);
  const token = useRef(0);
  const seq = useRef(0);
  /** What shows now (read by the relay's timers) */
  const cur = useRef({ id: initial, j: 0 });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const held = useRef(false);

  const clearRelay = useCallback(() => {
    for (const t of timers.current) clearTimeout(t);
    timers.current = [];
  }, []);

  /** Put piece `j` of item `id` on top: a row change fades in (120 ms), a relay step slides in (360 ms) */
  const commit = useCallback((id: string, j: number, relay: boolean, t: number) => {
    if (t !== token.current) return; // a newer hover won
    const k = ++seq.current;
    cur.current = { id, j };
    setView((v) => {
      const top = v.layers[v.layers.length - 1];
      if (top?.id === id && top.j === j) return v.id === id && v.j === j ? v : { id, j, layers: v.layers };
      // Front + back only: the new picture comes in over the old one
      return { id, j, layers: top ? [top, { k, id, j, relay }] : [{ k, id, j, relay }] };
    });
  }, []);

  // asleep in a hidden tab too (a menu left open while the visitor switched tabs)
  const active = useCallback(
    () => menuSignal.open && menuSignal.shown === panel && !held.current && !still() && !document.hidden,
    [panel],
  );

  /** Rest on the item on show: its next piece, one at a time, only for this item */
  const dwell = useCallback(
    (first: boolean) => {
      clearRelay();
      const { id, j } = cur.current;
      const f = features.get(id);
      if (!f || f.pics.length < 2 || !active()) return;
      const t = token.current;
      const nj = (j + 1) % f.pics.length;
      const next = f.pics[nj];
      const wait = first ? DWELL_FIRST : STEP;
      const loadAt = first ? DWELL_LOAD : STEP - STEP_LOAD;
      timers.current.push(
        setTimeout(() => {
          if (t === token.current && active()) load(next.src, false);
        }, loadAt),
        setTimeout(() => {
          if (t !== token.current || !active()) return;
          const entry = load(next.src, false);
          const go = () => {
            if (t !== token.current || !active() || cur.current.id !== id) return;
            commit(id, nj, true, t);
            dwell(false);
          };
          if (entry.done) go();
          else void entry.ready.then(go);
        }, wait),
      );
    },
    [features, active, clearRelay, commit],
  );

  const show = useCallback(
    (id: string) => {
      if (id === want.current) return;
      const f = features.get(id);
      if (!f) return;
      want.current = id;
      clearRelay(); // a relay step for the previous item is cancelled, never awaited
      const t = ++token.current;
      const go = () => {
        commit(id, 0, false, t);
        if (t === token.current) dwell(true);
      };
      const src = f.pics[0]?.src;
      if (!src) return go();
      const entry = load(src, false);
      if (entry.done) go();
      else void entry.ready.then(go);
    },
    [features, clearRelay, commit, dwell],
  );

  useImperativeHandle(ref, () => ({ show }), [show]);

  // First picture: in as soon as it has decoded (usually warmed on hover intent)
  useEffect(() => {
    want.current = null;
    show(initial);
  }, [initial, show]);

  // Asleep while closed or while the other panel shows; reopening restarts the dwell on the piece on show
  useEffect(() => {
    let was = active();
    const onSignal = () => {
      const now = active();
      if (now === was) return;
      was = now;
      if (now) dwell(true);
      else clearRelay();
    };
    menuSignal.subs.add(onSignal);
    document.addEventListener("visibilitychange", onSignal);
    return () => {
      menuSignal.subs.delete(onSignal);
      document.removeEventListener("visibilitychange", onSignal);
      clearRelay();
    };
  }, [active, dwell, clearRelay]);

  // Holds: the pointer over the preview (what you click is what you saw) and keyboard focus on it
  const hold = (on: boolean) => {
    held.current = on;
    if (on) clearRelay();
    else dwell(false);
  };

  const f = features.get(view.id);
  if (!f) return null;
  const top = view.layers.length - 1;
  const p = f.pics[view.j] ?? f.pics[0];
  const title = p?.title ?? f.word?.title ?? "";
  const cat = p?.cat ?? f.word?.cat ?? "";
  const href = p?.href ?? f.word?.href ?? "/";

  return (
    <Link
      href={href}
      prefetch={false}
      onClick={onNavigate}
      className={s.preview}
      onPointerEnter={(e) => e.pointerType === "mouse" && hold(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && hold(false)}
      onFocus={() => hold(true)}
      onBlur={() => hold(false)}
    >
      <span aria-hidden className={s.frame}>
        {view.layers.map((l, i) => {
          const lf = features.get(l.id);
          return (
            lf && (
              <span
                key={l.k}
                className={s.layer}
                data-top={i === top && !l.relay ? "" : undefined}
                data-relay={i === top && l.relay ? "" : undefined}
              >
                <LookFill f={lf} j={l.j} />
              </span>
            )
          );
        })}
      </span>
      <span className={s.cap}>
        <span className={s.capTitle}>{title}</span>
        <span className={s.capCat}>{cat}</span>
        <span className={s.capGo}>
          {actionFor(href)}
          <ArrowRight aria-hidden className={s.arrow} />
        </span>
      </span>
    </Link>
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
