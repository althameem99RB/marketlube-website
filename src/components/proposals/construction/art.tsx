/**
 * The construction kit's art, all geometric SVG and deterministic (the same props draw the same picture, on the
 * server, in print and in the tour). Never a photo, never a face.
 *
 * - Avatar, AvatarStack: people as initials on a tint with one geometric accent (or a masked figure, with a hard
 *   hat for site staff).
 * - ProjectThumb: a project by type (villa, commercial, interior fit-out, mid-rise tower), in the palette.
 * - EquipmentGlyph: an excavator, a tower crane, a transit mixer, a tipper truck, a generator.
 * - CameraFeed: a site camera's view (a structure with floors and columns, scaffolding, a tower crane, rebar,
 *   workers in hi-vis, materials), four angles chosen by a seed, built up to `progress` (0 to 1, a time-lapse steps
 *   it), with a static scan-line and grain overlay, a LIVE chip and a "Sample" label.
 *
 * Sizes are design pixels (var(--cku), set by the kit's root). Server-safe: no state, no effects, no handlers. This
 * file does not import kit.tsx (kit.tsx imports Avatar from here).
 *
 * SVG ids (review, 11 Oct 2026): Avatar's clip and CameraFeed's fills get their ids from React's useId (svgId
 * below), one per drawn copy, never from a hash of the name or the picture. The page draws the same person and the
 * same camera several times (the hero, the viewer, the print sheets), and on paper the hero and the viewer are
 * display: none: with a shared id, a print sheet's url(#id) pointed at the first copy's definition inside a hidden
 * part, which a browser does not use, so avatars printed as square tiles with their accent outside and camera
 * pictures lost their sky (the PDF's pages 10 to 17). useId is the one hook here: it runs on the server and the
 * client alike and gives the same id on both.
 */
import { useId, type CSSProperties, type ReactNode } from "react";
import { clamp01, hashSeed, rng, span } from "./format";
import a from "./art.module.css";

const du = (n: number) => `calc(var(--cku) * ${n})`;
/** An id for one drawn copy's SVG definitions (a clip, a gradient, a pattern): unique on the page, the same on the server and the client */
export const useSvgId = (prefix: string) => `${prefix}${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
const f = (n: number) => Math.round(n * 100) / 100;
const INK = "#15181E";

/* ———————————————— people ———————————————— */

export type AvatarTone = "blue" | "amber" | "green" | "red" | "slate" | "orange" | "violet" | "teal";
const AVATAR: Record<AvatarTone, { bg: string; shape: string; deep: string }> = {
  blue: { bg: "#E6EEFC", shape: "#CADAF8", deep: "#2457D6" },
  amber: { bg: "#FFF3D6", shape: "#FFE19A", deep: "#8C6200" },
  green: { bg: "#E3F4EA", shape: "#C3E6D1", deep: "#1A7A43" },
  red: { bg: "#FDE8E6", shape: "#F7CCC7", deep: "#C9372C" },
  slate: { bg: "#EEF0F3", shape: "#D8DCE3", deep: "#5B6270" },
  orange: { bg: "#FFEADB", shape: "#FFD0AC", deep: "#9A4A00" },
  violet: { bg: "#EFEBFA", shape: "#D9D0F2", deep: "#6B4FBB" },
  teal: { bg: "#E0F2F3", shape: "#BDE2E4", deep: "#0E7C86" },
};
export const AVATAR_TONES = Object.keys(AVATAR) as AvatarTone[];

/** "Arjun Menon" → "AM"; "Sreeja K." → "SK"; "Ravi" → "RA" */
export function initialsOf(name: string): string {
  const w = name
    .replace(/[^A-Za-z\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!w.length) return "?";
  return (w.length > 1 ? w[0][0] + w[w.length - 1][0] : w[0].slice(0, 2)).toUpperCase();
}
/** A name's tint, stable across screens */
export const toneOf = (name: string): AvatarTone => AVATAR_TONES[hashSeed(name) % AVATAR_TONES.length];

/**
 * A person: initials in ink on a tint with one geometric accent (chosen by the name), or `figure`: a masked
 * head and shoulders, `hat` adds an amber hard hat. `dot` is a status colour at the corner (on site, away).
 */
export function Avatar({
  name,
  size = 32,
  tone,
  figure,
  hat,
  ring,
  dot,
  title,
  style,
}: {
  name: string;
  size?: number;
  tone?: AvatarTone;
  figure?: boolean;
  hat?: boolean;
  ring?: boolean;
  dot?: string;
  title?: boolean;
  style?: CSSProperties;
}) {
  const t = AVATAR[tone ?? toneOf(name)];
  const h = hashSeed(name);
  const accent = [
    <circle key="q" cx="40" cy="40" r="21" fill={t.shape} />,
    <path key="d" d="M-2 30 42 6v14L-2 44Z" fill={t.shape} />,
    <circle key="h" cx="20" cy="47" r="17" fill={t.shape} />,
    <path key="c" d="M24 -2h18v18Z" fill={t.shape} />,
  ][h % 4];
  const clip = useSvgId("av");
  return (
    <svg
      viewBox="0 0 40 40"
      style={{ width: du(size), height: du(size), display: "block", flex: "none", overflow: "visible", ...style }}
      {...(title ? { role: "img", "aria-label": name } : { "aria-hidden": true, focusable: false })}
    >
      <defs>
        <clipPath id={clip}>
          <circle cx="20" cy="20" r="20" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="40" height="40" fill={t.bg} />
        {figure ? (
          <>
            <path d="M5 42c0-9.5 6.6-15 15-15s15 5.5 15 15Z" fill={t.deep} opacity="0.85" />
            <circle cx="20" cy="17" r="7" fill={t.deep} opacity="0.55" />
            {hat && (
              <>
                <path d="M12.6 15.6a7.4 7 0 0 1 14.8 0Z" fill="#FFB81C" />
                <rect x="10.6" y="14.6" width="18.8" height="2.4" rx="1.2" fill="#E0A100" />
                <rect x="19.2" y="8.8" width="1.6" height="6" rx="0.8" fill="#E0A100" />
              </>
            )}
          </>
        ) : (
          <>
            {accent}
            <text x="20" y="20" dy="0.36em" textAnchor="middle" fontSize="14.5" fontWeight="600" fill={INK} letterSpacing="0.3">
              {initialsOf(name)}
            </text>
          </>
        )}
      </g>
      {ring && <circle cx="20" cy="20" r="21" fill="none" stroke="#2457D6" strokeWidth="2" />}
      {dot && <circle cx="34" cy="34" r="5" fill={dot} stroke="#FFFFFF" strokeWidth="2.2" />}
    </svg>
  );
}

/** Overlapping avatars with a "+N" when there are more than `max` */
export function AvatarStack({ names, size = 26, max = 4, style }: { names: readonly string[]; size?: number; max?: number; style?: CSSProperties }) {
  const shown = names.slice(0, max);
  const more = names.length - shown.length;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", flex: "none", ...style }} aria-label={`${names.length} people`} role="img">
      {shown.map((n, i) => (
        <span key={n} style={{ marginLeft: i ? du(-size * 0.22) : 0, borderRadius: "50%", boxShadow: `0 0 0 ${du(2)} #FFFFFF`, display: "inline-block" }}>
          <Avatar name={n} size={size} />
        </span>
      ))}
      {more > 0 && (
        <span
          style={{
            marginLeft: du(-size * 0.22),
            width: du(size),
            height: du(size),
            borderRadius: "50%",
            background: "#EEF0F3",
            boxShadow: `0 0 0 ${du(2)} #FFFFFF`,
            display: "inline-grid",
            placeItems: "center",
            fontSize: du(size * 0.38),
            fontWeight: 600,
            color: INK,
          }}
        >
          +{more}
        </span>
      )}
    </span>
  );
}

/* ———————————————— project thumbnails ———————————————— */

export type ProjectKind = "villa" | "commercial" | "interior" | "tower";
export const PROJECT_KINDS: readonly ProjectKind[] = ["villa", "commercial", "interior", "tower"];

