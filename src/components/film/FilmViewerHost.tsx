"use client";

/**
 * The film viewer's opener, mounted once in the root layout. This is all a
 * page loads for it: the viewer itself (FilmViewer.tsx) is its own chunk,
 * fetched on the first press of a film (pointerdown or Enter, so it is
 * usually in by the click) and never before.
 * - One delegated click listener: a link with data-film-open (film-link.ts)
 *   opens its film in the viewer, with the other films of its set
 *   (data-film-set, in page order; a film filtered out of its grid, inside
 *   [hidden], is left out, but not one in a folded tab panel,
 *   hidden="until-found", which desktops show). A modifier key, a middle
 *   click or no JS follows the link: the MP4 in a tab. A press while an
 *   opening is still on its way (the chunk loading) is swallowed, and the
 *   link says it is busy (aria-busy, a progress cursor) until the viewer is
 *   up.
 * - A link that changes what it shows (a relay cell, filmListLink) opens
 *   the piece on show and only that: while a piece that is not a film is on
 *   show it is no link at all. A MutationObserver on data-relay-at (the
 *   relay runtime marks the piece on show) keeps such a link's file and
 *   name in step with the cell.
 * - The click is the gesture browsers want before a film plays with sound:
 *   the viewer's <video> is made here, inside the click, given its file and
 *   started then paused at once, which unlocks it for sound (WebKit asks for
 *   that within the gesture; the viewer's chunk arrives a moment later) and
 *   starts the film loading. Nothing loads before the click: no video, no
 *   poster, no viewer code. Closed before the viewer is up (Back, a menu
 *   link), the video lets go of the film at once.
 * - History: opening pushes ?film=<id> (what Copy link shares); the next and
 *   previous films replace it; the phone's or browser's Back closes the
 *   viewer instead of leaving the page, and closing it any other way steps
 *   back over that entry. A page loaded with ?film=<id> opens that film when
 *   its link is on the page (no click: the viewer shows a big Play), with
 *   the clean page under it in the history, so Back lands on the page (a
 *   reload of an open film keeps that history as it is). Canonicals never
 *   carry the query (src/lib/seo.ts builds them from the path). Our entries
 *   keep Next's own history state (__NA and its tree), so its router treats
 *   Back and Forward as plain traversals.
 * - Focus goes back to the link the film opened from once the viewer has
 *   closed and the history has settled: its labelled twin when the press
 *   landed on a pointer-only frame link (FilmWatch, the showreel), a fold
 *   or tab panel it sits in opened first; after a shared link (the page
 *   never showed it) the link is also scrolled into view, after the
 *   browser's own scroll restoration.
 * - Every film shown fires "ml:film" on window; the consent-gated analytics
 *   runtime (AnalyticsClient) sends it to GA4 as film_open.
 */
import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { usePathname } from "next/navigation";
import { filmCut, watchName, type FilmItem } from "./film-link";

/** Shared with FilmViewer.tsx */
export type Opened = {
  items: FilmItem[];
  at: number;
  set: string;
  /** the link it opened from: focus goes back to it on close */
  opener: HTMLElement | null;
  /** opened inside a click or tap: the video is unlocked for sound */
  gesture: boolean;
  /** opened from the keyboard (Enter on the link): the close chip shows its focus ring at once */
  keyboard: boolean;
  /** the page it opened on */
  path: string;
  /** one per opening, so each opening mounts a fresh viewer */
  n: number;
};

export type ShowHow = "click" | "link" | "next" | "previous" | "swipe" | "key";

/** A shared link (?film=) is opened once per page load */
let linked = false;

let chunk: Promise<typeof import("./FilmViewer")> | null = null;
const load = () =>
  (chunk ??= import("./FilmViewer").catch((e: unknown) => {
    chunk = null; // a later press may try again
    throw e;
  }));

/**
 * The viewer's code didn't arrive (offline, or a deploy replaced its chunk
 * under an open page): the film still plays, as the link's own file, in this
 * tab (replacing the ?film entry, so Back returns to the page).
 */
function Fallback({ open }: ViewerProps) {
  useEffect(() => {
    const f = open.items[open.at];
    if (f) window.location.replace(f.src);
  }, [open]);
  return null;
}

type ViewerProps = Parameters<(typeof import("./FilmViewer"))["FilmViewer"]>[0];
const FilmViewer = lazy<ComponentType<ViewerProps>>(() =>
  load().then(
    (m) => ({ default: m.FilmViewer }),
    () => ({ default: Fallback }),
  ),
);

