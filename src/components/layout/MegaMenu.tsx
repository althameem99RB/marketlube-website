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
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from "react";
import { ArrowRight } from "lucide-react";
import { media, cldPoster, cldUrl, type MediaKey } from "@/content/media";
import { pillars, type PillarKey } from "@/content/site";
import type { MenuKey, NavIndustry, NavMarket, NavService } from "./navTypes";
import s from "./mega.module.css";

/* ———————————————— Featured pictures (real work or a colour word) ———————————————— */

const INK = "#0b0d12";

type Look = { kind: "media"; id: MediaKey } | { kind: "word"; word: string; bg: string; fg: string };

interface Feature {
  id: string;
  look: Look;
  href: string;
  title: string;
  cat: string;
}

const M = (id: MediaKey): Look => ({ kind: "media", id });
const W = (word: string, bg: string, fg = INK): Look => ({ kind: "word", word, bg, fg });

/** Service → the real project that shows it best (captions = real names only) */
const SERVICE_FEATURE: Record<string, Omit<Feature, "id">> = {
  "performance-marketing": {
    look: M("performanceDash"),
    href: "/services/performance-marketing",
    title: "Performance Marketing",
    cat: "Meta + Google ads, tracked to revenue",
  },
  "social-media-marketing": {
    look: M("socialTailor"),
    href: "/work/tailor-on-wheels-social",
    title: "Tailor on Wheels",
    cat: "Social media campaign",
  },
  seo: {
    look: W("seo", "#4cc9ff"),
    href: "/services/seo",
    title: "SEO & AI Search",
    cat: "Rank on Google, get cited in AI answers",
  },
  branding: {
    look: M("kursiiStorefront"),
    href: "/work/kursii-seating-brand-identity",
    title: "Kursii",
    cat: "Brand identity",
  },
  "packaging-design": { look: M("teaCup"), href: "/work/tea-today-packaging", title: "Tea Today", cat: "Packaging · UAE" },
  // A still of the reel (poster), never a player: no video budget in the menu
  "video-production": {
    look: M("bosqFilmLime"),
    href: "/case-studies/bosq",
    title: "Bosq",
    cat: "3D product films",
  },
  // No real AI film on file yet: a colour block that opens the showcase
  "ai-video-production": {
    look: W("ai video", "#ffd23f"),
    href: "/ai-videos",
    title: "AI video showcase",
    cat: "Every film labelled as AI-made",
  },
  "web-development": { look: M("hilineLaptop"), href: "/work/hiline-website", title: "Hiline", cat: "Real-estate website" },
  "ecommerce-development": {
    look: M("proteinTablet"),
    href: "/work/proteinuts-ecommerce",
    title: "Proteinuts",
    cat: "E-commerce store",
  },
  "ui-ux-design": {
    look: M("skymarkMobile"),
    href: "/work/skymark-education-website",
    title: "Skymark Education",
    cat: "UI/UX + website",
  },
  "crm-development": {
    look: M("accoundingsDash"),
    href: "/work/accounts-crm-dashboard",
    title: "Branch Accounts CRM",
    cat: "Custom CRM",
  },
  "custom-software-development": {
    look: W("portals", "#4cc9ff"),
    href: "/case-studies/reelsbuddy",
    title: "ReelsBuddy",
    cat: "Our own product · internal platform",
  },
  "app-development": {
    look: M("proteinMobileAlt"),
    href: "/work/proteinuts-ecommerce",
    title: "Proteinuts",
    cat: "Mobile storefront",
  },
  // The pillar itself, like SEO and performance: ZAJEL's page stays unlinked until its
  // written permission (PENDING-FROM-FOUNDER #25), and this client menu can't read IS_LIVE
  "it-support": {
    look: W("it support", "#3cd282"),
    href: "/services/it-support",
    title: "IT Support",
    cat: "Devices, email and backups for teams in Kerala and the UAE",
  },
};

