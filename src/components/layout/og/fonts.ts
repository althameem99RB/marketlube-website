/**
 * Poppins for next/og (satori) — bundled TTFs, because satori can't read
 * WOFF2 and OG images must never depend on the network at build time.
 * Read from disk (Next docs pattern: process.cwd() is the project root).
 * Poppins © The Poppins Project Authors — SIL Open Font License (OFL.txt).
 *
 *   const fonts = await ogFonts([400, 600]);
 *   new ImageResponse(<div style={{ fontFamily: "Poppins" }}>…</div>, { ...size, fonts });
 *
 * The family is always registered, so `fontFamily: "Poppins"` is always
 * safe (never pass fontFamily: undefined to satori).
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const DIR = join(process.cwd(), "src/components/layout/og");

const FILES = {
  400: "Poppins-Regular.ttf",
  600: "Poppins-SemiBold.ttf",
} as const;

export type OgWeight = keyof typeof FILES;

export async function ogFonts(weights: OgWeight[] = [400, 600]) {
  return Promise.all(
    weights.map(async (weight) => ({
      name: "Poppins",
      data: await readFile(join(DIR, FILES[weight])),
      weight,
      style: "normal" as const,
    })),
  );
}