/** The viewer's one <video>, made inside the first click and kept (an unlocked element stays unlocked) */
let stage: HTMLVideoElement | null = null;
function stageVideo(): HTMLVideoElement {
  if (stage) return stage;
  const v = document.createElement("video");
  v.playsInline = true;
  v.setAttribute("playsinline", "");
  v.controls = true;
  v.preload = "auto";
  v.setAttribute("controlslist", "nodownload");
  stage = v;
  return v;
}

/** Point the video at a film (this screen's cut); inside a gesture, start and pause it at once (the unlock) */
function prime(v: HTMLVideoElement, f: FilmItem, gesture: boolean) {
  const c = filmCut(f);
  if (c.poster) v.poster = c.poster;
  else v.removeAttribute("poster");
  if (v.getAttribute("src") !== c.src) v.src = c.src;
  if (!gesture) return;
  v.muted = false;
  v.play()?.catch(() => {
    /* paused right below (AbortError) or refused: the viewer offers its big Play */
  });
  v.pause();
}

/** Closed before the viewer was up: the video stops loading the film (the viewer's own cleanup does this once it is up) */
function release() {
  const v = stage;
  if (!v || v.isConnected) return;
  v.pause();
  if (v.hasAttribute("src")) {
    v.removeAttribute("src");
    v.load();
  }
}

/** The films a link carries: one, or a list in step with its pieces (null: not a film) */
function filmsOf(el: Element): (FilmItem | null)[] {
  try {
    const v: unknown = JSON.parse(el.getAttribute("data-film-open") || "null");
    return (Array.isArray(v) ? v : v ? [v] : []) as (FilmItem | null)[];
  } catch {
    return [];
  }
}

/**
 * The film a link opens: its only film, or of a list the piece on show
 * (data-film-at on the link, the showreel's tab; else the relay cell's,
 * data-relay-at), and nothing when that piece is not a film
 */
function filmOn(el: Element, list: (FilmItem | null)[]): FilmItem | undefined {
  if (list.length < 2) return list[0] ?? undefined;
  const at =
    Number(el.getAttribute("data-film-at") ?? el.querySelector("[data-relay-at]")?.getAttribute("data-relay-at")) || 0;
  return list[at] ?? undefined;
}

/** A list link follows the piece on show: that film's file and name, or no link at all */
function syncList(a: HTMLElement) {
  const list = filmsOf(a);
  if (list.length < 2) return;
  const f = filmOn(a, list);
  if (f) {
    a.setAttribute("href", f.src);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
    a.setAttribute("aria-label", watchName(f));
  } else {
    for (const k of ["href", "target", "rel", "aria-label"]) a.removeAttribute(k);
  }
}

/** Filtered out (the /ai-videos filter's hidden); a tab panel's hidden="until-found" still counts as on the page */
const filteredOut = (el: Element) => el.closest('[hidden]:not([hidden="until-found"])') !== null;

/** A pointer-only frame link (aria-hidden: FilmWatch's whole frame, the showreel's) hands over to its labelled twin */
function labelled(el: HTMLElement): HTMLElement {
  if (el.getAttribute("aria-hidden") !== "true") return el;
  const same = (k: string) => (a: Element) => a.getAttribute(k) === el.getAttribute(k);
  return (
    Array.from(document.querySelectorAll<HTMLElement>("a[data-film-open]:not([aria-hidden])")).find(
      (a) => same("data-film-open")(a) && same("data-film-set")(a) && same("data-film-at")(a),
    ) ?? el
  );
}

/** Every film of `opener`'s set in page order (once each), and where `id` sits in it */
function gather(opener: HTMLElement, id: string): { items: FilmItem[]; at: number; set: string } {
  const set = opener.getAttribute("data-film-set") ?? "";
  const els = set
    ? Array.from(document.querySelectorAll<HTMLElement>(`[data-film-open][data-film-set="${CSS.escape(set)}"]`))
    : [opener];
  const items: FilmItem[] = [];
  const seen = new Set<string>();
  for (const el of els) {
    if (el !== opener && filteredOut(el)) continue;
    for (const f of filmsOf(el)) {
      if (!f || seen.has(f.id)) continue;
      seen.add(f.id);
      items.push(f);
    }
  }
  return { items, at: Math.max(0, items.findIndex((f) => f.id === id)), set };
}

