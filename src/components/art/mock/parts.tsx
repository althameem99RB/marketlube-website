/**
 * Shared pieces for the concept mockups: device frames (browser window,
 * phone, laptop), placeholder photos, the brand logo lockup and tiny
 * line icons. Everything is sized in `em` so a device scales as one unit.
 */
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import s from "./classes";
import { photoSrc, type MockPhoto } from "./brands";
import { cx, scaleSizes, type MockCtx } from "./util";

/* ———————————————— Photo ———————————————— */

export function Photo({
  c,
  k = 0,
  w = 0.5,
  className,
  style,
  children,
}: {
  c: MockCtx;
  /** which of the brand's photos */
  k?: number;
  /** rough share of the mockup's width this photo covers (trims `sizes`) */
  w?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const p: MockPhoto | undefined = c.photo(k);
  return (
    <div className={cx(s.photo, className)} style={style}>
      {p ? (
        <Image
          src={photoSrc(p)}
          alt=""
          fill
          sizes={scaleSizes(c.sizes, w)}
          loading={c.priority ? "eager" : undefined}
          className={s.photoImg}
          style={p.pos ? { objectPosition: p.pos } : undefined}
        />
      ) : null}
      {children}
    </div>
  );
}

/* ———————————————— Brand ———————————————— */

export function Logo({ c, className, size }: { c: MockCtx; className?: string; size?: number }) {
  return (
    <span className={cx(s.logo, className)} style={size ? { fontSize: `${size}em` } : undefined}>
      <span className={s.logoMark}>{c.mark}</span>
      <span className={s.logoWord}>{c.brand}</span>
    </span>
  );
}

/* ———————————————— Frames ———————————————— */

export function BrowserFrame({ c, children, className }: { c: MockCtx; children: ReactNode; className?: string }) {
  return (
    <div className={cx(s.win, className)}>
      <div className={s.winBar}>
        <span className={s.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={s.url}>
          <Icon name="lock" className={s.urlLock} />
          {c.domain}
        </span>
        <span className={s.winBarEnd} />
      </div>
      <div className={s.winBody}>{children}</div>
    </div>
  );
}

export function PhoneFrame({ children, className, tone = "light" }: { children: ReactNode; className?: string; tone?: "light" | "dark" | "photo" }) {
  return (
    <div className={cx(s.phone, className)}>
      <div className={cx(s.phoneScreen, tone === "dark" && s.scrDark, tone === "photo" && s.scrPhoto)}>
        <StatusBar />
        {children}
        <span className={s.homeBar} />
      </div>
      <span className={s.island} />
    </div>
  );
}

export function LaptopFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx(s.laptop, className)}>
      <div className={s.lid}>
        <div className={s.lidScreen}>{children}</div>
        <span className={s.cam} />
      </div>
      <div className={s.base}>
        <span className={s.notch} />
      </div>
    </div>
  );
}

export function StatusBar() {
  return (
    <div className={s.status}>
      <span>9:41</span>
      <span className={s.statusIcons}>
        <svg viewBox="0 0 18 12" aria-hidden>
          <rect x="0" y="8" width="3" height="4" rx="0.8" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
          <rect x="10" y="3" width="3" height="9" rx="0.8" />
          <rect x="15" y="0" width="3" height="12" rx="0.8" />
        </svg>
        <svg viewBox="0 0 16 12" aria-hidden>
          <path d="M8 2.2c2.4 0 4.6.9 6.2 2.5l1.3-1.4A10.6 10.6 0 0 0 8 .2 10.6 10.6 0 0 0 .5 3.3l1.3 1.4A8.7 8.7 0 0 1 8 2.2Zm0 3.9c1.4 0 2.6.5 3.6 1.4l1.3-1.4A7 7 0 0 0 8 4.1a7 7 0 0 0-4.9 2L4.4 7.5c1-.9 2.2-1.4 3.6-1.4Zm0 3.8c-.5 0-1 .2-1.4.6L8 12l1.4-1.5c-.4-.4-.9-.6-1.4-.6Z" />
        </svg>
        <svg viewBox="0 0 26 12" aria-hidden>
          <rect x="0.5" y="0.5" width="22" height="11" rx="3.2" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="17" height="8" rx="2" />
          <rect x="23.8" y="4" width="1.6" height="4" rx="0.8" fillOpacity=".4" />
        </svg>
      </span>
    </div>
  );
}

