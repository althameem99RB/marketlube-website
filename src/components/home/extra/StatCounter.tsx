"use client";

/**
 * The stats wall's odometer: the same roll as <Counter> (NumberFlow, 0 →
 * value, 1.4 s expo-out spin and slide, 450 ms fade for new digits), run on
 * the compositor.
 *
 * Why not <Counter>: NumberFlow drives each digit through registered CSS
 * custom properties (--_number-flow-d / -dx, inherited), so every frame of a
 * roll restyles every digit column it draws (~28 elements per number, ~112
 * with all four tiles rolling; 9–13 ms a frame on a 4× throttled phone,
 * forced inside the scroll handlers as they read the scroll position). On a
 * phone the wall rolls mid-fling, and 14 % of its frames went over 20 ms.
 *
 * Here the DOM and CSS are NumberFlow's (stats.module.css), and the same
 * FLIP maths runs once at the start, but every moving part is a transform or
 * opacity Web Animation: the digit spin is one strip per column sliding on
 * the same easing (the strip is exact for every digit the edge mask lets
 * through), the column slides and the new digit's fade are the same keyframes
 * NumberFlow uses. Nothing restyles per frame. NumberFlow also widens its
 * mask box with the number; here the box has its final width from the start,
 * which only differs on the right edge, where nothing is ever drawn.
 *
 * Like <Counter>: the final value is in the HTML (SEO, screen readers), the
 * number shows 0 after hydration and rolls once when 40 % in view, then
 * swaps back to plain text. Reduced motion: plain text only. Whole numbers
 * from 0 to 999 (no grouping); the site's stats are all two digits.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import s from "./stats.module.css";

const SPIN = { duration: 1400, easing: "cubic-bezier(0.19, 1, 0.22, 1)" };
const FADE = { duration: 450, easing: "ease-out" };

const span = (className: string, children: (Node | string)[] = []) => {
  const el = document.createElement("span");
  el.className = className;
  for (const c of children) el.append(c);
  return el;
};

/** One digit column: NumberFlow's .digit with its in-flow .digit__num */
function makeDigit(value: number) {
  const num = span(s.num, [String(value)]);
  const el = span(s.digit, [num]);
  return { el, num };
}
type Digit = ReturnType<typeof makeDigit>;

/** NumberFlow's centre of a digit, measured from its section's right edge (sections justify right) */
const centre = (el: HTMLElement, section: DOMRect) => {
  const r = el.getBoundingClientRect();
  return r.right - section.right - r.width / 2;
};

/**
 * Builds NumberFlow's markup for `0` inside `host` and returns a roll(to)
 * that animates it to `to` and resolves when every animation has finished.
 */
function mount(host: HTMLElement) {
  const units = makeDigit(0);
  const integer = span(`${s.section} ${s.right}`, [units.el]);
  const inner = span(s.inner, [integer, span(`${s.section} ${s.left}`)]);
  const number = span(s.number, [inner]);
  host.replaceChildren(span(`${s.section} ${s.right}`), number, span(`${s.section} ${s.left}`));

  return function roll(to: number): Promise<unknown> {
    const target = String(Math.max(0, Math.round(to))).split("").map(Number);
    // Before: the column and the section as they stand
    let sec = integer.getBoundingClientRect();
    const right0 = sec.right;
    const prevCentre = new Map<Digit, number>([[units, centre(units.el, sec)]]);
    // New columns join on the left starting at 0 (NumberFlow: startDigitsAtZero), measured in place
    const added: Digit[] = [];
    for (let i = target.length - 1; i > 0; i--) {
      const d = makeDigit(0);
      integer.prepend(d.el);
      added.push(d);
    }
    if (added.length) {
      sec = integer.getBoundingClientRect();
      for (const d of added) prevCentre.set(d, centre(d.el, sec));
    }
    const digits: Digit[] = [...added].reverse().concat(units);
    // After: final values in flow, then the same FLIP NumberFlow runs in didUpdate
    digits.forEach((d, i) => (d.num.textContent = String(target[i])));
    // measure everything before any transform starts (a running slide would skew the rects)
    sec = integer.getBoundingClientRect();
    const dxSection = right0 - sec.right;
    const dxDigit = digits.map((d) => prevCentre.get(d)! - centre(d.el, sec));
    number.classList.add(s.masked);
    const anims: Animation[] = [];
    if (dxSection) anims.push(integer.animate({ transform: [`translateX(${dxSection}px)`, "none"] }, SPIN));
    digits.forEach((d, i) => {
      const dx = dxDigit[i];
      if (dx) anims.push(d.el.animate({ transform: [`translateX(${dx}px)`, "none"] }, SPIN));
      if (added.includes(d)) anims.push(d.el.animate({ opacity: [0.0001, 1] }, FADE));
      const v = target[i];
      if (v > 0) {
        // spin 0 → v: a strip of the digits it passes, slid by one slot per unit on the spin easing
        const strip = span(s.strip, Array.from({ length: v + 1 }, (_, n) => span("", [String(n)])));
        d.el.classList.add(s.rolling);
        d.el.append(strip);
        const slot = 100 / (v + 1);
        anims.push(strip.animate({ transform: ["translateX(-50%) translateY(0%)", `translateX(-50%) translateY(${-v * slot}%)`] }, SPIN));
      }
    });
    return Promise.all(anims.map((a) => a.finished));
  };
}

export function StatCounter({
  value,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const hostRef = useRef<HTMLSpanElement>(null);
  // "text": the plain final value (server HTML, reduced motion, after the roll); "flow": the odometer
  const [phase, setPhase] = useState<"text" | "flow">("text");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPhase("flow");
  }, []);

  useLayoutEffect(() => {
    const el = ref.current;
    const host = hostRef.current;
    if (phase !== "flow" || !el || !host) return;
    const roll = mount(host);
    let live = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        // NumberFlow skips the animation in a hidden tab or a box with no size
        if (document.visibilityState !== "visible" || !host.offsetWidth) return setPhase("text");
        roll(value).then(
          () => live && setPhase("text"),
          () => live && setPhase("text"),
        );
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      live = false;
      io.disconnect();
    };
  }, [phase, value]);

  const text = `${prefix}${value}${suffix}`;

  return (
    <span ref={ref} className={cn("inline-flex items-baseline", className)} aria-label={text}>
      {phase === "text" ? (
        <span aria-hidden>{text}</span>
      ) : (
        <span aria-hidden className="inline-flex items-baseline" style={{ WebkitTextFillColor: "currentColor" }}>
          {prefix}
          <span ref={hostRef} className={s.host} />
          {suffix}
        </span>
      )}
    </span>
  );
}
