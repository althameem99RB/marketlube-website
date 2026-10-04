/**
 * The relay's behaviour, no React (docs/progress/work-slider-spec.md 3.3):
 * the section conductor (one setTimeout chain, one change at a time) and a
 * cell's own wiring. Shared by the React cell (RelayCell.tsx) and by the
 * lazy islands (RelayIsland, the closing card), which load this module only
 * when their section nears the viewport.
 *
 * A cell's second layer and its chips are built once, in idle time, the
 * first time the cell is in view (never inside a change, never for a cell
 * that stays still). A change then only points the parked layer at a
 * decoded picture and runs two transforms: no element is inserted, no text
 * changes. The picture's box is fixed and size-contained (.img), so a new
 * source never re-lays anything out.
 *
 * Never one client twice at once in a group: a cell's next piece is the
 * first one after its current whose client no other cell shows.
 */
import { RELAY_MS, RELAY_PRELOAD } from "./motion-constants";
import { bootLayers, parked, prepareSlide, setLayerImage, showChip, slideIn, type LayerSlide, type RelayAxis } from "./relay";
import { onFocusWithin, onHover, watch } from "./motion-util";

export type RelayCellApi = {
  el: HTMLElement;
  /** may change now: in view, revealed, not hovered or focused, not mid-change */
  eligible(): boolean;
  /** its next slide has decoded */
  ready(): boolean;
  preload(): void;
  advance(): void;
  /** the clients on show in this cell (two while it changes) */
  shown(): string[];
};

/** "Damascas · brand guidelines" → "Damascas" (an unnamed slide: its craft, which is fine as a key) */
export const clientOf = (s: LayerSlide) => {
  const k = s.label.indexOf(" · ");
  return k < 0 ? s.label : s.label.slice(0, k);
};

export class RelayConductor {
  private cells: RelayCellApi[] = [];
  private timer: ReturnType<typeof setTimeout> | undefined;
  private pre: ReturnType<typeof setTimeout> | undefined;
  private started = false;
  private last = -1;
  held = false;
  hidden = typeof document !== "undefined" ? document.hidden : false;
  off = true;

  constructor(
    private interval: number,
    private start: number,
  ) {}

  add(cell: RelayCellApi): () => void {
    // keep DOM order (cells register in effect order, which is not always the page order)
    const i = this.cells.findIndex((c) => c.el.compareDocumentPosition(cell.el) & Node.DOCUMENT_POSITION_PRECEDING);
    if (i < 0) this.cells.push(cell);
    else this.cells.splice(i, 0, cell);
    this.wake();
    return () => {
      const k = this.cells.indexOf(cell);
      if (k >= 0) this.cells.splice(k, 1);
      if (k <= this.last) this.last--;
      if (!this.cells.length) this.sleep();
    };
  }

  /** Clients the other cells show now (a cell's next piece avoids them) */
  clientsShown(except: RelayCellApi): Set<string> {
    const out = new Set<string>();
    for (const c of this.cells) if (c !== except) for (const k of c.shown()) out.add(k);
    return out;
  }

  private canRun() {
    return !this.off && !this.held && !this.hidden;
  }

  /** Something changed (a cell came into view, the hold lifted): start the chain if it is idle */
  wake = () => {
    if (this.timer || !this.canRun()) return;
    if (!this.cells.some((c) => c.eligible())) return;
    this.schedule(this.started ? this.interval : this.start);
  };

  sleep() {
    clearTimeout(this.timer);
    clearTimeout(this.pre);
    this.timer = this.pre = undefined;
  }

  private candidate(): number {
    const n = this.cells.length;
    for (let k = 1; k <= n; k++) {
      const i = (this.last + k) % n;
      if (this.cells[i].eligible()) return i;
    }
    return -1;
  }

  private schedule(ms: number) {
    this.sleep();
    this.timer = setTimeout(this.tick, ms);
    // pick whose turn is next at preload time (a cell mid-change is not eligible yet)
    this.pre = setTimeout(
      () => {
        this.pre = undefined;
        const c = this.candidate();
        if (c >= 0) this.cells[c].preload();
      },
      Math.max(0, ms - RELAY_PRELOAD),
    );
  }

  private tick = () => {
    this.timer = undefined;
    if (!this.canRun()) return;
    const c = this.candidate();
    if (c < 0) return; // nothing in view: the next wake restarts the chain
    const cell = this.cells[c];
    this.started = true;
    if (cell.ready()) {
      cell.advance();
      this.last = c;
      this.schedule(this.interval);
    } else {
      // its picture is still on the way: fetch it now and look again soon
      cell.preload();
      this.schedule(Math.min(this.interval, RELAY_PRELOAD));
    }
  };

  setHeld(h: boolean) {
    this.held = h;
    if (h) this.sleep();
    else this.wake();
  }
  setHidden(h: boolean) {
    this.hidden = h;
    if (h) this.sleep();
    else this.wake();
  }
  setOff(o: boolean) {
    this.off = o;
    if (o) this.sleep();
    else this.wake();
  }
}

type Idle = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };

/** Run `fn` in idle time (a short timeout where the browser has no idle callback); returns the cancel */
function idle(fn: () => void): () => void {
  const w = window as Idle;
  if (w.requestIdleCallback) {
    const id = w.requestIdleCallback(fn, { timeout: 1200 });
    return () => w.cancelIdleCallback?.(id);
  }
  const id = setTimeout(fn, 200);
  return () => clearTimeout(id);
}

export type CellOptions = {
  sizes: string;
  /** where the next slide comes from: "left" = in from the right, "up" = in from below */
  direction?: "left" | "up";
  /** the direction below lg (inside a horizontal swipe rail, slide vertically) */
  narrow?: "left" | "up";
  chip?: boolean;
  /** relay only from this width up (below: its first piece, still) */
  from?: "sm" | "md" | "lg";
};