const SKY = "#E6EEFC";
const GLASS = "#2457D6";
const GROUND = "#DCD6CA";

function Villa() {
  return (
    <>
      <rect width="160" height="100" fill={SKY} />
      <circle cx="132" cy="22" r="9" fill="#FFF3D6" />
      <rect y="80" width="160" height="20" fill={GROUND} />
      <rect y="80" width="160" height="3" fill="#BFDCC9" />
      {/* the tree */}
      <rect x="17" y="58" width="2.4" height="22" fill="#6B4A2B" />
      <circle cx="18" cy="54" r="12" fill="#1A7A43" opacity="0.9" />
      <circle cx="25" cy="47" r="8" fill="#2E8F57" />
      {/* ground floor */}
      <rect x="32" y="50" width="82" height="30" fill="#FFFFFF" />
      <rect x="38" y="56" width="34" height="24" fill={GLASS} opacity="0.88" />
      <path d="M49.3 56v24M60.6 56v24" stroke="#FFFFFF" strokeWidth="1" opacity="0.7" />
      <path d="M40 78 52 58" stroke="#FFFFFF" strokeWidth="2" opacity="0.18" />
      <rect x="96" y="58" width="12" height="22" fill="#8C6200" />
      <rect x="30" y="48" width="86" height="3" fill={INK} />
      {/* first floor, cantilevered */}
      <rect x="48" y="27" width="92" height="21" fill="#FFFFFF" />
      <rect x="56" y="32" width="56" height="12" fill={GLASS} opacity="0.88" />
      <path d="M70 32v12M84 32v12M98 32v12" stroke="#FFFFFF" strokeWidth="1" opacity="0.7" />
      <rect x="118" y="29" width="18" height="19" fill="#8C6200" />
      <path d="M121 29v19M124.5 29v19M128 29v19M131.5 29v19" stroke="#6E4D00" strokeWidth="0.8" />
      <rect x="44" y="24" width="100" height="3.4" fill={INK} />
      <rect x="48" y="45" width="40" height="3" fill="#BFD0F2" />
      {/* the wall and the gate */}
      <rect x="4" y="74" width="62" height="6" fill="#F6F5F2" />
      <rect x="100" y="74" width="56" height="6" fill="#F6F5F2" />
      <rect x="66" y="76" width="34" height="1.4" fill="#FFB81C" />
    </>
  );
}

function Commercial() {
  const floors = Array.from({ length: 7 }, (_, i) => 18 + i * 9);
  const mullions = Array.from({ length: 9 }, (_, i) => 36 + i * 10);
  return (
    <>
      <rect width="160" height="100" fill={SKY} />
      <rect x="4" y="52" width="26" height="30" fill="#D3DCEB" />
      <rect x="138" y="44" width="20" height="38" fill="#D3DCEB" />
      <rect y="82" width="160" height="18" fill={GROUND} />
      <rect x="126" y="22" width="16" height="60" fill="#DAD6CE" />
      <path d="M126 34h16M126 46h16M126 58h16M126 70h16" stroke="#C7C2B8" strokeWidth="1" />
      <rect x="34" y="14" width="92" height="68" fill={GLASS} />
      <path d="M34 82 34 50 70 14h30L34 82Z" fill="#FFFFFF" opacity="0.08" />
      {floors.map((y) => (
        <rect key={y} x="34" y={y} width="92" height="1.2" fill="#FFFFFF" opacity="0.55" />
      ))}
      {mullions.map((x) => (
        <rect key={x} x={x} y="14" width="0.8" height="62" fill="#FFFFFF" opacity="0.28" />
      ))}
      <rect x="32" y="11" width="96" height="3.4" fill="#0E1726" />
      <rect x="64" y="73" width="32" height="9" fill="#0E1726" opacity="0.85" />
      <rect x="60" y="70.6" width="40" height="2.6" fill="#FFB81C" />
      <rect x="18" y="66" width="2" height="16" fill="#6B4A2B" />
      <circle cx="19" cy="63" r="7" fill="#1A7A43" opacity="0.9" />
    </>
  );
}

function Interior() {
  return (
    <>
      <rect width="160" height="72" fill="#F6F5F2" />
      <rect x="100" width="60" height="72" fill="#EFE6D6" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={104 + i * 6.4} y="0" width="1" height="72" fill="#D9C9AB" />
      ))}
      <path d="M0 72h160v28H0Z" fill="#E4D6BE" />
      <path d="M0 80h160M0 90h160" stroke="#D4C3A4" strokeWidth="0.8" />
      <path d="M30 72 14 100M64 72 58 100M96 72 102 100M128 72 146 100" stroke="#D4C3A4" strokeWidth="0.8" />
      {/* the window */}
      <rect x="12" y="12" width="40" height="44" fill="#CFE0F7" />
      <path d="M32 12v44M12 34h40" stroke="#FFFFFF" strokeWidth="2" />
      <rect x="10" y="10" width="44" height="48" fill="none" stroke="#DAD6CE" strokeWidth="2" />
      {/* the art */}
      <rect x="116" y="16" width="28" height="20" fill="#FFFFFF" stroke="#DAD6CE" />
      <circle cx="126" cy="27" r="5" fill="#FFB81C" />
      <rect x="131" y="21" width="8" height="10" fill={GLASS} />
      {/* pendants */}
      <path d="M78 0v22M100 0v18" stroke={INK} strokeWidth="0.8" />
      <path d="M71 28a7 6 0 0 1 14 0Z" fill="#FFB81C" />
      <path d="M93.5 24a6.5 5.5 0 0 1 13 0Z" fill={INK} />
      {/* the rug, the sofa, the table */}
      <ellipse cx="88" cy="88" rx="50" ry="7" fill="#DAD6CE" />
      <rect x="56" y="48" width="62" height="14" rx="4" fill="#1C48B8" />
      <rect x="52" y="58" width="70" height="16" rx="4" fill={GLASS} />
      <rect x="60" y="60" width="26" height="6" rx="2" fill="#4B74E0" />
      <rect x="88" y="60" width="26" height="6" rx="2" fill="#4B74E0" />
      <path d="M58 74v4M116 74v4" stroke={INK} strokeWidth="1.6" />
      <rect x="70" y="82" width="36" height="3.4" rx="1.6" fill={INK} />
      <path d="M76 85v5M100 85v5" stroke={INK} strokeWidth="1.4" />
      {/* the plant */}
      <rect x="132" y="62" width="11" height="13" rx="2" fill="#8C6200" />
      <ellipse cx="133" cy="54" rx="4" ry="9" fill="#1A7A43" transform="rotate(-18 133 54)" />
      <ellipse cx="142" cy="53" rx="4" ry="10" fill="#2E8F57" transform="rotate(16 142 53)" />
      <ellipse cx="137.5" cy="50" rx="3.6" ry="11" fill="#1A7A43" />
    </>
  );
}

function Tower() {
  const rows = Array.from({ length: 12 }, (_, i) => 12 + i * 6);
  return (
    <>
      <rect width="160" height="100" fill={SKY} />
      <rect x="8" y="58" width="30" height="26" fill="#D3DCEB" />
      <rect x="30" y="66" width="22" height="18" fill="#C7D2E4" />
      <rect x="112" y="62" width="24" height="22" fill="#D3DCEB" />
      <rect y="84" width="160" height="16" fill={GROUND} />
      {/* the crane */}
      <rect x="130" y="8" width="3" height="76" fill="#FFB81C" />
      <path d="M130 12l3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4" stroke="#B07A00" strokeWidth="0.6" fill="none" />
      <rect x="78" y="8" width="78" height="2.4" fill="#FFB81C" />
      <rect x="146" y="10" width="8" height="5" fill="#5B6270" />
      <path d="M131.5 2 92 8.2M131.5 2 154 8.2" stroke="#8D99AE" strokeWidth="0.6" />
      <rect x="130.6" y="2" width="1.8" height="6" fill="#B07A00" />
      <path d="M96 10.4v22" stroke={INK} strokeWidth="0.6" />
      <rect x="92" y="32" width="8" height="3" fill="#5B6270" />
      {/* the tower */}
      <rect x="56" y="10" width="48" height="74" fill="#F2EFE9" />
      <rect x="104" y="14" width="12" height="70" fill="#DAD6CE" />
      {rows.map((y) => (
        <g key={y}>
          <rect x="60" y={y + 1} width="40" height="3" fill={GLASS} opacity="0.82" />
          <rect x="58" y={y + 4.2} width="44" height="0.9" fill="#BCB6AA" />
          <rect x="107" y={y + 1.4} width="6" height="2.6" fill="#8D99AE" />
        </g>
      ))}
      <rect x="54" y="8" width="52" height="2.6" fill={INK} />
      <rect x="70" y="76" width="20" height="8" fill="#0E1726" opacity="0.85" />
    </>
  );
}

