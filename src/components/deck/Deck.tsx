"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";

/** A slide's theme names a colour set the deck's own stylesheet defines (data-theme on the slide and the controls) */
export type DeckSlide = { id: string; title: string; theme: string; content: ReactNode };
export type DeckDownload = { href: string; label: string; meta: string };

const pad = (n: number) => String(n).padStart(2, "0");

/** The deck's place, for a slide or a tool that needs it (a frame that runs only on its own slide, a contents grid) */
export type DeckState = { index: number; total: number; go: (to: number) => void };
const DeckContext = createContext<DeckState | null>(null);
export const useDeck = () => useContext(DeckContext);

/** True when the element (or an ancestor up to the slide) can still scroll in that direction */
function canScroll(target: EventTarget | null, dy: number) {
  const el = target instanceof Element ? target.closest<HTMLElement>("[data-zd-scroll]") : null;
  if (!el) return false;
  if (el.scrollHeight <= el.clientHeight + 1) return false;
  return dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0;
}

/**
 * One slide at a time: arrows, Page Up/Down, space, Home/End, swipe, the wheel and the two buttons.
 * The address keeps the slide (#7), so a refresh or a shared link opens the same one. Every slide
 * stays in the document (print shows them all, one per page). Styles: ./deck.css plus the deck's own
 * stylesheet (font, the colour tokens of each theme, the slides' content). Used by /proposal/zajel
 * and /xale/pitchdeck.
 *
 * brand: the mark in the top left · label: the deck's name (screen readers, the printed footer)
 * downloads: optional; with none there is no Download button
 * tools: optional controls before the Download button (the website portfolio's view switch)
 * The root carries data-dir (1 forward, -1 back: the last move) for a deck's own transitions, and
 * useDeck() gives slides and tools the current index and go().
 */
