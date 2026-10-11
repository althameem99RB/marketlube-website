# Tailora: the brand (pet care business software, 11 Oct 2026)

The product the founder briefed as "Wagly", renamed by the brief's own rule (section 1). Written by the build session on branch `claude/wagly-pet-software`, from the founder's brief (palette, font, shapes and motion are his), `seo.md`'s name check, two extra searches by this session (11 Oct 2026), and Odanta's `docs/research/dental-2026-10-11/brand.md` as the model. Code: `src/components/proposals/pets/` (`logo-art.ts`, `logo.tsx`, `pets.module.css`).

## 0. Decisions on one screen

| What | Decision |
|---|---|
| Name | **Tailora** (tay-LOR-uh). The brief's name, Wagly, is taken by pet software; the brief's first fallback, Tailora, is not (section 1) |
| Tagline | Every tail, every visit, every bill. (the founder's) |
| Descriptor | Pet care business software, built for your business |
| Sub-names | Ask Tailora (the AI chat, add-on) · Tailora Voice (the AI receptionist, add-on) · Automations (its own route) · Today's follow-ups (the dashboard widget) · Pet parent app |
| Logo | The bento paw: an ink app tile, a tangerine pad, four toes in sky, lemon, blush and sage (one per business: vet, boarding, grooming, shop), beside "tailora" in Poppins SemiBold, outlined |
| Font | Poppins, through the site's existing `next/font` setup (no new font file loads); tabular figures |
| Palette | The founder's: ink #241C33, cream #FFF9F2, tangerine #FF8A3D, sky #7CC4FF, lemon #FFD84D, blush #FF9EB5, sage #8FD6A8, and the five tints. Text on tangerine, lemon and every tint is ink, never white (measured in section 4) |
| Never | Neon, glass blur, glows, loud gradients, AI-looking art, stock photos, emoji, photos of real people |

## 1. The name

**Wagly: do not use.** `seo.md` §"Name check" (11 Oct 2026, search results only; no register could be opened):

- three live pet products with the exact name: wagly.in (a free app for dog owners, built in India, the same market), "Wagly - Pet Health Record" on the App Store (id 6753634600, with wagly.pet), and a dog daycare app on Google Play (com.wagly.app);
- a registered US mark WAGLY (Reg. 5061161, filed 16 Apr 2015, registered 11 Oct 2016) for pet boarding, daycare and grooming services (class 43, or 43 and 44: the aggregators disagree), and a US vet hospital and pet campus trading as Wagly.

That is "taken by pet or vet software", the brief's test, so the brief's fallback order applies: Tailora, then Faunly.

**Tailora: used, and why we still pick it.** What the searches found (11 Oct 2026):

| Use | Pet or vet software? | Weight |
|---|---|---|
| Tailora, an iOS business app for tailors and fashion designers in Africa (usetailora.com; about 50 installs by AppGoblin's estimate, released April 2026) | No: software for tailors | Low: another trade, a tiny app |
| tailoraclub.com, described in one search summary as pet toys and feeding products | No: pet goods, not software, and a second search could not confirm the site | Watch |
| A GitHub storefront concept "TAILORA pet essentials" | No: a code repository, not a product | Low |
| An App Store developer account named "Tailora" with no apps listed | No | Low |
| Trademarks | No TAILORA mark found in the search results (USPTO aggregators, IP India listings) | Must be checked in the registers |

So Tailora is **not taken by pet or vet software**, the brief's test, and this build uses it. `seo.md` recommended going on to Faunly because of the pet goods brand and the "tailor" reading; that advice stands as **founder decision W1** (plan.md §11): if the founder prefers a name with no use at all, Faunly (FAWN-lee) had none in any search, and the switch is mechanical (section 2.4).

**The story.** Tailora starts with *tail* and ends close to *tailored*: one system for the whole pet business, shaped around the way yours runs. Said tay-LOR-uh; in Malayalam ടെയ്‌ലോറ (to check with a native speaker before printing; nothing in the build prints it).

**Before any paid launch:** search TAILORA in IP India (classes 9, 42, 44), WIPO's Global Brand Database and the UAE Ministry of Economy register; confirm or rule out the pet goods brand; never print a web address for the product (none is owned; the product lives on marketlube.in only).

## 2. Logo: the bento paw

Files: `public/proposals/pet-care-management-software/mark.svg`, `logo.svg` (ink wordmark), `lockup-on-dark.svg` (cream wordmark, a hairline edge on the tile). Components: `TailoraMark`, `TailoraLockup` in `src/components/proposals/pets/logo.tsx`; the same art as strings in `logo-art.ts` for the share card and the hub.

### 2.1 Geometry

- The tile: 64 by 64, corner radius 16 (the bento card's ratio), ink #241C33.
- The paw, scaled 1.12 about (32, 33): a tangerine pad (a soft rounded triangle with a slight dip at the base) and four round toes, r 4.7 and 4.9, in sky, lemon, blush and sage, left to right.
- The four toes are the four businesses one system runs (vet clinic, boarding, grooming, pet shop); the pad is the one record under them.
- The wordmark: "tailora", lowercase, Poppins SemiBold outlined from the site's own `Poppins-SemiBold.ttf` (1,000 units to the em, tracking -15), baseline level with the tile's lower third; 260 units between tile and word.

### 2.2 Use

| Ground | Lockup |
|---|---|
| Cream, white, tangerine (the cover card, the share card, the hub tile) | Colour tile, ink wordmark (`tone="light"`) |
| Ink (the product bar, the rail, the tour's end card) | Colour tile with a #4A3F5E hairline, cream wordmark (`tone="dark"`) |
| One colour | The paw and the word in ink or white, without the tile (`mono`) |

Clear space: a quarter of the tile on every side. Minimum: a 16 px mark, a 96 px wide lockup. Never: the colour paw without its tile (the lemon toe vanishes on cream: 1.3:1), outlines, gradients, glows, shadows, rotation, other toe colours.

### 2.3 Motion

The tour's title card: the tile scales in from 0.9 (200 ms), the pad drops in, the toes pop in left to right 60 ms apart, the wordmark fades in. Once; nothing under reduced motion.

### 2.4 If the name changes (W1)

`docs/research/pets-2026-10-11/brand-logo/wordmark.py` outlines any word from the site's Poppins file; paste its output into `WORDMARK` in `logo-art.ts`, set the lockup's width (`LOCKUP_VIEWBOX`, `LOCKUP_RATIO`), regenerate the three SVG files with `brand-logo/write-logos.mts`, then replace "Tailora" in the content file, the price rows' names, the kit's `PRODUCT` and the tests.

## 3. Type

Poppins, which the site already loads through `next/font/google` in `src/app/layout.tsx` (weights 400, 500, 600, 700 as the site sets them), so the kit adds no font file and no request. The kit reads the site's `--font-poppins` variable. `font-variant-numeric: tabular-nums` on every figure, time and axis tick; big KPI numbers keep proportional figures.

Numbers: rupees with Indian grouping (₹1,24,500), dirhams and riyals with western grouping, Kuwaiti dinars, Omani rials and Bahraini dinars to three decimals (KWD 12.500): `format.ts` (`inr`, `money`). The sample screens use rupees only (the sample centre is in Kozhikode).

Scale on the 1280-wide design canvas: page title 26, greeting 13, card title 14, body 13, small 11.5, big numbers 30 to 40, rail labels 10.

## 4. Colour

### 4.1 The founder's palette, measured (WCAG 2 contrast, computed 11 Oct 2026)

| Pair | Ratio | Use |
|---|---|---|
| Ink #241C33 on cream #FFF9F2 | 15.58 | page text |
| Ink on white | 16.29 | card text |
| Ink on tangerine #FF8A3D | 6.95 | primary buttons, active rail tile, the brand block |
| White on tangerine | 2.35 | **never** |
| Ink on lemon #FFD84D | 11.78 | lemon blocks |
| Ink on sky #7CC4FF | 8.69 | sky blocks, Tailora Voice |
| Ink on blush #FF9EB5 | 8.39 | blush blocks |
| Ink on sage #8FD6A8 | 9.58 | sage blocks |
| Ink on peach #FFE6D3 | 13.59 | tint |
| Ink on sky tint #E3F2FF | 14.28 | tint |
| Ink on lemon tint #FFF4C7 | 14.75 | tint |
| Ink on blush tint #FFE4EC | 13.62 | tint |
| Ink on sage tint #E2F6EA | 14.43 | tint |
| Muted #5E566B on white / cream | 6.96 / 6.65 | secondary text |
| Soft #6B6378 on white / cream | 5.70 / 5.46 | small labels |
| Rail labels #B8AFC8 on ink | 7.76 | the rail |
| Cream on ink | 15.58 | the rail's active label, dark blocks |

Every text pair in the kit passes AA (4.5:1 for body text). Tangerine itself is never used as text on cream or white (2.24:1 and 2.35:1).

### 4.2 Status chips (a dot, a word, a tint)

| Status | Text on tint | Ratio | Dot |
|---|---|---|---|
| Due soon (amber on lemon) | #7A5200 on #FFF4C7 | 6.27 | #F2B705 |
| Overdue (deep coral on blush) | #A3261F on #FFE4EC | 6.15 | #E5484D |
| Done (green on sage) | #16683A on #E2F6EA | 6.05 | #2B8550 |
| In boarding (blue on sky) | #1A5A8F on #E3F2FF | 6.34 | #1F7CC4 |
| Neutral (booked, draft, skipped) | #5E566B on #F1ECF6 | 5.98 | #9D93B0 |
| Brand (AI, in progress) | #8A3B00 on #FFE6D3 | 6.47 | #FF8A3D |

### 4.3 Six chart colours (graphics need 3:1; each holds it on white and on cream)

| # | Colour | On white | On cream | Default meaning |
|---|---|---|---|---|
| 1 | Tangerine 600 #D9621A | 3.68 | 3.52 | vet, the brand series |
| 2 | Sky 700 #1F7CC4 | 4.43 | 4.24 | boarding |
| 3 | Ochre #9C7300 | 4.32 | 4.13 | daycare |
| 4 | Blush 700 #C93F6C | 4.76 | 4.55 | grooming |
| 5 | Sage 700 #2B8550 | 4.59 | 4.39 | shop, money received |
| 6 | Plum #6D4FB3 | 6.14 | 5.87 | other |

Each service keeps its colour on every screen (calendar blocks, the donut, the dashboard tiles); every block also prints the service in words. Gridlines #EFE8DF, axis #DDD3C7, axis labels #6B6378.

### 4.4 How much of each

Mostly white cards on the cream ground with ink text. Per screen, one or two solid colour blocks for the headline numbers: tangerine for "today" and the brand, sky for Tailora Voice and boarding, lemon for vaccines and what is due, blush for grooming, sage for money received. Ink for the rail, the main buttons and the "Sample data" badge. Status colours only in chips and dots.

## 5. Shapes and layout

- Bento cards: radius 26 (tiles inside 18, pills 999), padding 22, gap 16; soft low shadow `0 1px 2px rgb(36 28 51 / 0.06), 0 6px 18px -10px rgb(36 28 51 / 0.14)`; no borders on cards, a hairline #F0E8DE between rows.
- The rail: a dark plum (ink) column 84 wide, inset 12, radius 28, with Lucide line icons (1.75 stroke) and tiny labels; the active item a tangerine tile with an ink icon.
- Pill tabs, segmented pills, round icon buttons (36), chips with a dot.
- Paw accents, sparingly: a small paw glyph in the empty states and the tour's title card, never as a pattern.
- Pets drawn as simple geometric SVG avatars (dog, cat, rabbit, bird) on a tint circle, each with its own coat colour; owners as initials. No photos, no emoji.
- Device frames: a laptop (the hero, with a phone overlapping), a desktop browser, a front-desk tablet (landscape, 1280 by 800 with a 40-unit status bar), a phone with a notch.

## 6. Motion

Snappy but subtle: cards rise 6 px and fade in over 220 ms on first view; counters count up once; charts draw (lines over 700 ms, bars grow from the axis); chips flip with a 160 ms cross-fade; the active pill slides. Nothing loops. All off under `prefers-reduced-motion`.

## 7. On marketlube.in

Marketlube frames and sells; Tailora is what the business gets. Tailora's colours only on Tailora's surfaces: the product bar (ink, the cream lockup, tangerine for the current item), the tangerine cover card with ink type, the AI block headers (tangerine for Ask Tailora, sky for Tailora Voice), the sample screens, the tour, the hub tile and the share card. Marketlube's dark page, navigation, buttons, price block and contact stay as on every proposal.