/* ———————————————— Icons (24px grid, stroke) ———————————————— */

const ICONS = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4",
  bag: "M6 8h12l-1 12H7L6 8Zm3 0V6.5a3 3 0 0 1 6 0V8",
  heart: "M12 20s-7-4.4-7-9.6A4 4 0 0 1 12 8a4 4 0 0 1 7 2.4C19 15.6 12 20 12 20Z",
  chat: "M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.1A8 8 0 1 1 20 12Z",
  send: "M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z",
  bookmark: "M7 4h10v16l-5-4-5 4V4Z",
  home: "M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  calendar: "M5 6h14v14H5V6Zm0 4h14M9 4v4m6-4v4",
  chevron: "m9 6 6 6-6 6",
  back: "m15 6-6 6 6 6",
  star: "m12 4 2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6L12 4Z",
  play: "M8 5v14l11-7L8 5Z",
  pin: "M12 21s6-5.6 6-11a6 6 0 0 0-12 0c0 5.4 6 11 6 11Zm0-9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16Zm4 4h4",
  plus: "M12 5v14M5 12h14",
  menu: "M4 7h16M4 12h16M4 17h16",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  lock: "M7 11h10v9H7v-9Zm2 0V8a3 3 0 0 1 6 0v3",
  grid: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z",
  chart: "M4 20V10m6 10V4m6 16v-7m4 7H3",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9a6 6 0 0 1 12 0m1-9a3 3 0 1 0 0-6m2 15a5 5 0 0 0-3-4.6",
  check: "m5 12.5 4.5 4.5L19 7.5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4.5l3 2",
  music: "M9 18V6l10-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm10-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className, fill = false }: { name: IconName; className?: string; fill?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cx(s.icon, fill && s.iconFill, className)}>
      <path d={ICONS[name]} />
    </svg>
  );
}

/* ———————————————— Products ———————————————— */

export type Shape = "bottle" | "tube" | "jar" | "tub" | "pouch" | "box" | "tile" | "flacon" | "photo";

const SHAPES: Record<string, Shape[]> = {
  Aveora: ["tube", "bottle", "tube", "bottle"],
  FitFuel: ["tub", "tub", "pouch", "tub"],
  Tilecraft: ["tile"],
  Pepperleaf: ["jar"],
  Oudhaus: ["flacon"],
  Kayavi: ["bottle", "bottle", "jar", "bottle"],
  "Coconut Grove": ["pouch", "bottle", "box", "pouch"],
  "Harvest Bowl": ["pouch", "box", "jar", "box"],
};

/** A flat product shot: silhouette on a tinted card (or a real photo for fresh goods) */
export function ProductShot({ c, i, shape }: { c: MockCtx; i: number; shape: Shape }) {
  if (shape === "photo") return <Photo c={c} k={i + 1} w={0.3} className={s.fill} />;
  const fills = [c.hex.bg, c.hex.ac, c.hex.ink, c.hex.bg];
  return (
    <span className={cx(s.prod, s[`pr_${shape}`])} data-i={i % 4} style={{ ["--pc" as string]: fills[i % fills.length] }}>
      {shape !== "tile" && <span className={s.prodLabel}>{c.mark}</span>}
    </span>
  );
}

/** Product silhouettes for a brand's store / feed (photos for fresh goods) */
export function shapesFor(c: MockCtx): Shape[] {
  return SHAPES[c.brand] ?? (c.info.photos.length > 3 ? ["photo"] : ["box", "pouch", "jar", "box"]);
}

/* ———————————————— Money ———————————————— */

/** Price in the brand's currency: ₹ uses Indian grouping, Gulf currencies western */
export function price(c: MockCtx, n: number) {
  const v = Math.round(n);
  if (c.cur === "₹") {
    const t = String(v);
    const body = t.length <= 3 ? t : `${t.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${t.slice(-3)}`;
    return `₹${body}`;
  }
  return `${c.cur}${v.toLocaleString("en-US")}`;
}
