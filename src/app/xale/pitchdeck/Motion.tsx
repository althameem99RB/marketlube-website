"use client";

/**
 * The deck's motion: each slide reveals as it scrolls in (its parts staggered by CSS), figures with data-count
 * count up once, a progress bar and a slide counter follow the reader, and the keys move a slide at a time
 * (arrow keys, Page Up and Page Down, Space). With reduced motion, everything shows at once. Without JavaScript,
 * the deck reads as plain slides.
 */
import { useEffect, useState } from "react";
import s from "./deck.module.css";

const fmt = (n: number, decimals: number) => n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

function countUp(el: HTMLElement) {
  const to = Number(el.dataset.count);
  if (!Number.isFinite(to)) return;
  const decimals = Number(el.dataset.decimals ?? 0);
  const pre = el.dataset.prefix ?? "";
  const post = el.dataset.suffix ?? "";
  const t0 = performance.now();
  const ms = 1200;
  const tick = (t: number) => {
    const k = Math.min(1, (t - t0) / ms);
    const e = 1 - Math.pow(1 - k, 3);
    el.textContent = `${pre}${fmt(to * e, decimals)}${post}`;
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function Motion() {
  const [at, setAt] = useState(0);
  const [total, setTotal] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const deck = document.querySelector<HTMLElement>("[data-deck]");
    if (!deck) return;
    const slides = [...deck.querySelectorAll<HTMLElement>("section")];
    setTotal(slides.length);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      slides.forEach((el) => (el.dataset.in = "1"));
    } else {
      deck.dataset.js = "1";
    }

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const el = en.target as HTMLElement;
          if (el.dataset.in) continue;
          el.dataset.in = "1";
          if (!still) el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
        }
      },
      { threshold: 0.18 },
    );
    const current = new IntersectionObserver(
      (entries) => {
        for (const en of entries) if (en.isIntersecting) setAt(slides.indexOf(en.target as HTMLElement));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    slides.forEach((el) => {
      reveal.observe(el);
      current.observe(el);
    });

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const go = (d: number) => {
      const mid = window.innerHeight * 0.4;
      let i = slides.findIndex((el) => el.getBoundingClientRect().bottom > mid);
      if (i < 0) i = slides.length - 1;
      const next = slides[Math.max(0, Math.min(slides.length - 1, i + d))];
      next.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    };
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (["ArrowDown", "ArrowRight", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey)) {
        e.preventDefault();
        go(1);
      } else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey)) {
        e.preventDefault();
        go(-1);
      }
    };
    const onGo = (e: Event) => go(Number((e as CustomEvent<number>).detail));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("deck:go", onGo);
    return () => {
      reveal.disconnect();
      current.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("deck:go", onGo);
    };
  }, []);

  const send = (d: number) => window.dispatchEvent(new CustomEvent("deck:go", { detail: d }));

  return (
    <>
      <div className={s.progress} style={{ transform: `scaleX(${progress})` }} aria-hidden />
      {total > 0 && (
        <nav className={s.pager} aria-label="Slides">
          <button type="button" onClick={() => send(-1)} aria-label="Previous slide" disabled={at === 0}>
            ↑
          </button>
          <span>
            {String(at + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <button type="button" onClick={() => send(1)} aria-label="Next slide" disabled={at === total - 1}>
            ↓
          </button>
        </nav>
      )}
    </>
  );
}
