/**
 * Real-work media from the Cloudinary library (src/content/media.ts).
 * Images → next/image (CDN transforms via the global loader).
 * Videos → <InViewVideo> muted loops that only play while visible.
 */
import Image from "next/image";
import { media, cldSrc, type MediaKey } from "@/content/media";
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
  if (item.kind === "video") {
    return <InViewVideo id={id} className={cn("absolute inset-0 size-full", fit === "cover" ? "object-cover" : "object-contain", className)} />;
  }
  return (
    <Image
      src={cldSrc(item)}
      alt={item.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn(fit === "cover" ? "object-cover" : "object-contain", className)}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
