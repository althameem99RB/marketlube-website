"use client";

/**
 * Tap-to-zoom for desktop screenshots on phones and tablets (mobile plan
 * §6, CaseTools). The link still points at the full-size capture (no-JS,
 * new tab, and desktop behave exactly as before); below lg a tap opens a
 * full-screen <dialog> (dvh, top layer, Esc/back-tap/✕ close, background
 * inert natively) with the capture at a readable width to pan by swiping —
 * pinch zoom works too. The big image only mounts once it's opened.
 */
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";

export function ZoomShot({
  image,
  label,
  className,
  children,
}: {
  image: { src: string; width?: number; height?: number; alt: string };
  /** accessible name of the link */
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        href={image.src}
        target="_blank"
        rel="noopener"
        aria-label={label}
        aria-haspopup="dialog"
        className={className}
        onClick={(e) => {
          const d = dlg.current;
          if (!d || typeof d.showModal !== "function" || !window.matchMedia("(max-width: 1023.98px)").matches) return;
          e.preventDefault();
          setOpen(true);
          d.showModal();
        }}
      >
        {children}
      </a>
      <dialog
        ref={dlg}
        aria-label={image.alt}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-[#0b0d12] p-0 text-fg backdrop:bg-black/80 open:flex open:flex-col"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 pl-[var(--pad-l)] pr-[max(0.5rem,env(safe-area-inset-right))] pt-[max(0.5rem,env(safe-area-inset-top))]">
          <p className="text-[0.8125rem] text-fg-3">Swipe to look around · pinch to zoom</p>
          <button
            type="button"
            autoFocus
            onClick={() => dlg.current?.close()}
            aria-label="Close the screenshot"
            className="grid size-11 place-items-center rounded-[4px] text-fg transition-colors duration-hover ease-hover hover:bg-white/10"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto overscroll-contain pb-[env(safe-area-inset-bottom)]">
          {open ? (
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width ?? 1600}
              height={image.height ?? 1000}
              sizes="60rem"
              className="block h-auto w-[max(100%,60rem)] max-w-none"
            />
          ) : null}
        </div>
      </dialog>
    </>
  );
}
