"use client";

/**
 * The landing page's scroll motion, in one island: every [data-pf-group] plays its [data-pf-in] children in order
 * when it scrolls in (once): "rise" (fade up), "pop" (a small scale-in), "wipe" / "grow" (a colour block revealed
 * from the bottom), "wipe-l" / "wipe-r" (from its outer side). [data-pf-count] counts up to its own number,
 * [data-pf-drift] drifts by that many px across the screen, the hero wall eases up as the hero leaves.
 * Content is in the HTML from the start; portfolio.css hides [data-pf-in] only while motion is allowed and shows
 * it again if GSAP fails to load (:root[data-motion-failed]) or for print. Set up after first paint, in idle time.
 */
import { gsap, MOTION_OK, useGSAPAfterPaint } from "@/lib/gsap";

const FROM: Record<string, string> = {
  wipe: "inset(100% 0% 0% 0%)",
  grow: "inset(100% 0% 0% 0%)",
  "wipe-l": "inset(0% 100% 0% 0%)",
  "wipe-r": "inset(0% 0% 0% 100%)",
};

function tween(el: HTMLElement): gsap.core.Tween {
  const kind = el.dataset.pfIn ?? "rise";
  if (kind in FROM) {
    return gsap.fromTo(
      el,
      { clipPath: FROM[kind], opacity: 1 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: kind === "grow" ? 1.1 : 0.95,
        ease: "expo.inOut",
        onComplete: () => {
          el.style.clipPath = "none";
        },
      },
    );
  }
  if (kind === "pop") {
    return gsap.fromTo(el, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.7, ease: "expo.out", clearProps: "transform" });
  }
  return gsap.fromTo(el, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", clearProps: "transform" });
}

export function LandingMotion() {
  useGSAPAfterPaint(() => {
    const root = document.querySelector<HTMLElement>("[data-pf-landing]");
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const owner = (el: Element) => el.parentElement?.closest("[data-pf-group]") ?? null;

      for (const group of root.querySelectorAll<HTMLElement>("[data-pf-group]")) {
        const items = [...group.querySelectorAll<HTMLElement>("[data-pf-in]")].filter(
          (el) => owner(el) === group && !el.hasAttribute("data-pf-group"),
        );
        const self = group.hasAttribute("data-pf-in");
        const tl = gsap.timeline({ scrollTrigger: { trigger: group, start: "top 84%", once: true } });
        if (self) tl.add(tween(group), 0);
        const gap = group.matches(".pfl-steps") ? 0.12 : 0.075;
        items.forEach((el, i) => tl.add(tween(el), (self ? 0.32 : 0) + i * gap));
      }
      // the ones in no group (and not a group): on their own
      for (const el of root.querySelectorAll<HTMLElement>("[data-pf-in]")) {
        if (el.hasAttribute("data-pf-group") || owner(el)) continue;
        gsap.timeline({ scrollTrigger: { trigger: el, start: "top 86%", once: true } }).add(tween(el));
      }

      for (const el of root.querySelectorAll<HTMLElement>("[data-pf-count]")) {
        const to = Number(el.dataset.pfCount) || 0;
        const n = { v: 0 };
        el.textContent = "0";
        gsap.to(n, {
          v: to,
          duration: 1.5,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = String(Math.round(n.v));
          },
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      }

      for (const el of root.querySelectorAll<HTMLElement>("[data-pf-drift]")) {
        gsap.fromTo(
          el,
          { y: -Number(el.dataset.pfDrift) },
          { y: Number(el.dataset.pfDrift), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      }

      // the phone in front of each browser rides a little faster than the page
      for (const el of root.querySelectorAll<HTMLElement>(".pfl-proj .pf-pair-m")) {
        gsap.fromTo(el, { y: 28 }, { y: -28, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      }

      const hero = root.querySelector<HTMLElement>(".pfl-hero");
      const wall = hero?.querySelector<HTMLElement>(".pfl-hero-wall");
      if (hero && wall) {
        gsap.to(wall, { yPercent: -10, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      }
    });
  });
  return null;
}