/** A project by type, as a small flat illustration (160 x 100 by default; it covers any box) */
export function ProjectThumb({ kind, w = 160, h = 100, radius = 12, title, style }: { kind: ProjectKind; w?: number; h?: number; radius?: number; title?: string; style?: CSSProperties }) {
  const Body = kind === "villa" ? Villa : kind === "commercial" ? Commercial : kind === "interior" ? Interior : Tower;
  return (
    <svg
      viewBox="0 0 160 100"
      preserveAspectRatio="xMidYMid slice"
      style={{ width: du(w), height: du(h), display: "block", flex: "none", borderRadius: du(radius), ...style }}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true, focusable: false })}
    >
      <Body />
    </svg>
  );
}

/* ———————————————— equipment ———————————————— */

export type EquipmentKind = "excavator" | "crane" | "mixer" | "truck" | "generator";
export const EQUIPMENT_KINDS: readonly EquipmentKind[] = ["excavator", "crane", "mixer", "truck", "generator"];

const AMB = "#FFB81C";
const AMB_D = "#C98A00";
const STEEL = "#5B6270";
const GL = "#BFD0F2";

function wheel(cx: number, cy: number, r: number, k: string) {
  return (
    <g key={k}>
      <circle cx={cx} cy={cy} r={r} fill={INK} />
      <circle cx={cx} cy={cy} r={r * 0.42} fill="#8D99AE" />
    </g>
  );
}

/** One machine's shapes on a 64 x 64 grid (for the glyph, and for the camera scenes) */
export function equipmentShapes(kind: EquipmentKind): ReactNode {
  switch (kind) {
    case "excavator":
      return (
        <g>
          <rect x="6" y="44" width="36" height="11" rx="5.5" fill={INK} />
          <circle cx="12" cy="49.5" r="2.6" fill={STEEL} />
          <circle cx="24" cy="49.5" r="2.6" fill={STEEL} />
          <circle cx="36" cy="49.5" r="2.6" fill={STEEL} />
          <rect x="10" y="40" width="30" height="4" fill={STEEL} />
          <rect x="7" y="29" width="8" height="11" rx="1.5" fill={AMB_D} />
          <path d="M13 26h16l6 6v8H13Z" fill={AMB} />
          <path d="M22 28h6l4.5 4.5V37H22Z" fill={GL} stroke={INK} strokeWidth="1" />
          <path d="M33 33 45 13" stroke={AMB} strokeWidth="5.5" strokeLinecap="round" />
          <path d="M45 13 55 31" stroke={AMB} strokeWidth="4.2" strokeLinecap="round" />
          <path d="M36 27 44 17" stroke={STEEL} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M51 31h9l-2.5 9-8-2.5Z" fill={INK} />
          <path d="M51.5 40.5l1.6 2.4M54.5 41.3l1 2.6M57.3 41.6l.4 2.6" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
        </g>
      );
    case "crane":
      return (
        <g>
          <path d="M28 4v8M28 4 9 13M28 4l26 9" stroke={STEEL} strokeWidth="1" fill="none" />
          <rect x="6" y="12" width="52" height="4" fill={AMB} />
          <path d="M8 12l3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4" stroke={AMB_D} strokeWidth="0.8" fill="none" />
          <rect x="4" y="16" width="9" height="7" rx="1" fill={STEEL} />
          <rect x="25" y="12" width="6" height="46" fill={AMB} />
          <path d="M25 18l6 4-6 4 6 4-6 4 6 4-6 4 6 4-6 4 6 4-6 4" stroke={AMB_D} strokeWidth="0.8" fill="none" />
          <rect x="31" y="16" width="6" height="6" rx="1" fill={GL} stroke={INK} strokeWidth="1" />
          <rect x="45" y="16" width="5" height="2.4" fill={INK} />
          <path d="M47.5 18.4V36" stroke={INK} strokeWidth="1" />
          <path d="M45.5 36h4l-.5 3a1.6 1.6 0 0 1-3 0Z" fill={INK} />
          <rect x="41" y="40" width="13" height="6" rx="1" fill={STEEL} />
          <path d="M43 43h9" stroke="#8D99AE" strokeWidth="0.8" />
          <rect x="17" y="56" width="22" height="4" rx="1" fill={INK} />
        </g>
      );
    case "mixer":
      return (
        <g>
          <rect x="4" y="40" width="54" height="5" fill={INK} />
          <path d="M44 24h8.5l5.5 8v8H44Z" fill={AMB} />
          <path d="M46.5 26.5h5.2l3.8 5.5h-9Z" fill={GL} stroke={INK} strokeWidth="1" />
          <g transform="rotate(-14 23 30)">
            <ellipse cx="23" cy="30" rx="18" ry="10.5" fill={AMB} />
            <path d="M13 22c4 6 4 12 0 17M22 20c4 7 4 14 0 20M31 21c4 6 4 12 0 18" stroke={AMB_D} strokeWidth="1.6" fill="none" />
            <ellipse cx="41" cy="30" rx="2" ry="4.5" fill={STEEL} />
          </g>
          <path d="M8 38 4 33" stroke={STEEL} strokeWidth="2" strokeLinecap="round" />
          {wheel(14, 47, 5, "a")}
          {wheel(27, 47, 5, "b")}
          {wheel(51, 47, 5, "c")}
        </g>
      );
    case "truck":
      return (
        <g>
          <rect x="4" y="38" width="54" height="5" fill={INK} />
          <path d="M5 20h33l-2 18H8Z" fill={AMB} />
          <path d="M9 24.5h26M9.5 29h25M10 33.5h24" stroke={AMB_D} strokeWidth="1.2" />
          <path d="M41 23h10l6 8v7H41Z" fill={AMB} />
          <path d="M43.5 25.5h6.5l4 5.5H43.5Z" fill={GL} stroke={INK} strokeWidth="1" />
          <rect x="38" y="30" width="3" height="8" fill={STEEL} />
          {wheel(14, 45, 5, "a")}
          {wheel(27, 45, 5, "b")}
          {wheel(50, 45, 5, "c")}
        </g>
      );
    default:
      return (
        <g>
          <rect x="34" y="12" width="4" height="10" fill={STEEL} />
          <rect x="33" y="10" width="6" height="2.4" rx="1" fill={INK} />
          <rect x="6" y="20" width="52" height="30" rx="3.5" fill={AMB} />
          <path d="M12 27h18M12 31.5h18M12 36h18M12 40.5h18" stroke={AMB_D} strokeWidth="1.6" strokeLinecap="round" />
          <rect x="37" y="25" width="15" height="17" rx="2" fill={INK} />
          <rect x="40" y="28" width="9" height="5" rx="1" fill="#2F6B4A" />
          <circle cx="41.5" cy="37.5" r="1.5" fill="#3BB273" />
          <circle cx="46.5" cy="37.5" r="1.5" fill={AMB} />
          <path d="m21.5 41.5-3.5 5h3l-1.5 3.5 4.5-5.5h-3l1.5-3Z" fill={INK} />
          <rect x="4" y="50" width="56" height="4.5" rx="1.5" fill={INK} />
          <rect x="10" y="54" width="6" height="3" fill={STEEL} />
          <rect x="48" y="54" width="6" height="3" fill={STEEL} />
        </g>
      );
  }
}

