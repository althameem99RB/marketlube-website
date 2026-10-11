"use client";

/**
 * ConstructionScreens: Lintora's sixteen sample screens, one at a time (Tailora's viewer, grouped the way the
 * product's own rail is).
 *
 * - Area chips (a tablist: arrow keys, Home and End): Today · Sales · Delivery · Supply · Finance · Control · Client.
 *   Screen tabs pick one of that area's screens; Previous and Next walk all sixteen ("n of 16").
 * - Each screen sits in its own device (registry.tsx): the owner's laptop, a desktop browser ("Lintora, {title}" and
 *   the route), the rugged site tablet, or the client's phone with a short note on each side. The night panel keeps
 *   one aspect ratio per width (a container query), so switching never moves the page; every caption is laid in the
 *   same grid cell, so the tallest sets the height.
 * - Phones: the panel is portrait; the client's phone fits its height, and a laptop, browser or tablet screen is
 *   shown at a readable size and pans sideways ("Swipe to see the whole screen"). Tablets and up: a sideways swipe
 *   on the panel goes to the next screen (never one that starts on a control or on something that drags).
 * - The screens are live, each through its own state and reducer (registry.tsx reduceScreens). No network, and no
 *   tel:, mailto: or WhatsApp links. A link from one screen to another (Today's cards, Ask's links) opens the screen
 *   and the row it names (registry.tsx linkActions).
 * - On view and on each switch, counters count up and charts draw (about a second), once. Nothing animates under
 *   prefers-reduced-motion. Hidden in print: ConstructionScreensPrint shows all sixteen there.
 */
import { memo, useCallback, useEffect, useId, useMemo, useReducer, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeftRight } from "lucide-react";
import { PRODUCT } from "./data";
import { PhoneFrame } from "./frames";
import {
  AREAS,
  ASKING_SCREENS,
  DEFAULT_SCREENS,
  SCREEN_DEFAULTS,
  SCREEN_DEFS,
  SCREEN_ORDER,
  framed,
  isScreenId,
  linkActions,
  reduceScreens,
  renderScreen,
  screenLabel,
  type AreaKey,
  type ScreenActions,
  type ScreenDispatch,
  type ScreenId,
  type ScreenMeta,
  type ScreenStates,
} from "./registry";
import v from "./viewer.module.css";

type Item = ScreenMeta & { id: ScreenId };
type Group = { area: AreaKey; items: Item[] };
type Layer = { key: number; id: ScreenId; out: boolean };
type OnAny = (a: ScreenActions[ScreenId]) => void;

/** Where a sideways swipe must not start: a control, a form field, or anything that drags */
const NO_SWIPE =
  "button, a, input, select, textarea, [role='tab'], [role='switch'], [role='radio'], [role='slider'], [role='dialog'], [draggable='true'], [data-drag]";

const Shot = memo(function Shot({
  id,
  meta,
  uid,
  p,
  s,
  on,
  onPan,
}: {
  id: ScreenId;
  meta: Item;
  uid: string;
  p: number;
  s: ScreenStates[ScreenId];
  on?: OnAny;
  onPan: () => void;
}) {
  const def = SCREEN_DEFS[id];
  const screen = renderScreen(id, { uid, p, s, on, label: screenLabel(meta.title) });
  if (def.frame === "phone") {
    return (
      <div className={v.phoneLayout}>
        <p className={v.note} data-side="left">
          {def.notes?.[0]}
        </p>
        <div className={v.phoneBox}>
          <PhoneFrame>{screen}</PhoneFrame>
        </div>
        <p className={v.note} data-side="right">
          {def.notes?.[1]}
        </p>
      </div>
    );
  }
  return (
    <div className={v.pan} onScroll={onPan}>
      <div className={v.box} data-frame={def.frame}>
        {framed(id, screen)}
      </div>
    </div>
  );
});

