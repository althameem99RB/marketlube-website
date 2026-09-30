# places — /about, /careers, 6 market pages → v3 + positioning

## 2026-09-29 run 1
- [x] Read BUILD-GUIDE v3, all owned files, locations.ts (copy, not owned), case-studies zajel block, media keys
- NOTE for lead: copy agent's scratchpad/r1/copy/non-owned-studio.patch has hunks for MY files
  (about/*, careers/*, places/*, LocationPage.tsx) — do NOT apply those hunks after this rewrite
  (they would fail/conflict). Other hunks (services/*, page.tsx) unaffected.
- [ ] find + verify Unsplash placeholders (Kerala, Kochi, Dubai, Riyadh, Doha, GCC, team/culture)
- [ ] rewrite LocationPage.tsx (v3: photo hero + colour blocks, no skylines/route map glow/passport glass)
- [ ] about: page, Story, Values, Timeline, Crew, HowWeWork, Studio→Office, WorkStrip
- [ ] careers: page, HiringCard, Culture, Openings, ApplyBand
- [ ] screenshots 1440+390 (about, careers, kerala, dubai), tsc
- [x] Unsplash picks verified 200 (see LocationPage/markets.ts + about/careers comments for credits):
  Kerala Alleppey (Tim Broadbent 1677475455506), Kozhikode beach stall (Asif Asharaf 1577875025339),
  Kochi nets (Sammy Wong 1759651423961), Fort Kochi street (Mohnish Landge 1679022578185),
  Dubai Creek (Nick Fewings 1579524655638), Deira wharf (Jef Galas 1772990897658),
  Riyadh Kingdom Centre (Ibrahim Abdullah 1694018359679), Riyadh street (Tati Odintsova 1784637578383),
  Doha dhows (Lukhmanul Hakeem 1639236653834), Doha waterfront (Lukhmanul Hakeem 1639236653806),
  Muttrah Muscat (Anfal Shamsudeen 1606813332135), Kozhikode aerial (Faras VV 1654673286005),
  team: Smartworks Coworking 1577962917302, Nirmal Rajendharkumar 1574852859542 + 1574856049959,
  Jakob Owens 1632187989763, Voyage Pro 1654723011680, Andy Brown 1716471330463, airfocus 1590402494587
- [x] LocationPage.tsx rewritten (v3), markets.ts, LiveClock.tsx (office copy, no ping loops), OwnNumbers.tsx (new), PhotoTile.tsx (new)
- [x] about/_components/Studio.tsx → Office section (exports Office + Studio alias); RouteMap removed (was only used here)
- NOTE: briefly broke build (Studio imported RouteMap) — fixed within minutes

## 2026-09-29 run 2 (05:31)
- Found run-1 state: about/page + Story/Values/Timeline/Crew/HowWeWork/Studio(Office) already rewritten (05:21–05:25, uncommitted);
  LocationPage/markets/LiveClock/OwnNumbers/PhotoTile done. Remaining: review about, WorkStrip, careers (5 files),
  delete dead places files (skylines, local-visuals, StudioStats, Armed, places.module.css — no importers), screenshots, tsc.
- [x] run 2: WorkStrip v3 (captions under tiles, no glass chip/shadow/gradient, 220ms hover), careers rewritten:
  page (eyebrow/summary/meta, LifeWall children), HiringCard (flat sun block, roles list), LifeWall (new: photo+lime+Tea Today+film-set),
  Culture (photo + hairline perks), Openings (editorial rows, team colour squares, cream open-application block), ApplyBand (flat coral).
- [x] deleted dead files: places/{skylines,local-visuals,StudioStats,Armed}.tsx, places.module.css, about/_components/about.module.css (no importers)
- [ ] next: curl-check text, screenshots (about, careers, kerala, dubai @1440/390), tsc
- [x] screenshots viewed (composites): r1/places/v-careers-1440.png, v-careers-390.png, v-about-1440.png, v-markets-1440.png, v-m390.png — no console errors, no overflow at 390
- [x] careers LifeWall work tile → Kursii product reel (/work/kursii-product-films); ApplyBand top padding halved
- [x] tsc: only error in owned files was OwnNumbers length===0 on a const tuple → fixed
- [x] removed `priority` from the careers wall photo + market hero-wall photo (both sit at/below the 900px fold; H1 text is the LCP)
- DONE (run 2). Report sent to lead.