const EQUIPMENT_LABEL: Record<EquipmentKind, string> = { excavator: "Excavator", crane: "Tower crane", mixer: "Transit mixer", truck: "Tipper truck", generator: "Generator" };

/** A machine as a flat glyph (amber, ink and steel); `tile` puts it on an amber tint square */
export function EquipmentGlyph({ kind, size = 40, tile, title, style }: { kind: EquipmentKind; size?: number; tile?: boolean; title?: boolean; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 64 64"
      style={{ width: du(size), height: du(size), display: "block", flex: "none", ...style }}
      {...(title ? { role: "img", "aria-label": EQUIPMENT_LABEL[kind] } : { "aria-hidden": true, focusable: false })}
    >
      {tile && <rect width="64" height="64" rx="15" fill="#FFF3D6" />}
      <g transform={tile ? "translate(6 6) scale(0.8125)" : undefined}>{equipmentShapes(kind)}</g>
    </svg>
  );
}

/* ———————————————— the site camera ———————————————— */

export type CameraAngle = "elevation" | "corner" | "overhead" | "yard";
export const CAMERA_ANGLES: readonly CameraAngle[] = ["elevation", "corner", "overhead", "yard"];

const W = 320;
const H = 180;

/** Muted site colours: a camera sees dust and haze, never the brand's clean tints */
const C = {
  concrete: "#B6B0A5",
  slab: "#9D978C",
  slabEdge: "#C9C3B8",
  plaster: "#E8E3D9",
  glass: "#6F8DC8",
  glassHi: "#A9BEE6",
  brick: "#A9634A",
  mortar: "#93533D",
  opening: "#2C3442",
  void: "#4A5160",
  ply: "#C58B3C",
  plyLight: "#D6A866",
  rebar: "#6B4A2B",
  pole: "#6B7385",
  net: "#1F7A4A",
  dirt: "#CDBFA6",
  dirtDark: "#B9A98C",
  pit: "#8F7E62",
  sand: "#D6BE8F",
  craneY: "#F2B01E",
  craneD: "#A87400",
  steel: "#5B6270",
  pants: "#2B3445",
  skin: ["#B07A58", "#8D5A3B", "#C4906A"],
  vest: ["#FF8A1E", "#D2E047", "#FF8A1E", "#F26B1D"],
  hat: ["#FFB81C", "#FFFFFF", "#FFB81C", "#2457D6"],
} as const;

const SKIES: readonly (readonly [string, string])[] = [
  ["#C9D8F0", "#EEF2F7"],
  ["#D6DCE4", "#F0EEE9"],
  ["#E5D9C6", "#F3EFE7"],
];

type Rand = () => number;
const pick = <T,>(r: Rand, xs: readonly T[]) => xs[Math.floor(r() * xs.length) % xs.length];

/** A worker in hi-vis, feet at (x, y), about 12.5 units tall at s = 1 */
function worker(k: string, x: number, y: number, s: number, r: Rand): ReactNode {
  const vest = pick(r, C.vest);
  const hat = pick(r, C.hat);
  const skin = pick(r, C.skin);
  const arm = r() > 0.55;
  return (
    <g key={k}>
      <rect x={f(x - 1.7 * s)} y={f(y - 4.6 * s)} width={f(1.4 * s)} height={f(4.6 * s)} fill={C.pants} />
      <rect x={f(x + 0.3 * s)} y={f(y - 4.6 * s)} width={f(1.4 * s)} height={f(4.6 * s)} fill={C.pants} />
      <rect x={f(x - 2.1 * s)} y={f(y - 9.4 * s)} width={f(4.2 * s)} height={f(5.2 * s)} rx={f(0.9 * s)} fill={vest} />
      <rect x={f(x - 2.1 * s)} y={f(y - 7 * s)} width={f(4.2 * s)} height={f(0.75 * s)} fill="#F4F4EE" />
      {arm ? (
        <path d={`M${f(x + 1.8 * s)} ${f(y - 8.6 * s)}L${f(x + 3.6 * s)} ${f(y - 11.6 * s)}`} stroke={vest} strokeWidth={f(1.2 * s)} strokeLinecap="round" />
      ) : (
        <path d={`M${f(x + 2.2 * s)} ${f(y - 8.8 * s)}L${f(x + 2.6 * s)} ${f(y - 5.4 * s)}`} stroke={vest} strokeWidth={f(1.1 * s)} strokeLinecap="round" />
      )}
      <circle cx={f(x)} cy={f(y - 10.9 * s)} r={f(1.5 * s)} fill={skin} />
      <path d={`M${f(x - 1.9 * s)} ${f(y - 11.2 * s)}a${f(1.9 * s)} ${f(1.7 * s)} 0 0 1 ${f(3.8 * s)} 0Z`} fill={hat} />
      <rect x={f(x - 2.3 * s)} y={f(y - 11.5 * s)} width={f(4.6 * s)} height={f(0.6 * s)} fill={hat} />
    </g>
  );
}

/** Rebar lying in a bundle */
function rebar(k: string, x: number, y: number, len: number): ReactNode {
  return (
    <g key={k}>
      {[0, 1.1, 2.2, 3.3].map((d) => (
        <path key={d} d={`M${f(x)} ${f(y - d)}h${f(len)}`} stroke={C.rebar} strokeWidth="0.7" />
      ))}
      <path d={`M${f(x + len * 0.25)} ${f(y - 4)}v4.6M${f(x + len * 0.75)} ${f(y - 4)}v4.6`} stroke="#3E2C1A" strokeWidth="0.7" />
    </g>
  );
}

function bricks(k: string, x: number, y: number, w: number, h: number): ReactNode {
  return (
    <g key={k}>
      <rect x={f(x)} y={f(y - h)} width={f(w)} height={f(h)} fill={C.brick} />
      {Array.from({ length: Math.max(1, Math.floor(h / 2.4)) }, (_, i) => (
        <path key={i} d={`M${f(x)} ${f(y - h + 2.4 * (i + 1))}h${f(w)}`} stroke={C.mortar} strokeWidth="0.5" />
      ))}
      <path d={`M${f(x + w / 3)} ${f(y - h)}v${f(h)}M${f(x + (2 * w) / 3)} ${f(y - h)}v${f(h)}`} stroke={C.mortar} strokeWidth="0.4" opacity="0.7" />
      <rect x={f(x - 1)} y={f(y)} width={f(w + 2)} height="1.4" fill="#8A6A45" />
    </g>
  );
}

function sand(k: string, x: number, y: number, w: number, h: number): ReactNode {
  return <path key={k} d={`M${f(x)} ${f(y)}Q${f(x + w * 0.5)} ${f(y - h * 2)} ${f(x + w)} ${f(y)}Z`} fill={C.sand} />;
}

function bags(k: string, x: number, y: number): ReactNode {
  return (
    <g key={k}>
      {[
        [0, 0],
        [6, 0],
        [12, 0],
        [3, -3],
        [9, -3],
      ].map(([dx, dy]) => (
        <rect key={`${dx}${dy}`} x={f(x + dx)} y={f(y + dy - 3)} width="5.6" height="3" rx="1" fill="#EAE5DA" stroke="#BDB5A6" strokeWidth="0.4" />
      ))}
    </g>
  );
}

