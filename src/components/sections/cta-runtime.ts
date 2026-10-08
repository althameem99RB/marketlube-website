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
 * (the column drifts, eases to a stop on the compositor, the site scrolls
 * one pass and changes site, the column picks back up), so the card never
 * runs two continuous animations at once and reads calm. Every look opens
 * with a short column turn (OPEN_TURN), so whoever looks at the card sees
 * both tiles move within seconds; between the site's passes the column
 * drifts for COLUMN_TURN.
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
import ws from "@/components/work-slider/work-slider.classes";
import { bootSites } from "@/components/work-slider/island-runtime";
import type { ClientSite } from "@/lib/work-slides";
import { runAsk } from "./ask-motion";
import type { Ask } from "./cta-asks";

/** px/s: lg, from 640, phones */
const SPEED = { lg: 22, sm: 18, base: 16 };
/**
 * The column's turn when a look begins (the card's work comes into view, the tab comes back,
 * Play, the first input after idle, the site tile appearing on a resize): short, so the site's
 * page moves within seconds. A 16 s opening left the phone page still for anyone who looked for
 * less (the 2 Oct audit: 0 px in every 9 s sample on 18 route types).
 */
const OPEN_TURN = 6000;
/** How long the column drifts between the site's passes */
const COLUMN_TURN = 16000;
/** The site isn't ready (its page not loaded, not 35% in view): the column keeps going, look again after */
const RETRY = 2500;
/** The column's share on screen for its turn to count (the bar the site's own pass uses) */
const SEEN = 0.35;
/**
 * The site's turn waits this long for its pass to start (its page decoding, the window still
 * loading, a capture that won't load), then the column has the turn back and the site tries again
 */
const START_WAIT = 3000;
/** The site can't be seen running for this long (scrolled past, say) before the turn goes back to the column */
const GRACE = 600;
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
  // the column goes first: no site pass may start before the turns are set up (start() runs
  // after paint in idle time, and the site's own conditions can all be met a frame from now)
  core?.setTurn(true);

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
    if (drift && core && view) offs.push(turns(view, living.screens[0] ?? null, drift, core, store));
    // no column to take turns with (fewer than four pieces): the site tile moves on its own
    else core?.setTurn(false);
  };
  // the drift measures its column once at boot: after the next paint, never inside a task that just laid out
  offs.push(afterPaint(start));
  return () => {
    dead = true;
    for (const o of offs.reverse()) o();
  };
}

/**
 * The column and the site tile take turns; returns the stop. `column`: the
 * column's frame (its turn counts only while it is on screen); `site`: the
 * site tile's screen.
 */