export function ConstructionScreens({
  screens = DEFAULT_SCREENS,
  productName = PRODUCT,
  className,
}: {
  screens?: readonly ScreenMeta[];
  productName?: string;
  className?: string;
}) {
  const base = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  // The content's screens in its order; any registry screen it leaves out is dropped, and unknown ids are skipped
  const list = useMemo(() => screens.filter((x): x is Item => isScreenId(x.id)), [screens]);
  const groups = useMemo(() => {
    const out: Group[] = [];
    for (const item of list) {
      const area = SCREEN_DEFS[item.id].area;
      const g = out.find((x) => x.area === area);
      if (g) g.items.push(item);
      else out.push({ area, items: [item] });
    }
    return out;
  }, [list]);
  const order = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const first: ScreenId = order[0]?.id ?? "today";

  const [active, setActive] = useState<ScreenId>(first);
  const [layers, setLayers] = useState<Layer[]>([{ key: 0, id: first, out: false }]);
  const [p, setP] = useState(1);
  const [panned, setPanned] = useState(false);
  const [states, dispatch] = useReducer(reduceScreens, SCREEN_DEFAULTS);

  const stageRef = useRef<HTMLDivElement>(null);
  const areaRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const subRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const raf = useRef(0);
  const keyRef = useRef(1);
  const reduce = useRef(false);
  const seen = useRef(false);
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);

  // One stable dispatch per screen, so a screen redraws only when its own state changes
  const ons = useMemo(() => {
    const out = {} as Record<ScreenId, OnAny>;
    for (const id of SCREEN_ORDER) out[id] = (a) => dispatch({ id, a } as ScreenDispatch);
    return out;
  }, []);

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

  // A screen can ask to open another one (its state's `go`, e.g. Today's project card opens the schedule): follow
  // it once, after a beat, so its "Opening ..." toast is seen first, and open the row the request names there (`ref`:
  // "Frame and slabs" is Accounts' cost tab, the WPS file is Workforce's Dubai site; registry.tsx linkActions)
  const followed = useRef(new WeakSet<object>());
  useEffect(() => {
    const g = (states[active] as unknown as { go?: { screen?: string; ref?: string } | null }).go;
    if (!g || followed.current.has(g)) return;
    const to = g.screen;
    const from = active;
    const open = typeof to === "string" && isScreenId(to) && to !== active && order.some((x) => x.id === to) ? to : null;
    const t = window.setTimeout(() => {
      followed.current.add(g);
      if (open) {
        go(open);
        for (const d of linkActions(open, g.ref, states)) dispatch(d);
      }
      // the screen that asked then drops the request and its "Opening ..." toast, so it reads fresh on return; it does
      // so too when the screen asked for is not on this page, or the toast would stay for good
      const asker = ASKING_SCREENS.find((id) => id === from);
      if (asker) dispatch({ id: asker, a: { type: "settle" } });
    }, 650);
    return () => window.clearTimeout(t);
  }, [states, active, order, go]);

  const onPan = useCallback(() => setPanned(true), []);

  const gi = Math.max(0, groups.findIndex((g) => g.items.some((x) => x.id === active)));
  const group = groups[gi];

  // On a phone the chip rows scroll sideways: keep the lit area chip and screen tab in view as Previous and Next walk
  // the screens (only the row scrolls, never the page)
  const si = group ? group.items.findIndex((x) => x.id === active) : -1;
  useEffect(() => {
    for (const el of [areaRefs.current[gi], subRefs.current[si]]) {
      const row = el?.parentElement;
      if (!el || !row || row.scrollWidth <= row.clientWidth + 1) continue;
      const b = row.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const d = r.left < b.left + 8 ? r.left - b.left - 8 : r.right > b.right - 8 ? r.right - b.right + 8 : 0;
      if (d) row.scrollTo({ left: row.scrollLeft + d, behavior: reduce.current ? "auto" : "smooth" });
    }
  }, [gi, si]);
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
    <section className={[v.root, className].filter(Boolean).join(" ")} aria-label={`${productName} sample screens`}>
      <div className={v.areas} role="tablist" aria-label="Areas of the product">
        {groups.map((g, i) => {
          const { label, icon: Icon } = AREAS[g.area];
          const on = i === gi;
          return (
            <button
              key={g.area}
              ref={(el) => {
                areaRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-area-${i}`}
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              className={v.area}
              onClick={() => go(g.items[0].id)}
              onKeyDown={(e) => tabKeys(e, groups.length, i, (n) => go(groups[n].items[0].id), areaRefs.current)}
            >
              <Icon aria-hidden className={v.areaIcon} strokeWidth={1.9} />
              {label}
              <span className={v.areaCount} aria-hidden>
                {g.items.length}
              </span>
            </button>
          );
        })}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-area-${gi}`} className={v.panel}>
        <div className={v.subs} role="tablist" aria-label={`${AREAS[group.area].label}: screens`}>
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
              if ((e.target as Element).closest?.(NO_SWIPE)) return;
              swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
            }}
            onPointerUp={(e) => {
              const s0 = swipe.current;
              swipe.current = null;
              if (!s0 || s0.id !== e.pointerId) return;
              // Phones pan the desk screens sideways instead (see viewer.module.css)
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
                  <Shot id={l.id} meta={m} uid={`${base}-${l.key}`} p={l.out ? 1 : p} s={states[l.id]} on={l.out ? undefined : ons[l.id]} onPan={onPan} />
                </div>
              );
            })}
            {frame !== "phone" && (
              <span className={v.panHint} data-hide={panned || undefined} aria-hidden>
                <ChevronsLeftRight className={v.panHintIcon} strokeWidth={2} />
                Swipe to see the whole screen
              </span>
            )}
          </div>

          <div className={v.foot}>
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

            <figcaption className={v.caption}>
              {order.map((x) => (
                <span key={x.id} className={v.capItem} data-on={x.id === active || undefined} aria-hidden={x.id !== active || undefined}>
                  <span className={v.sample}>
                    <i aria-hidden />
                    Sample screen with made-up data
                  </span>
                  <span className={v.capHead}>
                    <span className={v.capTitle}>{x.title}</span>
                    {x.addOn && <span className={v.addOn}>Add-on</span>}
                    <span className={v.capRole}>{x.role}</span>
                  </span>
                  <span className={v.capText}>{x.caption}</span>
                  {x.proof && <span className={v.proof}>{x.proof}</span>}
                </span>
              ))}
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
