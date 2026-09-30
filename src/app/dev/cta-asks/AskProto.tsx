"use client";

/**
 * Prototype of the asking tile (dev only). Two concepts share one timer:
 *   roll  every phrase is a full tile-sized cell in one column; the column
 *         steps up one cell per change (one transform, odometer-like)
 *   rise  every phrase is split into letters inside per-line masks; the old
 *         letters rise out, the new rise in, with a small stagger
 * Holds pause on hover, focus, offscreen and hidden tabs. Reduced motion
 * shows "hi." still. Compositor-only: transforms on the column / letters.
 */
import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type AskPhrase = { text: string; lines: string[]; size: string };

const EASE_OUT = "cubic-bezier(0.19, 1, 0.22, 1)";
const EASE_IN = "cubic-bezier(0.5, 0, 0.75, 0)";
const EASE_INOUT = "cubic-bezier(0.65, 0, 0.35, 1)";

export function AskProto({
  concept,
  phrases,
  hold,
  dur,
  exit = "fade",
  className,
}: {
  concept: "roll" | "rise";
  phrases: AskPhrase[];
  hold: number;
  dur: number;
  /** rise only: how the old phrase leaves (letters rising out, or one quick fade-up of the whole phrase) */
  exit?: "rise" | "fade";
  className?: string;
}) {
  const root = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const n = phrases.length;
    let k = 0; // phrase on show
    let timer: ReturnType<typeof setTimeout> | undefined;
    let visible = false;
    let held = false;
    const running = () => visible && !held && !document.hidden;

    const column = el.querySelector<HTMLElement>("[data-col]");
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-layer]"));
    const letters = (i: number) => Array.from(layers[i]?.querySelectorAll<HTMLElement>("[data-ch]") ?? []);

    function step() {
      const next = (k + 1) % n;
      if (concept === "roll" && column) {
        // cells 0..n (cell n repeats "hi."), so the wrap is a silent snap back to 0
        const to = k + 1;
        const a = column.animate(
          [{ transform: `translate3d(0, ${-k * 100}%, 0)` }, { transform: `translate3d(0, ${-to * 100}%, 0)` }],
          { duration: dur, easing: EASE_INOUT, fill: "forwards" },
        );
        a.onfinish = () => {
          const at = to === n ? 0 : to;
          column.style.transform = `translate3d(0, ${-at * 100}%, 0)`;
          a.cancel();
        };
      } else {
        const out = letters(k);
        const inn = letters(next);
        const sOut = Math.min(18, 90 / Math.max(1, out.length - 1));
        // "fade" = the spec's final profile (work-slider-spec.md 5.6): exit 150 ms, letters from 90 ms,
        // 320 ms each, stagger up to 80 ms in all, so the whole change ends by 490 ms
        const fade = exit === "fade";
        const sIn = fade ? Math.min(18, 80 / Math.max(1, inn.length - 1)) : Math.min(22, 110 / Math.max(1, inn.length - 1));
        const outDur = Math.round(dur * 0.62);
        const inDur = fade ? 320 : Math.round(dur * 0.85);
        const lag = fade ? 90 : Math.round(dur * 0.22);
        if (exit === "fade") {
          // one layer, one animation: the old phrase lifts a touch and fades out before the new letters arrive
          layers[k].animate(
            [
              { opacity: 1, transform: "translate3d(0,0,0)" },
              { opacity: 0, transform: "translate3d(0,-5%,0)" },
            ],
            { duration: 150, easing: EASE_IN, fill: "forwards" },
          );
        } else {
          out.forEach((c, i) =>
            c.animate([{ transform: "translate3d(0,0,0)" }, { transform: "translate3d(0,-112%,0)" }], {
              duration: outDur,
              delay: i * sOut,
              easing: EASE_IN,
              fill: "both",
            }),
          );
        }
        const last = inn.map((c, i) =>
          // from below the padded line mask (it reaches 0.24em under the line box), so nothing peeks before its turn
          c.animate([{ transform: "translate3d(0,1.5em,0)" }, { transform: "translate3d(0,0,0)" }], {
            duration: inDur,
            delay: lag + i * sIn,
            easing: EASE_OUT,
            fill: "both",
          }),
        );
        const prev = k;
        void Promise.resolve(last[last.length - 1]?.finished).then(() => {
          // no visibility toggles (they cost a layout): park the old letters under their masks, then drop its animations
          letters(prev).forEach((c) => {
            c.style.transform = "translate3d(0,1.5em,0)";
            c.getAnimations().forEach((a) => a.cancel());
          });
          layers[prev].getAnimations().forEach((a) => a.cancel());
        });
      }
      k = next;
      schedule();
    }

    function schedule() {
      clearTimeout(timer);
      if (!running()) return;
      timer = setTimeout(step, dur + (k === 0 ? hold + 500 : hold));
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      schedule();
    });
    io.observe(el);
    const onVis = () => schedule();
    document.addEventListener("visibilitychange", onVis);
    const setHeld = (v: boolean) => {
      held = v;
      schedule();
    };
    const enter = (e: PointerEvent) => e.pointerType === "mouse" && setHeld(true);
    const leave = () => setHeld(false);
    const fin = () => setHeld(true);
    const fout = () => setHeld(false);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    return () => {
      clearTimeout(timer);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
    };
  }, [concept, phrases, hold, dur, exit]);

  const Phrase = ({ p, i, split }: { p: AskPhrase; i: number; split: boolean }) => (
    <span
      className="absolute bottom-[5cqw] left-[7cqw] right-[5cqw] block font-semibold leading-[0.92] tracking-[-0.05em] text-white"
      style={{ fontSize: p.size }}
    >
      {p.lines.map((line, li) => (
        <span key={li} className="split-line-mask block overflow-clip whitespace-nowrap">
          {split
            ? [...line].map((ch, ci) => (
                <span
                  key={ci}
                  data-ch=""
                  className="inline-block"
                  style={{ transform: i === 0 ? "translate3d(0,0,0)" : "translate3d(0,1.5em,0)" } as CSSProperties}
                >
                  {ch === " " ? " " : ch}
                </span>
              ))
            : line}
        </span>
      ))}
    </span>
  );

  return (
    <a
      ref={root}
      href="/contact"
      aria-label="Need videos, SEO, a website or a brand? Start a project."
      className={cn(
        "group relative block overflow-hidden rounded-media bg-[#280cf2] text-white",
        className,
      )}
      style={{ containerType: "size" }}
    >
      <ArrowRight
        aria-hidden
        strokeWidth={2}
        className="absolute right-[5cqw] top-[5cqw] z-10 size-[max(14px,7cqw)] opacity-75 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-0.5"
      />
      <span aria-hidden className="absolute inset-0 block">
        {concept === "roll" ? (
          <span data-col="" className="absolute inset-0 block will-change-transform">
            {[...phrases, phrases[0]].map((p, i) => (
              <span key={i} className="absolute inset-0 block" style={{ transform: `translate3d(0, ${i * 100}%, 0)` }}>
                <Phrase p={p} i={i} split={false} />
              </span>
            ))}
          </span>
        ) : (
          phrases.map((p, i) => (
            // a transform is always present (identity at rest), so animating it never toggles "has transform" (a layout)
            <span key={i} data-layer="" className="absolute inset-0 block" style={{ transform: "translate3d(0,0,0)" }}>
              <Phrase p={p} i={i} split />
            </span>
          ))
        )}
      </span>
    </a>
  );
}
