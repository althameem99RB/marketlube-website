"use client";

/**
 * The stage for Odanta's tour (dev only, /dev/dental-tour; /dev/proposal-tour?kit=dental redirects there):
 * DentalTour at 1280 x 720 for a recorder, or a preview that plays it.
 * SafarDesk's TourStage, for DentalTour (transport/ is never edited).
 *
 * - Record mode (&record=1): the stage sits at the top-left corner at exactly
 *   1280 x 720 over everything, frozen at t = 0. A recorder calls
 *   `await window.__tourSeek(ms)` for each frame (it renders synchronously,
 *   then resolves after the next paint) and reads `window.__tourDuration`;
 *   `window.__tourReady` turns true once the fonts have loaded (Outfit's four
 *   weights, which the kit loads without preloading, and the end card's
 *   Poppins), and `window.__tourEvents` lists the moments the film's sound
 *   effects land on. `&wide=1` resets the camera to wide and hides the scene
 *   label (the poster: the dashboard at rest, t = 9.8 s). `window.__tourShots`
 *   lists the desk camera's moves (scene, start, length, zoom, subject) for checks.
 * - Preview (default): plays in a loop, scaled to the window, with a play
 *   button and a scrubber. Any __tourSeek call stops the playback.
 */
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { DentalTour, TOUR_DURATION, TOUR_EVENTS, TOUR_SHOTS, TOUR_SIZE, sceneAt, type TourEvent, type TourShot } from "./DentalTour";
import { fontClass } from "./kit";

declare global {
  interface Window {
    __tourSeek?: (ms: number) => Promise<void>;
    __tourDuration?: number;
    __tourReady?: boolean;
    __tourEvents?: TourEvent[];
    __tourShots?: readonly TourShot[];
  }
}

/** Load every face the tour draws before a recorder takes its first frame */
async function loadFonts(probe: HTMLElement | null) {
  const families: string[] = [];
  if (probe) {
    const outfit = getComputedStyle(probe).getPropertyValue("--font-outfit").trim();
    if (outfit) families.push(outfit);
  }
  const poppins = getComputedStyle(document.documentElement).getPropertyValue("--font-poppins").trim();
  const loads: Promise<unknown>[] = [];
  for (const fam of families) for (const wt of [400, 500, 600, 700]) loads.push(document.fonts.load(`${wt} 16px ${fam}`).catch(() => null));
  if (poppins) for (const wt of [500, 600]) loads.push(document.fonts.load(`${wt} 16px ${poppins}`).catch(() => null));
  await Promise.all(loads);
  await document.fonts.ready;
}

export function DentalTourStage({ record = false, wide = false }: { record?: boolean; wide?: boolean }) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(!record);
  const [scale, setScale] = useState(1);
  const tRef = useRef(0);
  const probe = useRef<HTMLSpanElement>(null);
  tRef.current = t;

  useEffect(() => {
    window.__tourDuration = TOUR_DURATION;
    window.__tourEvents = TOUR_EVENTS;
    window.__tourShots = TOUR_SHOTS;
    window.__tourReady = false;
    window.__tourSeek = (ms: number) => {
      flushSync(() => {
        setPlaying(false);
        setT(Math.max(0, Math.min(TOUR_DURATION, ms)));
      });
      return new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    };
    let alive = true;
    loadFonts(probe.current).then(() => {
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
      delete window.__tourShots;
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

  const fontProbe = <span ref={probe} className={fontClass} style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }} aria-hidden />;

  if (record) {
    return (
      <div style={{ position: "fixed", left: 0, top: 0, width: TOUR_SIZE.w, height: TOUR_SIZE.h, zIndex: 2147483000 }}>
        {fontProbe}
        <DentalTour t={t} wide={wide} />
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483000,
        background: "#161616",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
      }}
    >
      {fontProbe}
      <div style={{ width: TOUR_SIZE.w * scale, height: TOUR_SIZE.h * scale, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ transform: `scale(${scale})`, transformOrigin: "0 0" }}>
          <DentalTour t={t} wide={wide} />
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, width: Math.min(TOUR_SIZE.w * scale, 900), maxWidth: "calc(100vw - 32px)", color: "#c3d2e7", fontSize: 14 }}>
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
