/**
 * Device frames for Odanta's screens: a desktop browser (a quiet slate bar,
 * three slate dots, a title pill) around a 1280 x 760 screen, and a phone
 * (a charcoal body, a notch island) around a 390 x 844 screen. Both are size
 * containers, so the screen inside scales to whatever width the frame gets.
 *
 * The address pill reads "Odanta, {title}" and then the route in muted text
 * ("/today"): never a domain (odanta.com, .in and .app belong to others; the
 * product lives on marketlube.in only). `flat` swaps the dark page's shadow
 * for a hairline, for paper.
 */
import type { CSSProperties, ReactNode } from "react";
import { PRODUCT } from "./data";
import { cx, fontClass } from "./kit";
import s from "./dental.module.css";

export function DesktopFrame({
  title,
  route,
  children,
  className,
  style,
  flat,
}: {
  title: string;
  /** The route in muted text after the title ("/today") */
  route?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Paper: a hairline instead of the dark page's shadow */
  flat?: boolean;
}) {
  return (
    <div className={cx(fontClass, s.deskFrame, flat && s.flat, className)} style={style}>
      <div className={s.deskBar} aria-hidden>
        <span className={s.deskDots}>
          <i />
          <i />
          <i />
        </span>
        <span className={s.deskAddr}>
          <span>
            {PRODUCT}, {title}
          </span>
          {route && <span className={s.deskRoute}>{route}</span>}
        </span>
      </div>
      <div className={s.deskScreen}>{children}</div>
    </div>
  );
}

export function PhoneFrame({ children, className, style, flat }: { children: ReactNode; className?: string; style?: CSSProperties; flat?: boolean }) {
  return (
    <div className={cx(fontClass, s.phoneFrame, flat && s.flat, className)} style={style}>
      <div className={s.phoneBody3d}>
        <div className={s.phoneScreen}>{children}</div>
        <span className={s.island} aria-hidden />
      </div>
    </div>
  );
}

/** Design sizes (each frame's outer box, in its own units) */
export const DESK_FRAME = { w: 1280, h: 800 } as const; // a 40 bar over the 1280 x 760 screen
export const PHONE_FRAME = { w: 414, h: 868 } as const; // a 12 bezel around the 390 x 844 screen
