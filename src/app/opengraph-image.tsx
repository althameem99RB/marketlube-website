/**
 * Root OG image — 1200×630, the home work wall in miniature. Near-black
 * ground, the one-line logo (white "marketlube" + gradient full stop) top
 * left, the growth-partner line in big white type, and a 2×3 wall of flat
 * solid-colour word tiles on the right. No glows, no gradients beyond the
 * logo's dot. Everything sits inside the centre 1080×600 (seo-architecture
 * §5.1). Fonts are bundled Poppins TTFs (src/components/layout/og) — no
 * network at build, and fontFamily is always a registered family.
 */
import { ImageResponse } from "next/og";
import { ogFonts } from "@/components/layout/og/fonts";

export const alt = "Marketlube, growth partner and digital marketing agency in Calicut for brands across India & the Gulf";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0b0d12";
const DOT_BG = "linear-gradient(135deg, #8bddff 0%, #4cc9ff 20%, #1f48ff 55%, #280cf2 85%)";

const TILE_W = 178;
const TILE_H = 146;

/** Word tiles — em = rendered width in em (Poppins 600, −0.06em tracking) */
const TILES: { word: string; em: number; bg: string; fg: string }[] = [
  { word: "ads", em: 1.72, bg: "#c6f432", fg: INK },
  { word: "brand", em: 2.8, bg: "#f1ece2", fg: INK },
  { word: "reels", em: 2.16, bg: "#ff6b2c", fg: INK },
  { word: "hi", em: 0.82, bg: "#280cf2", fg: "#ffffff" },
  { word: "web", em: 1.96, bg: "#4cc9ff", fg: INK },
  { word: "seo", em: 1.62, bg: "#ffd23f", fg: INK },
];

function Logo({ size: fs }: { size: number }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline" }}>
      <div
        style={{
          display: "flex",
          fontSize: fs,
          fontWeight: 600,
          letterSpacing: "-0.045em",
          lineHeight: 1,
          color: "#ffffff",
        }}
      >
        marketlube
      </div>
      <div
        style={{
          display: "flex",
          width: Math.round(fs * 0.24),
          height: Math.round(fs * 0.24),
          marginLeft: Math.round(fs * 0.05),
          borderRadius: 999,
          backgroundImage: DOT_BG,
        }}
      />
    </div>
  );
}

export default async function OpengraphImage() {
  const fonts = await ogFonts([400, 600]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "Poppins",
          color: "#f5f7ff",
          backgroundColor: "#04060e",
        }}
      >
        {/* Left — logo, the line, the markets */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 600 }}>
          <Logo size={42} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 62,
                fontWeight: 600,
                lineHeight: 1.04,
                letterSpacing: "-0.04em",
                color: "#ffffff",
              }}
            >
              Growth partner to brands across India &amp; the Gulf.
            </div>
            <div style={{ display: "flex", marginTop: 26, fontSize: 23, lineHeight: 1.4, color: "#b4bcd6" }}>
              Digital marketing, branding, websites and CRM from Calicut, Kerala.
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 21, color: "#8189a6" }}>
            <div style={{ display: "flex", width: 10, height: 10, backgroundColor: "#c6f432" }} />
            marketlube.in · Kerala · India · GCC
          </div>
        </div>

        {/* Right — a small wall of solid colour word tiles */}
        <div style={{ display: "flex", flexWrap: "wrap", width: TILE_W * 2 + 12, gap: 12, alignContent: "center" }}>
          {TILES.map((t) => (
            <div
              key={t.word}
              style={{
                display: "flex",
                alignItems: "flex-end",
                width: TILE_W,
                height: TILE_H,
                borderRadius: 10,
                backgroundColor: t.bg,
                color: t.fg,
                paddingLeft: 12,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: Math.round(Math.min((0.84 * (TILE_W - 12)) / t.em, TILE_H * 0.92)),
                  fontWeight: 600,
                  lineHeight: 1,
                  letterSpacing: "-0.06em",
                }}
              >
                {t.word}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
