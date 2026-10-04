/**
 * The runtime a LiveStillIsland loads (never in a page's first load): it
 * fills every empty living layer in its group ([data-live] slots, server
 * markup from ./LiveStill.tsx) with the site's capture in a bare frame, the
 * same markup SiteScroll and the static SiteTile render, and runs them with
 * the site-scroll driver (./scroll-motion.ts): one scrolling at a time (a
 * relay core; one slot = solo), the group's Pause bound to the root.
 *
 * Each layer stays invisible until its image has decoded, then fades in
 * over its still (the first screen of the same page): never a blank frame,
 * never a larger paint than the still under it, never a layout shift. The
 * pass itself is one Web Animations transform; it starts only 35% in view,
 * scrolls at once under the pointer or keyboard focus (the tile's link, or
 * the frame) while the others wait,
 * stops offscreen and in hidden tabs, and a phone runs one mover in view.
 */
import type { ClientSite } from "@/lib/work-slides";
import { bindStore, motionOff, onGroupHold } from "./motion-store";
import { chipInner } from "./motion-util";
import { Core, HOLD_BOTTOM, HOLD_TOP, Stage, type StageClasses } from "./scroll-motion";
import { siteLayerHtml } from "./site-layer";
import ss from "./site-scroll.classes";
import ws from "./work-slider.classes";

const CLS: StageClasses = { layer: ss.layer, track: ss.track, shot: ss.shot, pin: ss.pin, bar: ss.siteBar, chip: ws.chip, kind: ws.chipKind };

/** A tile scrolls at most this many of its own heights (the tiles' rule, docs/progress/work-slider-spec.md 7.1) */
const MAX_SCREENS = 4;

function parse(slot: HTMLElement): ClientSite | null {
  try {
    const site = JSON.parse(slot.dataset.live ?? "") as ClientSite;
    return site && typeof site.src === "string" && site.width > 0 && site.height > 0 ? site : null;
  } catch {
    return null;
  }
}

/** The bare frame (SiteScroll frame="bare" aspect="fill"), built into the slot; returns its parts */
function build(slot: HTMLElement, site: ClientSite, sizes: string, chip: boolean) {
  const frame = document.createElement("span");
  frame.className = `${ss.frame} ${ss.fill}`;
  frame.setAttribute("data-site-scroll", "");
  const screen = document.createElement("span");
  screen.className = ss.screen;
  screen.style.background = site.bg;
  const box = document.createElement("span");
  box.className = ss.layers;
  // the first layer, exactly as the server renders it elsewhere (site-layer.ts): lazy, low priority, alt ""
  box.innerHTML = siteLayerHtml(site, CLS, { sizes, alt: false, chip: false, pin: false });
  screen.append(box);
  frame.append(screen);
  // the still's own caption chip again, as a relay cell draws it (.ws-chips: above the page, hidden in
  // a tile under 140 px), outside the layer so it never fades when the page goes back to its top
  if (chip) frame.insertAdjacentHTML("beforeend", `<span class="${ws.chips}" aria-hidden="true"><span class="${ws.chip}">${chipInner(site.label, ws.chipKind)}</span></span>`);
  slot.replaceChildren(frame);
  return { frame, screen, box, img: box.querySelector("img") };
}

export function bootLiveStills(root: HTMLElement): () => void {
  const slots = Array.from(root.querySelectorAll<HTMLElement>("[data-live]")).filter((el) => !el.firstChild);
  const live = slots.map((slot) => ({ slot, site: parse(slot) })).filter((x): x is { slot: HTMLElement; site: ClientSite } => Boolean(x.site));
  if (!live.length) return () => {};
  const { store, unbind } = bindStore(root);
  const core = new Core(live.length > 1 ? "relay" : "solo");
  core.start();
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sync = () => core.setOff(motionOff());
  sync();
  mq.addEventListener("change", sync);
  const offs: (() => void)[] = [unbind, () => mq.removeEventListener("change", sync), onGroupHold(store, (h) => core.setUser(h))];
  let dead = false;

  for (const { slot, site } of live) {
    const sizes = slot.dataset.sizes || "100vw";
    const chip = slot.hasAttribute("data-chip");
    const { frame, screen, box, img } = build(slot, site, sizes, chip);
    if (!img) continue;
    // in only once decoded: the still underneath stays until the page is ready to take its place
    const reveal = () => {
      if (!dead) slot.style.opacity = "1";
    };
    img.decode().then(reveal, () => {
      if (img.complete && img.naturalWidth > 0) reveal();
      else img.addEventListener("load", reveal, { once: true });
    });
    const stage = new Stage({
      screen,
      box,
      host: (frame.closest("a, [data-relay-hold]") as HTMLElement | null) ?? frame,
      sites: [site],
      sizes,
      cls: CLS,
      maxScreens: MAX_SCREENS,
      speed: "auto",
      holdTop: HOLD_TOP,
      holdBottom: HOLD_BOTTOM,
      chip: false,
      pin: false,
      transition: "slide",
    });
    offs.push(core.add(stage));
  }

  // the Pause appears now that something can move (its width was reserved from the first paint)
  const buttons = Array.from(root.querySelectorAll<HTMLElement>("[data-live-ctrl]"));
  for (const b of buttons) b.classList.remove("invisible");

  return () => {
    dead = true;
    for (const off of offs) off();
    core.destroy();
    for (const b of buttons) b.classList.add("invisible");
    for (const { slot } of live) {
      slot.replaceChildren();
      slot.style.opacity = "";
    }
  };
}
