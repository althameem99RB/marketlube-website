/**
 * Phones (MOBILE-DESIGN-PLAN rule 6: one moving thing per screen): at most
 * one continuous mover (a drift or a site scroll) runs in view. The one
 * with the largest visible area wins; the rest hold("budget") and show
 * still. IntersectionObserver ratios only: no scroll listener, no layout
 * reads (the area comes from the observer's own rects).
 *
 * Wider screens: no budget (every mover asleep offscreen already).
 */

type Mover = {
  els: HTMLElement[];
  set: (held: boolean) => void;
  area: Map<Element, number>;
  held: boolean;
};

const PHONE = "(max-width: 767.98px)";
const movers = new Set<Mover>();
const byEl = new Map<Element, Mover>();
let io: IntersectionObserver | null = null;
let mq: MediaQueryList | null = null;
let queued = false;

const areaOf = (m: Mover) => {
  let a = 0;
  for (const v of m.area.values()) a = Math.max(a, v);
  return a;
};

/**
 * Only a mover that is on screen beside a bigger one is held. A mover out of
 * view is left alone (its own observer already has it asleep): holding it
 * there, and releasing it when it came back, cost a hold change at every
 * edge crossing, which took a drift off the compositor while the page
 * scrolled.
 */
function decide() {
  queued = false;
  const phone = mq?.matches ?? false;
  let best: Mover | null = null;
  let bestArea = 0;
  if (phone) {
    for (const m of movers) {
      const a = areaOf(m);
      if (a > bestArea) {
        bestArea = a;
        best = m;
      }
    }
  }
  for (const m of movers) {
    const held = phone && best !== null && m !== best && areaOf(m) > 0;
    if (held !== m.held) {
      m.held = held;
      m.set(held);
    }
  }
}

function queue() {
  if (queued) return;
  queued = true;
  queueMicrotask(decide);
}

/** Observe only on phones: wider screens have no budget, so no observer work while the page scrolls */
function reobserve() {
  if (!io || !mq) return;
  for (const el of byEl.keys()) {
    if (mq.matches) io.observe(el);
    else io.unobserve(el);
  }
  if (!mq.matches) for (const m of movers) m.area.clear();
  queue();
}

function observer(): IntersectionObserver {
  if (io) return io;
  mq = window.matchMedia(PHONE);
  mq.addEventListener("change", reobserve);
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const m = byEl.get(e.target);
        if (!m) continue;
        const r = e.intersectionRect;
        m.area.set(e.target, e.isIntersecting ? r.width * r.height : 0);
      }
      queue();
    },
    { threshold: [0, 0.25, 0.5, 0.75, 1] },
  );
  return io;
}

/**
 * Join the phone budget. `els`: the mover's frame(s) (a desktop + phone
 * pair counts as one mover). `set(true)` = hold, `set(false)` = may run.
 * Returns the leave function.
 */
export function joinBudget(els: HTMLElement[], set: (held: boolean) => void): () => void {
  const o = observer();
  const m: Mover = { els, set, area: new Map(), held: false };
  movers.add(m);
  for (const el of els) {
    byEl.set(el, m);
    if (mq?.matches) o.observe(el);
  }
  queue();
  return () => {
    movers.delete(m);
    for (const el of els) {
      byEl.delete(el);
      o.unobserve(el);
    }
    if (m.held) set(false);
    queue();
  };
}