/** The link on this page that carries film `id`: a labelled one on show first, then one folded away */
function findOpener(id: string): HTMLElement | undefined {
  let best: HTMLElement | undefined;
  let rank = 9;
  for (const el of Array.from(document.querySelectorAll<HTMLElement>("[data-film-open]"))) {
    if (!filmsOf(el).some((f) => f?.id === id)) continue;
    const r = (filteredOut(el) ? 2 : 0) + (el.getAttribute("aria-hidden") === "true" ? 1 : 0);
    if (r < rank) {
      best = el;
      rank = r;
    }
  }
  return best && labelled(best);
}

/**
 * Bring a folded-away link back the way find-in-page would: a folded tab
 * panel (hidden="until-found") switches to its tab (Segmented listens for
 * beforematch), a closed fold around it opens, and so does the closed fold
 * just before it in its list (the /ai-videos phone list). Returns the
 * fold's summary, to focus if the link is still not on the page.
 */
function unfold(el: HTMLElement): HTMLElement | null {
  if (el.getClientRects().length) return null;
  const panel = el.closest<HTMLElement>('[hidden="until-found"]');
  if (panel) {
    panel.dispatchEvent(new Event("beforematch"));
    return null;
  }
  const inside = el.closest("details");
  if (inside && !inside.open) inside.open = true;
  if (el.getClientRects().length) return null;
  let box: Element = el;
  while (box.parentElement && !box.parentElement.getClientRects().length) box = box.parentElement;
  for (let s = box.previousElementSibling; s; s = s.previousElementSibling) {
    if (!(s instanceof HTMLDetailsElement)) continue;
    if (!s.open) s.open = true;
    return s.querySelector<HTMLElement>(":scope > summary");
  }
  return null;
}

const urlWith = (id: string | null) => {
  const u = new URL(window.location.href);
  if (id) u.searchParams.set("film", id);
  else u.searchParams.delete("film");
  return u.pathname + u.search + u.hash;
};

/** Our history entry: Next's own state (so its router sees a plain traversal) plus the film */
const entry = (id: string | null) => {
  const s = { ...(window.history.state ?? {}) } as Record<string, unknown>;
  if (id) s.film = id;
  else delete s.film;
  return s;
};

function announce(f: FilmItem, set: string, how: ShowHow) {
  window.dispatchEvent(new CustomEvent("ml:film", { detail: { id: f.id, set, how } }));
}

/** The opener says an opening is on its way, until the viewer is up (FilmViewer clears it) or it is dropped */
function busy(el: HTMLElement | null, on: boolean) {
  if (!el) return;
  if (on) el.setAttribute("aria-busy", "true");
  else el.removeAttribute("aria-busy");
}

