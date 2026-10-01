/**
 * The closing card's movers (docs/progress/work-slider-spec.md section 5),
 * loaded by CtaIsland only when the card is about a screen away, so no page
 * carries them in its first load. The card's markup is server HTML
 * (CTABand.tsx); this finds its pieces and runs them:
 *
 *   - the work column drifting up (the shared drift engine, ./drift.ts);
 *   - a site we built, its phone page scrolling (./scroll-motion.ts);
 *   - the asking tile's questions (./ask-motion.ts), and its pointer click
 *     that pre-picks a need on /contact.
 *
 * One continuous mover at a time: the column and the site tile take turns
 * (the column drifts for COLUMN_TURN, eases to a stop on the compositor,
 * the site scrolls one pass and changes site, the column picks back up), so
 * the card never runs two continuous animations at once and reads calm.
 * Phones (the site tile is not shown there): the column alone. The pair
 * counts as one mover in the phone budget. The card's Pause (and its
 * entrance gate) holds all three.
 */
import { getImageProps } from "next/image";
import { afterPaint } from "@/lib/gsap";
import { createDrift, type Drift } from "@/components/work-slider/drift";
import { joinBudget } from "@/components/work-slider/motion-budget";
import { bindStore, motionOff, onGroupHold } from "@/components/work-slider/motion-store";
import { chipInner, onHover, onIdle, onPageHidden, watch } from "@/components/work-slider/motion-util";
import { unpackSrc } from "@/components/work-slider/pack";
import ws from "@/components/work-slider/work-slider.module.css";
import { bootSites } from "@/components/work-slider/island-runtime";
import type { ClientSite } from "@/lib/work-slides";
import { runAsk } from "./ask-motion";
import type { Ask } from "./cta-asks";

/** px/s: lg, from 640, phones */
const SPEED = { lg: 22, sm: 18, base: 16 };
/** How long the column drifts before the site takes its turn */
const COLUMN_TURN = 16000;
/** The site isn't ready (not decoded, not 35% in view): the column keeps going, look again after */
const RETRY = 2500;
/** The site's top was on show all through the column's turn: a short hold before it scrolls */
const SITE_HOLD_TOP = 800;
/** Screens a site scrolls in the card's small tile */
const SITE_SCREENS = 3;
/**
 * No input anywhere for this long: the column settles (a page left open on the card stops
 * spending the compositor) and drifts again on the next scroll, pointer, touch or key. Long on
 * purpose: someone reading the card still sees it move (founder: auto scroll, fluid).
 */
const IDLE_MS = 30000;

/** A column piece past the server HTML's first few (CTABand SERVER_PIECES) */
export type MoreSlide = { src: string; ratio: number; label: string; focus?: string };
export type CtaData = { phones: ClientSite[]; asks: Ask[]; more?: MoreSlide[]; sizes?: string };

/**
 * The column's remaining pieces, once, before the drift measures it: each a copy of the first
 * <li> with its own picture (the same srcset next/image gives the server's), ratio and chip.
 */
function appendMore(list: HTMLElement, more: readonly MoreSlide[], sizes: string) {
  const tpl = list.firstElementChild as HTMLElement | null;
  if (!tpl || !more.length || list.hasAttribute("data-more")) return;
  list.setAttribute("data-more", "");
  const frag = document.createDocumentFragment();
  for (const it of more) {
    const r = Math.min(1.5, Math.max(0.8, it.ratio));
    const li = tpl.cloneNode(true) as HTMLElement;
    li.style.setProperty("--r", r.toFixed(3));
    const img = li.querySelector("img");
    if (img) {
      const { props } = getImageProps({ src: unpackSrc(it.src), alt: "", width: 300, height: Math.round(300 / r), sizes, loading: "lazy" });
      img.width = Number(props.width);
      img.height = Number(props.height);
      if (props.sizes) img.sizes = props.sizes;
      if (props.srcSet) img.srcset = props.srcSet;
      else img.removeAttribute("srcset");
      img.src = props.src;
      img.style.objectPosition = it.focus ?? "";
    }
    const chip = li.querySelector<HTMLElement>(`.${ws.chip}`);
    if (chip) chip.innerHTML = chipInner(it.label, ws.chipKind);
    frag.append(li);
  }
  list.append(frag);
}

function speed() {
  if (window.matchMedia("(min-width: 1024px)").matches) return SPEED.lg;
  if (window.matchMedia("(min-width: 640px)").matches) return SPEED.sm;
  return SPEED.base;
}

