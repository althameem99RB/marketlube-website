# final-c-platform progress
- 20:38 started; read fix list + audits
- 20:42 plan: 1 contact API/UI fallback · 2 dev guard layout · 3 OG fallback in buildMetadata · 4 brand icons script · 5 prebuild variants + /_img loader + fallback rewrite · 6 cache headers · 7 zod/mini + lazy form · 8 cssChunking A/B · 20 contact office/labels
- 20:44 item1: api/contact → 503 {code:unavailable} without RESEND_API_KEY (console.warn trace, no PII); CONTACT_FROM_EMAIL/CONTACT_TO_EMAIL env; CONTACT_DEV_ECHO=1 local-only. ContactForm: error alert offers pre-filled WhatsApp + mailto brief. item7: lead.ts → zod/mini; ContactFormLazy (next/dynamic) wrapper. item20: office block → 'Meet in person' (no address/clocks repeat), labels /70.
- 20:48 item2: src/app/dev/layout.tsx notFound() when NODE_ENV=production. item3: DEFAULT_OG_IMAGE in buildMetadata (dev: /services,/contact,/dubai now og+twitter; case studies keep their own). item4: scripts/gen-brand-icons.mjs → icon.svg (flat, no glow), favicon.ico 16/32/48, apple-icon 180, public/icon-192/512/maskable-512, public/logo.png 600² (9 KB); manifest lists them.
- 20:53 resumed (run 3): items 1,2,3,4,7,20 already in tree; now 5 variants, 6 headers, 8 cssChunking, then prod-build verification
- 20:58 item5: scripts/gen-image-variants.mjs (prebuild; public/<dir>/** → public/_img/<w>/…, w 320–2048 below original, same format, only if lighter; self-.gitignore; never fails build) + loader maps local src → /_img/<w>/ in prod + afterFiles rewrite /_img/:w/:path+ → original. sharp comes from next's optionalDependency (explicit devDep made npm re-flag @img/* as dev-only in the lock → reverted). item6: headers() MEDIA_CACHE (7d + SWR 30d, not immutable: unhashed paths) for case-studies|work|clients|ai-videos|_img files by extension; root icons/logo/noise 1d.

## Contact form env vars (set in Vercel → Project → Settings → Environment Variables, Production)
| Var | Required | What |
|---|---|---|
| `RESEND_API_KEY` | **yes** | Resend API key. Without it `POST /api/contact` answers **503 `{ok:false, code:"unavailable"}`** and the form shows a friendly error with a pre-filled WhatsApp link + a pre-filled email (nothing typed is lost). A visitor never sees "sent" for a lead nobody received. A `console.warn` (kept by removeConsole) marks each miss in the Vercel logs, without lead data. |
| `CONTACT_TO_EMAIL` | no | Inbox that receives leads. Default: `site.email` (src/content/site.ts). |
| `CONTACT_FROM_EMAIL` | yes for real delivery | Sender on a domain verified in Resend, e.g. `Marketlube Website <leads@marketlube.in>`. Default is Resend's test sender `onboarding@resend.dev`, which only delivers to the Resend account owner's own address. |
| `CONTACT_DEV_ECHO` | no | `1` = local testing only: logs the lead and answers ok without a key. Ignored in production builds. |
Kept: honeypot (`website` field → silent ok), 5/hour/IP in-memory rate limit, server-side re-validation with the shared zod/mini schema.
Resend errors → 502 with the same fallback; unhandled → 500 with the same fallback.

- 21:10 resumed (run 4): checking tree state of items 1-7,20; remaining 8 + prod-build verification
- 21:12 run4: SocialIcon import in contact page/form → ui/SocialIcon; fresh prod builds plat-a (default css) + plat-b (cssChunking strict) launched
- 21:17 prod build A verified: /dev/wall+/dev/mockart 404; logo/favicon/icons/manifest 200; media cache headers OK; /api/contact 503 unavailable w/o key, honeypot 200, invalid 400; og+twitter 104/104, 37 image URLs all resolve. item8: cssChunking strict = byte-identical CSS (webpack-only option, Turbopack ignores) → not kept. Variants 600 files / 15.2 MB / 12 s.
- 21:22 item7 verified on prod A: form+RHF+zod/mini = one chunk 25.7 KB gz (was 78 KB gz), referenced only by /contact.html; Chrome run on / /services /work /about /blog /case-studies/xale (scroll + header CTA hover + 3.5 s idle) loads none of it; /contact loads it. item1 UI verified: keyless prod → 503 → alert + pre-filled 'WhatsApp the brief' / 'Email the brief', fields kept, no success state (1440+390 shots in scratchpad plat4/).
- 21:3x item5 measured on prod A (Chrome, full scroll, local images only, originals = same paths un-resized): 1440 home 1196→395 KB (−67%), /case-studies 578→155 (−73%), reelsbuddy 1202→387 (−68%), xale 632→393 (−38%), clarix 525→292 (−44%); 390@3x home 302→103 (−66%), reelsbuddy 1202→664 (−45%), xale −23%, clarix −29%. All 42 /_img URLs on reelsbuddy 200. Deploy: public images 14.0 MB + videos 26.5 MB + variants 15.2 MB (600 files) ≈ 55 MB; prebuild 11–12 s.

## Final status (run 4)
| # | Status | Proof |
|---|---|---|
| 1 contact no fake success | fixed | keyless prod build: POST → 503 `unavailable`; UI alert + pre-filled WhatsApp/email, fields kept; honeypot 200, invalid 400 |
| 2 /dev/* | fixed | prod build: /dev/wall 404, /dev/mockart 404 (layout notFound in production) |
| 3 og/twitter image | fixed | 104/104 sitemap URLs carry og:image + twitter:image; 37 distinct image URLs all resolve as image/* (67 pages on /opengraph-image) |
| 4 logo/favicon/icons | fixed | /logo.png, /favicon.ico, /icon-192/512, maskable, apple-icon, manifest all 200; JSON-LD logo → /logo.png |
| 5 image variants | fixed | see numbers above |
| 6 cache headers | fixed | media + /_img: max-age=604800, swr 30d; root icons/logo 1d; not immutable (unhashed paths) |
| 7 /contact chunk | fixed | 25.7 KB gz, /contact only (was 78 KB gz prefetched everywhere) |
| 8 cssChunking strict | not kept | builds, but CSS byte-identical: option is webpack-only, Turbopack ignores it. CSS-modules chunk (115 KB raw, 581 mock-module rules) still on /, /work, /case-studies, /blog… → pages-b (Art.tsx lazy MockArt) |
| 20 contact | fixed | office block → "Meet in person" (no address block/clocks repeat); Optional/Pick as many = #0b0d12/70 on #f1ece2 ≈ 6.8:1 |
Patch for others: src/components/blog/ShareLinks.tsx (client) imports SocialIcon from "@/components/ui/Icon" → import from "@/components/ui/SocialIcon".
