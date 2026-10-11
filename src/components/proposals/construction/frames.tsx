/**
 * Device frames for the construction ERP's screens: a desktop browser, a laptop, a tablet (landscape, a 40-unit
 * status bar over the 1280 x 760 canvas; `rugged` gives it the site tablet's corner bumpers) and a phone with a
 * notch (390 x 844). Each screen inside is a size container, so the screen scales to whatever width the frame
 * gets. The address pill reads "{PRODUCT}, {title}" and the route in muted text: never a web address. `flat` swaps
 * the dark page's shadow for a hairline, for paper.
 */
import type { CSSProperties, ReactNode } from "react";
import { PRODUCT } from "./brand";
import { cx } from "./kit";
import f from "./frames.module.css";

export function DesktopFrame({ title, route, children, className, style, flat }: { title: string; route?: string; children: ReactNode; className?: string; style?: CSSProperties; flat?: boolean }) {
  return (
    <div className={cx(f.desk, flat && f.flat, className)} style={style}>
      <div className={f.deskBar} aria-hidden>
        <span className={f.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={f.addr}>
          <span>
            {PRODUCT}, {title}
          </span>
          {route && <span className={f.route}>{route}</span>}
        </span>
        <span className={f.dots} style={{ visibility: "hidden" }}>
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className={f.deskScreen}>{children}</div>
    </div>
  );
}

/** A laptop: the lid with a thin bezel and a camera dot, the screen, and the base with its notch */
export function LaptopFrame({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cx(f.laptop, className)} style={style}>
      <div className={f.lid}>
        <i className={f.cam} aria-hidden />
        <div className={f.deskScreen}>{children}</div>
      </div>
      <div className={f.base} aria-hidden>
        <i />
      </div>
    </div>
  );
}

/** A tablet (landscape): a bezel, a status bar with the time and the screen's title, then the canvas. `rugged`: the site tablet */
export function TabletFrame({
  title,
  time = "10:42",
  children,
  className,
  style,
  flat,
  rugged,
}: {
  title: string;
  time?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  flat?: boolean;
  rugged?: boolean;
}) {
  return (
    <div className={cx(f.tablet, rugged && f.rugged, flat && f.flat, className)} style={style}>
      {rugged && (
        <>
          <i className={cx(f.bump, f.bumpTL)} aria-hidden />
          <i className={cx(f.bump, f.bumpTR)} aria-hidden />
          <i className={cx(f.bump, f.bumpBL)} aria-hidden />
          <i className={cx(f.bump, f.bumpBR)} aria-hidden />
        </>
      )}
      <i className={f.tabletCam} aria-hidden />
      <div className={f.tabletScreen}>
        <div className={f.tabletBar} aria-hidden>
          <span>{time}</span>
          <span>
            {PRODUCT}, {title}
          </span>
          <span className={f.tabletIcons}>
            <i />
            <i />
          </span>
        </div>
        <div className={f.tabletCanvas}>{children}</div>
      </div>
    </div>
  );
}

export function PhoneFrame({ children, className, style, flat }: { children: ReactNode; className?: string; style?: CSSProperties; flat?: boolean }) {
  return (
    <div className={cx(f.phone, flat && f.flat, className)} style={style}>
      <div className={f.phoneScreen}>{children}</div>
      <span className={f.notch} aria-hidden />
    </div>
  );
}

/** The laptop with the phone overlapping its right edge (a hero's composition) */
export function HeroComposition({ laptop, phone, label }: { laptop: ReactNode; phone: ReactNode; label: string }) {
  return (
    <figure className={f.hero} aria-label={label || undefined}>
      <div className={f.heroLaptop}>
        <LaptopFrame>{laptop}</LaptopFrame>
      </div>
      <div className={f.heroPhone}>
        <PhoneFrame>{phone}</PhoneFrame>
      </div>
    </figure>
  );
}

/** Design sizes (each frame's outer box, in its own units) */
export const DESK_FRAME = { w: 1280, h: 800 } as const;
export const TABLET_FRAME = { w: 1328, h: 848 } as const;
export const PHONE_FRAME = { w: 414, h: 868 } as const;