/** The column, the site tile and their turns; returns the stop */
function bootMovers(root: HTMLElement, data: CtaData, store: ReturnType<typeof bindStore>["store"]): () => void {
  const offs: (() => void)[] = [];
  let drift: Drift | null = null;
  let dead = false;

  const living = bootSites(root, data.phones.length ? [data.phones] : [], store, {
    maxScreens: SITE_SCREENS,
    holdTop: SITE_HOLD_TOP,
    ownBudget: false,
  });
  offs.push(living.stop);
  const core = living.core;

  const col = root.querySelector<HTMLElement>("[data-drift]");
  const view = col?.firstElementChild as HTMLElement | null;
  const track = view?.firstElementChild as HTMLElement | null;
  const first = track?.firstElementChild as HTMLElement | null;
  if (first && data.more?.length) appendMore(first, data.more, data.sizes || "300px");

  const start = () => {
    if (dead) return;
    if (view && track && first && first.children.length >= 4) {
      const d = createDrift({
        root: view,
        track,
        axis: "y",
        direction: -1,
        speed,
        paused: store.held,
        // copies of the list (decorative: hidden from assistive tech and the tab order)
        onCopies: (n) => {
          while (track.children.length < n) {
            const c = first.cloneNode(true) as HTMLElement;
            c.setAttribute("aria-hidden", "true");
            c.inert = true;
            track.append(c);
          }
          while (track.children.length > n) track.lastElementChild?.remove();
        },
      });
      drift = d;
      offs.push(
        () => d.destroy(),
        onGroupHold(store, (h) => d.hold("pause", h)),
        onHover(view, (on) => d.hold("hover", on)),
        onIdle(IDLE_MS, (on) => d.hold("idle", on)),
      );
    }
    // phones: the column and the site tile are one mover (they never run together)
    const els = [...(view && drift ? [view] : []), ...living.screens];
    if (els.length) {
      offs.push(
        joinBudget(els, (h) => {
          drift?.hold("budget", h);
          core?.setBudget(h);
        }),
      );
    }
    if (drift && core) offs.push(turns(root, drift, core, store));
  };
  // the drift measures its column once at boot: after the next paint, never inside a task that just laid out
  offs.push(afterPaint(start));
  return () => {
    dead = true;
    for (const o of offs.reverse()) o();
  };
}

/** The column and the site tile take turns; returns the stop */
function turns(
  root: HTMLElement,
  drift: Drift,
  core: NonNullable<ReturnType<typeof bootSites>["core"]>,
  store: ReturnType<typeof bindStore>["store"],
): () => void {
  const wide = window.matchMedia("(min-width: 640px)");
  let turn: "column" | "site" = "column";
  let timer: ReturnType<typeof setTimeout> | undefined;
  let inView = false;
  let hidden = document.hidden;
  let held = store.held;
  // idle (IDLE_MS without input): the site finishes its pass and the turns stop with the column
  let idle = false;

  const clear = () => {
    clearTimeout(timer);
    timer = undefined;
  };
  /** The column's turn runs only while someone can see it move */
  const arm = (ms = COLUMN_TURN) => {
    clear();
    if (turn !== "column" || !wide.matches || !inView || hidden || held || idle) return;
    timer = setTimeout(toSite, ms);
  };
  const toSite = () => {
    timer = undefined;
    if (!core.ready()) return arm(RETRY);
    turn = "site";
    drift.hold("turn", true);
    core.setTurn(false);
  };
  const toColumn = () => {
    turn = "column";
    core.setTurn(true);
    drift.hold("turn", false);
    arm();
  };
  core.onPass = () => {
    if (turn === "site") toColumn();
  };
  // the column goes first
  core.setTurn(true);

  const onWide = () => {
    if (!wide.matches && turn === "site") toColumn();
    else arm();
  };
  wide.addEventListener("change", onWide);
  const offs = [
    watch(
      root,
      (e) => {
        inView = e.isIntersecting;
        if (inView) {
          if (!timer) arm();
        } else clear();
      },
      { threshold: [0] },
    ),
    onPageHidden((h) => {
      hidden = h;
      if (h) clear();
      else arm();
    }),
    onGroupHold(store, (h) => {
      held = h;
      if (h) clear();
      else arm();
    }),
    onIdle(IDLE_MS, (i) => {
      idle = i;
      if (i) clear();
      else arm();
    }),
  ];
  return () => {
    clear();
    core.onPass = null;
    wide.removeEventListener("change", onWide);
    for (const o of offs) o();
  };
}

/**
 * Start the card. `navigate`: client navigation (the router), for the
 * asking tile's pointer click. Returns the stop.
 */
export function bootCta(root: HTMLElement, data: CtaData, navigate: (href: string) => void): () => void {
  const { store, unbind } = bindStore(root);
  const offs: (() => void)[] = [unbind];

  // the asking tile: its cycle (still "hi." under reduced motion) and its click
  const ask = root.querySelector<HTMLAnchorElement>("[data-ask]");
  const stage = ask?.querySelector<HTMLElement>("[data-stage]");
  const shown = { current: 0 };
  if (ask && stage && data.asks.length > 1) offs.push(runAsk(ask, stage, data.asks, store, shown));
  if (ask) {
    const onClick = (e: MouseEvent) => {
      const a = data.asks[shown.current];
      // keyboard and assistive tech (detail 0), other buttons, modifier keys and "hi.": plain /contact (the link's own)
      if (e.detail === 0 || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !a?.need) return;
      // runs before the link's own (React) handler, which then leaves a prevented click alone
      e.preventDefault();
      navigate(`/contact?need=${a.need}`);
    };
    ask.addEventListener("click", onClick);
    offs.push(() => ask.removeEventListener("click", onClick));
  }

  // the column and the site tile: never under reduced motion or on lite devices
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  let stopMovers = motionOff() ? () => {} : bootMovers(root, data, store);
  const onMq = () => {
    stopMovers();
    stopMovers = motionOff() ? () => {} : bootMovers(root, data, store);
  };
  mq.addEventListener("change", onMq);
  offs.push(() => {
    mq.removeEventListener("change", onMq);
    stopMovers();
  });
  return () => {
    for (const o of offs.reverse()) o();
  };
}