/**
 * Wire one cell (its server-rendered first layer inside `el`) to a
 * conductor. `el` is the [data-relay] element; its first child is the
 * layers box. Returns the cleanup.
 */
export function attachCell(el: HTMLElement, slides: LayerSlide[], o: CellOptions, relay: RelayConductor): () => void {
  const box = el.firstElementChild as HTMLElement | null;
  if (!box || slides.length < 2) return () => {};
  const { sizes, direction = "left", narrow, chip = true, from } = o;
  const wide = window.matchMedia("(min-width: 1024px)");
  const fromMq = from ? window.matchMedia(`(min-width: ${from === "sm" ? 640 : from === "md" ? 768 : 1024}px)`) : null;
  const axisNow = (): RelayAxis => ((narrow && !wide.matches ? narrow : direction) === "up" ? "y" : "x");
  const host = (el.closest("a, [data-relay-hold]") as HTMLElement | null) ?? el;

  let i = 0;
  let next: { k: number; props: Record<string, unknown>; img: HTMLImageElement; done: boolean } | null = null;
  let busy = false;
  let incoming = -1;
  let visible = false;
  let since = 0;
  let hover = false;
  let focus = false;
  let alive = true;
  let wakeLater: ReturnType<typeof setTimeout> | undefined;
  let chipTimer: ReturnType<typeof setTimeout> | undefined;
  let atTimer: ReturnType<typeof setTimeout> | undefined;
  let cancelIdle: (() => void) | undefined;
  // built once, in idle time, the first time the cell is in view
  let parts: { layers: [HTMLElement, HTMLElement]; chips: HTMLElement[] } | null = null;
  let front = 0;

  const build = () => {
    if (parts || !alive) return parts;
    parts = bootLayers(box, chip ? slides.map((x) => x.label) : null, axisNow());
    return parts;
  };

  const api: RelayCellApi = {
    el,
    eligible: () =>
      visible && performance.now() - since >= 700 && !hover && !focus && !busy && (!fromMq || fromMq.matches),
    ready: () => Boolean(next?.done),
    shown: () => (incoming >= 0 ? [clientOf(slides[i]), clientOf(slides[incoming])] : [clientOf(slides[i])]),
    preload: () => {
      // the first piece after this one whose client no other cell shows (else simply the next)
      const taken = relay.clientsShown(api);
      let k = (i + 1) % slides.length;
      for (let j = 1; j < slides.length; j++) {
        const c = (i + j) % slides.length;
        if (!taken.has(clientOf(slides[c]))) {
          k = c;
          break;
        }
      }
      if (next && next.k === k) return;
      const { img, ready, props } = prepareSlide(slides[k], sizes);
      const entry = { k, props: props as unknown as Record<string, unknown>, img, done: false };
      next = entry;
      void ready.then((ok) => {
        if (alive && next === entry) entry.done = ok;
      });
    },
    advance: () => {
      const n = next;
      if (!n?.done || busy) return;
      // another cell took this client since the preload, and this cell has another: skip this round
      const taken = relay.clientsShown(api);
      if (taken.has(clientOf(slides[n.k])) && slides.some((s, j) => j !== i && j !== n.k && !taken.has(clientOf(s)))) {
        next = null;
        return;
      }
      const p = build();
      if (!p) return;
      next = null;
      busy = true;
      incoming = n.k;
      const axis = axisNow();
      // from here the pictures change: assistive tech reads the tile's own text instead
      box.setAttribute("aria-hidden", "true");
      const [a, b] = p.layers;
      const inc = front === 0 ? b : a;
      const out = front === 0 ? a : b;
      // park in this change's direction (a width change may have flipped it), then point it at the decoded picture
      inc.style.transform = parked(axis);
      setLayerImage(inc, n.props, slides[n.k].focus);
      const chips = p.chips;
      clearTimeout(chipTimer);
      clearTimeout(atTimer);
      // the old chip fades out first, the new one in once the picture is most of the way across
      showChip(chips, -1);
      chipTimer = setTimeout(() => showChip(chips, n.k), 380);
      // the piece on show, for a film link around the cell (the film viewer opens that film and the link's
      // name follows it): the incoming one from the slide's midpoint, where it covers more of the cell than
      // the outgoing one (the ease is symmetric)
      atTimer = setTimeout(() => el.setAttribute("data-relay-at", String(n.k)), RELAY_MS / 2);
      void slideIn(out, inc, axis).then(() => {
        front = 1 - front;
        i = n.k;
        incoming = -1;
        busy = false;
        // the same piece, in case the timer above was held up (a busy main thread)
        el.setAttribute("data-relay-at", String(i));
      });
    },
  };

  const unwatch = watch(
    el,
    (e) => {
      const on = e.isIntersecting && e.intersectionRatio >= 0.35;
      if (on === visible) return;
      visible = on;
      if (on) {
        since = performance.now();
        if (!parts && !cancelIdle && (!fromMq || fromMq.matches)) cancelIdle = idle(build);
        clearTimeout(wakeLater);
        wakeLater = setTimeout(relay.wake, 720);
      }
    },
    { threshold: [0, 0.35] },
  );
  const offHover = onHover(host, (on) => {
    hover = on;
    if (!on) relay.wake();
  });
  const offFocus = onFocusWithin(host, (on) => {
    focus = on;
    if (!on) relay.wake();
  });
  const leave = relay.add(api);
  return () => {
    alive = false;
    cancelIdle?.();
    clearTimeout(wakeLater);
    clearTimeout(chipTimer);
    clearTimeout(atTimer);
    unwatch();
    offHover();
    offFocus();
    leave();
  };
}