/** Industry → real project in that industry, or a word block + its playbook */
const INDUSTRY_FEATURE: Record<string, { look: Look; href?: string; title?: string; cat?: string }> = {
  // the case study (first website, ads, Instagram, villa sales); the web pillar above keeps the /work page
  "real-estate": {
    look: M("hilineLaptop"),
    href: "/case-studies/hiline-developers",
    title: "Hiline Developers",
    cat: "Website, ads and Instagram",
  },
  healthcare: { look: W("health", "#4cc9ff") },
  education: {
    look: M("skymarkLaptop"),
    href: "/work/skymark-education-website",
    title: "Skymark Education",
    cat: "Study-abroad website",
  },
  "restaurants-cafes": {
    look: M("teaSign"),
    href: "/work/tea-today-brand-identity",
    title: "Tea Today",
    cat: "Café identity · UAE",
  },
  "hotels-tourism": {
    look: M("socialKuruva"),
    href: "/work/kuruva-island-resort-social",
    title: "Kuruva Island Resort",
    cat: "Social media",
  },
  "retail-ecommerce": {
    look: M("proteinTablet"),
    href: "/work/proteinuts-ecommerce",
    title: "Proteinuts",
    cat: "E-commerce store",
  },
  jewellery: { look: W("gold", "#ffd23f") },
  "construction-interiors": {
    look: M("evergreenSpreads"),
    href: "/work/evergreen-brand-print",
    title: "Evergreen",
    cat: "Brand & print",
  },
  automotive: { look: M("motoSignage"), href: "/work/moto-craze-brand-identity", title: "Moto Craze", cat: "Brand identity" },
  "fashion-textiles": {
    look: M("socialTailor"),
    href: "/work/tailor-on-wheels-social",
    title: "Tailor on Wheels",
    cat: "Social campaign",
  },
  "fmcg-food-brands": { look: M("proteinJar"), href: "/work/proteinuts-packaging", title: "Proteinuts", cat: "Packaging" },
  "beauty-wellness": { look: W("beauty", "#ff5b4a") },
};

type FeatureMap = ReadonlyMap<string, Feature>;

/** Built once per props array (the server layout hands the same arrays every render) */
const mapCache = new WeakMap<object, FeatureMap>();

function servicesMap(services: NavService[]): FeatureMap {
  let map = mapCache.get(services);
  if (!map) {
    map = new Map(
      services.flatMap((sv): [string, Feature][] => {
        const f = SERVICE_FEATURE[sv.slug];
        return f ? [[sv.slug, { ...f, id: sv.slug }]] : [];
      }),
    );
    mapCache.set(services, map);
  }
  return map;
}

function industriesMap(industries: NavIndustry[]): FeatureMap {
  let map = mapCache.get(industries);
  if (!map) {
    map = new Map(
      industries.flatMap((i): [string, Feature][] => {
        const f = INDUSTRY_FEATURE[i.slug];
        if (!f) return [];
        return [
          [
            i.slug,
            {
              id: i.slug,
              look: f.look,
              href: f.href ?? `/industries/${i.slug}`,
              title: f.title ?? `${i.name} playbook`,
              cat: f.cat ?? "Channels, budget and the first 90 days",
            },
          ],
        ];
      }),
    );
    mapCache.set(industries, map);
  }
  return map;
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

/** Displayed at 272 CSS px: w_640 covers dpr 2 (≈ 25–40 KB each) */
const PREVIEW_W = 640;

function lookSrc(look: Look): string | null {
  if (look.kind === "word") return null;
  const item = media[look.id];
  return item.kind === "video" ? cldPoster(item, PREVIEW_W) : cldUrl(item, PREVIEW_W);
}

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
 * Warm one menu's pictures: the default item first at high priority, the
 * rest low. Called on the first pointerenter / focus of a trigger (before
 * the open delay) and at idle for the other menu. Idempotent.
 */
export function preloadMenu(key: MenuKey, services: NavService[], industries: NavIndustry[]) {
  if (typeof window === "undefined") return;
  const map = key === "services" ? servicesMap(services) : industriesMap(industries);
  const first = map.get(key === "services" ? serviceDefault(services) : industryDefault(industries));
  const firstSrc = first ? lookSrc(first.look) : null;
  if (firstSrc) load(firstSrc, true);
  for (const f of map.values()) {
    const src = lookSrc(f.look);
    if (src) load(src, false);
  }
}

/**
 * Just the two default pictures, at high priority: the pointer has entered
 * the nav, so a menu may be next. Gives the first open a head start of a
 * few hundred ms without fetching whole menus for every pass over the bar.
 */
export function preloadDefaults(services: NavService[], industries: NavIndustry[]) {
  if (typeof window === "undefined") return;
  const pairs: [FeatureMap, string][] = [
    [servicesMap(services), serviceDefault(services)],
    [industriesMap(industries), industryDefault(industries)],
  ];
  for (const [map, id] of pairs) {
    const f = map.get(id);
    const src = f ? lookSrc(f.look) : null;
    if (src) load(src, true);
  }
}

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
  pathname,
  onNavigate,
  onHold,
  onRelease,
  onTabOut,
}: MegaMenuProps) {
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
        <ServicesPanel services={services} pathname={pathname} onNavigate={onNavigate} />
      </div>
      <div id="mega-industries" data-key="industries" className={s.slot} inert={shown !== "industries"}>
        <IndustriesPanel industries={industries} markets={markets} pathname={pathname} onNavigate={onNavigate} />
      </div>
    </div>
  );
});

