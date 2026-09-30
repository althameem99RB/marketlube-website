"use client";

/**
 * Animated black→blue WebGL mesh (Paper Shaders MeshGradient, ~8KB gz),
 * lazy-loaded client-only after hydration. Decorative: aria-hidden.
 *
 * Kept cheap on purpose:
 * - Paper's ShaderMount already stops its RAF offscreen (IntersectionObserver)
 *   and in hidden tabs.
 * - The canvas renders at 0.5 px per CSS px (a quarter of the pixels at
 *   DPR 1, a sixteenth at DPR 2) and is upscaled — it's a soft blur, so it
 *   looks the same. No grain overlay (grain at half resolution is mush).
 * - Reduced motion and html[data-perf="lite"] get a static CSS gradient and
 *   never create a WebGL context or download the shader code; the same
 *   gradient sits underneath as the placeholder while it loads.
 *
 * Art direction v3 retires glows. Current users (for their owners to drop):
 * src/components/sections/CTABand.tsx, src/app/careers/_components/ApplyBand.tsx.
 */
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { isPerfLite } from "@/components/motion/perf";
import { cn } from "@/lib/cn";

const MeshGradient = dynamic(
  () => import("@paper-design/shaders-react").then((m) => m.MeshGradient),
  { ssr: false },
);

/** Render scale per CSS pixel, per axis */
const SCALE = 0.5;

const SPOTS = ["18% 108%", "84% 12%", "72% 92%", "26% 8%", "50% 50%"];

function staticGradient(colors: string[]): string {
  const [base = "#04060e", ...rest] = colors;
  const layers = rest.map(
    (c, i) => `radial-gradient(${i === 0 ? "90% 75%" : "55% 55%"} at ${SPOTS[i % SPOTS.length]}, ${c}, transparent 70%)`,
  );
  return [...layers, base].join(", ");
}

export function ShaderGlow({
  className,
  colors = ["#04060e", "#0a1873", "#1f48ff", "#4cc9ff", "#030637"],
  speed = 0.18,
}: {
  className?: string;
  colors?: string[];
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // CSS-pixel area budget for the canvas; null = static gradient only
  const [pixels, setPixels] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ro: ResizeObserver | null = null;
    const sync = () => {
      ro?.disconnect();
      ro = null;
      if (reduce.matches || isPerfLite()) {
        setPixels(null);
        return;
      }
      ro = new ResizeObserver(([entry]) => {
        const { inlineSize: w, blockSize: h } = entry.contentBoxSize[0];
        // Paper caps the canvas at maxPixelCount device pixels
        setPixels(Math.max(1, Math.round(w * SCALE) * Math.round(h * SCALE)));
      });
      ro.observe(el);
    };
    sync();
    reduce.addEventListener("change", sync);
    return () => {
      reduce.removeEventListener("change", sync);
      ro?.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{ background: staticGradient(colors) }}
    >
      {pixels !== null && (
        <MeshGradient
          className="absolute inset-0 size-full"
          colors={colors}
          distortion={0.8}
          swirl={0.35}
          grainMixer={0}
          grainOverlay={0}
          speed={speed}
          minPixelRatio={1}
          maxPixelCount={pixels}
        />
      )}
    </div>
  );
}
