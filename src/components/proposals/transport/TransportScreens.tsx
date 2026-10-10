"use client";

/**
 * TransportScreens: SafarDesk's sample screens, one at a time, by who logs in.
 *
 * - Role chips (a tablist: arrow keys, Home and End) pick the login; screen
 *   tabs pick one of that role's screens; Previous and Next walk all nine.
 * - Office screens sit in a desktop browser frame, the student's and the
 *   driver's in a phone frame, on a solid panel with a fixed aspect ratio,
 *   so switching never moves the page. Every caption is laid in the same
 *   grid cell, so the tallest one sets the height for all.
 * - Phones: the panel is portrait; a phone screen fits its height, an office
 *   screen is shown at a readable size and pans sideways with a swipe.
 *   Tablets and up: a sideways swipe on the panel goes to the next screen.
 * - On view, and on each switch, counters count up and charts draw (about a
 *   second); off under prefers-reduced-motion. A soft crossfade between
 *   screens (CSS, also off under reduced motion).
 * - In the driver's screen, each student chip is a real button (tap to mark
 *   picked up, absent, or back to waiting).
 * - Hidden in print: TransportScreensPrint shows all nine there.
 */
import { memo, useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeftRight } from "lucide-react";
import { DRIVER_DEFAULT, type StopState } from "./data";
import { DesktopFrame, PhoneFrame } from "./frames";
import { nextStopState } from "./phone";
import { DEFAULT_SCREENS, ROLE_ICON, SCREEN_DEFS, isScreenId, renderScreen, roleKeyOf, type ScreenId, type ScreenMeta } from "./registry";
import v from "./viewer.module.css";

type Group = { role: string; items: (ScreenMeta & { id: ScreenId })[] };

type Layer = { key: number; id: ScreenId; out: boolean };

const Shot = memo(function Shot({
  id,
  meta,
  uid,
  p,
  driver,
  onToggle,
  onPan,
}: {
  id: ScreenId;
  meta: ScreenMeta;
  uid: string;
  p: number;
  driver: StopState[][];
  onToggle: (stop: number, idx: number) => void;
  onPan: () => void;
}) {
  const def = SCREEN_DEFS[id];
  const screen = renderScreen(id, { uid, p, role: meta.role, driver, onToggle });
  if (def.frame === "phone") {
    return (
      <div className={v.phoneLayout}>
        <p className={v.note}>{def.notes?.[0]}</p>
        <div className={v.phoneBox}>
          <PhoneFrame>{screen}</PhoneFrame>
        </div>
        <p className={v.note}>{def.notes?.[1]}</p>
      </div>
    );
  }
  return (
    <div className={v.pan} onScroll={onPan}>
      <div className={v.deskBox}>
        <DesktopFrame title={def.bar}>{screen}</DesktopFrame>
      </div>
    </div>
  );
});

