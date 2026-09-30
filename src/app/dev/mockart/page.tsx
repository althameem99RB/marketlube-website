/**
 * Dev preview for the mockup art system — every variant at card and hero
 * sizes across a few palettes. noindex; 404s on the production deploy.
 * Filter one variant with ?v=browser (etc.); try any brand in the first
 * slot with ?brand=Name&headline=Line.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { MockArt, MockVariant } from "@/content/types";
import { Art } from "@/components/art/Art";

export const metadata: Metadata = {
  title: "Mock art preview",
  robots: { index: false, follow: false },
};

const VARIANTS: MockVariant[] = [
  "browser",
  "storefront",
  "dashboard",
  "phone",
  "phones",
  "brand",
  "packaging",
  "social",
  "ads",
  "video",
];

type Sample = Omit<MockArt, "type" | "variant">;

const SAMPLES: Sample[] = [
  { brand: "Harbourline", palette: ["#0b1024", "#3a63ff", "#f5f7ff"], headline: "Homes by the harbour", mark: "H" },
  { brand: "Saffron & Salt", palette: ["#170d08", "#ff8a3d", "#fff3e8"], headline: "Kitchen stories, served daily" },
  { brand: "Noorva Clinics", palette: ["#04181a", "#2ee6c5", "#ecfffb"], headline: "Care that listens", mark: "N" },
  { brand: "Kursii", palette: ["#0f0e0c", "#e8c07a", "#faf6ee"], headline: "Seating, sculpted" },
  { brand: "Greenleaf Farms", palette: ["#08110a", "#8bdc5a", "#f2ffe9"] },
  { brand: "Marina Motors", palette: ["#0b0b10", "#ff4d4d", "#fafafa"], headline: "Drive the coast" },
];

function Frame({ art, className }: { art: MockArt; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl border border-line ${className}`}>
      <Art art={art} />
    </div>
  );
}

export default async function MockArtPreview({ searchParams }: { searchParams: Promise<{ v?: string; brand?: string; headline?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { v, brand, headline } = await searchParams;
  const list = v ? VARIANTS.filter((x) => x === v) : VARIANTS;
  const samples = brand ? [{ ...SAMPLES[0], brand, headline, mark: undefined }, ...SAMPLES.slice(1)] : SAMPLES;

  return (
    <div className="container-wide pb-24 pt-[calc(var(--nav-h)+48px)]">
      <h1 className="text-h2">Mock art</h1>
      <p className="mt-2 text-fg-3">
        {list.length} variants · 4:3 card at 420px · 16:10 hero at 900px · 280px thumbnails · 1:1, 4:5, 21:9
      </p>
      {list.map((variant, vi) => {
        const at = (i: number): MockArt => ({ type: "mock", variant, ...samples[(vi + i) % samples.length] });
        return (
          <section key={variant} className="mt-16 border-t border-line pt-8">
            <h2 className="eyebrow">{variant}</h2>
            <div className="mt-6 flex flex-wrap items-start gap-6">
              <Frame art={at(0)} className="aspect-[4/3] w-full max-w-[420px]" />
              <Frame art={at(1)} className="aspect-[16/10] w-full max-w-[900px]" />
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              {[2, 3, 4, 5].map((i) => (
                <Frame key={i} art={at(i)} className="aspect-[4/3] w-full max-w-[280px]" />
              ))}
            </div>
            {/* Odd ratios the art must survive: square, portrait (mobile rails), cinema */}
            <div className="mt-4 flex flex-wrap items-start gap-4">
              <Frame art={at(2)} className="aspect-square w-full max-w-[240px]" />
              <Frame art={at(3)} className="aspect-[4/5] w-full max-w-[220px]" />
              <Frame art={at(4)} className="aspect-[21/9] w-full max-w-[560px]" />
            </div>
          </section>
        );
      })}
    </div>
  );
}
