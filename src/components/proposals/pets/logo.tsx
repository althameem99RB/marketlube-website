/**
 * Tailora's logo, the bento paw (docs/research/pets-2026-10-11/brand.md §2):
 * an ink app tile holding a tangerine pad and four toes, one for each kind
 * of business the system runs (sky for the vet clinic, lemon for boarding,
 * blush for grooming, sage for the pet shop), beside the wordmark "tailora"
 * in Poppins SemiBold, outlined, so no font is needed to show it. The same
 * art ships as files in public/proposals/pet-care-management-software/
 * (mark.svg, logo.svg, lockup-on-dark.svg), equal to the TAILORA_*_SVG
 * strings below, which renderers that cannot load a font (the share card,
 * the hub's tile) draw as images.
 *
 * Server-safe: no hooks, no CSS and nothing imported but React's types, so
 * the share card and the hub can import it without pulling in the kit.
 *
 * The rules (brand.md §2), for whoever places it:
 * - Clear space on every side: a quarter of the tile.
 * - Never smaller than a 16 px mark or a 96 px wide lockup.
 * - On cream, white or tangerine: the colour mark with the ink wordmark
 *   (tone "light"); on ink: the colour mark with a hairline edge and the
 *   cream wordmark (tone "dark"). One colour (`mono`): the paw and the
 *   wordmark in ink or in white, without the tile.
 * - Never: the paw outside its tile in colour, outlines, gradients, glows,
 *   shadows, rotation, or the toes in other colours.
 *
 * Accessible name "Tailora" (role img); pass `decorative` where the name is
 * printed beside it.
 */
import type { CSSProperties } from "react";
import { LOCKUP_RATIO, LOCKUP_VIEWBOX, PAD, PAW, TAILORA_COLORS, TILE_SCALE, TOE_COLORS, TOES, WORDMARK } from "./logo-art";

export { TAILORA_COLORS, TAILORA_LOCKUP_ON_ACCENT_SVG, TAILORA_LOCKUP_ON_DARK_SVG, TAILORA_LOCKUP_RATIO, TAILORA_LOCKUP_SVG, TAILORA_MARK_SVG } from "./logo-art";

export type TailoraMono = "charcoal" | "white";

const { ink, cream, tangerine } = TAILORA_COLORS;

type Common = { mono?: TailoraMono; decorative?: boolean; className?: string; style?: CSSProperties };

function Mark({ mono, edge }: { mono?: TailoraMono; edge?: string }) {
  if (mono) {
    const c = mono === "white" ? "#FFFFFF" : ink;
    return (
      <g transform={PAW}>
        <path d={PAD} fill={c} />
        {TOES.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={c} />
        ))}
      </g>
    );
  }
  return (
    <>
      <rect x="0" y="0" width="64" height="64" rx="16" fill={ink} stroke={edge} strokeWidth={edge ? 1.5 : undefined} />
      <g transform={PAW}>
        <path d={PAD} fill={tangerine} />
        {TOES.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={TOE_COLORS[i]} />
        ))}
      </g>
    </>
  );
}

/** The bento paw alone (the rail's top, the phone's header, favicons) */
export function TailoraMark({ size = 32, mono, decorative, className, style, tone = "light" }: Common & { size?: number; tone?: "light" | "dark" }) {
  const s = Math.max(16, size);
  return (
    <svg
      viewBox="0 0 64 64"
      width={s}
      height={s}
      className={className}
      style={style}
      {...(decorative ? { "aria-hidden": true, focusable: false } : { role: "img", "aria-label": "Tailora" })}
    >
      <Mark mono={mono} edge={tone === "dark" ? "#4A3F5E" : undefined} />
    </svg>
  );
}

/** The lockup: the mark and the wordmark. tone "light" (cream, white or tangerine grounds) gives the ink wordmark */
export function TailoraLockup({ height = 32, tone = "light", mono, decorative, className, style }: Common & { height: number; tone?: "light" | "dark" }) {
  const h = Math.max(96 / LOCKUP_RATIO, height);
  const word = mono ? (mono === "white" ? "#FFFFFF" : ink) : tone === "dark" ? cream : ink;
  return (
    <svg
      viewBox={LOCKUP_VIEWBOX}
      width={Math.round(h * LOCKUP_RATIO)}
      height={h}
      className={className}
      style={style}
      {...(decorative ? { "aria-hidden": true, focusable: false } : { role: "img", "aria-label": "Tailora" })}
    >
      <g transform={`translate(0 -830) scale(${TILE_SCALE.toFixed(4)})`}>
        <Mark mono={mono} edge={!mono && tone === "dark" ? "#4A3F5E" : undefined} />
      </g>
      <path transform="translate(1215 0)" d={WORDMARK} fill={word} />
    </svg>
  );
}