export function FilmViewerHost() {
  const [open, setOpen] = useState<Opened | null>(null);
  const live = useRef<Opened | null>(null);
  live.current = open;
  /** our ?film entry is on the history stack */
  const pushed = useRef(false);
  /** the next popstate is our own step back */
  const quiet = useRef(false);
  const count = useRef(0);
  /** where focus goes after a close, and whether the page has to be brought to it (a shared link) */
  const back = useRef<{ el: HTMLElement; cold: boolean } | null>(null);
  const pathname = usePathname();

  const show = useCallback((opener: HTMLElement, id: string, gesture: boolean, push: boolean, keyboard = false) => {
    const found = gather(opener, id);
    const film = found.items[found.at];
    if (!film) return false;
    prime(stageVideo(), film, gesture);
    void load();
    if (push) {
      window.history.pushState(entry(film.id), "", urlWith(film.id));
      pushed.current = true;
    }
    busy(opener, true);
    setOpen({ ...found, opener, gesture, keyboard, path: window.location.pathname, n: ++count.current });
    announce(film, found.set, gesture ? "click" : "link");
    return true;
  }, []);

  /** After a close, once the dialog has gone and the history has settled: focus back on the link (its fold opened) */
  const restore = useCallback(() => {
    const b = back.current;
    back.current = null;
    if (!b?.el.isConnected) return;
    const fallback = unfold(b.el);
    // two frames: the dialog is gone, a tab panel has switched, and the browser's scroll restoration
    // (a traversal back to the clean entry) has already landed
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (!b.el.isConnected) return;
        const target = b.el.getClientRects().length ? b.el : fallback;
        if (!target) return;
        target.focus({ preventScroll: true });
        if (b.cold) target.scrollIntoView({ block: "center" });
      }),
    );
  }, []);

  /** The viewer goes (or never came): stop the film if it never showed, and remember where focus goes */
  const drop = useCallback((cur: Opened) => {
    busy(cur.opener, false);
    release();
    if (cur.opener) back.current = { el: cur.opener, cold: !cur.gesture };
    setOpen(null);
  }, []);

  useEffect(() => {
    const target = (e: Event) => (e.target instanceof Element ? e.target.closest<HTMLElement>("[data-film-open]") : null);
    // fetch the viewer's code on the press itself: it is usually in by the click
    const onDown = (e: Event) => {
      if (target(e)) void load();
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "Enter" || e.key === " ") && target(e)) void load();
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = target(e);
      if (!el) return;
      const list = filmsOf(el);
      const film = filmOn(el, list);
      if (!film) {
        // a list on a piece that is not a film: nothing opens (it has no href; this is the backstop)
        if (list.length > 1) e.preventDefault();
        return;
      }
      e.preventDefault();
      // an opening is already on its way (its chunk is still loading): one press, one viewer
      if (live.current) return;
      show(labelled(el), film.id, true, true, e.detail === 0);
    };
    // Back closes the viewer; Forward onto a film entry opens it again
    const onPop = (e: PopStateEvent) => {
      if (quiet.current) {
        quiet.current = false;
        restore();
        return;
      }
      const id = (e.state as { film?: unknown } | null)?.film;
      const cur = live.current;
      if (cur) {
        if (id !== cur.items[cur.at]?.id) {
          pushed.current = false;
          drop(cur);
          restore();
        }
      } else if (typeof id === "string") {
        const el = findOpener(id);
        if (el && show(el, id, false, false)) pushed.current = true;
      }
    };
    document.addEventListener("pointerdown", onDown, { capture: true, passive: true });
    document.addEventListener("keydown", onKey, { capture: true });
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);

    // a relay cell's film link follows the piece on show (data-relay-at, set by the relay runtime)
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        const a = (r.target as Element).closest<HTMLElement>("[data-film-open]");
        if (a) syncList(a);
      }
    });
    mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["data-relay-at"] });

    // a shared link: ?film=<id> opens that film over its page, with the clean page under it in the history
    const id = linked ? null : new URLSearchParams(window.location.search).get("film");
    linked = true;
    const el = id ? findOpener(id) : undefined;
    if (id && el) {
      if ((window.history.state as { film?: unknown } | null)?.film === id) {
        // a reload of our own ?film entry: the clean page is already under it
        if (show(el, id, false, false)) pushed.current = true;
      } else {
        window.history.replaceState(entry(null), "", urlWith(null));
        show(el, id, false, true);
      }
    }

    return () => {
      document.removeEventListener("pointerdown", onDown, { capture: true });
      document.removeEventListener("keydown", onKey, { capture: true });
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
      mo.disconnect();
    };
  }, [show, drop, restore]);

  // a page change while an opening was still on its way (a menu link pressed during the wait): drop it there
  useEffect(() => {
    const cur = live.current;
    if (cur && cur.path !== pathname) {
      pushed.current = false;
      drop(cur);
      back.current = null;
    }
  }, [pathname, drop]);

  /** The next or previous film: the URL follows (replaced, not pushed) */
  const onMove = useCallback((at: number, how: ShowHow) => {
    const cur = live.current;
    const film = cur?.items[at];
    if (!cur || !film) return;
    if (pushed.current) window.history.replaceState(entry(film.id), "", urlWith(film.id));
    setOpen({ ...cur, at });
    announce(film, cur.set, how);
  }, []);

  /** Closed from inside (close, Esc, backdrop, swipe down): step back over our entry, then focus goes back */
  const onClose = useCallback(() => {
    const cur = live.current;
    if (!cur) return;
    const stepBack = pushed.current && Boolean((window.history.state as { film?: unknown } | null)?.film);
    pushed.current = false;
    drop(cur);
    if (stepBack) {
      // focus goes back once this traversal has landed (onPop)
      quiet.current = true;
      window.history.back();
    } else {
      restore();
    }
  }, [drop, restore]);

  if (!open) return null;
  return (
    <Suspense fallback={null}>
      <FilmViewer key={open.n} open={open} video={stageVideo()} onMove={onMove} onClose={onClose} />
    </Suspense>
  );
}
