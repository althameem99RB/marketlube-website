/**
 * The system around the logo: patterns, seals, icons, mascots, photography
 * direction and voice. A plain hairline list (a flat colour tick, no
 * numbering) beside the book's device pages as mixed-ratio rows.
 * Phones: the first three devices show; the rest fold behind one row.
 * The book's own photography pages (role "photo", e.g. TBJ's live pages)
 * close the section as one block: justified rows from md up, a snap rail
 * with a progress bar on phones (like the applications gallery).
 */
import type { CSSProperties } from "react";
import type { BrandPage, BrandStudy } from "@/content/brand-studies";
import { Disclosure } from "@/components/ui/Disclosure";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { cn } from "@/lib/cn";
import { BookPage } from "./BookPage";
import { Marker, Rows } from "./bits";
import { Reveal } from "./Reveal";
import s from "./brand.module.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

function Item({ text, color }: { text: string; color: string }) {
  return (
    <li className="flex gap-3 border-b border-line py-3.5 text-[0.9375rem] leading-relaxed text-fg-2">
      <span aria-hidden className="mt-[0.7em] h-[2px] w-3 shrink-0" style={{ background: color }} />
      <span className="text-pretty">{text}</span>
    </li>
  );
}

/** The book's photography pages, in book order: every page opens in the lightbox */
function Photos({ b, pages, at }: { b: BrandStudy; pages: BrandPage[]; at: (p: BrandPage) => number }) {
  const listId = `photos-${b.slug}`;
  const label = `${b.name}: photography`;
  return (
    <div className="mt-12 border-t border-line pt-8 md:mt-24 md:pt-14">
      <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className={cn(s.rise, "lg:col-span-7")}>
          <Marker color={b.accent2}>Photography</Marker>
          <h3 className="mt-4 text-balance text-h3 text-fg">{b.photography?.title ?? "From the book's photography"}</h3>
        </div>
        <p
          className={cn(s.rise, "max-w-[48ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-3 lg:col-span-5")}
          style={i(1)}
        >
          {b.photography?.note ? `${b.photography.note} ` : ""}Open any page to flip through the book.
        </p>
      </Reveal>

      <div className="relative mt-6 md:mt-8">
        <Rows
          id={listId}
          phone="rail"
          label={label}
          pattern={[4, 3]}
          items={pages.map((p, n) => ({
            key: p.src,
            ar: p.width / p.height,
            node: (
              <BookPage
                page={p}
                index={at(p)}
                style={i(n % 4)}
                sizes="(min-width: 1600px) 520px, (min-width: 768px) 32vw, 86vw"
              />
            ),
          }))}
        />
        <SwipeRailControls
          count={pages.length}
          listId={listId}
          label={label}
          progress
          counter
          arrows={false}
          estimate={Math.min(1, 1.2 / pages.length)}
          className="md:hidden"
        />
      </div>
    </div>
  );
}

export function BrandSystem({ b, at }: { b: BrandStudy; at: (p: BrandPage) => number }) {
  const pages = b.pages.filter((p) => p.role === "devices" && !p.hide);
  const photos = b.pages.filter((p) => p.role === "photo" && !p.hide);
  const first = b.devices.slice(0, 3);
  const rest = b.devices.slice(3);
  // only very wide strips (Welt's 2000×325): they run full width under the
  // list instead of sitting atop an empty right column
  const strips = pages.length > 0 && pages.every((p) => p.width / p.height > 2.4);
  const side = pages.length > 0 && !strips;

  return (
    <section aria-labelledby="system-title" className="container-wide section-y border-t border-line">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className={side ? "lg:col-span-5" : "lg:col-span-8"}>
          <Marker color={b.accent2} className={s.rise}>
            System
          </Marker>
          <h2 id="system-title" className={cn(s.rise, "mt-4 max-w-[16ch] text-balance text-h2 text-fg")}>
            Everything around the logo
          </h2>
          <ul className={cn(s.rise, "mt-7 border-t border-line")} style={i(1)}>
            {first.map((d) => (
              <Item key={d} text={d} color={b.accent2} />
            ))}
          </ul>
          {rest.length ? (
            <Disclosure
              variant="more"
              openFrom="md"
              summary={`${rest.length} more from the book`}
              summaryOpen="Show less"
              summaryClassName={s.phoneOnly}
              contentClassName="md:pt-0"
            >
              <ul>
                {rest.map((d) => (
                  <Item key={d} text={d} color={b.accent2} />
                ))}
              </ul>
            </Disclosure>
          ) : null}
        </Reveal>

        {pages.length ? (
          <div className={cn("min-w-0", side ? "lg:col-span-7" : "lg:col-span-12 lg:mt-4")}>
            <Rows
              pattern={[2]}
              items={pages.map((p, n) => ({
                key: p.src,
                ar: p.width / p.height,
                node: (
                  <BookPage
                    page={p}
                    index={at(p)}
                    style={i(n)}
                    sizes={`(min-width: 1024px) ${strips ? 94 : pages.length > 1 ? 30 : 56}vw, ${pages.length > 1 && !strips ? 50 : 100}vw`}
                  />
                ),
              }))}
            />
          </div>
        ) : null}
      </div>

      {photos.length ? <Photos b={b} pages={photos} at={at} /> : null}
    </section>
  );
}