/** A tower crane: mast at mx from the ground gy up to ty, the jib reaching `dir` (1 right, -1 left) */
function crane(k: string, mx: number, gy: number, ty: number, dir: 1 | -1, main: number, counter: number, hookAt: number, loadY: number): ReactNode {
  const zig: string[] = [];
  for (let y = gy, i = 0; y > ty + 4; y -= 4, i++) zig.push(`${i ? "L" : "M"}${f(mx - 2 + (i % 2 ? 4 : 0))} ${f(y)}`);
  const jx0 = Math.min(mx, mx + dir * main);
  const cx0 = Math.min(mx, mx - dir * counter);
  const jz: string[] = [];
  for (let x = jx0, i = 0; x < jx0 + main; x += 3.4, i++) jz.push(`${i ? "L" : "M"}${f(x)} ${f(ty + (i % 2 ? 2.8 : 0))}`);
  const hx = mx + dir * main * hookAt;
  const cwX = dir > 0 ? mx - counter : mx + counter - 9;
  return (
    <g key={k}>
      <path d={`M${mx} ${ty - 11}L${f(mx + dir * main * 0.72)} ${ty}M${mx} ${ty - 11}L${f(mx - dir * counter)} ${ty + 0.6}`} stroke="#7D8698" strokeWidth="0.55" />
      <rect x={mx - 0.8} y={ty - 11} width="1.6" height="11" fill={C.craneD} />
      <rect x={f(jx0)} y={ty} width={main} height="2.8" fill={C.craneY} />
      <path d={jz.join("")} stroke={C.craneD} strokeWidth="0.5" fill="none" />
      <rect x={f(cx0)} y={ty + 0.4} width={counter} height="2.2" fill={C.craneY} />
      <rect x={f(cwX)} y={ty + 2.6} width="9" height="5.4" fill="#6B7280" />
      <rect x={mx - 2.2} y={ty} width="4.4" height={gy - ty} fill={C.craneY} />
      <path d={zig.join("")} stroke={C.craneD} strokeWidth="0.55" fill="none" />
      <rect x={f(dir > 0 ? mx + 2.2 : mx - 6.8)} y={ty + 2.8} width="4.6" height="4.2" fill="#F2EFE9" stroke={C.steel} strokeWidth="0.4" />
      <rect x={mx - 6} y={gy - 2.2} width="12" height="2.2" fill={C.steel} />
      <rect x={f(hx - 1.4)} y={ty + 2.8} width="2.8" height="1.4" fill={C.steel} />
      <path d={`M${f(hx)} ${ty + 4.2}V${f(loadY)}`} stroke="#3B4252" strokeWidth="0.45" />
      {rebar(`${k}l`, hx - 8, loadY + 5, 16)}
    </g>
  );
}

type FaceOpts = { w: number; floors: number; fh: number; prog: number; r: Rand; scaffold?: -1 | 0 | 1; shade?: number; people?: boolean; k: string };

/**
 * One face of the building in its own frame: the ground at y = 0, floors going up (negative y), x from 0 to w.
 * Its state follows `prog`: digging (0 to 0.1), the plinth, the frame rising floor by floor (0.12 to 0.74), brick
 * infill (0.32 to 0.86), plaster and glass (0.62 to 0.97), then done (scaffolding struck, a canopy at the door).
 */
function face({ w, floors, fh, prog, r, scaffold = 0, shade = 0, people = true, k }: FaceOpts): ReactNode[] {
  const out: ReactNode[] = [];
  const colW = fh * 0.3;
  const slabH = fh * 0.22;
  const nCols = Math.max(3, Math.round(w / (fh * 2.4)) + 1);
  const colX = (i: number) => (i * (w - colW)) / (nCols - 1);
  const framed = span(prog, 0.12, 0.74) * floors;
  const built = Math.min(floors, Math.floor(framed + 1e-6));
  const frac = built < floors ? framed - built : 0;
  const brick = Math.min(built, Math.floor(span(prog, 0.32, 0.86) * floors + 1e-6));
  const finish = Math.min(brick, Math.floor(span(prog, 0.62, 0.97) * floors + 1e-6));
  const done = prog >= 0.98;

  if (prog < 0.12) {
    const d = 4 + 14 * span(prog, 0, 0.1);
    out.push(<path key={`${k}pit`} d={`M-6 0H${w + 6}L${w - 2} ${f(d)}H2Z`} fill={C.pit} />);
    out.push(<path key={`${k}pit2`} d={`M-6 0H${w + 6}L${w + 4} 1.6H-4Z`} fill="#7E6E54" />);
    out.push(<path key={`${k}heap`} d={`M${w + 10} 0Q${w + 26} ${f(-d * 1.1)} ${w + 44} 0Z`} fill="#B49C77" />);
    if (prog > 0.05)
      for (let i = 0; i < nCols; i++) {
        out.push(<rect key={`${k}ft${i}`} x={f(colX(i) - 2)} y={f(d - 3)} width={f(colW + 4)} height="3" fill={C.concrete} />);
        out.push(<path key={`${k}st${i}`} d={`M${f(colX(i) + 0.6)} ${f(d - 3)}v-7M${f(colX(i) + colW - 0.6)} ${f(d - 3)}v-7`} stroke={C.rebar} strokeWidth="0.6" />);
      }
    return out;
  }

  // the plinth
  out.push(<rect key={`${k}pl`} x="-3" y={f(-slabH * 1.3)} width={w + 6} height={f(slabH * 1.3 + 1)} fill={C.slab} />);

  for (let i = 0; i < built; i++) {
    const top = -(i + 1) * fh;
    const bays = nCols - 1;
    if (i < finish) {
      out.push(<rect key={`${k}w${i}`} x="0" y={f(top)} width={w} height={fh} fill={C.plaster} />);
      for (let b = 0; b < bays; b++) {
        const bx = colX(b) + colW;
        const bw = colX(b + 1) - colX(b) - colW;
        out.push(<rect key={`${k}g${i}${b}`} x={f(bx + bw * 0.16)} y={f(top + fh * 0.26)} width={f(bw * 0.68)} height={f(fh * 0.52)} fill={C.glass} />);
        out.push(<rect key={`${k}gh${i}${b}`} x={f(bx + bw * 0.16)} y={f(top + fh * 0.26)} width={f(bw * 0.2)} height={f(fh * 0.52)} fill={C.glassHi} opacity="0.55" />);
        if ((b + i) % 2 === 0) out.push(<rect key={`${k}rl${i}${b}`} x={f(bx + bw * 0.1)} y={f(top + fh * 0.7)} width={f(bw * 0.8)} height={f(fh * 0.07)} fill="#8D99AE" />);
      }
    } else if (i < brick) {
      for (let b = 0; b < bays; b++) {
        const bx = colX(b) + colW;
        const bw = colX(b + 1) - colX(b) - colW;
        out.push(<rect key={`${k}b${i}${b}`} x={f(bx)} y={f(top)} width={f(bw)} height={fh} fill={C.brick} />);
        out.push(<path key={`${k}bm${i}${b}`} d={`M${f(bx)} ${f(top + fh * 0.36)}h${f(bw)}M${f(bx)} ${f(top + fh * 0.68)}h${f(bw)}`} stroke={C.mortar} strokeWidth="0.45" opacity="0.8" />);
        out.push(<rect key={`${k}bo${i}${b}`} x={f(bx + bw * 0.22)} y={f(top + fh * 0.28)} width={f(bw * 0.56)} height={f(fh * 0.48)} fill={C.opening} />);
      }
    } else {
      out.push(<rect key={`${k}v${i}`} x="0" y={f(top)} width={w} height={fh} fill={C.void} opacity="0.7" />);
      if (i >= built - 2)
        for (let pp = 0; pp < w; pp += fh * 0.75)
          out.push(<rect key={`${k}pp${i}${pp}`} x={f(pp + fh * 0.3)} y={f(top + slabH)} width="0.55" height={f(fh - slabH)} fill={C.plyLight} opacity="0.85" />);
    }
    if (i >= finish)
      for (let c = 0; c < nCols; c++) out.push(<rect key={`${k}c${i}${c}`} x={f(colX(c))} y={f(top)} width={f(colW)} height={fh} fill={C.concrete} />);
    out.push(<rect key={`${k}s${i}`} x="-2" y={f(top - slabH * 0.5)} width={w + 4} height={f(slabH)} fill={i < finish ? "#D9D3C7" : C.slab} />);
    out.push(<rect key={`${k}se${i}`} x="-2" y={f(top - slabH * 0.5)} width={w + 4} height={f(slabH * 0.3)} fill={C.slabEdge} opacity="0.7" />);
  }

  // the floor going up now: columns in their formwork, rebar out of the top, then the deck
  if (built < floors && frac > 0.04) {
    const base = -built * fh;
    const ch = fh * Math.min(1, frac / 0.6);
    for (let c = 0; c < nCols; c++) {
      out.push(<rect key={`${k}fw${c}`} x={f(colX(c) - 0.6)} y={f(base - ch)} width={f(colW + 1.2)} height={f(ch)} fill={C.ply} />);
      out.push(<path key={`${k}rb${c}`} d={`M${f(colX(c) + 0.5)} ${f(base - ch)}v-4.5M${f(colX(c) + colW - 0.5)} ${f(base - ch)}v-4.5`} stroke={C.rebar} strokeWidth="0.55" />);
    }
    if (frac > 0.6) {
      const dw = (w + 4) * span(frac, 0.6, 1);
      out.push(<rect key={`${k}dk`} x="-2" y={f(base - fh - slabH * 0.5)} width={f(dw)} height={f(slabH)} fill={C.plyLight} />);
      out.push(<path key={`${k}dkr`} d={`M-2 ${f(base - fh - slabH * 0.8)}h${f(dw)}`} stroke={C.rebar} strokeWidth="0.5" strokeDasharray="1.4 1.2" />);
    }
  }

  const topY = -built * fh;
  if (built === floors) {
    out.push(<rect key={`${k}pa`} x="-2" y={f(topY - fh * 0.32)} width={w + 4} height={f(fh * 0.32)} fill={finish === floors ? "#D9D3C7" : C.slab} />);
    if (finish === floors) {
      out.push(<rect key={`${k}hr`} x={f(w * 0.62)} y={f(topY - fh * 1.15)} width={f(w * 0.2)} height={f(fh * 0.85)} fill="#D9D3C7" />);
      out.push(<rect key={`${k}tk`} x={f(w * 0.66)} y={f(topY - fh * 1.55)} width={f(w * 0.1)} height={f(fh * 0.4)} fill="#5B6270" />);
    }
  }

  // scaffolding on one side, with its net, until the end
  if (!done && built >= 1 && scaffold !== 0) {
    const sw = w * 0.36;
    const x0 = scaffold < 0 ? -4 : w - sw + 4;
    const sh = built * fh + (frac > 0.3 ? fh : 0) + 3;
    out.push(<rect key={`${k}net`} x={f(x0)} y={f(-sh)} width={f(sw)} height={f(sh)} fill={C.net} opacity="0.16" />);
    const step = fh * 0.62;
    const poles: string[] = [];
    for (let x = x0; x <= x0 + sw + 0.1; x += step) poles.push(`M${f(x)} 0V${f(-sh)}`);
    for (let y = 0; y <= sh; y += fh / 2) poles.push(`M${f(x0)} ${f(-y)}H${f(x0 + sw)}`);
    for (let y = 0, i = 0; y < sh - fh / 2; y += fh / 2, i++) poles.push(i % 2 ? `M${f(x0)} ${f(-y)}L${f(x0 + sw)} ${f(-y - fh / 2)}` : `M${f(x0 + sw)} ${f(-y)}L${f(x0)} ${f(-y - fh / 2)}`);
    out.push(<path key={`${k}sc`} d={poles.join("")} stroke={C.pole} strokeWidth="0.5" fill="none" />);
    for (let y = fh; y <= sh; y += fh) out.push(<rect key={`${k}pk${y}`} x={f(x0)} y={f(-y - 0.4)} width={f(sw)} height="0.9" fill={C.plyLight} />);
  }

  if (done) {
    const dx = w * 0.42;
    out.push(<rect key={`${k}dr`} x={f(dx)} y={f(-fh * 0.78)} width={f(w * 0.16)} height={f(fh * 0.78)} fill="#3B4A63" />);
    out.push(<rect key={`${k}cn`} x={f(dx - w * 0.04)} y={f(-fh * 0.9)} width={f(w * 0.24)} height={f(fh * 0.12)} fill="#FFB81C" />);
  }

  if (shade > 0) {
    const th = built * fh + fh;
    out.push(<rect key={`${k}sh`} x="-3" y={f(-th)} width={w + 6} height={f(th)} fill="#0E1726" opacity={shade} />);
  }

  // people on the top slab while it is being built
  if (people && !done && built >= 1) {
    const s = fh / 21;
    for (let i = 0; i < 3; i++) out.push(worker(`${k}wk${i}`, 6 + r() * (w - 12), topY - slabH * 0.5, s, r));
  }
  return out;
}

