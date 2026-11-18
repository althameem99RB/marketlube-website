"use client";

/**
 * The stage for Lintora's tour (dev only, /dev/proposal-tour?kit=construction): ConstructionTour at 1280 x 720 for a
 * recorder, or a preview that plays it (Tailora's stage, for ConstructionTour; pets/ is never edited).
 *
 * - Record mode (&record=1): the stage sits at the top-left corner at exactly 1280 x 720 over everything, frozen at
 *   t = 0. A recorder calls `await window.__tourSeek(ms)` for each frame (it renders synchronously, then resolves
 *   after the next paint) and reads `window.__tourDuration`; `window.__tourReady` turns true once Poppins has
 *   loaded, `window.__tourEvents` lists the moments the sound effects land on, `window.__tourScenes` each scene's
 *   span, `window.__tourLines` where each scene's voice-over line starts (the mix's placement), and `window.__tourMissing` any box key a screen no longer exports (empty when the camera's targets hold).
 * - `&wide=1`: the camera held wide, no screen name and no caption (the poster: seek `window.__tourPoster`).
 * - `&captions=0`: no captions (for a recording whose player shows the voice-over's own captions).
 * - Preview (default): plays in a loop, scaled to the window, with a play button and a scrubber. Any __tourSeek
 *   call stops the playback.
 */
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ConstructionTour, TOUR_DURATION, TOUR_EVENTS, TOUR_MISSING_BOXES, TOUR_POSTER, TOUR_SCENES, TOUR_SIZE, sceneAt, type TourEvent } from "./ConstructionTour";
import { LINE_AT } from "./tour-timeline";

declare global {
  interface Window {
    __tourSeek?: (ms: number) => Promise<void>;
    __tourDuration?: number;
    __tourReady?: boolean;
    __tourEvents?: TourEvent[];
    __tourScenes?: Record<string, readonly [number, number]>;
    __tourMissing?: readonly string[];
    __tourPoster?: number;
    __tourLines?: Readonly<Record<string, number>>;
  }
}

/** Load every face the tour draws (the site's Poppins) before a recorder takes its first frame */
async function loadFonts() {
  const poppins = getComputedStyle(document.documentElement).getPropertyValue("--font-poppins").trim();
  const loads: Promise<unknown>[] = [];
  if (poppins) for (const wt of [400, 500, 600, 700]) loads.push(document.fonts.load(`${wt} 16px ${poppins}`).catch(() => null));
  await Promise.all(loads);
  await document.fonts.ready;
}

export function ConstructionTourStage({ record = false, wide = false, captions = true }: { record?: boolean; wide?: boolean; captions?: boolean }) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(!record);
  const [scale, setScale] = useState(1);
  const tRef = useRef(0);
  tRef.current = t;

  useEffect(() => {
    window.__tourDuration = TOUR_DURATION;
    window.__tourEvents = TOUR_EVENTS;
    window.__tourScenes = TOUR_SCENES;
    window.__tourMissing = TOUR_MISSING_BOXES;
    window.__tourPoster = TOUR_POSTER;
    window.__tourLines = LINE_AT;
    window.__tourReady = false;
    window.__tourSeek = (ms: number) => {
      flushSync(() => {
        setPlaying(false);
        setT(Math.max(0, Math.min(TOUR_DURATION, ms)));
      });
      return new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    };
    let alive = true;
    loadFonts().then(() => {
      if (alive) window.__tourReady = true;
    });
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      alive = false;
      root.style.overflow = prev;
      delete window.__tourSeek;
      delete window.__tourDuration;
      delete window.__tourReady;
      delete window.__tourEvents;
      delete window.__tourScenes;
      delete window.__tourMissing;
      delete window.__tourPoster;
      delete window.__tourLines;
    };
  }, []);

  useEffect(() => {
    if (record) return;
    const fit = () => setScale(Math.min(1, (window.innerWidth - 48) / TOUR_SIZE.w, (window.innerHeight - 120) / TOUR_SIZE.h));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [record]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const start = performance.now() - tRef.current;
    const loop = (now: number) => {
      const x = (now - start) % (TOUR_DURATION + 1200);
      setT(Math.min(TOUR_DURATION, x));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  if (record) {
    return (
      <div style={{ position: "fixed", left: 0, top: 0, width: TOUR_SIZE.w, height: TOUR_SIZE.h, zIndex: 2147483000 }}>
        <ConstructionTour t={t} wide={wide} captions={captions} />
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483000,
        background: "#080d17",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
      }}
    >
      <div style={{ width: TOUR_SIZE.w * scale, height: TOUR_SIZE.h * scale, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ transform: `scale(${scale})`, transformOrigin: "0 0" }}>
          <ConstructionTour t={t} wide={wide} captions={captions} />
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, width: Math.min(TOUR_SIZE.w * scale, 900), maxWidth: "calc(100vw - 32px)", color: "#aeb8c8", fontSize: 14 }}>
        <button
          type="button"
          onClick={() => setPlaying((x) => !x)}
          style={{ height: 36, padding: "0 16px", borderRadius: 999, border: "1px solid rgb(255 255 255 / 0.18)", color: "#ffffff", background: "transparent" }}
        >
          {playing ? "Pause" : "Play"}
        </button>
        <input
          type="range"
          min={0}
          max={TOUR_DURATION}
          step={10}
          value={Math.round(t)}
          onChange={(e) => {
            setPlaying(false);
            setT(Number(e.target.value));
          }}
          aria-label="Tour time"
          style={{ flex: "1 1 160px", minWidth: 0 }}
        />
        {/* the readout wraps under the scrubber on a phone instead of running off the screen */}
        <span style={{ fontVariantNumeric: "tabular-nums", marginLeft: "auto", whiteSpace: "nowrap", textAlign: "right" }}>
          scene {sceneAt(t)} · {(t / 1000).toFixed(2)} s / {(TOUR_DURATION / 1000).toFixed(2)} s
        </span>
      </div>
    </div>
  );
}
