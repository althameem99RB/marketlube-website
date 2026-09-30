/**
 * Brand icons + logo, generated from the two marks in src/components/brand/Logo.tsx:
 *   LogoMark  — the gradient full stop on a near-black tile (#04060e)
 *   Logo      — one-line white Poppins SemiBold "marketlube" + the full stop
 *
 * Writes (commit the results; this is a one-off, not part of the build):
 *   src/app/icon.svg              flat tile + dot (no glow), the browser tab icon
 *   src/app/favicon.ico           16 / 32 / 48 px PNG-in-ICO (legacy /favicon.ico)
 *   src/app/apple-icon.png        180 px, full-bleed (iOS rounds the corners)
 *   public/icon-192.png           manifest icons (rounded tile, purpose "any")
 *   public/icon-512.png
 *   public/icon-maskable-512.png  full-bleed, dot inside the maskable safe zone
 *   public/logo.png               600×600 wordmark on the tile colour — the
 *                                 Organization JSON-LD logo (src/lib/seo.ts)
 *
 * Run: node scripts/gen-brand-icons.mjs   (sharp + next/og from node_modules)
 */
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import React from "react";
import sharp from "sharp";
import og from "next/og.js";

const { ImageResponse } = og;
const ROOT = process.cwd();
const TILE = "#04060e";
// The static frame of .logo-dot (same stops as app/opengraph-image.tsx)
const STOPS = [
  ["0", "#8bddff"],
  [".2", "#4cc9ff"],
  [".55", "#1f48ff"],
  [".85", "#280cf2"],
];

/** LogoMark as SVG. rounded=false → full-bleed square (apple / maskable) */
function markSvg({ rounded = true, dot = 0.42 } = {}) {
  const r = (512 * dot) / 2;
  const stops = STOPS.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="d" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient></defs><rect width="512" height="512"${rounded ? ' rx="143"' : ""} fill="${TILE}"/><circle cx="256" cy="256" r="${r.toFixed(1)}" fill="url(#d)"/></svg>`;
}

const png = (svg, size) =>
  sharp(Buffer.from(svg), { density: Math.max(72, Math.ceil((72 * size) / 512) * 2) })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

/** ICO container holding PNG images (supported by every current browser) */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const dir = Buffer.alloc(16 * images.length);
  let offset = 6 + dir.length;
  images.forEach(({ size, data }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o);
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt8(0, o + 2);
    dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(data.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += data.length;
  });
  return Buffer.concat([header, dir, ...images.map((im) => im.data)]);
}

async function logoPng() {
  const fonts = [
    {
      name: "Poppins",
      data: await readFile(join(ROOT, "src/components/layout/og/Poppins-SemiBold.ttf")),
      weight: 600,
      style: "normal",
    },
  ];
  const fs = 80;
  const h = React.createElement;
  const el = h(
    "div",
    {
      style: {
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: TILE,
        fontFamily: "Poppins",
      },
    },
    h(
      "div",
      { style: { display: "flex", alignItems: "baseline" } },
      h(
        "div",
        { style: { display: "flex", fontSize: fs, fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 1, color: "#ffffff" } },
        "marketlube",
      ),
      h("div", {
        style: {
          display: "flex",
          width: Math.round(fs * 0.24),
          height: Math.round(fs * 0.24),
          marginLeft: Math.round(fs * 0.05),
          borderRadius: 999,
          backgroundImage: "linear-gradient(135deg, #8bddff 0%, #4cc9ff 20%, #1f48ff 55%, #280cf2 85%)",
        },
      }),
    ),
  );
  const res = new ImageResponse(el, { width: 600, height: 600, fonts });
  // Re-encode through sharp: palette-free, max compression
  return sharp(Buffer.from(await res.arrayBuffer())).png({ compressionLevel: 9 }).toBuffer();
}

const out = async (rel, data) => {
  await writeFile(join(ROOT, rel), data);
  console.log(`${rel.padEnd(32)} ${String(data.length).padStart(7)} B`);
};

await out("src/app/icon.svg", Buffer.from(markSvg()));
await out(
  "src/app/favicon.ico",
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(markSvg(), size) })))),
);
await out("src/app/apple-icon.png", await png(markSvg({ rounded: false }), 180));
await out("public/icon-192.png", await png(markSvg(), 192));
await out("public/icon-512.png", await png(markSvg(), 512));
// Maskable safe zone = centre circle of 40% radius; a 42%-wide dot sits well inside
await out("public/icon-maskable-512.png", await png(markSvg({ rounded: false }), 512));
await out("public/logo.png", await logoPng());