function skyline(r: Rand, gy: number, k: string): ReactNode[] {
  const out: ReactNode[] = [];
  for (let x = -10, i = 0; x < W; i++) {
    const w = 14 + r() * 26;
    const h = 6 + r() * 20;
    out.push(<rect key={`${k}${i}`} x={f(x)} y={f(gy - h)} width={f(w)} height={f(h + 1)} fill="#B9C3D2" opacity="0.5" />);
    x += w + r() * 10;
  }
  return out;
}

function groundBand(r: Rand, gy: number, k: string): ReactNode[] {
  const out: ReactNode[] = [<rect key={`${k}g`} x="0" y={gy} width={W} height={H - gy} fill={C.dirt} />];
  for (let i = 0; i < 6; i++) out.push(<ellipse key={`${k}p${i}`} cx={f(r() * W)} cy={f(gy + 6 + r() * (H - gy - 8))} rx={f(18 + r() * 30)} ry={f(2 + r() * 3)} fill={C.dirtDark} opacity="0.55" />);
  out.push(<path key={`${k}t`} d={`M${f(40 + r() * 60)} ${H}Q${f(150 + r() * 30)} ${f(gy + 10)} ${W} ${f(gy + 8 + r() * 8)}`} stroke="#B3A285" strokeWidth="2.4" fill="none" opacity="0.6" />);
  return out;
}

function hoarding(x0: number, x1: number, y: number, h: number, k: string): ReactNode[] {
  const out: ReactNode[] = [];
  for (let x = x0, i = 0; x < x1; x += 22, i++) {
    out.push(<rect key={`${k}${i}`} x={f(x)} y={f(y - h)} width={f(Math.min(21.4, x1 - x))} height={f(h)} fill="#2C5BD0" />);
  }
  out.push(<rect key={`${k}s`} x={f(x0)} y={f(y - h * 0.62)} width={f(x1 - x0)} height={f(h * 0.12)} fill="#FFB81C" />);
  out.push(<rect key={`${k}t`} x={f(x0)} y={f(y - h)} width={f(x1 - x0)} height="0.8" fill="#1B3F9C" />);
  return out;
}

function sceneElevation(r: Rand, prog: number): ReactNode[] {
  const gy = 138;
  const floors = 6 + Math.floor(r() * 3);
  const fh = 12;
  const w = 128 + Math.floor(r() * 40);
  const craneRight = r() > 0.5;
  const bx = craneRight ? 46 + r() * 30 : 140 + r() * 20 - (w - 128) * 0.5;
  const out: ReactNode[] = [...skyline(r, gy, "sk"), ...groundBand(r, gy, "gd")];
  const mx = craneRight ? bx + w + 30 : bx - 30;
  const craneOn = prog < 0.92 && prog >= 0.1;
  if (craneOn) out.push(crane("cr", mx, gy, 14, craneRight ? -1 : 1, 128, 34, 0.55 + r() * 0.3, 40 + r() * 30));
  out.push(<g key="bld" transform={`translate(${f(bx)} ${gy})`}>{face({ w, floors, fh, prog, r, scaffold: craneRight ? 1 : -1, k: "f" })}</g>);
  if (prog < 0.12) out.push(<g key="exc" transform={`translate(${f(craneRight ? bx + w + 2 : bx - 50)} ${gy - 30}) scale(0.62)`}>{equipmentShapes("excavator")}</g>);
  // materials and people on the ground
  out.push(rebar("rb1", 12 + r() * 20, gy + 16, 40));
  out.push(bricks("bk1", W - 64 + r() * 10, gy + 22, 18, 8));
  out.push(bricks("bk2", W - 42 + r() * 6, gy + 22, 14, 6));
  out.push(sand("sd1", 18 + r() * 30, gy + 34, 30, 7));
  out.push(bags("bg1", W - 112 + r() * 20, gy + 30));
  for (let i = 0; i < 4; i++) out.push(worker(`gw${i}`, 30 + r() * (W - 60), gy + 12 + r() * 22, 0.85 + r() * 0.15, r));
  out.push(...hoarding(-2, 96 + r() * 40, H + 1, 12, "ho"));
  return out;
}

