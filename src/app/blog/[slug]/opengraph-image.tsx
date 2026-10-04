/**
 * Per-post OG image — 1200×630, generated with next/og at build time.
 * Flat and editorial, like the covers: a solid signal-colour tile on the
 * left carrying the cover's big word, the post on an ink field to the
 * right (wordmark, category, title in Poppins 600, date · read time).
 * Network-free: Poppins 400/600 TTFs are bundled in ../_fonts (OFL), so
 * the build never depends on Google Fonts being reachable.
 * Published posts only (src/lib/publish.ts): a scheduled post's card 404s
 * like its page, then renders on its day; hourly ISR as on the page.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { authorOf, categoryName, formatDate } from "@/components/blog/meta";
import { coverFor, coverWord } from "@/components/blog/covers/config";
import { getAllPosts, getPost } from "@/lib/blog";

export const alt = "Marketlube blog article";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

const FONT_DIR = join(process.cwd(), "src/app/blog/_fonts");

async function font(file: string): Promise<ArrayBuffer | null> {
  try {
    const buf = await readFile(join(FONT_DIR, file));
    return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
  } catch {
    return null;
  }
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const title = post.title;
  const eyebrow = categoryName(post.category);
  const meta = `${formatDate(post.date)}  ·  ${post.readingMinutes} min read  ·  ${authorOf(post.author).name}`;
  const tile = coverWord(coverFor(post.slug, post.category), post.category);

  const [semi, regular] = await Promise.all([font("Poppins-SemiBold.ttf"), font("Poppins-Regular.ttf")]);
  const fonts = [
    ...(semi ? [{ name: "Poppins", data: semi, weight: 600 as const, style: "normal" as const }] : []),
    ...(regular ? [{ name: "Poppins", data: regular, weight: 400 as const, style: "normal" as const }] : []),
  ];

  const titleSize = title.length > 48 ? 56 : title.length > 36 ? 64 : 72;
  const lines = tile.word.split(" ");
  const longest = Math.max(...lines.map((l) => l.length));
  const wordSize = Math.min(150, Math.floor(700 / Math.max(3, longest)), Math.floor(430 / lines.length));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#0b0d12",
          // spread only when Poppins loaded — `fontFamily: undefined` crashes satori
          ...(fonts.length ? { fontFamily: "Poppins" } : {}),
        }}
      >
        {/* colour tile */}
        <div
          style={{
            width: 420,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "48px 44px 40px",
            backgroundColor: tile.bg,
            color: tile.fg,
          }}
        >
          <div style={{ display: "flex", fontSize: 22, fontWeight: 600, letterSpacing: -0.5 }}>marketlube.</div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: wordSize,
              fontWeight: 600,
              lineHeight: 0.9,
              letterSpacing: -wordSize * 0.05,
            }}
          >
            {lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </div>

        {/* the post */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 64px 48px 60px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 20, color: "#b4bcd6" }}>
            <div style={{ width: 14, height: 14, backgroundColor: tile.bg, borderRadius: 3 }} />
            {eyebrow}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            <div
              style={{
                display: "flex",
                fontSize: titleSize,
                fontWeight: 600,
                lineHeight: 1.06,
                letterSpacing: -titleSize * 0.03,
                color: "#f5f7ff",
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: "flex",
                paddingTop: 22,
                borderTop: "1px solid rgba(255,255,255,0.14)",
                fontSize: 19,
                color: "#8189a6",
              }}
            >
              {meta}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, ...(fonts.length ? { fonts } : {}) },
  );
}
