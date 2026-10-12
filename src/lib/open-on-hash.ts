/**
 * Open the fold-out a page's address points to. A <Disclosure> row that is
 * closed on phones (openFrom) would otherwise land a shared link such as
 * marketlube.in/industries/education#schools on a bare heading. Used by the
 * hub's buyer rows (BuyerSections, push 23 round 1; MOBILE-DESIGN-PLAN §5.2)
 * and by a case study's chapters (CaseChapters, the Xale platform release,
 * 12 Oct 2026: /case-studies/xale#built-on-xale opens that chapter's
 * "Read more").
 *
 * `scope` is the id of the section whose rows may open. The address opens a
 * row when its id is the row's own (an element holding the <details> as a
 * direct child, such as an <article>), the <details> itself or anything
 * inside one; the section's own id opens nothing. Only when none of those
 * finds a fold, the first <details> inside the element opens: a chapter
 * whose "Read more" sits a column deeper than its id (the id stays on the
 * whole chapter, where the jump links land). So an address that opened a
 * row before this last step opens the same row now. A row already shown (from
 * the openFrom width up, where the global CSS keeps it open and its summary
 * takes no clicks) is left as it is, so its body never replays its entrance.
 *
 * Two copies of one rule: openHashTarget for the client leaf (OpenOnHash)
 * and openOnHashScript, the same steps as an inline script for the first
 * load, run as the HTML is parsed so the row is open before the first paint
 * (no layout shift for the rows below it).
 */

/** Open the row `hash` points to inside the section `scope`, if it's closed and folded; true when it opened one */
export function openHashTarget(scope: string, hash: string): boolean {
  if (hash.length < 2) return false;
  let id: string;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return false;
  }
  const s = document.getElementById(scope);
  const e = document.getElementById(id);
  if (!s || !e || e === s || !s.contains(e)) return false;
  const d =
    e instanceof HTMLDetailsElement
      ? e
      : (e.querySelector(":scope > details") ?? e.closest("details") ?? e.querySelector("details"));
  if (!(d instanceof HTMLDetailsElement) || d.open) return false;
  const summary = d.querySelector(":scope > summary");
  if (summary && getComputedStyle(summary).pointerEvents === "none") return false;
  d.open = true;
  return true;
}

/** openHashTarget(scope, location.hash) as an inline script (render it right after the section) */
export function openOnHashScript(scope: string) {
  return `(function(){try{var h=location.hash;if(h.length<2)return;var s=document.getElementById(${JSON.stringify(scope)}),e=document.getElementById(decodeURIComponent(h.slice(1)));if(!s||!e||e===s||!s.contains(e))return;var d=e.tagName==="DETAILS"?e:e.querySelector(":scope>details")||e.closest("details")||e.querySelector("details");if(!d||d.open)return;var m=d.querySelector(":scope>summary");if(m&&getComputedStyle(m).pointerEvents==="none")return;d.open=true}catch(x){}})()`;
}