function sceneCorner(r: Rand, prog: number): ReactNode[] {
  const gy = 140;
  const floors = 6 + Math.floor(r() * 4);
  const fh = 12.5;
  const cxr = 150 + r() * 40;
  const wl = 92 + r() * 20;
  const wr = 104 + r() * 20;
  const sl = 0.13;
  const out: ReactNode[] = [...skyline(r, gy - 26, "sk"), ...groundBand(r, gy - 26, "gd")];
  const craneLeft = r() > 0.5;
  if (prog < 0.92 && prog >= 0.1) out.push(crane("cr", craneLeft ? cxr - wl * 0.7 : cxr + wr * 0.62, gy - 30, 10, craneLeft ? 1 : -1, 132, 32, 0.4 + r() * 0.3, 36 + r() * 24));
  // the corner is nearest: the left face goes away to the left, the right face to the right, both dropping a little (a convex corner)
  out.push(
    <g key="lf" transform={`matrix(-0.92 ${sl} 0 1 ${f(cxr)} ${gy})`}>
      {face({ w: wl, floors, fh, prog, r, scaffold: 1, shade: 0.12, people: false, k: "l" })}
    </g>,
  );
  out.push(
    <g key="rf" transform={`matrix(0.94 ${sl * 0.8} 0 1 ${f(cxr)} ${gy})`}>
      {face({ w: wr, floors, fh, prog, r, scaffold: 0, k: "r" })}
    </g>,
  );
  if (prog < 0.12) out.push(<g key="exc" transform={`translate(${f(cxr + 60)} ${gy - 36}) scale(0.7)`}>{equipmentShapes("excavator")}</g>);
  out.push(rebar("rb1", 18 + r() * 30, gy + 10, 46));
  out.push(rebar("rb2", 26 + r() * 30, gy + 20, 38));
  out.push(sand("sd1", W - 70, gy + 30, 34, 8));
  out.push(bags("bg1", 70 + r() * 20, gy + 28));
  for (let i = 0; i < 5; i++) out.push(worker(`gw${i}`, 20 + r() * (W - 40), gy + 6 + r() * 26, 0.95 + r() * 0.2, r));
  return out;
}

function sceneOverhead(r: Rand, prog: number): ReactNode[] {
  const X0 = 26;
  const Y0 = 16;
  const SW = 268;
  const SH = 150;
  const ply = span(prog, 0, 0.28);
  const steel = span(prog, 0.18, 0.6);
  const pour = span(prog, 0.55, 0.96);
  const cured = prog >= 0.98;
  const out: ReactNode[] = [<rect key="gd" width={W} height={H} fill={C.dirt} />];
  for (let i = 0; i < 8; i++) out.push(<ellipse key={`gp${i}`} cx={f(r() * W)} cy={f(r() * H)} rx={f(20 + r() * 30)} ry={f(4 + r() * 6)} fill={C.dirtDark} opacity="0.5" />);
  // the slab below (last floor) shows at the edge
  out.push(<rect key="lower" x={X0 - 6} y={Y0 - 6} width={SW + 12} height={SH + 12} fill={C.slab} />);
  // formwork deck, laid in strips
  const pw = SW * (prog >= 0.28 ? 1 : ply);
  out.push(<rect key="ply" x={X0} y={Y0} width={f(pw)} height={SH} fill={C.plyLight} />);
  for (let x = X0; x < X0 + pw; x += 24) out.push(<path key={`pj${x}`} d={`M${f(x)} ${Y0}v${SH}`} stroke={C.ply} strokeWidth="0.6" />);
  for (let y = Y0; y < Y0 + SH; y += 12) out.push(<path key={`pk${y}`} d={`M${X0} ${f(y)}h${f(pw)}`} stroke={C.ply} strokeWidth="0.4" opacity="0.7" />);
  // the rebar mesh
  if (steel > 0) {
    const mw = SW * steel;
    const mesh: string[] = [];
    for (let x = X0 + 2; x < X0 + mw; x += 4.2) mesh.push(`M${f(x)} ${Y0 + 2}V${Y0 + SH - 2}`);
    for (let y = Y0 + 2; y < Y0 + SH; y += 4.2) mesh.push(`M${X0 + 2} ${f(y)}H${f(X0 + mw)}`);
    out.push(<path key="mesh" d={mesh.join("")} stroke={C.rebar} strokeWidth="0.45" opacity="0.85" />);
  }
  // concrete, poured from the left
  if (pour > 0) {
    const cw = SW * pour;
    out.push(<rect key="conc" x={X0} y={Y0} width={f(cw)} height={SH} fill={cured ? "#BDB8AE" : "#A9A49A"} />);
    if (!cured) out.push(<rect key="wet" x={f(X0 + cw - 18)} y={Y0} width="18" height={SH} fill="#8F897E" opacity="0.7" />);
  }
  // columns, and starter bars on the cured slab
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 4; j++) {
      const cx = X0 + 14 + (i * (SW - 28)) / 5;
      const cy = Y0 + 14 + (j * (SH - 28)) / 3;
      out.push(<rect key={`c${i}${j}`} x={f(cx - 4)} y={f(cy - 4)} width="8" height="8" fill={cured ? "#8F897E" : "#7F796F"} />);
      if (cured || pour * SW > cx - X0 + 10)
        out.push(<path key={`cs${i}${j}`} d={`M${f(cx - 2.5)} ${f(cy - 2.5)}h.6M${f(cx + 2)} ${f(cy - 2.5)}h.6M${f(cx - 2.5)} ${f(cy + 2)}h.6M${f(cx + 2)} ${f(cy + 2)}h.6`} stroke={C.rebar} strokeWidth="1.2" />);
    }
  // edge protection
  out.push(<rect key="edge" x={X0 - 3} y={Y0 - 3} width={SW + 6} height={SH + 6} fill="none" stroke="#C9372C" strokeWidth="1.2" strokeDasharray="5 3" />);
  // the pump's boom over the pour front
  if (pour > 0 && !cured) {
    const fx = X0 + SW * pour - 8;
    out.push(<path key="boom" d={`M${W + 6} -6L${f(fx + 30)} 50L${f(fx)} 84`} stroke={INK} strokeWidth="5" fill="none" strokeLinejoin="round" opacity="0.25" />);
    out.push(<path key="boom2" d={`M${W + 6} -6L${f(fx + 30)} 50L${f(fx)} 84`} stroke={C.craneY} strokeWidth="3.4" fill="none" strokeLinejoin="round" />);
    out.push(<path key="hose" d={`M${f(fx)} 84q-4 8 -2 16`} stroke={INK} strokeWidth="1.6" fill="none" />);
  }
  // the crane jib's shadow
  if (!cured) out.push(<path key="shadow" d={`M-10 ${f(40 + r() * 40)}L${W + 10} ${f(90 + r() * 50)}`} stroke="#0E1726" strokeWidth="5" opacity="0.1" />);
  // people seen from above: a hat and shoulders
  const busyX = pour > 0 && !cured ? X0 + SW * pour : X0 + SW * Math.max(steel, ply) * 0.9;
  for (let i = 0; i < 11; i++) {
    const near = i < 7;
    const x = near ? busyX - 30 + r() * 44 : X0 + 10 + r() * (SW - 20);
    const y = Y0 + 10 + r() * (SH - 20);
    const vest = pick(r, C.vest);
    const hat = pick(r, C.hat);
    out.push(
      <g key={`p${i}`}>
        <ellipse cx={f(x)} cy={f(y)} rx="4.2" ry="2.6" fill={vest} transform={`rotate(${Math.floor(r() * 180)} ${f(x)} ${f(y)})`} />
        <circle cx={f(x)} cy={f(y)} r="2.1" fill={hat} stroke="#00000022" strokeWidth="0.4" />
      </g>,
    );
  }
  out.push(rebar("rb1", X0 + 8, Y0 + SH + 9, 60));
  return out;
}

