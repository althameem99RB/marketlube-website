/**
 * Broken-picture guard (founder, 18 Nov 2026: "some times, some pages, some images are not
 * showing"). An inline script in the root <head>, so it is listening before the first <img>
 * starts loading.
 *
 * A picture of ours that fails (a dropped connection, a CDN hiccup during a deploy, or a bad
 * response the browser kept in its cache) is asked for once more under a fresh URL (?r=1,
 * so neither the browser cache nor the CDN can hand back the bad copy). If that fails too
 * it gets data-broken, and globals.css hides it, so the tile shows its own flat colour
 * instead of the browser's broken-image icon. Only our own files: an image from another
 * host is left to that host.
 *
 * `error` events on <img> do not bubble, so the listener runs in the capture phase. Data and
 * blob sources are never retried (they cannot change on a second try).
 */
export const IMG_GUARD_SCRIPT = `(function(){var H=location.host;function own(u){try{var x=new URL(u,location.href);return x.host===H&&/^https?:$/.test(x.protocol)}catch(e){return false}}function fresh(u){return u+(u.indexOf("?")<0?"?":"&")+"r=1"}addEventListener("error",function(e){var i=e.target;if(!i||i.tagName!=="IMG")return;var s=i.currentSrc||i.getAttribute("src")||"";if(!s||!own(s))return;if(i.hasAttribute("data-retry")){i.setAttribute("data-broken","");return}i.setAttribute("data-retry","");var set=i.getAttribute("srcset");if(set)i.setAttribute("srcset",set.split(",").map(function(c){var p=c.trim().split(/\\s+/);p[0]=fresh(p[0]);return p.join(" ")}).join(", "));var src=i.getAttribute("src");if(src)i.setAttribute("src",fresh(src))},true)})()`;
