/**
 * Real-work media (src/content/media.ts).
 * Images, and a lost film's still → next/image (the global loader sizes them).
 * Films that can play → <InViewVideo> muted loops that only play while visible.
 */
import Image from "next/image";
import { media, cldSrc, hasFilm, isGoneItem, type MediaKey } from "@/content/media";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { cn } from "@/lib/cn";

export function Media({
  id,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  fit = "cover",
}: {
  id: MediaKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fit?: "cover" | "contain";
}) {
  const item = media[id];
  // A still may name its own crop anchor (a website screenshot: "left top", so a hero line is
  // never cut mid-word). Read loosely: media.ts adds the optional field.
  const position = "position" in item && typeof item.position === "string" ? item.position : undefined;
  if (hasFilm(item)) {
    return <InViewVideo id={id} className={cn("absolute inset-0 size-full", fit === "cover" ? "object-cover" : "object-contain", className)} />;
  }
  return (
    <Image
      src={cldSrc(item)}
      // a colour block stands in for a picture that went with Cloudinary: no alt describes what is not there
      alt={isGoneItem(item) ? "" : item.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn(fit === "cover" ? "object-cover" : "object-contain", className)}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
