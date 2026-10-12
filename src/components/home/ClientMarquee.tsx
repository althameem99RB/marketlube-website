/**
 * Client row under the hero: real client marks in white on the page
 * background, one quiet line of them drifting past. Page scroll pushes it,
 * a mouse stops it, and each mark with a case study links to it. A white
 * PNG logo is used when we have one, otherwise a drawn wordmark in the
 * brand's own voice. Real clients only (company.ts). Motion and cost model:
 * marquee/engine.ts.
 *
 * A mark whose page is on another site (a Xale CRM customer's own page on
 * xale.in: extra/clients.ts) is a plain link in a new tab, with the rel the
 * site gives a Xale link (src/lib/xale-links.ts); its name says so.
 */
import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { clients } from "@/content/company";
import { CLIENT_LOOK } from "@/components/home/extra/clients";
import { VelocityMarquee } from "@/components/home/marquee/VelocityMarquee";
import { outsideLinkProps } from "@/lib/xale-links";
import s from "@/components/home/marquee/marquee.module.css";

type Client = (typeof clients)[number];

/**
 * Transparent padding baked into a supplied logo file, in the file's own
 * pixels (left, top, right, bottom). Sizing then uses the visible ink, and
 * negative margins take the padding back out so every mark gets the same
 * spacing. Trimming the file itself makes its entry unnecessary.
 */
const INSET: Record<string, [number, number, number, number]> = {
  "/clients/big-deals.png": [33, 39, 24.5, 49],
};

/**
 * Optical logo sizing: equal visual area regardless of aspect ratio, so a
 * square badge and a long wordmark carry the same weight. Reads the PNG
 * header (bytes 16–23) at render time; falls back to a 3:1 box.
 */
function logoBox(src: string) {
  let nw = 3;
  let nh = 1;
  let read = false;
  try {
    const buf = fs.readFileSync(path.join(process.cwd(), "public", src));
    if (buf.toString("ascii", 12, 16) === "IHDR") [nw, nh, read] = [buf.readUInt32BE(16), buf.readUInt32BE(20), true];
  } catch {}
  const [l, t, r, b] = (read && INSET[src]) || [0, 0, 0, 0];
  const ratio = (nw - l - r) / (nh - t - b); // of the ink
  const area = 2900; // px² of ink box
  let w = Math.sqrt(area * ratio);
  let h = w / ratio;
  if (h > 36) [h, w] = [36, 36 * ratio];
  if (w > 128) [w, h] = [128, 128 / ratio];
  const k = w / (nw - l - r); // file px → CSS px
  const px = (v: number) => `${-(v * k).toFixed(1)}px`;
  return {
    width: Math.round(nw * k),
    height: Math.round(nh * k),
    style: l + t + r + b ? { margin: `${px(t)} ${px(r)} ${px(b)} ${px(l)}` } : undefined,
  };
}

/**
 * Under a mark that needs a word of context. A Xale CRM customer's says how
 * they're connected (they run on Xale, from the house of Marketlube), so
 * they never read as our clients; Clarix, our client that also runs on Xale,
 * says what we made for it. Each is set in its case study's colour. Mouse:
 * on hover or keyboard focus. Touch (no hover): always on, and in a paler
 * tint of the same colour, because it then sits inside the mark's 0.5
 * resting opacity: #b0ffd4 at 50% is 4.7:1 on the page, where #3cd282 at 50%
 * is only 3.2:1 (lime: #e0f98f 4.7:1, #c6f432 4.3:1). Decorative; the link's
 * accessible name already carries it. `gap` adds room above it where a
 * mark's ink runs to the bottom of its box.
 */
