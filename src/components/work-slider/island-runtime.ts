/**
 * The runtime a RelayIsland loads when its section nears the viewport: it
 * finds the section's server-rendered cells and frames (./static.tsx) and
 * runs them exactly as RelayGroup + RelayCell and SiteScrollGroup +
 * SiteScrollSequence do (same conductor, same cell wiring, same site-scroll
 * driver), with the group's Pause (bound to the root, ./motion-store.ts).
 * Never in a page's first load.
 */
import { RELAY_INTERVAL, RELAY_START } from "./motion-constants";
import { bindStore, motionOff, onGroupHold } from "./motion-store";
import { onPageHidden } from "./motion-util";
import type { RelayIslandData } from "./RelayIsland";
import { attachCell, RelayConductor, type CellOptions } from "./relay-runtime";
import { Core, HOLD_BOTTOM, HOLD_TOP, Stage, type StageClasses } from "./scroll-motion";
import ss from "./site-scroll.module.css";
import ws from "./work-slider.module.css";

const SITE_CLS: StageClasses = { layer: ss.layer, track: ss.track, shot: ss.shot, pin: ss.pin, bar: ss.siteBar, chip: ws.chip, kind: ws.chipKind };

/** Reduced motion flips at run time: `sync` runs now and on every change */
function onMotionSetting(sync: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  sync();
  mq.addEventListener("change", sync);
  return () => mq.removeEventListener("change", sync);
}

/** Living capture frames in a group: one scrolls at a time (relay), or a lone frame on its own */
export function bootSites(
  root: HTMLElement,
  sites: RelayIslandData["sites"],
  store: ReturnType<typeof bindStore>["store"],
  opts: { maxScreens?: number; holdTop?: number; ownBudget?: boolean } = {},
): { core: Core | null; screens: HTMLElement[]; stop: () => void } {
  const frames = Array.from(root.querySelectorAll<HTMLElement>("[data-site-i]"));
  if (!frames.length || !sites?.length) return { core: null, screens: [], stop: () => {} };
  const core = new Core(frames.length > 1 ? "relay" : "solo", opts.ownBudget ?? true);
  const screens: HTMLElement[] = [];
  core.start();
  const offs: (() => void)[] = [onMotionSetting(() => core.setOff(motionOff())), onGroupHold(store, (h) => core.setUser(h))];
  for (const f of frames) {
    const list = sites[Number(f.dataset.siteI)];
    const screen = f.firstElementChild as HTMLElement | null;
    const box = screen?.firstElementChild as HTMLElement | null;
    const img = box?.querySelector("img");
    if (!list?.length || !screen || !box || !img) continue;
    const stage = new Stage({
      screen,
      box,
      host: (f.closest("a, [data-relay-hold]") as HTMLElement | null) ?? f,
      sites: list,
      sizes: img.getAttribute("sizes") ?? "100vw",
      cls: SITE_CLS,
      maxScreens: opts.maxScreens ?? 4,
      speed: "auto",
      holdTop: opts.holdTop ?? HOLD_TOP,
      holdBottom: HOLD_BOTTOM,
      chip: Boolean(box.querySelector(`.${ws.chip}`)),
      pin: false,
      transition: "slide",
    });
    offs.push(core.add(stage));
    screens.push(screen);
  }
  return {
    core,
    screens,
    stop: () => {
      for (const o of offs) o();
      core.destroy();
    },
  };
}

/** Run a RelayIsland's section: its relay cells (one change at a time) and its living captures */
export function bootRelayIsland(root: HTMLElement, data: RelayIslandData): () => void {
  const { cells, sites, interval = RELAY_INTERVAL, start = RELAY_START } = data;
  const { store, unbind } = bindStore(root);
  const conductor = new RelayConductor(interval, start);
  const offs: (() => void)[] = [
    unbind,
    onMotionSetting(() => conductor.setOff(motionOff())),
    onGroupHold(store, (h) => conductor.setHeld(h)),
    onPageHidden((h) => conductor.setHidden(h)),
  ];
  for (const el of Array.from(root.querySelectorAll<HTMLElement>("[data-relay-i]"))) {
    const list = cells[Number(el.dataset.relayI)];
    const img = el.querySelector("img");
    if (!list || list.length < 2 || !img) continue;
    const o: CellOptions = {
      sizes: img.getAttribute("sizes") ?? "100vw",
      direction: el.dataset.dir === "up" ? "up" : "left",
      narrow: el.dataset.narrow === "up" || el.dataset.narrow === "left" ? el.dataset.narrow : undefined,
      chip: el.dataset.chip !== "off",
      from: el.dataset.from === "sm" || el.dataset.from === "md" || el.dataset.from === "lg" ? el.dataset.from : undefined,
    };
    offs.push(attachCell(el, list, o, conductor));
  }
  const living = bootSites(root, sites, store);
  return () => {
    conductor.sleep();
    for (const o of offs) o();
    living.stop();
  };
}
