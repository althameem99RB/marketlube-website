/**
 * One image frame for the case-study system: real screenshots (known size)
 * and Unsplash placeholders (fill + crop) render the same way — small
 * radius, a hairline so dark captures keep their edge, a quiet caption.
 */
import Image from "next/image";
import type { CaseImage } from "@/content/case-studies";
import { cn } from "@/lib/cn";

export function Frame({
  img,
  sizes,
  aspect,
  className,
  boxClassName,
  preload = false,
  caption = true,
  zoom = false,
}: {
  img: CaseImage;
  sizes: string;
  /** CSS aspect-ratio ("16/10"); null = size from the parent (h-full) */
  aspect?: string | null;
  className?: string;
  boxClassName?: string;
  preload?: boolean;
  caption?: boolean;
  /** hover zoom hook (case.module.css .zoom) */
  zoom?: string | false;
}) {
  const ratio =
    aspect === null
      ? undefined
      : (aspect ?? (img.width && img.height ? `${img.width}/${img.height}` : "4/3"));
  const position = img.position ?? (img.kind === "photo" ? "center" : "top");

  return (
    <figure className={className}>
      <div
        className={cn(
          "relative overflow-hidden rounded-[10px] bg-bg-2 ring-1 ring-white/10",
          boxClassName,
        )}
        style={ratio ? { aspectRatio: ratio } : undefined}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes={sizes}
          preload={preload}
          className={cn("object-cover", zoom || undefined)}
          style={{ objectPosition: position }}
        />
      </div>
      {caption && img.caption ? (
        <figcaption className="mt-3 text-[0.8125rem] leading-snug text-fg-3">{img.caption}</figcaption>
      ) : null}
    </figure>
  );
}