export function TransportScreens({ screens = DEFAULT_SCREENS, className }: { screens?: ScreenMeta[]; className?: string }) {
  const base = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const list = useMemo(() => screens.filter((x): x is ScreenMeta & { id: ScreenId } => isScreenId(x.id)), [screens]);
  const groups = useMemo(() => {
    const out: Group[] = [];
    for (const item of list) {
      const g = out.find((x) => x.role === item.role);
      if (g) g.items.push(item);
      else out.push({ role: item.role, items: [item] });
    }
    return out;
  }, [list]);
  const order = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  const [active, setActive] = useState<ScreenId>(order[0]?.id ?? "admin-dashboard");
  const [layers, setLayers] = useState<Layer[]>([{ key: 0, id: order[0]?.id ?? "admin-dashboard", out: false }]);
  const [p, setP] = useState(1);
  const [driver, setDriver] = useState<StopState[][]>(DRIVER_DEFAULT);
  const [panned, setPanned] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const roleRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const subRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const raf = useRef(0);
  const keyRef = useRef(1);
  const reduce = useRef(false);
  const seen = useRef(false);
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);

  const play = useCallback(() => {
    cancelAnimationFrame(raf.current);
    if (reduce.current) {
      setP(1);
      return;
    }
    const t0 = performance.now();
    setP(0);
    const step = (now: number) => {
      const x = Math.min(1, (now - t0) / 1150);
      setP(x);
      if (x < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, []);

  // Count up and draw once, when the panel first comes into view
  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = stageRef.current;
    if (!el || reduce.current) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      seen.current = true; // already on screen at load: show it finished, no jump
      return;
    }
    setP(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !seen.current) {
          seen.current = true;
          play();
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [play]);

  // Drop the faded-out screen once its fade is done
  useEffect(() => {
    if (!layers.some((l) => l.out)) return;
    const t = window.setTimeout(() => setLayers((ls) => ls.filter((l) => !l.out)), 320);
    return () => window.clearTimeout(t);
  }, [layers]);

  const go = useCallback(
    (id: ScreenId) => {
      if (id === active) return;
      setActive(id);
      setPanned(false);
      setLayers((ls) => [...ls.filter((l) => !l.out).map((l) => ({ ...l, out: true })), { key: keyRef.current++, id, out: false }]);
      seen.current = true;
      play();
    },
    [active, play],
  );

  const step = useCallback(
    (d: 1 | -1) => {
      const i = order.findIndex((x) => x.id === active);
      const next = order[(i + d + order.length) % order.length];
      if (next) go(next.id);
    },
    [order, active, go],
  );

  const onToggle = useCallback((stop: number, idx: number) => {
    setDriver((st) => st.map((row, i) => (i === stop ? row.map((x, j) => (j === idx ? nextStopState(x) : x)) : row)));
  }, []);
  const onPan = useCallback(() => setPanned(true), []);

  const gi = Math.max(0, groups.findIndex((g) => g.items.some((x) => x.id === active)));
  const group = groups[gi];
  const meta = order.find((x) => x.id === active) ?? order[0];
  const frame = SCREEN_DEFS[active].frame;
  const pos = order.findIndex((x) => x.id === active) + 1;

  function tabKeys(e: KeyboardEvent, count: number, index: number, pick: (i: number) => void, refs: (HTMLButtonElement | null)[]) {
    let n = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (index + 1) % count;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (index - 1 + count) % count;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = count - 1;
    if (n < 0) return;
    e.preventDefault();
    pick(n);
    refs[n]?.focus();
  }

  if (!group || !meta) return null;

  return (
    <section ref={rootRef} className={[v.root, className].filter(Boolean).join(" ")} aria-label="SafarDesk sample screens">
      <div className={v.roles} role="tablist" aria-label="Who logs in">
        {groups.map((g, i) => {
          const Icon = ROLE_ICON[roleKeyOf(g.role, SCREEN_DEFS[g.items[0].id].role)];
          const on = i === gi;
          return (
            <button
              key={g.role}
              ref={(el) => {
                roleRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-role-${i}`}
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              className={v.role}
              onClick={() => go(g.items[0].id)}
              onKeyDown={(e) => tabKeys(e, groups.length, i, (n) => go(groups[n].items[0].id), roleRefs.current)}
            >
              <Icon aria-hidden className={v.roleIcon} strokeWidth={1.9} />
              {g.role}
            </button>
          );
        })}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-role-${gi}`} className={v.panel}>
        <div className={v.subs} role="tablist" aria-label={`${group.role}: screens`}>
          {group.items.map((x, i) => {
            const on = x.id === active;
            return (
              <button
                key={x.id}
                ref={(el) => {
                  subRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`${base}-figure`}
                tabIndex={on ? 0 : -1}
                className={v.sub}
                onClick={() => go(x.id)}
                onKeyDown={(e) => tabKeys(e, group.items.length, i, (n) => go(group.items[n].id), subRefs.current)}
              >
                {x.title}
              </button>
            );
          })}
        </div>

        <figure id={`${base}-figure`} className={v.figure}>
          <div
            ref={stageRef}
            className={v.stage}
            data-frame={frame}
            onPointerDown={(e) => {
              if (e.pointerType === "mouse") return;
              swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
            }}
            onPointerUp={(e) => {
              const s0 = swipe.current;
              swipe.current = null;
              if (!s0 || s0.id !== e.pointerId) return;
              // Phones pan the office screens sideways instead (see viewer.module.css)
              if ((stageRef.current?.clientWidth ?? 0) < 640) return;
              const dx = e.clientX - s0.x;
              const dy = e.clientY - s0.y;
              if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
            }}
            onPointerCancel={() => {
              swipe.current = null;
            }}
          >
            {layers.map((l) => {
              const m = order.find((x) => x.id === l.id) ?? meta;
              return (
                <div key={l.key} className={v.layer} data-out={l.out || undefined} aria-hidden={l.out || undefined} inert={l.out || undefined}>
                  <Shot id={l.id} meta={m} uid={`${base}-${l.key}`} p={l.out ? 1 : p} driver={driver} onToggle={onToggle} onPan={onPan} />
                </div>
              );
            })}
            {frame === "desktop" && (
              <span className={v.panHint} data-hide={panned || undefined} aria-hidden>
                <ChevronsLeftRight className={v.panHintIcon} strokeWidth={2} />
                Swipe to see the whole screen
              </span>
            )}
          </div>

          <figcaption className={v.caption}>
            {order.map((x) => (
              <span key={x.id} className={v.capItem} data-on={x.id === active || undefined} aria-hidden={x.id !== active || undefined}>
                <span className={v.sample}>Sample screen with made-up data</span>
                <span className={v.capTitle}>{x.title}</span>
                <span className={v.capText}>{x.caption}</span>
              </span>
            ))}
          </figcaption>
        </figure>

        <div className={v.nav}>
          <button type="button" className={v.navBtn} onClick={() => step(-1)} aria-label="Previous screen">
            <ChevronLeft aria-hidden strokeWidth={2} />
          </button>
          <span className={v.count} aria-live="polite">
            {pos} of {order.length}
          </span>
          <button type="button" className={v.navBtn} onClick={() => step(1)} aria-label="Next screen">
            <ChevronRight aria-hidden strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
