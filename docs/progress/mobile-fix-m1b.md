# fix-m1b — mobile QA gate fixes (2026-09-29)

1. src/components/ui/Marquee.tsx — pause button `size-8` → `size-11`, `pointer-coarse:opacity-100`.
   /about touch: 44×44, opacity 1 at 360/390/430; overflow 0; tap toggles to "Play scrolling".
2. src/components/layout/WhatsAppPill.tsx — `article` = `/^\/blog\/(?!page\/|category\/)[^/]+$/`.
   390, header hidden: /blog/category/performance-marketing pill shown; /blog/page/2 pill shown; /blog/click-to-whatsapp-ads-guide pill hidden (as intended).
3. src/components/layout/header.module.css — blur only in `@media (hover: hover) and (pointer: fine)`;
   `@media (hover: none), (pointer: coarse), (pointer: none)` → scrolled plate `rgb(4 6 14 / 0.97)`, placed before [data-open] so the open colour wins.
   390 touch scrolled: backdrop-filter none, bg rgba(4,6,14,.97); sheet open: rgb(7,10,19), none. 1440 mouse: blur(8px), rgba(4,6,14,.86) (unchanged).
4. src/components/layout/Footer.tsx — row class gains `md:pointer-coarse:min-h-11`.
   Footer group links: 768 touch 37/37 ≥ 44 (min 44); 768 mouse and 1440 mouse unchanged (32 px); 390 touch min 44; overflow 0 everywhere.
tsc: no errors in these files (only stale .next/types entries for removed routes blog/cover-lab and dev/industry-art).
