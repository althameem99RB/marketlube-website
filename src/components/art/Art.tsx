/**
 * Renders an Art value inside its (relative, sized) parent: real
 * Cloudinary media, always filling the box. The parent owns aspect ratio
 * and radius; Art owns the flat ink ground behind media so 50+ mixed
 * projects read as one collection.
 *
 * Art never imports the code-drawn mockups. Their stylesheet is the largest
 * in the app (40 KB; once a CSS module that Turbopack, following every
 * import, put on the home, about, careers and location pages), and those
 * pages only ever show real work. Concept mockups render through <MockArt>
 * directly, where they are meant to show: the /work grid and project pages
 * (TileArt, CaseGallery). A mock value that still reaches Art (a rail
 * topped up with concepts) gets a flat colour block with the brand name,
 * marked "Concept", like the industry pages' concept tiles.
 */
import type { Art as ArtValue, MockArt } from "@/content/types";
import { Media } from "@/components/ui/Media";
import { cn } from "@/lib/cn";

export function Art({
  art,
  className,
  sizes,
  priority,
  fit,
}: {
  art: ArtValue;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fit?: "cover" | "contain";
}) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden bg-[#11141c]", className)}>
      {art.type === "media" ? (
        <Media id={art.key} sizes={sizes} priority={priority} fit={fit} />
      ) : (
        <ConceptBlock art={art} />
      )}
    </div>
  );
}

/** Flat colour stand-in for a concept cover: brand ground, brand name, a small accent square */
function ConceptBlock({ art }: { art: MockArt }) {
  const [ground, accent, ink] = art.palette;
  const longest = Math.max(...art.brand.split(/\s+/).map((w) => w.length), 4);
  return (
    <div
      aria-hidden
      className="@container absolute inset-0 flex flex-col justify-between p-3.5 sm:p-5"
      style={{ backgroundColor: ground, color: ink }}
    >
      <p className="flex items-center gap-2 text-[0.8125rem] font-medium opacity-75">
        <span className="size-2 shrink-0" style={{ backgroundColor: accent }} />
        Concept
      </p>
      <p
        className="font-semibold leading-[0.95] tracking-[-0.045em]"
        style={{ fontSize: `min(12cqw, ${Math.round(150 / longest)}cqw)` }}
      >
        {art.brand}
      </p>
    </div>
  );
}
