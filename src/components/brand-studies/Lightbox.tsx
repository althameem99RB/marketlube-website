"use client";

/**
 * One lightbox for every book page on a brand study. The pages themselves
 * are server-rendered links to the full image (`a[data-bs-lb="<index>"]`),
 * so no-JS still opens the picture; with JS a click is intercepted here (one
 * delegated listener) and the page opens in a full-screen <dialog>:
 * - keyboard: ← → move, Esc closes (native), focus returns to the page tile
 * - touch: swipe sideways to move, swipe down to close (the stage follows the
 *   finger with transform + opacity only); pinch zoom still works
 * - the big image only mounts while open; smooth scroll pauses meanwhile
 */
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/cn";
import s from "./brand.module.css";

export type LightboxItem = { src: string; width: number; height: number; caption: string };

const pad = (n: number) => String(n).padStart(2, "0");

export function Lightbox({ items, label }: { items: LightboxItem[]; label: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const drag = useRef<{ x: number; y: number; id: number; axis: "x" | "y" | null } | null>(null);
  const [at, setAt] = useState<number | null>(null);
  const lenis = useLenis();
  const count = items.length;

  const go = useCallback(
    (step: number) => setAt((i) => (i === null ? i : (i + step + count) % count)),
    [count],
  );

  // Delegated open: any server-rendered page link on this page
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest<HTMLElement>("a[data-bs-lb]");
      const d = dlg.current;
      if (!a || !d || typeof d.showModal !== "function") return;
      const i = Number(a.dataset.bsLb);
      if (!Number.isFinite(i) || !items[i]) return;
      e.preventDefault();
      opener.current = a;
      setAt(i);
      d.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [items]);

  // Pause smooth scroll while open
  useEffect(() => {
    if (at === null) return;
    lenis?.stop();
    return () => lenis?.start();
  }, [at === null, lenis]); // eslint-disable-line react-hooks/exhaustive-deps

  const close = () => dlg.current?.close();

  const setStage = (x: number, y: number, fade: number) => {
    const el = stage.current;
    if (!el) return;
    el.style.transform = x || y ? `translate3d(${x}px, ${y}px, 0)` : "";
    el.style.opacity = fade < 1 ? String(fade) : "";
  };

  return (
    <dialog
      ref={dlg}
      aria-label={label}
      data-lenis-prevent=""
      onClose={() => {
        setAt(null);
        setStage(0, 0, 1);
        opener.current?.focus({ preventScroll: true });
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(-1);
        }
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-[#0b0d12] p-0 text-fg backdrop:bg-black/85 open:flex open:flex-col"
    >
      {/* top bar: counter + close */}
      <div className="flex shrink-0 items-center justify-between gap-4 pl-[var(--pad-l)] pr-[max(0.5rem,env(safe-area-inset-right))] pt-[max(0.5rem,env(safe-area-inset-top))]">
        <p className="tnum text-[0.8125rem] text-fg-3" aria-live="polite">
          {at !== null ? `${pad(at + 1)} / ${pad(count)}` : ""}
        </p>
        <button
          type="button"
          autoFocus
          onClick={close}
          aria-label="Close"
          className="grid size-11 place-items-center rounded-[4px] text-fg transition-colors duration-150 hover:bg-white/10"
        >
          <X aria-hidden className="size-5" />
        </button>
      </div>

      {/* stage: swipe sideways to move, down to close */}
      <div
        ref={stage}
        className="relative min-h-0 flex-1 touch-pinch-zoom select-none"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") return;
          drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId, axis: null };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || d.id !== e.pointerId) return;
          const dx = e.clientX - d.x;
          const dy = e.clientY - d.y;
          if (!d.axis && Math.hypot(dx, dy) > 8) d.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
          if (d.axis === "x") setStage(dx * 0.6, 0, 1);
          else if (d.axis === "y" && dy > 0) setStage(0, dy, Math.max(0.35, 1 - dy / 420));
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          drag.current = null;
          if (!d || d.id !== e.pointerId) return;
          const dx = e.clientX - d.x;
          const dy = e.clientY - d.y;
          setStage(0, 0, 1);
          if (d.axis === "y" && dy > 90) close();
          else if (d.axis === "x" && Math.abs(dx) > 56) go(dx < 0 ? 1 : -1);
        }}
        onPointerCancel={() => {
          drag.current = null;
          setStage(0, 0, 1);
        }}
      >
        {at !== null ? (
          <Image
            key={items[at].src}
            src={items[at].src}
            alt={items[at].caption}
            width={items[at].width}
            height={items[at].height}
            sizes="100vw"
            draggable={false}
            className={cn(s.lbIn, "absolute inset-0 m-auto h-auto max-h-full w-auto max-w-[calc(100%-2*var(--pad-l))] object-contain")}
          />
        ) : null}
      </div>

      {/* caption + prev / next */}
      <div className="flex shrink-0 items-end justify-between gap-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[var(--pad-l)] pr-[max(0.5rem,env(safe-area-inset-right))] pt-3">
        <p className="max-w-[70ch] text-pretty text-[0.875rem] leading-snug text-fg-2">
          {at !== null ? items[at].caption : ""}
        </p>
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous page"
            className="grid size-11 place-items-center rounded-[4px] text-fg transition-colors duration-150 hover:bg-white/10"
          >
            <ArrowLeft aria-hidden className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next page"
            className="grid size-11 place-items-center rounded-[4px] text-fg transition-colors duration-150 hover:bg-white/10"
          >
            <ArrowRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
