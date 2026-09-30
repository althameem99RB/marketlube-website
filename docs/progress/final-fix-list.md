# Final fix list: compiled from the three final audits (29 Sep, 18:00)

Sources: `final-design-audit.md`, `final-perf-audit.md` (+ `final-perf-before.md`), `final-sweep.md`, `scroll-glitch.md`. The audits finished their investigations; their workflow agents stalled on long silent commands, so this list is the durable hand-off.

## Launch blockers
1. **Contact form drops leads silently in production.** Without `RESEND_API_KEY`, `/api/contact` returns `{ok:true}` and sends nothing (the log is stripped by removeConsole). Fix: when there's no key, return a clear error (or a fallback such as a mailto/WhatsApp prompt) so a visitor never sees fake success, and document the env vars. The sender is Resend's test address `onboarding@resend.dev`, so it needs a verified domain sender. → **Founder: provide the Resend key + recipient** (checklist G4).
2. **`/dev/wall` is public in production** (200 on the review link); `/dev/mockart` ships too. Fix: remove the `/dev/*` routes from production (guard or delete) and confirm they return 404.
3. **46 of 104 pages have no og:image or twitter:image.** `buildMetadata()` in `src/lib/seo.ts` sets `openGraph` without `images`, which overrides the root `opengraph-image`. Fix: fall back to the root OG image, or pass per-page images.
4. **Organization JSON-LD logo `https://marketlube.in/logo.png` returns 404.** Add `public/logo.png` (one-line logo) or point to an existing asset. **`/favicon.ico` returns 404** and the manifest has no 192/512 PNG icons: add them.

## Performance (from the Lighthouse BEFORE table: desktop 89–100, mobile 64–90, mobile LCP 3.5–6.2 s, CLS 0)
5. **Local `/public` images are never resized:** the custom loader appends `?w=`, but nothing serves variants. Fix: generate width variants at build time (sharp) and map them in `src/lib/image-loader.ts`, or serve `/public` images through a resizing path. Biggest waste: reelsbuddy 649 KB, xale 503, case-studies 482, clarix 363.
6. **`/public` served with `max-age=0`.** Add long-cache `headers()` in `next.config.ts` for `/case-studies/**`, `/ai-videos/**`, `/work/**`, `/clients/**` and fonts, with immutable caching for hashed or versioned assets.
7. **The `/contact` chunk (react-hook-form + full zod, 78 KB gz) is prefetched on every page.** Fix: zod/mini in the lead schema and ContactForm through `next/dynamic` (or disable prefetch on the /contact links).
8. **One merged CSS chunk (114 KB raw, render-blocking on 19/22 routes).** Fix: try `experimental.cssChunking: "strict"`, and have `Art.tsx` import MockArt lazily so mock CSS stays off pages that don't need it.
9. **Mobile LCP / TBT come from hero entrance animations and motion setup at load.** Fix: paint LCP text without waiting for the entrance on phones, defer the motion setup until after first paint (idle), and lower the home's 60 low-priority images that load before any scroll on phones.
10. **Shared bundle carries registries on every page.** Move `SocialIcon` into its own file (currently pulls all ~60 icons in), and pass slim media props instead of importing `content/media.ts` in client components.
11. **Pinned scenes (Showreel, WorkRail) log layout-shift entries around 1.0 at pin start and end.** Try `pinType: "transform"` or a reserved pin-spacer height, and re-measure CLS.

## Design consistency (v3)
12. **Two left content edges** at ≥1400 px: `container-x` (x=80) vs `container-wide` (x=40). Unify: pick one site edge for text columns (keep full-bleed media wide).
13. **Buttons:** the primary Button is still a blue gradient + glow (v2 relic), next to the lime header CTA and the ink CTA-band pill, and the glass variant has backdrop-blur. Unify to the v3 pill system (lime/ink/white), with no glow and no glass.
14. **Unfinished-looking copy:** home ProofStory "Proof screenshots coming." / "Proof coming." ×3, and the DiYES "Films coming / Coming soon" block plus a half-empty "What's next". Reword to confident, honest copy ("Reported by our team", with no promise lines) and fill or reflow the layout.
15. **"N projects" badges** on the industries hub and home industries tiles (v3 tell): remove, or fold into the caption text. White overlay text on the light Construction photo needs a scrim or dark text.
16. **Home stats:** the "Brands partnered" label is clipped by the tile bottom (the "23" is oversized by em sizing), and ₹12Cr+ is misaligned. On the OwnNumbers (Dubai/Kerala) pages there are grey arc artefacts and ₹12Cr+ sits ~35 px high.
17. **`/services/ai-video-production` shows branding imagery:** `looks.ts` has no entries for ai-video-production, portal-development or it-support, and the eyebrow is wrong. Add proper looks: the AI films for AI video, ReelsBuddy ERP / Zajel concept screens for portals, and a calm IT-support treatment.
18. **AI video meta rows wrap with dangling " · "** ("Watch the full / film"). Fix the separators and the wrapping.
19. **Naming consistency:** "Zajel" (ai-videos.ts:110) → "ZAJEL"; "Reelsbuddy Studios" vs "ReelsBuddy" (keep the legal/studio name only where quoting); "Jain University" vs "JAIN (Deemed-to-be University)". Use one form per context.
20. **Small layout issues:**
    - /work filter bar clips "Sc…" at 1440.
    - /work hero has no breadcrumbs.
    - The case-studies hub leaves ZAJEL alone on a half-empty last row.
    - Clarix CTA headline has a widow ("search?").
    - Mixed image radii (0/4/6/8/10): pick 2.
    - H1 full stops are inconsistent ("Work" vs "Services.").
    - The contact page duplicates the office block with the footer.
    - "Optional"/"Pick as many" labels are 3.0:1 on cream (need ≥ 4.5).
21. **Clarix case study must link to its brand study** `/case-studies/branding/clarix-education`: add `related` to CaseStudy and render it in CaseCredits.
22. **SEO lengths:** the tasheel title is 71 characters (≤ 60 including the suffix); descriptions for diyes (139), ynad-mount-resort (166) and tbj (162) need to be 140–160.

## Scroll glitch (C5)
23. Fix agents applied the patches at ~14:45 (checkpoint 5cffd66):
    - Lenis updateClassName only flips lenis/stopped/locked.
    - `--chrome-top` is scoped to its consumers.
    - Wall lens is held during scroll-away; the pan wrapper no longer restyles 58 anchors per frame.
    - Marquee skew sits on its own node.
    - Manifesto is batched.
    - OffscreenPause is in place.
    **Still needed:** re-measure on a fresh production build (glitchprof desktop + mobile 4x) and compare with the `scroll-glitch.md` baseline. Also re-check the phone LoAFs in Lenis `onNativeScroll` (y≈5379, 7822).

## Founder items surfaced (not code)
- Resend key + recipient email, and a verified sender domain.
- The testimonial on the home industries section is a placeholder attributed to "Sales Director — Residential developer, Kochi". Keep it, replace it with a real one, or remove it.
