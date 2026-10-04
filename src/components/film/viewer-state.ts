/**
 * Whether the film viewer (FilmViewer.tsx) is open, for every inline player
 * on the page. While it is, nothing behind it plays: opening sweeps every
 * other <video> to a pause, and each player checks filmViewerOpen() before
 * it starts one (in view, on hover, on a timer, on a tab coming back) and
 * re-syncs on FILM_VIEWER_EVENT when the viewer closes. One audible film,
 * one moving picture: the one in the viewer. While it is open, <html>
 * carries data-film-viewer, which locks the page's scroll (globals.css: an
 * attribute rule, so no other script's inline overflow can undo it). No
 * React, no state beyond a module flag shared by every bundle on the page.
 */

/** Fired on window when the viewer opens or closes (detail: open) */
export const FILM_VIEWER_EVENT = "film:viewer";

let open = false;

export function filmViewerOpen(): boolean {
  return open;
}

/** The viewer opened (pausing every video but its own) or closed */
export function setFilmViewerOpen(next: boolean, own?: HTMLVideoElement | null) {
  if (next === open) return;
  open = next;
  if (typeof document !== "undefined") document.documentElement.toggleAttribute("data-film-viewer", next);
  if (next && typeof document !== "undefined") {
    for (const v of Array.from(document.querySelectorAll("video"))) {
      if (v !== own && !v.paused) v.pause();
    }
  }
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(FILM_VIEWER_EVENT, { detail: next }));
}

/** Run `fn` whenever the viewer opens or closes; returns the unsubscribe */
export function onFilmViewer(fn: (open: boolean) => void): () => void {
  const h = (e: Event) => fn(Boolean((e as CustomEvent<boolean>).detail));
  window.addEventListener(FILM_VIEWER_EVENT, h);
  return () => window.removeEventListener(FILM_VIEWER_EVENT, h);
}