export function Deck({
  slides,
  brand,
  label,
  downloads = [],
  tools,
}: {
  slides: DeckSlide[];
  brand: ReactNode;
  label: string;
  downloads?: DeckDownload[];
  tools?: ReactNode;
}) {
  const total = slides.length;
  // the slide and the direction of the move that brought it (data-dir), in one state
  const [pos, setPos] = useState({ index: 0, dir: 1 });
  const { index, dir } = pos;
  const setIndex = useCallback((next: number | ((i: number) => number)) => {
    setPos((p) => {
      const n = typeof next === "function" ? next(p.index) : next;
      return n === p.index ? p : { index: n, dir: n > p.index ? 1 : -1 };
    });
  }, []);
  const [menu, setMenu] = useState(false);
  const [canFull, setCanFull] = useState(false);
  const [isFull, setIsFull] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const wheel = useRef<{ acc: number; locked: boolean; t?: ReturnType<typeof setTimeout> }>({ acc: 0, locked: false });
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((to: number) => setIndex(Math.min(total - 1, Math.max(0, to))), [total, setIndex]);
  const step = useCallback((d: number) => setIndex((i) => Math.min(total - 1, Math.max(0, i + d))), [total, setIndex]);

  // Open on the slide in the address (#7) before the first paint, and follow it when it changes
  useLayoutEffect(() => {
    const read = () => {
      const n = parseInt(location.hash.slice(1), 10);
      if (n >= 1 && n <= total) setIndex(n - 1);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [total, setIndex]);

  useEffect(() => {
    const want = index === 0 ? location.pathname + location.search : `#${index + 1}`;
    history.replaceState(history.state, "", want);
  }, [index]);

  useEffect(() => {
    setCanFull(!!document.fullscreenEnabled);
    const onFull = () => setIsFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFull);
    return () => document.removeEventListener("fullscreenchange", onFull);
  }, []);

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen().catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      // a film is open over the deck (the site's film viewer, a portfolio's reels): its keys are its own
      if (document.documentElement.hasAttribute("data-film-viewer")) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === "Escape" && menu) {
        setMenu(false);
        return;
      }
      const onControl = !!t?.closest("button, a, summary");
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
          step(1);
          break;
        case " ":
          if (onControl) return;
          step(e.shiftKey ? -1 : 1);
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          step(-1);
          break;
        case "Home":
          go(0);
          break;
        case "End":
          go(total - 1);
          break;
        case "f":
        case "F":
          if (!canFull) return;
          toggleFull();
          break;
        default:
          return;
      }
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, step, go, total, canFull, toggleFull]);

  // Close the download menu on an outside press
  useEffect(() => {
    if (!menu) return;
    const onDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [menu]);

  // One wheel gesture = one slide: the lock holds until the wheel (or a trackpad's glide) has been
  // quiet for 220 ms. A slide whose content scrolls (phones) scrolls first.
  const onWheel = (e: React.WheelEvent) => {
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(e.deltaY) >= Math.abs(e.deltaX) && canScroll(e.target, e.deltaY)) return;
    const w = wheel.current;
    clearTimeout(w.t);
    w.t = setTimeout(() => {
      w.locked = false;
      w.acc = 0;
    }, 220);
    if (w.locked) return;
    w.acc += d;
    if (Math.abs(w.acc) >= 50) {
      w.locked = true;
      step(w.acc > 0 ? 1 : -1);
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const p = e.touches[0];
    touch.current = e.touches.length === 1 ? { x: p.clientX, y: p.clientY } : null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const s = touch.current;
    touch.current = null;
    if (!s) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - s.x;
    const dy = p.clientY - s.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
  };

  const current = slides[index];
  const state = useMemo<DeckState>(() => ({ index, total, go }), [index, total, go]);

  return (
    <DeckContext.Provider value={state}>
    <div
      className="zd"
      data-theme={current.theme}
      data-dir={dir}
      data-lenis-prevent=""
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="zd-slides" role="region" aria-roledescription="slide deck" aria-label={label}>
        {slides.map((s, i) => (
          <section
            key={s.id}
            className="zd-slide"
            data-theme={s.theme}
            data-state={i === index ? "on" : i < index ? "before" : "after"}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${total}: ${s.title}`}
            aria-hidden={i === index ? undefined : true}
            inert={i !== index}
          >
            <div className="zd-scroll" data-zd-scroll="">
              <div className="zd-body">{s.content}</div>
            </div>
            <p className="zd-printnum" aria-hidden>
              <span>{label}</span>
              <span>
                {pad(i + 1)} / {pad(total)}
              </span>
            </p>
          </section>
        ))}
      </div>

      <header className="zd-top">
        <div className="zd-brand">{brand}</div>
        <div className="zd-tools">
          {tools}
          {downloads.length > 0 && (
            <div className="zd-dl" ref={menuRef}>
              <button
                type="button"
                className="zd-btn zd-btn-solid"
                aria-expanded={menu}
                aria-controls="zd-dl-menu"
                onClick={() => setMenu((m) => !m)}
              >
                <DownloadIcon />
                <span>Download</span>
              </button>
              <div id="zd-dl-menu" className="zd-dl-menu" hidden={!menu}>
                {downloads.map((d) => (
                  <a key={d.href} href={d.href} download className="zd-dl-item" onClick={() => setMenu(false)}>
                    <span className="zd-dl-label">{d.label}</span>
                    <span className="zd-dl-meta">{d.meta}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
          {canFull && (
            <button
              type="button"
              className="zd-btn zd-btn-icon zd-hide-sm"
              onClick={toggleFull}
              aria-label={isFull ? "Exit full screen" : "Full screen"}
              title={isFull ? "Exit full screen (F)" : "Full screen (F)"}
            >
              <FullIcon out={isFull} />
            </button>
          )}
        </div>
      </header>

      <footer className="zd-bottom">
        <p className="zd-count" aria-hidden>
          <span className="zd-count-n">{pad(index + 1)}</span>
          <span className="zd-count-of"> / {pad(total)}</span>
          <span className="zd-count-title">{current.title}</span>
        </p>
        <div className="zd-progress" aria-hidden>
          <span style={{ transform: `scaleX(${(index + 1) / total})` }} />
        </div>
        <div className="zd-nav">
          <button
            type="button"
            className="zd-btn zd-btn-icon"
            onClick={() => step(-1)}
            disabled={index === 0}
            aria-label="Previous slide"
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            className="zd-btn zd-btn-icon zd-btn-solid"
            onClick={() => step(1)}
            disabled={index === total - 1}
            aria-label="Next slide"
          >
            <Arrow dir="right" />
          </button>
        </div>
      </footer>

      <p className="sr-only" aria-live="polite">
        {`Slide ${index + 1} of ${total}: ${current.title}`}
      </p>
    </div>
    </DeckContext.Provider>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d={dir === "right" ? "M4 10h12m0 0-5-5m5 5-5 5" : "M16 10H4m0 0 5-5m-5 5 5 5"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M10 3v10m0 0-4-4m4 4 4-4M4 16h12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FullIcon({ out }: { out: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d={
          out
            ? "M8 3v5H3m14 0h-5V3M3 12h5v5m4 0v-5h5"
            : "M3 8V3h5m4 0h5v5M3 12v5h5m9-5v5h-5"
        }
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
