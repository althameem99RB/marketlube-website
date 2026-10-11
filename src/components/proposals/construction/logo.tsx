/**
 * Lintora's logo, the lintel (docs/research/construction-2026-10-11/brand.md §2):
 * a night app tile holding an amber beam that rests on two white posts, the
 * lintel over an opening, the beam that carries the weight above a door.
 * Beside it the wordmark "lintora" in Poppins SemiBold, outlined, so no font
 * is needed to show it. The same art ships as files in
 * public/proposals/construction-erp-software/ (mark.svg, logo.svg,
 * lockup-on-dark.svg), equal to the LINTORA_*_SVG strings below, which
 * renderers that cannot load a font (the share card, the hub's tile) draw as
 * images.
 *
 * Server-safe: no hooks, no CSS and nothing imported but React's types, so
 * the share card and the hub can import it without pulling in the kit.
 *
 * The rules (brand.md §2), for whoever places it:
 * - Clear space on every side: a quarter of the tile.
 * - Never smaller than a 16 px mark or a 96 px wide lockup.
 * - On paper, white or amber: the colour mark with the ink wordmark
 *   (tone "light"); on night: the colour mark with a hairline edge and the
 *   white wordmark (tone "dark"). One colour (`mono`): the beam, the posts
 *   and the wordmark in ink or in white, without the tile.
 * - Never: the beam and posts outside their tile in colour, outlines,
 *   gradients, glows, shadows, rotation, or the beam in another colour.
 *
 * Accessible name "Lintora" (role img); pass `decorative` where the name is
 * printed beside it.
 */
import type { CSSProperties } from "react";
import { BEAM, LINTORA_COLORS, LOCKUP_RATIO, LOCKUP_VIEWBOX, POSTS, TILE, TILE_RADIUS, TILE_SCALE, WORD_X, WORDMARK, barD, markShapes } from "./logo-art";

export { LINTORA_COLORS, LINTORA_LOCKUP_ON_ACCENT_SVG, LINTORA_LOCKUP_ON_DARK_SVG, LINTORA_LOCKUP_RATIO, LINTORA_LOCKUP_SVG, LINTORA_MARK_SVG } from "./logo-art";

export type LintoraMono = "ink" | "white";

const { ink, night, white } = LINTORA_COLORS;

type Common = { mono?: LintoraMono; decorative?: boolean; className?: string; style?: CSSProperties };

function Mark({ mono, dark }: { mono?: LintoraMono; dark?: boolean }) {
  if (mono) {
    const c = mono === "white" ? white : ink;
    return (
      <>
        {[BEAM, ...POSTS].map((b, i) => (
          <path key={i} d={barD(b)} fill={c} />
        ))}
      </>
    );
  }
  return (
    <>
      <rect x="0" y="0" width={TILE} height={TILE} rx={TILE_RADIUS} fill={night} />
      {markShapes(1, dark).map((p, i) => (
        <path key={i} d={p.d} fill={p.fill} />
      ))}
    </>
  );
}

/** The lintel alone (the rail's top, the phone's header, favicons) */
export function LintoraMark({ size = 32, mono, decorative, className, style, tone = "light" }: Common & { size?: number; tone?: "light" | "dark" }) {
  const s = Math.max(16, size);
  return (
    <svg
      viewBox={`0 0 ${TILE} ${TILE}`}
      width={s}
      height={s}
      className={className}
      style={style}
      {...(decorative ? { "aria-hidden": true, focusable: false } : { role: "img", "aria-label": "Lintora" })}
    >
      <Mark mono={mono} dark={tone === "dark"} />
    </svg>
  );
}

/** The lockup: the mark and the wordmark. tone "light" (paper, white or amber grounds) gives the ink wordmark */
export function LintoraLockup({ height = 32, tone = "light", mono, decorative, className, style }: Common & { height: number; tone?: "light" | "dark" }) {
  const h = Math.max(96 / LOCKUP_RATIO, height);
  const word = mono ? (mono === "white" ? white : ink) : tone === "dark" ? white : ink;
  return (
    <svg
      viewBox={LOCKUP_VIEWBOX}
      width={Math.round(h * LOCKUP_RATIO)}
      height={h}
      className={className}
      style={style}
      {...(decorative ? { "aria-hidden": true, focusable: false } : { role: "img", "aria-label": "Lintora" })}
    >
      <g transform={`translate(0 -830) scale(${TILE_SCALE.toFixed(4)})`}>
        <Mark mono={mono} dark={!mono && tone === "dark"} />
      </g>
      <path transform={`translate(${WORD_X} 0)`} d={WORDMARK} fill={word} />
    </svg>
  );
}
