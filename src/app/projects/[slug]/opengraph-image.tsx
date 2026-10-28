/**
 * A concept build's share card (27 Oct 2026): 1200 x 630, generated with next/og at build time. The left
 * two thirds show the whole top of the demo's desktop page, scaled to fit (no crop, so no headline is cut), (public/concept-builds/<slug>/cover.jpg); the ink
 * panel on the right says "Concept build by Marketlube", the brand and what it is, so the card never reads as
 * client work. Network-free: Poppins from src/app/blog/_fonts (OFL), the picture read from public/.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { Article, conceptBuilds, getConceptBuild } from "@/content/concept-builds";

export const alt = "A Marketlube concept build (a website for a fictional brand)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return conceptBuilds.map((c) => ({ slug: c.slug }));
}

const FONT_DIR = join(process.cwd(), "src/app/blog/_fonts");

async function file(path: string): Promise<ArrayBuffer | null> {
  try {
    const buf = await readFile(path);
    return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
  } catch {
    return null;
  }
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getConceptBuild((await params).slug);
  if (!c) notFound();
  const [semi, regular, shot] = await Promise.all([
    file(join(FONT_DIR, "Poppins-SemiBold.ttf")),
    file(join(FONT_DIR, "Poppins-Regular.ttf")),
    readFile(join(process.cwd(), "public", c.shots.coverJpg)).catch(() => null),
  ]);
  const fonts = [
    ...(semi ? [{ name: "Poppins", data: semi, weight: 600 as const, style: "normal" as const }] : []),
    ...(regular ? [{ name: "Poppins", data: regular, weight: 400 as const, style: "normal" as const }] : []),
  ];
  const src = shot ? `data:image/jpeg;base64,${shot.toString("base64")}` : null;
  const brandSize = c.brand.length > 22 ? 46 : c.brand.length > 15 ? 54 : 62;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#0b0d12",
          ...(fonts.length ? { fontFamily: "Poppins" } : {}),
        }}
      >
        <div style={{ width: 760, height: "100%", display: "flex", alignItems: "center", overflow: "hidden", backgroundColor: "#151a2b" }}>
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} width={760} height={475} style={{ width: 760, height: 475 }} alt="" />
          ) : null}
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "48px 44px 44px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", fontSize: 22, fontWeight: 600, color: "#f5f7ff", letterSpacing: -0.5 }}>marketlube.</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 18, color: "#c6f432" }}>
              <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: "#c6f432" }} />
              Concept build
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", fontSize: brandSize, fontWeight: 600, lineHeight: 1.04, letterSpacing: -brandSize * 0.03, color: "#f5f7ff" }}>
              {c.brand}
            </div>
            <div style={{ display: "flex", fontSize: 22, lineHeight: 1.3, color: "#b4bcd6" }}>
              {`${Article(c.kind)} ${c.kind} for ${c.city}`}
            </div>
            <div style={{ display: "flex", paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.14)", fontSize: 16, color: "#8189a6" }}>
              A fictional brand, built to show the work
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
