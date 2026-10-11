"use client";

/**
 * TailoraScreens: Tailora's twelve sample screens, one at a time, by who logs in (Odanta's viewer pattern).
 *
 * - Role chips (a tablist: arrow keys, Home and End) pick the login: Owner · Front desk · Vet · Groomer · Boarding
 *   staff · Pet parent. Screen tabs pick one of that role's screens; Previous and Next walk all twelve.
 * - Desktop screens sit in the browser frame ("Tailora, {title}" and the route), the shop counter and the grooming
 *   board in the tablet frame, the parent app in the phone frame, on a solid ink panel with a fixed aspect ratio, so
 *   switching never moves the page. Every caption is laid in the same grid cell, so the tallest sets the height.
 * - Phones and tablets (a viewer under 900 px wide): the panel is up to 700 px tall; the parent app fits its height,
 *   and a desktop or tablet screen is shown at a readable size and pans sideways ("Swipe to see the rest"), with
 *   "Sample data" on the panel's foot wherever it is panned. From 900 px: a sideways swipe on the panel goes to the
 *   next screen (never one that starts on a control, a calendar booking or the grooming board, which drag).
 * - The lit role chip and screen tab are scrolled into view as Previous and Next walk the screens, and a screen's
 *   message toast is cleared when the viewer leaves it.
 * - The screens are live, each through its own state and reducer (registry.tsx): the follow-up tabs and one taps,
 *   Ask Tailora's chips and Confirm, the calendar's drag and its booking drawer, the call list and Take over, the
 *   rule switches, the shop cart, the pet record's tabs, the vaccine grid's filter, the grooming board's drag, the
 *   kennel map and the parent app's tabs, booking and language. No network, and no tel:, mailto: or WhatsApp links.
 * - On view and on each switch, counters count up and charts draw (about a second), once. Nothing animates under
 *   prefers-reduced-motion. Hidden in print: TailoraScreensPrint shows all twelve there.
 */
import { memo, useCallback, useEffect, useId, useMemo, useReducer, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeftRight } from "lucide-react";
import { PRODUCT } from "./data";
import { DesktopFrame, PhoneFrame, TabletFrame } from "./frames";
import {
  DEFAULT_SCREENS,
  ROLE_ICON,
  SCREEN_DEFAULTS,
  SCREEN_DEFS,
  isScreenId,
  reduceScreens,
  renderScreen,
  roleKeyOf,
  screenLabel,
  type ScreenActions,
  type ScreenDispatch,
  type ScreenId,
  type ScreenMeta,
  type ScreenStates,
} from "./registry";
import v from "./viewer.module.css";

type Item = ScreenMeta & { id: ScreenId };
const cxv = (...xs: (string | false | undefined)[]) => xs.filter(Boolean).join(" ");
type Group = { role: string; items: Item[] };
type Layer = { key: number; id: ScreenId; out: boolean };
type OnAny = (a: ScreenActions[ScreenId]) => void;

/** Below this panel width (px) a desktop screen pans sideways inside the panel (viewer.module.css), so a swipe never changes the screen */
const PAN_BELOW = 900;

/** Where a sideways swipe must not start: a control, a form field, a calendar visit or the grooming board (they drag; both carry data-visit) */
const NO_SWIPE = "button, a, input, select, textarea, [role='tab'], [role='switch'], [role='radio'], [role='dialog'], [data-visit]";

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
  if (def.frame === "tablet") {
    return (
      <div className={v.pan} onScroll={onPan}>
        <div className={cxv(v.deskBox, v.tabletBox)}>
          <TabletFrame title={def.bar}>{screen}</TabletFrame>
        </div>
      </div>
    );
  }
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
        <DesktopFrame title={def.bar} route={def.route}>
          {screen}
        </DesktopFrame>
      </div>
    </div>
  );
});

export function TailoraScreens({
  screens = DEFAULT_SCREENS,
  productName = PRODUCT,
  className,
}: {
  screens?: readonly ScreenMeta[];
  productName?: string;
  className?: string;
}) {
  const base = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const list = useMemo(() => screens.filter((x): x is Item => isScreenId(x.id)), [screens]);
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
  const first: ScreenId = order[0]?.id ?? "today";

  const [active, setActive] = useState<ScreenId>(first);
  const [layers, setLayers] = useState<Layer[]>([{ key: 0, id: first, out: false }]);
  const [p, setP] = useState(1);
  const [panned, setPanned] = useState(false);
  const [states, dispatch] = useReducer(reduceScreens, SCREEN_DEFAULTS);

  const stageRef = useRef<HTMLDivElement>(null);
  const roleRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const subRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const raf = useRef(0);
  const keyRef = useRef(1);
  const reduce = useRef(false);
  const seen = useRef(false);
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);

  // One stable dispatch per screen, so a screen redraws only when its own state changes
  const ons = useMemo(() => {
    const out = {} as Record<ScreenId, OnAny>;
    for (const id of Object.keys(SCREEN_DEFS) as ScreenId[]) out[id] = (a) => dispatch({ id, a } as ScreenDispatch);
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
      // a message toast never waits on a screen nobody is looking at (it would still be there on the way back)
      if (active === "calendar") dispatch({ id: "calendar", a: { type: "clearNote" } });
      else if (active === "grooming") dispatch({ id: "grooming", a: { type: "seen" } });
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

  const onPan = useCallback(() => setPanned(true), []);

  const gi = Math.max(0, groups.findIndex((g) => g.items.some((x) => x.id === active)));
  const group = groups[gi];

  // On a phone the chip rows scroll sideways: keep the lit role chip and screen tab in view as Previous and Next walk
  // the screens (only the row scrolls, never the page)
  const si = group ? group.items.findIndex((x) => x.id === active) : -1;
  useEffect(() => {
    for (const el of [roleRefs.current[gi], subRefs.current[si]]) {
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
              if ((e.target as Element).closest?.(NO_SWIPE)) return;
              swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
            }}
            onPointerUp={(e) => {
              const s0 = swipe.current;
              swipe.current = null;
              if (!s0 || s0.id !== e.pointerId) return;
              // Phones and tablets pan the desktop screens sideways instead (see viewer.module.css)
              if ((stageRef.current?.clientWidth ?? 0) < PAN_BELOW) return;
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
              <span className={v.panFoot} aria-hidden>
                <span className={v.panBadge}>
                  <i />
                  Sample data
                </span>
                <span className={v.panHint} data-hide={panned || undefined}>
                  <ChevronsLeftRight className={v.panHintIcon} strokeWidth={2} />
                  Swipe to see the rest
                </span>
              </span>
            )}
          </div>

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
                <span className={v.sample}>Sample screen with made-up data</span>
                <span className={v.capHead}>
                  <span className={v.capTitle}>{x.title}</span>
                  {x.addOn && <span className={v.addOn}>Add-on</span>}
                  <span className={v.capRole}>{x.role}</span>
                </span>
                <span className={v.capText}>{x.caption}</span>
                {x.proof && <span className={v.proof}>{x.proof}</span>}
                {/* the phone's two side notes, here on a narrow viewer where the panel has no room beside the phone */}
                {SCREEN_DEFS[x.id].notes && (
                  <span className={v.capNotes}>
                    {SCREEN_DEFS[x.id].notes?.map((n) => (
                      <span key={n}>{n}</span>
                    ))}
                  </span>
                )}
              </span>
            ))}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