function sceneYard(r: Rand, prog: number): ReactNode[] {
  const gy = 112;
  const out: ReactNode[] = [...skyline(r, gy - 4, "sk"), ...groundBand(r, gy, "gd")];
  const floors = 7 + Math.floor(r() * 4);
  const bx = 70 + r() * 80;
  const w = 110 + r() * 30;
  if (prog < 0.92 && prog >= 0.1) out.push(crane("cr", bx + w + 18, gy, 8, -1, 120, 28, 0.5 + r() * 0.3, 30 + r() * 20));
  out.push(<g key="bld" transform={`translate(${f(bx)} ${gy}) scale(0.82)`}>{face({ w: w / 0.82, floors, fh: 11, prog, r, scaffold: -1, k: "b" })}</g>);
  // the yard: stacks, rebar, sand, bags, a mixer at the gate
  out.push(bricks("bk1", 14, gy + 20, 22, 9));
  out.push(bricks("bk2", 40, gy + 20, 16, 7));
  out.push(rebar("rb1", 196 + r() * 20, gy + 16, 54));
  out.push(rebar("rb2", 204 + r() * 20, gy + 24, 46));
  out.push(sand("sd1", 256, gy + 30, 40, 9));
  out.push(bags("bg1", 66, gy + 30));
  out.push(<g key="mx" transform={`translate(${f(120 + r() * 30)} ${gy + 4}) scale(0.78)`}>{equipmentShapes(prog < 0.12 ? "truck" : "mixer")}</g>);
  for (let i = 0; i < 5; i++) out.push(worker(`gw${i}`, 20 + r() * (W - 40), gy + 18 + r() * 22, 1.05 + r() * 0.2, r));
  // the hoarding and the open gate in front
  out.push(...hoarding(-2, 112, H + 2, 26, "hl"));
  out.push(...hoarding(214, W + 2, H + 2, 26, "hr"));
  out.push(<rect key="gp1" x="110" y={H - 30} width="4" height="32" fill="#1B3F9C" />);
  out.push(<rect key="gp2" x="212" y={H - 30} width="4" height="32" fill="#1B3F9C" />);
  out.push(<path key="gate" d={`M114 ${H - 26}l-26 -8v30l26 6Z`} fill="#3A66D6" opacity="0.9" />);
  return out;
}

const seedIndex = (seed: number | string) => (typeof seed === "number" ? Math.abs(Math.floor(seed)) : hashSeed(seed));

/** Which angle a seed draws: numbers cycle through the four (0 elevation, 1 corner, 2 overhead, 3 yard) */
export const angleOf = (seed: number | string): CameraAngle => CAMERA_ANGLES[seedIndex(seed) % 4];

/** How close the camera sits, by seed: each lap of four seeds moves in (so 0, 4 and 8 differ) */
const ZOOM: Record<CameraAngle, readonly number[]> = { elevation: [1, 1.4, 1.75], corner: [1, 1.25, 1.12], overhead: [1, 1.45, 1.2], yard: [1, 1.2, 1.1] };
const FOCUS: Record<CameraAngle, readonly [number, number]> = { elevation: [150, 112], corner: [175, 100], overhead: [140, 90], yard: [170, 120] };

/**
 * A site camera's view. `seed` picks the angle and the scene (a 3 x 3 grid of seeds 0 to 8 looks varied);
 * `progress` (0 to 1) builds the structure (a time-lapse steps it with the same seed); each lap of four numeric
 * seeds moves the camera closer (an explicit `angle` keeps it wide). `offline` dims the frame under "No signal".
 * `live`: true shows a LIVE
 * chip with a red dot, a string shows that label instead (a time-lapse frame, "Day 42"), false shows none. The scan
 * lines and the grain are static. Fills its box at 16:9 unless `w` (design px) is given.
 */
export function CameraFeed({
  name,
  project,
  time,
  seed = 0,
  progress = 0.55,
  angle,
  live = true,
  sample = true,
  small,
  offline,
  w,
  label,
  style,
  id,
}: {
  name: string;
  project?: string;
  time?: string;
  seed?: number | string;
  progress?: number;
  angle?: CameraAngle;
  live?: boolean | string;
  sample?: boolean;
  /** smaller overlays for a dense grid or a time-lapse strip */
  small?: boolean;
  /** the camera is not sending: the last frame, dimmed, under "No signal" */
  offline?: boolean;
  w?: number;
  label?: string;
  style?: CSSProperties;
  id?: string;
}) {
  const prog = clamp01(progress);
  const ang = angle ?? angleOf(seed);
  const r = rng(`cam:${seed}:${ang}`);
  const sky = SKIES[Math.floor(r() * SKIES.length) % SKIES.length];
  const uid = useSvgId("cf");
  const scene = ang === "elevation" ? sceneElevation(r, prog) : ang === "corner" ? sceneCorner(r, prog) : ang === "overhead" ? sceneOverhead(r, prog) : sceneYard(r, prog);
  const zoom = angle ? 1 : ZOOM[ang][Math.floor(seedIndex(seed) / 4) % 3];
  const [fx, fy] = FOCUS[ang];
  // the grain: a fixed scatter of specks, from its own seed
  const g = rng(`grain:${seed}`);
  const grain: string[] = [];
  for (let i = 0; i < 140; i++) grain.push(`M${f(g() * W)} ${f(g() * H)}h.8v.8h-.8Z`);
  const liveText = live === true ? "LIVE" : live || "";
  return (
    <div
      className={`${a.cam} ${small ? a.small : ""}`}
      style={{ ...(w ? { width: du(w) } : null), ...style }}
      role="img"
      aria-label={label ?? `Sample camera view, an illustration: ${name}${project ? `, ${project}` : ""}`}
      data-box={id}
    >
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={a.camSvg} aria-hidden focusable={false}>
        <defs>
          <linearGradient id={`${uid}s`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={sky[0]} />
            <stop offset="1" stopColor={sky[1]} />
          </linearGradient>
          <pattern id={`${uid}l`} width="4" height="3" patternUnits="userSpaceOnUse">
            <rect width="4" height="1" fill="#0E1726" opacity="0.055" />
          </pattern>
          <radialGradient id={`${uid}v`} cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.55" stopColor="#0E1726" stopOpacity="0" />
            <stop offset="1" stopColor="#0E1726" stopOpacity="0.34" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill={`url(#${uid}s)`} />
        {zoom === 1 ? scene : <g transform={`translate(${fx} ${fy}) scale(${zoom}) translate(${-fx} ${-fy})`}>{scene}</g>}
        <rect width={W} height={H} fill="#5B6270" opacity="0.06" />
        <path d={grain.join("")} fill="#FFFFFF" opacity="0.22" />
        <rect width={W} height={H} fill={`url(#${uid}l)`} />
        <rect width={W} height={H} fill={`url(#${uid}v)`} />
        {offline && <rect width={W} height={H} fill="#0E1726" opacity="0.62" />}
      </svg>
      {offline && (
        <span className={a.offline} aria-hidden>
          <span className={a.pill}>No signal</span>
        </span>
      )}
      <div className={a.camTop} aria-hidden>
        {liveText && (
          <span className={`${a.pill} ${a.live} ${live === true ? "" : a.liveTag}`}>
            <i />
            {liveText}
          </span>
        )}
        <span className={`${a.pill} ${a.name}`}>{name}</span>
        {sample && <span className={`${a.pill} ${a.sample}`}>Sample</span>}
      </div>
      {(project || time) && (
        <div className={a.camBottom} aria-hidden>
          {project && <span className={`${a.pill} ${a.project}`}>{project}</span>}
          {time && <span className={`${a.pill} ${a.time}`}>{time}</span>}
        </div>
      )}
    </div>
  );
}
