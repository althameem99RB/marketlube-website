/**
 * Colour and type. Palette: big flat swatches rendered from the book's hex
 * values (core blocks wide, support blocks narrow, tints as a strip), each
 * one copies its hex. Where the book prescribes a split (60 / 30 / 10) it is
 * drawn as one proportional bar. Type: the families the book names, by role;
 * a live specimen (the name + the face's sample line from the book) only
 * when next/font/google serves the family (Lora, Raleway); everything else
 * is shown through the book's own type page.
 */
import type { CSSProperties } from "react";
import type { BrandPage, BrandStudy } from "@/content/brand-studies";
import { cn } from "@/lib/cn";
import { BookPage } from "./BookPage";
import { inkOn } from "./color";
import { LIVE_FONTS } from "./fonts";
import { Marker } from "./bits";
import { Reveal } from "./Reveal";
import { Swatch } from "./Swatch";
import s from "./brand.module.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export function BrandColourType({ b, at }: { b: BrandStudy; at: (p: BrandPage) => number }) {
  const blocks = b.palette.filter((c) => c.tier !== "tint");
  const tints = b.palette.filter((c) => c.tier === "tint");
  const split = b.palette.filter((c) => c.share).sort((x, y) => (y.share ?? 0) - (x.share ?? 0));
  const palettePage = b.pages.find((p) => p.role === "palette" && !p.hide);
  const typePages = b.pages.filter((p) => p.role === "type" && !p.hide);
  const odd = blocks.length % 2 === 1;

  return (
    <section aria-labelledby="colour-title" className={cn(s.sectionRule, "container-wide section-y")}>
      <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className={cn(s.rise, palettePage ? "lg:col-span-7" : "lg:col-span-12 lg:flex lg:items-end lg:justify-between lg:gap-12")}>
          <div>
            <Marker color={b.accent2}>Colour</Marker>
            <h2 id="colour-title" className="mt-4 max-w-[18ch] text-balance text-h2 text-fg">
              {b.paletteSampled
                ? `The palette, sampled from the ${b.proposal ? "proposal" : "book"}`
                : "The palette, straight from the book"}
            </h2>
          </div>
          <p className="mt-4 max-w-[46ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-3 lg:mt-5">
            {b.paletteNote ? `${b.paletteNote} ` : ""}Click or tap a colour to copy its hex.
          </p>
        </div>
        {palettePage ? (
          // the book's own palette page: a picture of what the swatches show natively (lightbox on phones)
          <BookPage
            page={palettePage}
            index={at(palettePage)}
            enter="unveil"
            className="max-lg:hidden lg:col-span-5"
            sizes="(min-width: 1600px) 620px, (min-width: 1024px) 38vw, 60vw"
          />
        ) : null}
      </Reveal>

      <Reveal className="mt-8 grid grid-cols-2 gap-2 md:mt-10 md:flex md:gap-2.5">
        {blocks.map((c, n) => (
          <div
            key={c.hex + c.name}
            className={cn(
              s.rise,
              "min-w-0",
              c.tier === "core" ? "md:flex-[2]" : "md:flex-[1.15]",
              odd && n === 0 && "max-md:col-span-2",
            )}
            style={i(n)}
          >
            <Swatch name={c.name} hex={c.hex} role={c.role} specs={c.specs} ink={inkOn(c.hex)} className="h-full" />
          </div>
        ))}
      </Reveal>

      {tints.length ? (
        <Reveal className="mt-2 grid grid-cols-4 gap-2 md:mt-2.5 md:grid-cols-8 md:gap-2.5">
          {tints.map((c, n) => (
            <div key={c.hex} className={s.rise} style={i(n)}>
              <Swatch compact name={c.name} hex={c.hex} ink={inkOn(c.hex)} />
            </div>
          ))}
        </Reveal>
      ) : null}

      {split.length ? (
        <Reveal className="mt-6">
          <div className={cn(s.rise, "flex h-3 overflow-hidden rounded-[3px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]")} aria-hidden>
            {split.map((c) => (
              <span key={c.hex} className="block h-full" style={{ width: `${c.share}%`, background: c.hex }} />
            ))}
          </div>
          <p className={cn(s.rise, "mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-[0.8125rem] text-fg-3")}>
            {split.map((c) => (
              <span key={c.hex} className="tnum">
                <span className="text-fg-2">{c.share}%</span> {c.name}
              </span>
            ))}
          </p>
        </Reveal>
      ) : null}

      {/* Type */}
      <div className="mt-12 grid gap-8 border-t border-line pt-8 md:mt-24 md:gap-10 md:pt-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className={typePages.length ? "lg:col-span-5" : "lg:col-span-12"}>
          <Marker color={b.accent2} className={s.rise}>
            Type
          </Marker>
          <h3 className={cn(s.rise, "mt-4 text-h3 text-fg")}>
            {b.typography.length === 2 ? "Two families" : `${b.typography.length === 3 ? "Three" : b.typography.length} faces`}, one voice
          </h3>
          {/* no type page (Welt): the list runs the full width, three across */}
          <ul className={cn("mt-6 border-t border-line", !typePages.length && "lg:grid lg:grid-cols-3 lg:gap-x-10")}>
            {b.typography.map((f, n) => {
              const live = f.live ? LIVE_FONTS[f.live] : null;
              return (
                <li key={f.family} className={cn(s.rise, "border-b border-line py-4 md:py-5")} style={i(n + 1)}>
                  {/* a specimen size only when the family is really live; otherwise a
                      label, so Poppins never poses as a commercial face */}
                  <p
                    className={cn(
                      "text-fg",
                      live
                        ? cn(live.font.className, "text-[1.75rem] leading-[1.1] md:text-[2.125rem]")
                        : "text-[1.25rem] font-medium leading-snug tracking-[-0.01em] md:text-h4",
                    )}
                  >
                    {f.family}
                  </p>
                  {live && f.sample ? (
                    <p className={cn(live.font.className, live.sample, "mt-2 text-pretty text-[1.25rem] leading-snug text-fg-2")}>
                      {f.sample}
                    </p>
                  ) : null}
                  <p className="mt-2 max-w-[48ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2">{f.role}</p>
                  {live ? (
                    <p className="mt-1.5 text-[0.8125rem] text-fg-3">Set live in {f.family}, as the book specifies.</p>
                  ) : null}
                </li>
              );
            })}
          </ul>
          {b.typeNote ? <p className={cn(s.rise, "mt-4 text-[0.8125rem] leading-snug text-fg-3")}>{b.typeNote}</p> : null}
        </Reveal>
        {typePages.length ? (
          <Reveal className="min-w-0 lg:col-span-7">
            {typePages.map((p, n) => (
              <BookPage
                key={p.src}
                page={p}
                index={at(p)}
                enter="unveil"
                style={i(n)}
                className={n ? "mt-6" : undefined}
                sizes="(min-width: 1600px) 900px, (min-width: 1024px) 56vw, 100vw"
              />
            ))}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
