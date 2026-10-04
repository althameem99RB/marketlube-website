/**
 * Shared service card (Server Component), art direction v3 — editorial,
 * image-led, no container chrome:
 *   <ServiceCard service={s} visual={…} accent? variant?="tile"|"index"|"row" headingAs? className? />
 *
 * - `tile`  — picture on top, caption underneath (name, one-liner).
 * - `index` — one line of an index: picture (3 cols) · name + one-liner
 *             (6 cols) · what's included as a plain list (3 cols). Stacks on
 *             phones, the list flowing as one line of text.
 * - `row`   — the phone list row (mobile plan §5.4): below md a 96 px square
 *             thumb (the picture, or a flat block in the accent colour when
 *             there's no picture) beside the name (17 px), the one-liner
 *             (15 px) and what's included as one dot-separated line (13 px),
 *             all visible, ~150 px per service. From md up it is exactly
 *             `index`, so desktop doesn't change. Pass the picture with
 *             `sizes={SERVICE_ROW_SIZES}` so phones fetch a thumb.
 * `layout` is the older name: layout="row" = variant="index", "tile" = "tile".
 *
 * The whole card is one link to /services/[slug]. `visual` is the picture
 * (real work or a flat colour tile) rendered by the caller to fill a sized,
 * relative box. Hover is snappy (rule 7): the picture zooms to 1.03 in
 * 220 ms, the name takes the service's colour in 150 ms and the arrow
 * glued to its last word nudges right. Nothing is clamped or truncated.
 */
import type { CSSProperties, ReactNode } from "react";
import Link from "@/components/ui/IntentLink";
import type { Service } from "@/content/types";
import { cn } from "@/lib/cn";

/** next/image `sizes` for the picture of a `row` card (96 px thumb on phones) */
export const SERVICE_ROW_SIZES = "(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 96px";

export function ServiceCard({
  service,
  visual,
  accent,
  variant,
  layout,
  headingAs: Heading = "h3",
  className,
}: {
  service: Service;
  /** Picture filling the card's media box (decorative: alt="") */
  visual?: ReactNode;
  /** Signal colour { c } used for the hover name colour (and the row's thumb when there's no picture) */
  accent?: { c: string };
  variant?: "tile" | "index" | "row";
  /** @deprecated older name — layout="row" is variant="index" */
  layout?: "row" | "tile";
  headingAs?: "h2" | "h3" | "h4";
  className?: string;
}) {
  const vars = (accent ? { "--ac": accent.c } : {}) as CSSProperties;
  const v = variant ?? (layout === "row" ? "index" : "tile");
  const row = v !== "tile";
  // phone list row: a thumb column beside the copy (below md only)
  const list = v === "row" && Boolean(visual || accent);

  const media = visual ? (
    <div
      className={cn(
        "relative overflow-hidden rounded-media bg-surface-1",
        row ? "aspect-[16/10] md:col-span-4 md:aspect-[4/3] lg:col-span-3 lg:aspect-[3/2]" : "aspect-[4/3]",
        list && "max-md:row-span-2 max-md:aspect-square max-md:self-start",
      )}
    >
      <div className="absolute inset-0 transition-transform duration-hover-move ease-hover group-hover/sc:scale-[1.03]">
        {visual}
      </div>
    </div>
  ) : (
    list && (
      <span
        aria-hidden
        className="row-span-2 aspect-square self-start rounded-media bg-[var(--ac)] md:hidden"
      />
    )
  );

  const name = (
    <Heading
      className={cn(
        "text-fg transition-colors duration-hover ease-hover group-hover/sc:text-[var(--ac,#8fa8ff)]",
        row
          ? "text-[clamp(1.625rem,1.2rem+1.6vw,2.625rem)] font-semibold leading-[1.08] tracking-[-0.03em]"
          : "text-h3",
        v === "row" && "max-md:text-[1.0625rem] max-md:leading-[1.3] max-md:tracking-[-0.01em]",
      )}
    >
      {service.name}
      {" "}
      <span
        aria-hidden
        className="inline-block font-normal transition-transform duration-hover-move ease-hover group-hover/sc:translate-x-1"
      >
        →
      </span>
    </Heading>
  );

  if (!row) {
    return (
      <Link
        href={`/services/${service.slug}`}
        style={vars}
        className={cn(
          "group/sc flex flex-col gap-4 rounded-panel focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300",
          className,
        )}
      >
        {media}
        <div>
          {name}
          <p className="mt-2 max-w-[46ch] text-[0.9375rem] leading-relaxed text-fg-2">{service.short}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/services/${service.slug}`}
      style={vars}
      className={cn(
        "group/sc grid gap-5 py-5 md:grid-cols-12 md:gap-x-8 md:gap-y-4 md:py-6",
        list && "max-md:grid-cols-[6rem_minmax(0,1fr)] max-md:gap-x-4 max-md:gap-y-0 max-md:py-4",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300",
        className,
      )}
    >
      {media}
      <div
        className={cn(
          "min-w-0 md:self-center",
          visual ? "md:col-span-8 lg:col-span-6" : "md:col-span-9",
          list && "max-md:col-start-2",
        )}
      >
        {name}
        <p
          className={cn(
            "mt-3 max-w-[44ch] text-lead text-fg-2",
            v === "row" && "max-md:mt-1 max-md:text-[0.9375rem] max-md:leading-[1.5]",
          )}
        >
          {service.short}
        </p>
      </div>
      {service.deliverables.length > 0 && (
        <ul
          aria-label="Includes"
          className={cn(
            "flex min-w-0 flex-wrap gap-x-2 gap-y-1 text-[0.9375rem] leading-relaxed text-fg-3",
            "lg:col-span-3 lg:block lg:self-center lg:leading-[1.7]",
            visual && "md:col-span-8 md:col-start-5 lg:col-start-auto",
            v === "row" && "max-md:mt-2 max-md:gap-x-1.5 max-md:gap-y-0 max-md:text-[0.8125rem] max-md:leading-[1.5]",
            list && "max-md:col-start-2",
          )}
        >
          {service.deliverables.map((d) => (
            <li
              key={d.title}
              className={cn(
                "after:ml-2 after:text-fg-4 after:content-['·'] last:after:content-none lg:after:content-none",
                v === "row" && "max-md:after:ml-1.5",
              )}
            >
              {d.title}
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}
