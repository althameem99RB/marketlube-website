/**
 * Device frames for SafarDesk's screens: a desktop browser (rounded, light
 * bar, three dots, a title pill) around a 1280 x 760 screen, and a phone
 * (graphite body, notch island) around a 390 x 844 screen. Both are size
 * containers, so the screen inside scales to whatever width the frame gets.
 */
import type { CSSProperties, ReactNode } from "react";
import { Lock } from "lucide-react";
import { cx } from "./kit";
import s from "./sd.module.css";

export function DesktopFrame({
  title,
  children,
  className,
  style,
  flat,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Paper: a hairline instead of the dark-page shadow */
  flat?: boolean;
}) {
  return (
    <div className={cx(s.deskFrame, flat && s.flat, className)} style={style}>
      <div className={s.deskBar} aria-hidden>
        <span className={s.deskDots}>
          <i />
          <i />
          <i />
        </span>
        <span className={s.deskAddr}>
          <Lock strokeWidth={2.4} />
          SafarDesk, {title}
        </span>
      </div>
      <div className={s.deskScreen}>{children}</div>
    </div>
  );
}

export function PhoneFrame({ children, className, style, flat }: { children: ReactNode; className?: string; style?: CSSProperties; flat?: boolean }) {
  return (
    <div className={cx(s.phoneFrame, flat && s.flat, className)} style={style}>
      <div className={s.phoneShell}>
        <div className={s.phoneScreen}>{children}</div>
        <span className={s.island} aria-hidden />
      </div>
    </div>
  );
}

/** Design sizes (the frame's outer box, in its own units) */
export const DESK_FRAME = { w: 1280, h: 800 }; // 40 bar + 760 screen
export const PHONE_FRAME = { w: 414, h: 868 }; // 12 bezel around 390 x 844