/* ———————————————— Panels ———————————————— */

/** Column 1: Grow, then Brand. Column 2: Build. */
const SERVICE_COLUMNS: PillarKey[][] = [["grow", "brand"], ["build"]];

const ServicesPanel = memo(function ServicesPanel({
  services,
  pathname,
  onNavigate,
}: {
  services: NavService[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <Panel
      features={servicesMap(services)}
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
  pathname,
  onNavigate,
}: {
  industries: NavIndustry[];
  markets: NavMarket[];
  pathname: string;
  onNavigate: () => void;
}) {
  const half = Math.ceil(industries.length / 2);
  const columns = [industries.slice(0, half), industries.slice(half)];
  return (
    <Panel
      features={industriesMap(industries)}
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
  features,
  initial,
  onNavigate,
  foot,
  children,
}: {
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
      <Preview ref={preview} features={features} initial={initial} onNavigate={onNavigate} />
    </div>
  );
}

/* ———————————————— Preview (the one piece of React state) ———————————————— */

interface PreviewHandle {
  show: (id: string) => void;
}

type Layer = { k: number; id: string };

const Preview = memo(function Preview({
  ref,
  features,
  initial,
  onNavigate,
}: {
  ref: Ref<PreviewHandle>;
  features: FeatureMap;
  initial: string;
  onNavigate: () => void;
}) {
  // `id` drives the caption + link, `layers` the picture: they change together
  const [view, setView] = useState<{ id: string; layers: Layer[] }>({ id: initial, layers: [] });
  const want = useRef<string | null>(null);
  const token = useRef(0);
  const seq = useRef(0);

  const show = useCallback(
    (id: string) => {
      if (id === want.current) return;
      const f = features.get(id);
      if (!f) return;
      want.current = id;
      const t = ++token.current;
      const commit = () => {
        if (t !== token.current) return; // a newer hover won
        const k = ++seq.current;
        setView((v) => {
          const top = v.layers[v.layers.length - 1];
          if (top?.id === id) return v.id === id ? v : { id, layers: v.layers };
          // Front + back only: the new picture fades in over the old one
          return { id, layers: top ? [top, { k, id }] : [{ k, id }] };
        });
      };
      const src = lookSrc(f.look);
      if (!src) return commit();
      const entry = load(src, false);
      if (entry.done) commit();
      else void entry.ready.then(commit);
    },
    [features],
  );

  useImperativeHandle(ref, () => ({ show }), [show]);

  // First picture: in as soon as it has decoded (usually warmed on hover intent)
  useEffect(() => {
    want.current = null;
    show(initial);
  }, [initial, show]);

  const f = features.get(view.id);
  if (!f) return null;
  const top = view.layers.length - 1;

  return (
    <Link href={f.href} prefetch={false} onClick={onNavigate} className={s.preview}>
      <span aria-hidden className={s.frame}>
        {view.layers.map((l, i) => {
          const look = features.get(l.id)?.look;
          return (
            look && (
              <span key={l.k} className={s.layer} data-top={i === top ? "" : undefined}>
                <LookFill look={look} />
              </span>
            )
          );
        })}
      </span>
      <span className={s.cap}>
        <span className={s.capTitle}>{f.title}</span>
        <span className={s.capCat}>{f.cat}</span>
        <span className={s.capGo}>
          {actionFor(f.href)}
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
  "ai video": 3.52,
  portals: 3.19,
  "it support": 4.3,
};

function LookFill({ look }: { look: Look }) {
  if (look.kind === "word") {
    const em = WORD_EM[look.word] ?? look.word.length * 0.52;
    return (
      <span className="@container absolute inset-0 block" style={{ background: look.bg, color: look.fg }}>
        <span
          className="absolute left-[7cqw] whitespace-nowrap font-semibold leading-none tracking-[-0.06em]"
          style={{
            fontSize: `min(58cqw, ${(86 / em).toFixed(2)}cqw)`,
            // Poppins descenders hang 0.27em below the baseline
            bottom: /[gjpqy]/.test(look.word) ? "0.14em" : "0.05em",
          }}
        >
          {look.word}
        </span>
      </span>
    );
  }
  const src = lookSrc(look);
  if (!src) return null;
  // A plain <img> on purpose: the exact URL the registry decoded, so it
  // paints from memory the moment it mounts (next/image would pick its own
  // srcset candidate and miss the preload).
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" decoding="async" draggable={false} className={s.img} />;
}
