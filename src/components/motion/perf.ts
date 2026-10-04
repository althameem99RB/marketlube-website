/**
 * Low-end device flag → <html data-perf="lite">. CSS drops backdrop blur and
 * grain under it; <ShaderGlow> renders a static gradient instead of WebGL.
 *
 * PERF_LITE_SCRIPT runs inline in <head> (src/app/layout.tsx) so the flag is
 * set before first paint; applyPerfLite() is the same check for runtimes
 * that skipped the inline script. No "use client": the layout imports it.
 * Heuristic: ≤ 4 CPU cores, ≤ 4 GB RAM, or Data Saver on.
 * The same statement marks a still device (Data Saver, or 2 GB or less:
 * work-slider/motion-store.ts stillDevice, which sets it again) with
 * data-motion-still before the first paint, so the sliders' CSS lays its
 * movers out still from the start (work-slider.css .ws-auto).
 * The second statement turns off the phones' first-load deferral (CvDefer,
 * globals.css .cv-defer) before the first layout when the browser will scroll
 * at once: a #fragment, a reload or a back/forward load.
 */
export const PERF_LITE_SCRIPT = `try{var n=navigator,c=n.connection,h=document.documentElement;if((n.hardwareConcurrency||8)<=4||(n.deviceMemory||8)<=4||(c&&c.saveData))h.dataset.perf="lite";if((c&&c.saveData)||(n.deviceMemory||8)<=2)h.setAttribute("data-motion-still","")}catch(e){}try{var v=performance.getEntriesByType("navigation")[0];if(location.hash||(v&&v.type!=="navigate"))document.documentElement.setAttribute("data-cv-done","")}catch(e){}`;

export function applyPerfLite(): void {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if ((nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4 || nav.connection?.saveData) {
    document.documentElement.dataset.perf = "lite";
  }
}

/** True on devices flagged lite (client only; false during SSR) */
export function isPerfLite(): boolean {
  return typeof document !== "undefined" && document.documentElement.dataset.perf === "lite";
}