const caption = (text: string, tone: string, gap = "") => (
  <span
    aria-hidden
    className={`pointer-events-none absolute left-1/2 top-full ${gap} -translate-x-1/2 whitespace-nowrap text-[11px] font-medium normal-case leading-none tracking-[0.01em] ${tone} opacity-0 transition-opacity duration-150 ease-out-quint pointer-coarse:opacity-100 [a:focus-visible_&]:opacity-100 pointer-fine:[a:hover_&]:opacity-100`}
  >
    {text}
  </span>
);
const onXale = (gap = "") => caption("on Xale CRM", "text-[#3cd282] pointer-coarse:text-[#b0ffd4]", gap);
/**
 * A captioned mark rises half the caption's line box (11px) as the caption
 * appears (touch: always), so the pair sits centred in the row, clear of the
 * inset focus ring above and below. The mark's resting opacity sits on this
 * same element, and marquee.module.css times both (.mark > *): with the
 * opacity on the parent, Safari cut the caption in half.
 */
const CAPTIONED =
  "relative pointer-coarse:-translate-y-[5.5px] [a:focus-visible_&]:-translate-y-[5.5px] pointer-fine:[a:hover_&]:-translate-y-[5.5px]";

/* Drawn wordmarks — each in a voice that suits the brand */
const WORDMARKS: Record<string, ReactNode> = {
  Kursii: <span className="text-[1rem] font-semibold uppercase tracking-[0.32em] [margin-right:-0.32em]">Kursii</span>,
  Evergreen: (
    <span className="inline-flex items-center gap-1.5 text-[1.2rem] font-semibold lowercase tracking-[-0.045em]">
      <svg viewBox="0 0 16 16" aria-hidden className="size-[15px]" fill="currentColor">
        <path d="M8 1c3.6 2.4 5 5.2 4.2 8.2A4.4 4.4 0 0 1 8.7 12.4V15H7.3v-2.6A4.4 4.4 0 0 1 3.8 9.2C3 6.2 4.4 3.4 8 1Z" />
      </svg>
      evergreen
    </span>
  ),
  "Moto Craze": <span className="text-[1.05rem] font-bold uppercase italic tracking-[-0.02em]">Moto&nbsp;Craze</span>,
  "Tea Today": <span className="text-[1.3rem] font-semibold lowercase tracking-[-0.05em]">tea today</span>,
  "Blaze Electromechanical": (
    <span className={s.wm}>
      <span className="text-[1.15rem] font-bold uppercase tracking-[0.14em] [margin-right:-0.14em]">Blaze</span>
      <span className={s.wmSub}>Electromechanical</span>
    </span>
  ),
  "Defzen Projects": (
    <span className={s.wm}>
      <span className="text-[1.25rem] font-medium tracking-[-0.02em]">Defzen</span>
      <span className={s.wmSub}>Projects</span>
    </span>
  ),
  "Kuruva Island Resort": (
    <span className={s.wm}>
      <span className="font-serif text-[1.35rem] italic tracking-[-0.01em]">Kuruva</span>
      <span className={s.wmSub}>Island Resort</span>
    </span>
  ),
  "Shine On Cleaning": (
    <span className={s.wm}>
      <span className="text-[1.2rem] font-semibold lowercase tracking-[-0.04em]">shine on</span>
      <span className={s.wmSub}>Cleaning</span>
    </span>
  ),
  "Tailor on Wheels": (
    <span className={s.wm}>
      <span className="text-[1.2rem] font-semibold tracking-[-0.03em]">Tailor</span>
      <span className={s.wmSub}>on Wheels</span>
    </span>
  ),
  /* Our client, also on Xale CRM: the caption says what we made (lime = its case) */
  "Clarix Education": (
    <span className={`${s.wm} ${CAPTIONED}`}>
      <span className="text-[1.45rem] font-semibold lowercase tracking-[-0.04em]">clarix</span>
      <span className={s.wmSub}>Education</span>
      {/* the 360 engagement, as its case study and the link's name tell it (CLIENT_LOOK) */}
      {caption(CLIENT_LOOK["Clarix Education"].kind, "text-[#c6f432] pointer-coarse:text-[#e0f98f]")}
    </span>
  ),
  /* Xale CRM customers: keyed by official name, drawn in the short form */
  "JAIN (Deemed-to-be University)": (
    <span className={`${s.wm} ${CAPTIONED}`}>
      <span className="font-serif text-[1.4rem] uppercase tracking-[0.12em] [margin-right:-0.12em]">Jain</span>
      <span className={s.wmSub}>University</span>
      {onXale()}
    </span>
  ),
  "Sterling Study Abroad": (
    <span className={`${s.wm} ${CAPTIONED}`}>
      <span className="text-[1.4rem] font-normal tracking-[-0.025em]">Sterling</span>
      <span className={s.wmSub}>Study Abroad</span>
      {onXale()}
    </span>
  ),
  Campusways: (
    <span className={`${CAPTIONED} whitespace-nowrap text-[1.3rem] tracking-[-0.035em]`}>
      <span className="font-normal">Campus</span>
      <span className="font-bold">ways</span>
      {onXale()}
    </span>
  ),
  "Adi Group of Institutions": (
    <span className={`${CAPTIONED} flex items-center gap-2.5 whitespace-nowrap leading-none`}>
      <span className="text-[1.6rem] font-bold uppercase tracking-[0.02em]">Adi</span>
      <span className="border-l border-current pl-2.5 text-[11px] font-medium uppercase leading-[1.2] tracking-[0.12em]">
        Group of
        <br />
        Institutions
      </span>
      {/* the rule runs to the box's bottom edge: 2px more room for the caption */}
      {onXale("mt-0.5")}
    </span>
  ),
  "Grow Learn": (
    <span className={`${CAPTIONED} whitespace-nowrap text-[1.3rem] lowercase tracking-[-0.04em]`}>
      <span className="font-bold">grow</span>
      <span className="font-normal">learn</span>
      {onXale()}
    </span>
  ),
};

