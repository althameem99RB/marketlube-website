"use client";

/**
 * Manifesto paragraph — big editorial type with small pictures of real
 * work set inline beside the words they illustrate. It arrives once as it
 * scrolls in (words rise a touch, pictures open up; ~1s, transform and
 * opacity only) and then stays put: no scrubbing, no per-frame work.
 * Words are real text with real spaces from SSR; pictures are aria-hidden.
 * Reduced motion / no JS: shown as is.
 *
 * The entrance is CSS keyframes (Manifesto.module.css), started by one
 * attribute when the paragraph crosses 86% of the viewport: the compositor
 * runs all ~30 staggered words, and the main thread writes nothing per
 * frame. (It used to be ~30 GSAP tweens: each one's start read computed
 * style right after the previous one's write, a forced style recalc and a
 * new layer per word, all inside the hero → logos scroll.)
 *
 * Syntax: *word* = accent (solid colour), [key] = the inline picture
 * `pills[key]`, glued to the word that follows it.
 */
import { Fragment, useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAPAfterPaint, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import styles from "./Manifesto.module.css";

export function Manifesto({
  text,
  pills = {},
  accent = "#c6f432",
  className,
}: {
  text: string;
  pills?: Record<string, ReactNode>;
  /** Colour for *accent* words */
  accent?: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAPAfterPaint(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        el.setAttribute("data-armed", ""); // hidden until the trigger
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 86%",
          once: true,
          onEnter: () => el.setAttribute("data-in", ""),
        });
        return () => {
          st.kill();
          el.removeAttribute("data-armed");
          el.removeAttribute("data-in");
        };
      });
    },
    { scope: ref },
  );

  const tokens = text.split(" ");
  const out: ReactNode[] = [];
  /** entrance order: every word and picture in reading order (--i, 16 ms apart) */
  let k = 0;
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    const pill = /^\[(\w+)\]$/.exec(tok);
    if (pill && i + 1 < tokens.length) {
      // picture + the word it illustrates never split across lines
      const word = tokens[++i];
      out.push(
        <span key={i} className="whitespace-nowrap">
          <span
            data-pill
            aria-hidden
            className="mr-[0.2em] inline-block origin-center"
            style={{ "--i": k++ } as CSSProperties}
          >
            {pills[pill[1]]}
          </span>
          <Word word={word} accent={accent} i={k++} />
        </span>,
      );
    } else {
      out.push(<Word key={i} word={tok} accent={accent} i={k++} />);
    }
    if (i < tokens.length - 1) out.push(<Fragment key={`s${i}`}> </Fragment>);
  }

  return (
    <p ref={ref} className={cn(styles.root, "text-fg", className)}>
      {out}
    </p>
  );
}

function Word({ word, accent, i }: { word: string; accent: string; i: number }) {
  const isAccent = /^\*.*\*[.,!?—]?$/.test(word);
  return (
    <span
      data-w
      className="inline-block"
      style={{ "--i": i, ...(isAccent ? { color: accent } : null) } as CSSProperties}
    >
      {word.replace(/\*/g, "")}
    </span>
  );
}
