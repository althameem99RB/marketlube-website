/**
 * Short forms for the long URL prefixes every work slide repeats, so props
 * that ride on every page (the mega menu's previews in the root layout)
 * stay small. Pure and client-safe; the server packs, the client unpacks.
 */
const PREFIXES: readonly [short: string, long: string][] = [
  ["~i/", "https://res.cloudinary.com/dihhxzfq3/image/upload/"],
  ["~v/", "https://res.cloudinary.com/dihhxzfq3/video/upload/"],
];

export function packSrc(src: string): string {
  for (const [short, long] of PREFIXES) if (src.startsWith(long)) return short + src.slice(long.length);
  return src;
}

export function unpackSrc(packed: string): string {
  for (const [short, long] of PREFIXES) if (packed.startsWith(short)) return long + packed.slice(short.length);
  return packed;
}
