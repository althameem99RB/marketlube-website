"use client";

/**
 * The tour's stage page (dev only, /dev/proposal-tour): TransportTour at
 * 1280 x 720 for a recorder, or a preview that plays it.
 *
 * - Record mode (?record=1): the stage sits at the top-left corner at exactly
 *   1280 x 720 over everything, frozen at t = 0. A recorder calls
 *   `await window.__tourSeek(ms)` for each frame (it renders synchronously,
 *   then resolves after the next paint) and reads `window.__tourDuration`;
 *   `window.__tourReady` turns true once the fonts have loaded, and
 *   `window.__tourEvents` lists the moments the film's sound effects land on.
 * - Preview (default): plays in a loop, scaled to the window, with a play
 *   button and a scrubber. Any __tourSeek call stops the playback.
 */
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { TOUR_DURATION, TOUR_EVENTS, TOUR_SIZE, TransportTour, type TourEvent } from "./TransportTour";

declare global {
  interface Window {
    __tourSeek?: (ms: number) => Promise<void>;
    __tourDuration?: number;
    __tourReady?: boolean;
    __tourEvents?: TourEvent[];
  }
}

export function TourStage({ record = false }: { record?: boolean }) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(!record);
  const [scale, setScale] = useState(1);
  const tRef = useRef(0);
  tRef.current = t;

  useEffect(() => {
    window.__tourDuration = TOUR_DURATION;
    window.__tourEvents = TOUR_EVENTS;
    window.__tourReady = false;
    window.__tourSeek = (ms: number) => {
      flushSync(() => {
        setPlaying(false);
        setT(Math.max(0, Math.min(TOUR_DURATION, ms)));
      });
      return new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    };
    let alive = true;
    document.fonts.ready.then(() => {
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
        <TransportTour t={t} />
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483000,
        background: "#04060e",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
      }}
    >
      <div style={{ width: TOUR_SIZE.w * scale, height: TOUR_SIZE.h * scale, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ transform: `scale(${scale})`, transformOrigin: "0 0" }}>
          <TransportTour t={t} />
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, width: Math.min(TOUR_SIZE.w * scale, 900), color: "#b4bcd6", fontSize: 14 }}>
        <button
          type="button"
          onClick={() => setPlaying((x) => !x)}
          style={{ height: 36, padding: "0 16px", borderRadius: 999, border: "1px solid rgb(255 255 255 / 0.18)", color: "#f5f7ff", background: "transparent" }}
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
          style={{ flex: 1 }}
        />
        <span style={{ fontVariantNumeric: "tabular-nums", minWidth: 96, textAlign: "right" }}>
          {(t / 1000).toFixed(2)} s / {TOUR_DURATION / 1000} s
        </span>
      </div>
    </div>
  );
}