function turns(
  column: HTMLElement,
  site: HTMLElement | null,
  drift: Drift,
  core: NonNullable<ReturnType<typeof bootSites>["core"]>,
  store: ReturnType<typeof bindStore>["store"],
): () => void {
  const wide = window.matchMedia("(min-width: 640px)");
  let turn: "column" | "site" = "column";
  let timer: ReturnType<typeof setTimeout> | undefined;
  /** the site's turn: the next look at whether it can still be seen running */
  let check: ReturnType<typeof setTimeout> | undefined;
  let inView = false;
  /** any of the column on screen (inView: enough of it for its turn to count) */
  let colOn = false;
  /** the site tile's share on screen, and the pointer or keyboard focus on it */
  let siteRatio = 0;
  let siteHot = false;
  /** when the site's turn began, and since when it can't be seen running (0: it can) */
  let siteSince = 0;
  let blockedSince = 0;
  let hidden = document.hidden;
  let held = store.held;
  // idle (IDLE_MS without input): the site finishes its pass and the turns stop with the column
  let idle = false;
  // the next column turn opens a look (OPEN_TURN): at boot and after anything that stopped the turns
  let opening = true;

  /** Someone can see the turns run: the site tile shown, the column on screen, nothing holding them */
  const watching = () => wide.matches && inView && !hidden && !held && !idle;
  const clear = () => {
    clearTimeout(timer);
    timer = undefined;
  };
  /** The turns stopped (off screen, a hidden tab, Pause, idle): the next look opens short */
  const stop = () => {
    clear();
    opening = true;
  };
  /** The site's page has loaded: a pass waits for it, so the turn never goes to a still tile */
  const loaded = () => core.stages.every((s) => s.img.complete && s.img.naturalWidth > 0);
  /** The column's turn runs only while someone can see it move */
  const arm = (ms = opening ? OPEN_TURN : COLUMN_TURN) => {
    clear();
    if (turn !== "column" || !watching()) return;
    timer = setTimeout(toSite, ms);
  };
  const toSite = () => {
    timer = undefined;
    if (!core.ready() || !loaded()) return arm(RETRY);
    takeTurn();
  };
  /** The site's turn: the column eases to a stop and the site's next pass may start */
  const takeTurn = () => {
    clear();
    turn = "site";
    siteSince = performance.now();
    blockedSince = 0;
    drift.hold("turn", true);
    core.setTurn(false);
    settle();
  };
  const toColumn = () => {
    clearTimeout(check);
    turn = "column";
    // the site's pass ended in front of someone: the column's full turn (a look that begins
    // later, after the turns stopped, opens short again)
    if (watching()) opening = false;
    core.setTurn(true);
    drift.hold("turn", false);
    arm();
  };
  /**
   * Fix 20 (7 Oct 2026, the founder: the wall "gets stuck" while the asking tile carries on). The
   * column used to get its turn back only when the site's pass ended. With the card's top above the
   * screen (the footer below it in view), the site tile was off screen while the column and the
   * asking tile were not: the pass waited off screen (Core pauses what nobody can see), never ended,
   * and the column and the site stood still for as long as the page stayed there. Now the turn goes
   * back to the column whenever the site can't be seen running for a moment: its pass waiting off
   * screen (it starts again from its top, unseen, on the site's next turn), or a pass that can't
   * start (under SEEN on screen with nothing hovering it) or hasn't within START_WAIT.
   */
  const siteStuck = (now: number) => {
    if (core.passing) return siteRatio === 0;
    return (!siteHot && siteRatio < SEEN) || now - siteSince >= START_WAIT;
  };
  const giveBack = () => {
    core.cancelPass();
    clearTimeout(check);
    turn = "column";
    opening = true;
    core.setTurn(true);
    drift.hold("turn", false);
    arm();
  };
  /** After any change: the site's turn handed back if it can't be seen running, the column's armed */
  const settle = () => {
    clearTimeout(check);
    check = undefined;
    if (turn === "column") {
      if (!timer) arm();
      return;
    }
    // nobody would see the column move instead (off screen, a hidden tab, Pause, idle, a phone)
    if (!wide.matches || !colOn || hidden || held || idle) {
      blockedSince = 0;
      return;
    }
    const now = performance.now();
    if (!siteStuck(now)) {
      blockedSince = 0;
      // a pass not under way yet: look again once START_WAIT is up
      if (!core.passing) check = setTimeout(settle, siteSince + START_WAIT - now + 20);
      return;
    }
    blockedSince ||= now;
    if (now - blockedSince >= GRACE) giveBack();
    else check = setTimeout(settle, blockedSince + GRACE - now + 20);
  };
  core.onPass = () => {
    if (turn === "site") toColumn();
  };
  // the site tile under the pointer or keyboard focus scrolls at once (scroll-motion: hot): that
  // is the site's turn, so the column holds and takes the next one after this pass, as ever
  core.onHot = (hot) => {
    siteHot = hot;
    if (hot && turn === "column") takeTurn();
    else settle();
  };
  // the column goes first
  core.setTurn(true);

  const onWide = () => {
    // the site tile just appeared (a tablet turned, a window widened): its turn comes soon
    if (wide.matches) opening = true;
    if (!wide.matches && turn === "site") toColumn();
    else arm();
  };
  wide.addEventListener("change", onWide);
  // the living captures' thresholds (scroll-motion Stage): one shared observer, not another
  const seen = { threshold: [0, 0.1, SEEN] };
  const offs = [
    watch(
      column,
      (e) => {
        inView = e.isIntersecting && e.intersectionRatio >= SEEN;
        colOn = e.isIntersecting;
        if (!inView) stop();
        settle();
      },
      seen,
    ),
    ...(site
      ? [
          watch(
            site,
            (e) => {
              siteRatio = e.isIntersecting ? e.intersectionRatio : 0;
              settle();
            },
            seen,
          ),
        ]
      : []),
    onPageHidden((h) => {
      hidden = h;
      if (h) stop();
      settle();
    }),
    onGroupHold(store, (h) => {
      held = h;
      if (h) stop();
      settle();
    }),
    onIdle(IDLE_MS, (i) => {
      idle = i;
      if (i) stop();
      settle();
    }),
  ];
  return () => {
    clear();
    clearTimeout(check);
    core.onPass = null;
    core.onHot = null;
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
