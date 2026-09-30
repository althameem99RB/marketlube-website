/**
 * Applications: the book's mockup pages as a mixed-ratio gallery (justified
 * rows at one height, each image drifting ≤ 14 px with a CSS scroll-driven
 * parallax on desktop), rising in once. Every page opens in the lightbox.
 * Phones: the same list is a snap rail with a progress bar (one page + a
 * peek), so the section stays about one screen tall.
 */
import type { CSSProperties } from "react";
import type { BrandPage, BrandStudy } from "@/content/brand-studies";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { cn } from "@/lib/cn";
import { BookPage } from "./BookPage";
import { Marker, Rows } from "./bits";
import { Reveal } from "./Reveal";
import s from "./brand.module.css";

const DRIFT = [12, -10, 14, -8, 10, -12];

export function BrandApplications({ b, at }: { b: BrandStudy; at: (p: BrandPage) => number }) {
  const pages = b.pages.filter((p) => p.role === "application" && !p.hide);
  if (!pages.length) return null;
  const listId = `apps-${b.slug}`;

  return (
    <section aria-labelledby="apps-title" className="container-wide section-y border-t border-line">
      <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className={cn(s.rise, "lg:col-span-7")}>
          <Marker color={b.accent2}>Applications</Marker>
          <h2 id="apps-title" className="mt-4 max-w-[18ch] text-balance text-h2 text-fg">
            {b.proposal ? "How the direction would live" : "The brand at work"}
          </h2>
        </div>
        <p
          className={cn(s.rise, "max-w-[48ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-3 lg:col-span-5")}
          style={{ "--i": 1 } as CSSProperties}
        >
          {b.proposal
            ? "Presentation mockups from the proposal. Nothing here has been produced."
            : `Presentation mockups from the ${b.kind.toLowerCase()}, not photos of produced pieces.`}{" "}
          Open any page to flip through the book.
        </p>
      </Reveal>

      <div className="relative mt-8 md:mt-10">
        <Rows
          id={listId}
          phone="rail"
          label={`${b.name}: applications`}
          pattern={[3, 2]}
          className="md:gap-y-9"
          items={pages.map((p, n) => ({
            key: p.src,
            ar: p.width / p.height,
            node: (
              <BookPage
                page={p}
                index={at(p)}
                parallax={DRIFT[n % DRIFT.length]}
                style={{ "--i": n % 3 } as CSSProperties}
                sizes="(min-width: 1600px) 720px, (min-width: 768px) 45vw, 86vw"
              />
            ),
          }))}
        />
        <SwipeRailControls
          count={pages.length}
          listId={listId}
          label={`${b.name}: applications`}
          progress
          counter
          arrows={false}
          estimate={Math.min(1, 1.2 / pages.length)}
          className="md:hidden"
        />
      </div>

      <p className="mt-8 max-w-[90ch] text-pretty text-[0.8125rem] leading-relaxed text-fg-3 md:mt-12">
        <span className="text-fg-2">Across the {b.proposal ? "proposal" : "book"}:</span> {b.applications.join(" · ")}.
      </p>
    </section>
  );
}
