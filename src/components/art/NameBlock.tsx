/**
 * The stand-in for a project picture we don't have (Server Component, no
 * JS): a flat block in the project's accent with its name set big in ink,
 * and one short line naming what we made. It fills its (relative, sized)
 * parent, like <Art>.
 *
 * Used where a project's pictures show the client's own site, which is not
 * our build (Project.clientSitePictures: The Healthy Sugar Company, whose
 * screens show its WooCommerce store; we built its first store, on Shopify,
 * founder, 7 Oct 2026). Every card of the project draws this block, never
 * those screens: TileArt (the /work grid and index, every ProjectCard rail,
 * NextProject, the service cards), the industry pages' work and the city
 * pages' proof. So does its own page's hero; the screens show only in that
 * page's gallery, headed and captioned as the client's site.
 *
 * The block is aria-hidden: the card's heading names the project. The line
 * sits on an ink chip so it reads at any accent (ink on The Healthy Sugar
 * Company's red is 4.4:1, enough for the big name, not for small type).
 */
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

const INK = "#0b0d12";

/** Generous Poppins SemiBold advance of a word in em (as the industry pages' concept blocks size theirs) */
const wordEm = (word: string) =>
  [...word].reduce(
    (sum, ch) => sum + (/[WMmw]/.test(ch) ? 0.95 : /[A-Z]/.test(ch) ? 0.78 : /[\s\-il1.,:;'!|]/.test(ch) ? 0.3 : 0.62),
    0,
  );

export function NameBlock({
  name,
  color,
  label,
  className,
}: {
  /** The project's title (its client's name) */
  name: string;
  /** Project.accent */
  color: string;
  /** What we made, in a few words (clientSitePictures.label) */
  label?: string;
  className?: string;
}) {
  const longest = Math.max(3, ...name.split(/\s+/).map(wordEm));
  return (
    <div
      aria-hidden
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={{ background: color, color: INK, containerType: "size" } as CSSProperties}
    >
      <div className="absolute inset-0 flex flex-col justify-between gap-3 p-[clamp(0.875rem,6cqw,2.25rem)]">
        {label ? (
          <p className="w-fit rounded-[3px] bg-[#0b0d12] px-2 py-0.5 text-[0.75rem] font-medium leading-normal text-white md:text-[0.8125rem]">
            {label}
          </p>
        ) : (
          <span />
        )}
        {/* the longest word always fits the width; the name never takes more than about a third of a short block's
            height, nor more than 5.5rem in a big one (a hero, the next-project panel) */}
        <p
          className="text-balance font-semibold leading-[0.95] tracking-[-0.045em]"
          style={{ fontSize: `min(12cqw, 22cqh, calc(80cqw / ${longest.toFixed(2)}), 5.5rem)` }}
        >
          {name}
        </p>
      </div>
    </div>
  );
}
