/**
 * Tailora's pet avatars (brand.md §5): a dog, a cat, a rabbit and a bird drawn from simple shapes on a tint
 * circle, each in the pet's own coat colours (data.ts). Never a photo, never an emoji. Server-safe; sized in the
 * screen's design pixels (the box), the SVG fills it.
 */
import type { CSSProperties } from "react";
import type { Kind, Pet } from "./data";

const INK = "#241C33";
/** The tint behind each kind */
const GROUND: Record<Kind, string> = { dog: "#FFE6D3", cat: "#E3F2FF", rabbit: "#E2F6EA", bird: "#FFF4C7" };

function Dog({ coat, mark }: { coat: string; mark: string }) {
  return (
    <g>
      {/* ears */}
      <path d="M13 21c-4 3-5 12-2 17 2 3 6 2 7-1l2-13c-1-4-4-5-7-3Z" fill={mark} />
      <path d="M51 21c4 3 5 12 2 17-2 3-6 2-7-1l-2-13c1-4 4-5 7-3Z" fill={mark} />
      {/* head */}
      <ellipse cx="32" cy="33" rx="15" ry="16" fill={coat} />
      {/* muzzle */}
      <ellipse cx="32" cy="41" rx="8.5" ry="6.5" fill="#FFF9F2" opacity="0.85" />
      <ellipse cx="32" cy="38.2" rx="3.2" ry="2.3" fill={INK} />
      <path d="M32 40.5v3.2M29.2 44.4c1.6 1.1 4 1.1 5.6 0" stroke={INK} strokeWidth="1.4" strokeLinecap="round" fill="none" />
      {/* eyes */}
      <circle cx="26.2" cy="30.5" r="2.1" fill={INK} />
      <circle cx="37.8" cy="30.5" r="2.1" fill={INK} />
      <circle cx="26.8" cy="29.9" r="0.6" fill="#FFFFFF" />
      <circle cx="38.4" cy="29.9" r="0.6" fill="#FFFFFF" />
    </g>
  );
}

function Cat({ coat, mark }: { coat: string; mark: string }) {
  return (
    <g>
      <path d="M17 26 19 12l10 9Z" fill={coat} />
      <path d="M47 26 45 12l-10 9Z" fill={coat} />
      <path d="M19.6 22.5 20.6 15.6l5 4.4Z" fill={mark} />
      <path d="M44.4 22.5 43.4 15.6l-5 4.4Z" fill={mark} />
      <ellipse cx="32" cy="34" rx="16" ry="14.5" fill={coat} />
      <path d="M32 21c2 2 2 5 0 7-2-2-2-5 0-7Z" fill={mark} opacity="0.7" />
      <ellipse cx="26" cy="32.5" rx="2.2" ry="2.8" fill={INK} />
      <ellipse cx="38" cy="32.5" rx="2.2" ry="2.8" fill={INK} />
      <path d="M30.4 38.2h3.2L32 40Z" fill="#E5848F" />
      <path d="M32 40v1.6M29.6 42.6c1.2.8 3.6.8 4.8 0" stroke={INK} strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M21 38.5h-6M21 41l-5.6 1.6M43 38.5h6M43 41l5.6 1.6" stroke={INK} strokeWidth="0.9" strokeLinecap="round" opacity="0.55" />
    </g>
  );
}

function Rabbit({ coat, mark }: { coat: string; mark: string }) {
  return (
    <g>
      <rect x="21" y="8" width="8" height="22" rx="4" fill={coat} transform="rotate(-10 25 19)" />
      <rect x="35" y="8" width="8" height="22" rx="4" fill={coat} transform="rotate(10 39 19)" />
      <rect x="23.2" y="11" width="3.6" height="15" rx="1.8" fill={mark} opacity="0.6" transform="rotate(-10 25 19)" />
      <rect x="37.2" y="11" width="3.6" height="15" rx="1.8" fill={mark} opacity="0.6" transform="rotate(10 39 19)" />
      <ellipse cx="32" cy="38" rx="14.5" ry="13" fill={coat} />
      <circle cx="26.5" cy="36" r="2" fill={INK} />
      <circle cx="37.5" cy="36" r="2" fill={INK} />
      <path d="M30.6 41h2.8L32 42.6Z" fill="#E5848F" />
      <path d="M32 42.6v1.4M30 45.5h4" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
    </g>
  );
}

function Bird({ coat, mark }: { coat: string; mark: string }) {
  return (
    <g>
      <ellipse cx="32" cy="36" rx="13" ry="14" fill={coat} />
      <circle cx="32" cy="25" r="9.5" fill={mark} />
      <path d="M41 36c-4 1-8 6-8 11 5 0 10-4 11-9Z" fill={coat} stroke={INK} strokeOpacity="0.18" />
      <path d="M30.2 27.5h3.6L32 31Z" fill="#E59A3A" />
      <circle cx="28.4" cy="23.5" r="1.7" fill={INK} />
      <circle cx="35.6" cy="23.5" r="1.7" fill={INK} />
      <path d="M27 50l-1.5 4M37 50l1.5 4" stroke="#E59A3A" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

/** One pet's avatar at a design size, on its kind's tint (`ring`: the tint as a ring, for a selected pet) */
export function PetAvatar({ pet, size = 36, style, title, ring }: { pet: Pet; size?: number; style?: CSSProperties; title?: boolean; ring?: boolean }) {
  const Body = pet.kind === "dog" ? Dog : pet.kind === "cat" ? Cat : pet.kind === "rabbit" ? Rabbit : Bird;
  return (
    <svg
      viewBox="0 0 64 64"
      style={{ width: `calc(var(--tlu) * ${size})`, height: `calc(var(--tlu) * ${size})`, flex: "none", display: "block", ...style }}
      {...(title ? { role: "img", "aria-label": `${pet.name}, ${pet.breed} (drawing)` } : { "aria-hidden": true, focusable: false })}
    >
      <circle cx="32" cy="32" r="32" fill={GROUND[pet.kind]} />
      {ring && <circle cx="32" cy="32" r="30.5" fill="none" stroke="#FF8A3D" strokeWidth="3" />}
      <g style={{ clipPath: "circle(32px at 32px 32px)" }}>
        <Body coat={pet.coat} mark={pet.mark} />
      </g>
    </svg>
  );
}

/** A small paw glyph for empty states and the title card (used sparingly) */
export function Paw({ size = 16, color = "#FF8A3D", style }: { size?: number; color?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 64 64" style={{ width: `calc(var(--tlu) * ${size})`, height: `calc(var(--tlu) * ${size})`, flex: "none", ...style }} aria-hidden focusable={false}>
      <path
        d="M32 29C38.6 29 47.2 36.6 47.2 44.2C47.2 49.6 43.2 52.3 38.6 51.4C35.6 50.8 34 50.1 32 50.1C30 50.1 28.4 50.8 25.4 51.4C20.8 52.3 16.8 49.6 16.8 44.2C16.8 36.6 25.4 29 32 29Z"
        fill={color}
      />
      <circle cx="17.4" cy="27.2" r="4.7" fill={color} />
      <circle cx="25.6" cy="18.2" r="4.9" fill={color} />
      <circle cx="38.4" cy="18.2" r="4.9" fill={color} />
      <circle cx="46.6" cy="27.2" r="4.7" fill={color} />
    </svg>
  );
}
