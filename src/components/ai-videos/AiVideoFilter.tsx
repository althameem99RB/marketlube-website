"use client";

/**
 * Category filter for the /ai-videos grid (small client leaf). The grid is
 * server-rendered; this toggles `hidden` on its tiles by `data-cat`, pauses
 * any video it hides, and announces the count. Plain text buttons with the
 * category's colour square (the square doubles as the tiles' colour key).
 */
import { useState } from "react";
import type { CSSProperties } from "react";
import s from "./ai-videos.module.css";

type Cat = { key: string; label: string; color: string };

export function AiVideoFilter({ target, categories, total }: { target: string; categories: Cat[]; total: number }) {
  const [active, setActive] = useState("all");
  const [shown, setShown] = useState(total);

  const pick = (key: string) => {
    const grid = document.getElementById(target);
    if (!grid) return;
    let n = 0;
    grid.querySelectorAll<HTMLElement>("[data-cat]").forEach((el) => {
      const show = key === "all" || el.dataset.cat === key;
      el.hidden = !show;
      if (show) n++;
      else el.querySelectorAll("video").forEach((v) => v.pause());
    });
    // phones: a narrowed list shows every match, so open the "Show all" row and hide it
    const fold = grid.querySelector<HTMLDetailsElement>(":scope > details");
    if (fold) {
      if (key !== "all") fold.open = true;
      fold.hidden = key !== "all";
    }
    setActive(key);
    setShown(n);
  };

  const all: Cat[] = [{ key: "all", label: "All", color: "#f1ece2" }, ...categories];

  return (
    <div>
      <div role="group" aria-label="Filter by kind of film" className={s.filter}>
        {all.map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={active === c.key}
            aria-controls={target}
            onClick={() => pick(c.key)}
            className={s.fbtn}
            style={{ "--c": c.color } as CSSProperties}
          >
            <span aria-hidden className={s.fsq} />
            <span className={s.flabel}>{c.label}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {active === "all" ? `Showing all ${total}` : `Showing ${shown} of ${total}`}
      </p>
    </div>
  );
}
