"use client";

/**
 * DentalScreens: Odanta's ten sample screens, one at a time, by who logs in
 * (SafarDesk's viewer pattern, plan §4.2 and §4.4).
 *
 * - Role chips (a tablist: arrow keys, Home and End) pick the login: Owner ·
 *   Front desk · Dentist · Accounts and stock · Patient or family. Screen tabs
 *   (a tablist too) pick one of that role's screens; Previous and Next walk
 *   all ten.
 * - Desktop screens sit in Odanta's desktop frame ("Odanta, {title}" and the
 *   route), the patient app in the phone frame, on a solid charcoal panel
 *   with a fixed aspect ratio, so switching never moves the page. Every
 *   caption is laid in the same grid cell, so the tallest one sets the height
 *   for all. Each caption block starts "Sample screen with made-up data", then
 *   the title (with an "Add-on" chip on the add-on screens), the role, the
 *   caption, and the screen's proof line where the content gives one.
 *   Previous and Next sit right under the panel, so a long caption (screen
 *   4's proof) never pushes them away from it.
 * - Phones and tablets (a panel under 900 px wide): the panel is tall; the
 *   patient app fits its height, a desktop screen is shown at a readable size
 *   and pans sideways ("Swipe to see the whole screen"; review round 1: the
 *   whole screen at a tablet's width put its words at 5.6 px). From 900 px: a
 *   sideways swipe on the panel goes to the next screen (never one that
 *   starts on a control or a calendar visit, which drags).
 * - The screens are live (plan §4.4), each through its own state and reducer
 *   (registry.tsx): the follow-up tabs, Done and "Let AI call now"; Ask
 *   Odanta's chips and Confirm; the calendar's drag, the M key's list of free
 *   times (select a visit, press M) and the booking drawer; the receptionist's
 *   tabs, a call's summary and Take over; the rule switches; the patients,
 *   their tabs and teeth; a bill's sheet and the reminders' preview; the
 *   billed or collected switch; Add to order; the app's tabs and Confirm. Each
 *   screen keeps its state while you look at others. No network, and no
 *   tel:, mailto: or WhatsApp links anywhere.
 * - On view, and on each switch, counters count up and charts draw (about a
 *   second), once; a soft crossfade between screens. Nothing animates under
 *   prefers-reduced-motion.
 * - Hidden in print: DentalScreensPrint shows all ten there.
 */
import { memo, useCallback, useEffect, useId, useMemo, useReducer, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeftRight } from "lucide-react";
import { PRODUCT } from "./data";
import { DesktopFrame, PhoneFrame } from "./frames";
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
type Group = { role: string; items: Item[] };
type Layer = { key: number; id: ScreenId; out: boolean };
type OnAny = (a: ScreenActions[ScreenId]) => void;

/** The panel width below which a desktop screen pans sideways (viewer.module.css's container query, max-width 899px) */
const PAN_BELOW = 900;

/** Where a sideways swipe must not start: a control, a form field, or a calendar visit (it drags) */
const NO_SWIPE = "button, a, input, select, textarea, [role='tab'], [role='switch'], [role='dialog'], [data-visit]";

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
  const screen = renderScreen(id, { uid, p, s, on, role: meta.role, label: screenLabel(meta.title) });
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

export function DentalScreens({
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
  const first: ScreenId = order[0]?.id ?? "clinic-dashboard";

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
              // Phones and tablets pan the desktop screens sideways instead (see viewer.module.css: below 900 px)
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
            {frame === "desktop" && (
              <span className={v.panHint} data-hide={panned || undefined} aria-hidden>
                <ChevronsLeftRight className={v.panHintIcon} strokeWidth={2} />
                Swipe to see the whole screen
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
              </span>
            ))}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