function Mark({ client }: { client: Client }) {
  if (client.logo) return <Image src={client.logo} alt="" {...logoBox(client.logo)} className="block max-w-none" />;
  return (
    WORDMARKS[client.name] ?? (
      <span className="whitespace-nowrap text-[1.15rem] font-semibold tracking-[-0.03em]">
        {client.wordmark ?? client.name}
      </span>
    )
  );
}

/**
 * One copy of the row. `dup` copies are hidden from assistive tech and
 * skipped by Tab (tabIndex -1 rather than `inert`, which would also stop
 * the mouse from hovering or clicking half the visible marks).
 */
function Copy({ dup }: { dup?: boolean }) {
  return (
    <ul className={s.copy} aria-hidden={dup || undefined} aria-label={dup ? undefined : "Clients, and teams using Xale CRM"}>
      {clients.map((c, i) => {
        const look = CLIENT_LOOK[c.name];
        const mark = (
          <span className={s.mark}>
            <Mark client={c} />
          </span>
        );
        const name = look ? (look.label ? `${c.name}: ${look.label}` : `${c.name}: ${look.kind.toLowerCase()} case study`) : c.name;
        return (
          <li key={c.name} className={s.li}>
            {look && /^https?:\/\//.test(look.href) ? (
              // another site (a Xale customer's page on xale.in): a new tab, and the name says so
              <a
                href={look.href}
                {...outsideLinkProps(look.href)}
                data-i={i}
                tabIndex={dup ? -1 : undefined}
                className={s.item}
                aria-label={`${name} (opens in a new tab)`}
              >
                {mark}
              </a>
            ) : look ? (
              <Link href={look.href} prefetch={false} data-i={i} tabIndex={dup ? -1 : undefined} className={s.item} aria-label={name}>
                {mark}
              </Link>
            ) : (
              <span data-i={i} className={s.item} role={dup ? undefined : "img"} aria-label={dup ? undefined : c.name}>
                {mark}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function ClientMarquee({ caption, className }: { caption?: ReactNode; className?: string }) {
  if (!clients.length) return null;
  return <VelocityMarquee className={className} caption={caption} list={<Copy />} dup={<Copy dup />} />;
}
