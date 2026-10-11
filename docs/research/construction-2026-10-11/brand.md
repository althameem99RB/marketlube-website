# Lintora: the brand (construction ERP, 11 Oct 2026)

The construction ERP's name, logo, type, colour, shapes and motion. Written by the build session on branch `claude/construction-erp`, from `name.md` (the name), the construction kit's own palette (`src/components/proposals/construction/kit.module.css`, set before the name) and Tailora's `docs/research/pets-2026-10-11/brand.md` as the model. Code: `src/components/proposals/construction/` (`logo-art.ts`, `logo.tsx`, `brand.ts`, `kit.module.css`). Scripts: `brand-logo/` in this folder (`wordmark.py`, `write-logos.mts`, `contrast.mjs`).

## 0. Decisions on one screen

| What | Decision |
|---|---|
| Name | **Lintora** (lin-TOR-uh), from *lintel*. Provisional: picked in `name.md`, not yet cleared by a web, app store or register search (section 1). Fallback: **Corbely** |
| Tagline | Every site, every rupee, every day. |
| Descriptor | Construction ERP for contractors and builders |
| Sub-names | Ask Lintora (the AI chat) · Automations (its own route) · Client portal (the client's phone view: progress, live view, money) · Site cameras |
| Logo | The lintel: a night app tile, an amber beam resting on two white posts (the beam over an opening), beside "lintora" in Poppins SemiBold, outlined |
| Font | Poppins, through the site's existing `next/font` setup (no new font file loads); tabular figures |
| Palette | Ink #15181E on paper #F6F5F2 and white cards; blueprint #2457D6 for action (white text); amber #FFB81C as the one accent (ink text only, never white); night #0E1726 for the rail. Measured in section 4 |
| Never | Neon, glass blur, glows, gradients, AI-looking art, stock photos, real site footage, emoji, photos of real people |

## 1. The name

**Lintora: picked, provisional.** `name.md` screened 19 names (11 Oct 2026) for sound in English, Malayalam, Hindi and Arabic, for meaning, and against the 60 or so construction and ERP products the other researchers found. No web search could run for that file (the run's search budget was used up), so **the name is not cleared**.

| Test | Lintora |
|---|---|
| A hint of building | *Lintel*, the beam over every door and window. "Lintel level" is a stage builders in India talk about (to verify, `name.md` §4) |
| The family | Odanta, Tailora, Lintora: three invented names, three beats, open vowels. It rhymes with Tailora |
| Easy to say | No P, V or CH; no two consonants at the start; every beat open or ending in "n" |
| Clash in our trade | None of the products in `name.md` §2 shares its root (Build-, Site-, Struct-, Brick- and Binaa are taken) |
| Risks to test | English *lint* (fluff); whether Hindi ears hear *toda* ("broke") in *-tora*; Lentor, a place in Singapore (not software) |
| Page fit | "Lintora: Construction ERP for Contractors and Builders", 54 characters (limit 60) |

**The story (one line, for the page):** Lintora comes from lintel, the beam over a door that quietly carries the weight above it. Lintora does that for your company: it carries the work, the team and the money, so nothing falls through.

**Corbely: the fallback** (KOR-buh-lee), from *corbel*, the bracket that juts out of a wall and carries a load. Second because few buyers know the word, and its *-ly* ending sits outside the family (`name.md` §5).

**Before any paid launch** (`name.md` §6): web and app store searches for both names; IP India (classes 9 and 42, a look at 35 and 37), WIPO's Global Brand Database and the six Gulf registers; native speakers of Malayalam, Hindi and Arabic; a lawyer's clearance. The Malayalam, Hindi and Arabic spellings in `name.md` are printed nowhere until a native speaker checks them. **Never print a web address for the product**: it lives on marketlube.in only. Founder decision N1 (`name.md` §7).

**Use.** "Lintora" with a capital L in text; the wordmark is lowercase. Never LINTORA in running text. Possessive: Lintora's.

## 2. Logo: the lintel

Files: `public/proposals/construction-erp-software/mark.svg`, `logo.svg` (ink wordmark), `lockup-on-dark.svg` (white wordmark, a hairline edge on the tile). Components: `LintoraMark`, `LintoraLockup` in `src/components/proposals/construction/logo.tsx`; the same art as strings in `logo-art.ts` for the share card and the hub. The kit's `ProductMark` (the rail, the phone header) draws `MARK` from `brand.ts`, which is the same art on a 32 grid.

### 2.1 Geometry

- The tile: 64 by 64, corner radius 16 (the same ratio as Tailora's tile), night #0E1726.
- The beam: amber #FFB81C, x 12 to 52, y 12 to 24 (40 by 12).
- The posts: white, x 16 to 24 and x 40 to 48, y 24 to 52 (8 by 28 each).
- The opening between them: 16 wide, 28 tall, the shape of a door. The beam reaches 4 units past each post, so it reads as resting on them, the way a lintel bears on the wall.
- The drawing fills a 40 by 40 square in the middle of the tile. Every edge sits on a multiple of 4, so at 16 px (a favicon) every edge lands on a whole pixel, and at 32 and 64 px too.
- On night grounds: a hairline ring #34435F, 1.5 units, inside the tile's edge (1.81:1 to night: a quiet edge, not text), so the tile still shows. The kit's `MARK` always carries it, because `ProductMark` sits on the night rail; in the phone's light header (26 design px) it shows only as a faint rim.
- The wordmark: "lintora", lowercase, Poppins SemiBold outlined from the site's own `src/components/layout/og/Poppins-SemiBold.ttf` (1,000 units to the em, tracking -15), baseline level with the tile's lower part. The tile is 980 units tall from y -830; the word's ink starts 260 units after the tile (x 1240) and ends at x 4338. Lockup box `0 -830 4340 980`, ratio 4.43.

### 2.2 Use

| Ground | Lockup |
|---|---|
| Paper, white, amber (the cover card, the share card, the hub tile) | Colour tile, ink wordmark (`tone="light"`, `logo.svg`) |
| Night (the product bar, the rail, the tour's end card) | Colour tile with the #34435F hairline, white wordmark (`tone="dark"`, `lockup-on-dark.svg`) |
| Blueprint | Not a ground for the colour tile (night on blueprint is 2.92:1). Use one colour, white |
| One colour | The beam, the posts and the word in ink or white, without the tile (`mono`) |

Clear space: a quarter of the tile on every side. Minimum: a 16 px mark, a 96 px wide lockup. Never: the colour beam and posts without their tile (amber on paper is 1.59:1), outlines, gradients, glows, shadows, rotation, or the beam in another colour.

### 2.3 Motion

The tour's title card: the tile scales in from 0.94 (200 ms), the two posts rise from the base, the beam drops onto them and settles (about 240 ms), then the wordmark fades in. Once; nothing under reduced motion.

### 2.4 If the name changes (N1)

`docs/research/construction-2026-10-11/brand-logo/wordmark.py` outlines any word from the site's Poppins file, with no network: `python3 docs/research/construction-2026-10-11/brand-logo/wordmark.py corbely -15 out.txt`. Paste the path into `WORDMARK` in `logo-art.ts`; set `WORD_X` (1240 minus the word's left ink, which the script prints), the width in `LOCKUP_VIEWBOX` and `LOCKUP_RATIO`; regenerate the three SVG files with `brand-logo/write-logos.mts`; then change `PRODUCT` in `brand.ts`, the "Lintora" labels in `logo-art.ts` and `logo.tsx`, the content file, the price rows' names and the tests. The beam on posts can stay for Corbely (it still reads as a load carried); only its story changes.

## 3. Type

Poppins, which the site already loads through `next/font/google` in `src/app/layout.tsx` (400, 500, 600, 700), so the kit adds no font file and no request. The kit reads the site's `--font-poppins` variable. `font-variant-numeric: tabular-nums` on every figure, time and axis tick.

Scale on the 1280-wide design canvas (the kit's README): page title 22/600, card title 14/600, body 13, secondary 11.5, labels 10.5 at the least, rail group labels 10 in capitals.

Numbers (`format.ts`): rupees with Indian grouping (₹1,24,500) and short forms in lakh and crore (34.5 L, 1.2 Cr); Gulf currencies with their own decimals; areas as "2,400 sq ft".

## 4. Colour

### 4.1 The palette, measured (WCAG 2 contrast, computed 11 Oct 2026 by `brand-logo/contrast.mjs`)

| Pair | Ratio | Use |
|---|---|---|
| Ink #15181E on paper #F6F5F2 | 16.31 | page text |
| Ink on card #FFFFFF | 17.78 | card text |
| Ink-2 #4B5260 on paper / card | 7.20 / 7.85 | secondary text |
| Ink-3 #5B6270 on paper / card | 5.62 / 6.13 | small labels |
| Line #E7E4DE on card / paper | 1.27 / 1.16 | hairlines only, never text |
| White on blueprint #2457D6 | 6.16 | primary buttons, the selected tab |
| Blueprint on card / paper | 6.16 / 5.65 | links, active states |
| Ink on blueprint | 2.89 | **never** |
| Ink on amber #FFB81C | 10.26 | amber buttons, the lit rail item, highlights |
| White on amber | 1.73 | **never** |
| Amber on paper / card | 1.59 / 1.73 | **never** as text or as a line on light grounds |
| White on night #0E1726 | 17.96 | the rail's name, dark tiles |
| Rail text #AEB8C8 on night | 8.97 | the rail's items |
| Rail muted #8D99AE on night | 6.24 | the rail's group labels |
| Amber on night | 10.37 | the beam, accents on dark tiles |

Every text pair in the kit passes AA (4.5:1 for body text).

**The mark's own pairs:** amber beam on night 10.37; white posts on night 17.96; hairline #34435F on night 1.81 (an edge, not text); night tile on paper 16.47, on white 17.96, on amber 10.37, on blueprint 2.92 (so never the colour tile on blueprint).

**Text on the six tints:**

| Tint | Ink | Ink-2 | Ink-3 |
|---|---|---|---|
| Amber #FFF3D6 | 16.12 | 7.12 | 5.56 |
| Blue #E6EEFC | 15.24 | 6.73 | 5.25 |
| Green #E3F4EA | 15.57 | 6.88 | 5.37 |
| Red #FDE8E6 | 15.12 | 6.68 | 5.21 |
| Slate #EEF0F3 | 15.57 | 6.88 | 5.37 |
| Orange #FFEADB | 15.27 | 6.75 | 5.27 |

### 4.2 Status chips (a rounded rectangle, a dot, a word)

| Tone | Means | Text on tint | Ratio | Dot |
|---|---|---|---|---|
| Amber | pending, due | #7A4B00 on #FFF3D6 | 6.72 | #C98A00 |
| Blue | in progress, info | #1B4FB8 on #E6EEFC | 6.30 | #2457D6 |
| Green | done, approved, on time | #17683B on #E3F4EA | 5.97 | #1A7A43 |
| Red | late, over budget, failed | #A32A20 on #FDE8E6 | 6.14 | #C9372C |
| Slate | draft, neutral | #4B5260 on #EEF0F3 | 6.88 | #8D99AE |
| Orange | on hold, partial | #9A4A00 on #FFEADB | 5.38 | #E07A1F |

### 4.3 Six chart colours (graphics need 3:1; each holds 4.5 on white and on paper, so white text on them passes too)

| # | Colour | On white | On paper | White text on it |
|---|---|---|---|---|
| 1 | Blueprint #2457D6 | 6.16 | 5.65 | 6.16 |
| 2 | Ochre #8C6200 | 5.44 | 4.99 | 5.44 |
| 3 | Green #1A7A43 | 5.37 | 4.93 | 5.37 |
| 4 | Red #C9372C | 5.16 | 4.74 | 5.16 |
| 5 | Violet #6B4FBB | 6.07 | 5.57 | 6.07 |
| 6 | Teal #0E7C86 | 4.95 | 4.54 | 4.95 |

Used in that order. Each series also prints its name in words (a legend or a label), so colour is never the only key. Gridlines #ECE9E3.

### 4.4 How much of each

Mostly white cards on the paper ground with ink text. Blueprint for action: primary buttons, links, the selected tab, the selected row's edge. Amber is the one accent, used sparingly: the lit rail item, the "Sample data" badge's diamond, a highlight on the headline number, the beam in the logo; always ink on it. Night for the rail, the product bar and dark tiles. Status colours only in chips, dots and deltas. The faint blueprint grid only behind schedules and plans.

## 5. Shapes and layout

- Bento cards: radius 20 to 24 (the kit's cards use 20), white, a hairline #E7E4DE and a soft layered shadow; tiles inside 14, controls 10, chips 7, pills 999.
- The rail: a night column 196 wide (inset 12, radius 20), the mark and the name at the top, the modules in labelled groups (Sales, Delivery, Supply, Finance, Control), Lucide line icons (1.8 stroke); the lit item amber with ink text. Compact: 64 wide, icons only.
- Crisp rounded-rectangle chips with a dot; precise tables (rows 44, dense 36); underline tabs and pill segments.
- People as initials on a tint (site staff with a simple hard hat shape), never a face. Projects, machines and sites as flat geometric SVG in the palette.
- Device frames: a laptop (the hero, with a phone overlapping), a desktop browser, a site tablet (`rugged`), a phone.

### 5.1 The site-camera art

The site cameras and the client's live view are shown as **illustrations, never real footage** (`CameraFeed` in `art.tsx`):

- Flat geometric SVG: a structure with floors and columns, scaffolding, a tower crane, rebar, workers in hi-vis (no faces), materials. Four angles chosen by a seed; a time-lapse steps the build forward.
- Muted site colours (dust and haze), not the brand's clean tints, so a feed never looks like a photo or like the app.
- A static scan-line and grain overlay, drawn once, never animated.
- Every feed carries a **"Sample"** label; a LIVE chip only beside it (or a label such as "Day 42" for a time-lapse frame); "No signal" dims an offline feed. The accessible name always begins "Sample camera view, an illustration".
- Never a photo, a video, a real site, a real client's name or a camera maker's brand.

## 6. Motion

Subtle and quick: cards rise and fade in on first view, figures count up once, charts draw (lines along their length, bars from the axis), hovers and toggles change colour in 160 ms, switches slide in 180 ms. Nothing loops; the camera art does not move. All of it stops under `prefers-reduced-motion` and in the kit's `still` mode (print, the hero, thumbnails).

## 7. On marketlube.in

Marketlube frames and sells; Lintora is what the company gets. The page is `/proposals/construction-erp-software`, an open proposal beside Odanta (dental) and Tailora (pet care), titled "Lintora: Construction ERP for Contractors and Builders". Lintora's colours only on Lintora's surfaces: the product bar (night, the white lockup, amber for the current item), the cover card (amber with ink type, or night with white type), the AI block headers (Ask Lintora), the sample screens, the tour, the hub tile and the share card (`LINTORA_LOCKUP_ON_ACCENT_SVG` on amber). Marketlube's dark page, navigation, buttons, price block and contact stay as on every proposal. Every screen says "Sample data"; no construction firm runs Lintora yet, and the page says so.
