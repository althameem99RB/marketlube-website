# /contact redesign: final spec ("Pick, then talk")

Design lead decision, 30 Sep 2026, branch `redesign/midnight`. This replaces the three directions ("One quiet card", "The note", "Pick, then talk") and is the one spec to build from.

Founder brief (30 Sep): "this page requires total redesign bro, contact page, when clicked on start a project, its so bad, so lengthy form, make it very minimal, compact, well designed hero for that page, no em dashes, make it way better overall".

Evidence: a static sketch with the site's tokens and Poppins, measured with Playwright at 360, 390, 768, 1280, 1366 and 1440 (idle, picked, error and success states):
`/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/contact-design/final/sketch.html` (open with `?state=picked`, `?state=error`, `?state=success`), screenshots in `final/shots/`, numbers in `final/measure5.log`. Today's page for comparison: `contact-design/one-card/shots/_contact-390-full.png` and `_contact-1440-full.png` (6,026 px at 390 = 7.14 screens; 4,509 px at 1440).

---

## 0. Scores and the pick

| Criterion (1 to 10) | A. One quiet card | B. The note | C. Pick, then talk |
|---|---|---|---|
| Minimal and fast to send | 8 | 5 | 9 |
| Hero quality and brand fit (v3, growth partner, Kerala/GCC) | 7 | 8 | 9 |
| Clarity on a 390 px phone | 8 | 5 | 8 |
| Accessibility | 9 | 5 | 7 |
| Lead quality for Marketlube | 7 | 9 | 8 |
| SEO invariants kept | 10 | 8 | 7 |
| Build risk (10 = safest) | 8 | 3 | 6 |
| **Total / 70** | **57** | **43** | **54** |

- **A. One quiet card.** The safest and most correct build: capsule kept, native `<details>`, a live-region error summary, low risk. But the hero is big type beside a cream form, which is a tidier version of today rather than the "well designed hero" the founder asked for, and email is required, which is wrong for WhatsApp-first Kerala and Gulf buyers. What they need is buried in free text unless the fold is opened.
- **B. The note.** The richest leads and a charming "Say hi." tile, but it asks for more than today in places (company and market required), fill-in-the-blank forms read slowly on a phone, captions under blanks invite doubled or broken accessible names, and it carries the most build risk (fixed-width inline blanks, `field-sizing`, time-zone prefill, currency-aware options).
- **C. Pick, then talk.** The only direction that answers the brief visually: four flat colour word blocks ("grow", "brand", "build", "not sure") that quote the home work wall the founder loves, one tap for what they need, a line about it, a name and one way to reply. Its gaps are all fixable: it dropped the answer capsule, used a burst of per-field `role="alert"`, left the pre-hydration submit leak, and the solid-at-rest blocks need care.

**Winner: C.** A adds up to more on paper because it is the safest, but everything A wins on (capsule, error handling, risk controls) grafts cleanly into C, while C's strengths (the colour blocks, one-tap need, "WhatsApp or email, one is enough") cannot be grafted into A without turning it into C.

**Grafted in**
- From A: the display line "Start a project." (it repeats the words on the button that brought the visitor here); a two-sentence answer capsule under the H1 (SEO-PRACTICES §3); one polite live-region summary instead of per-field `role="alert"`; the pre-hydration guard (A's risk 4); the success panel keeps the form's height from md up; the header's "Start a project" points at `#brief` on /contact; old service slugs still validate server-side; the label-left phone layout for "What happens next"; the email error "Enter a valid email, like you@company.com."
- From B: a "WhatsApp only" flag in the lead email subject; no-ellipsis truncation of the fallback text; the idea that the reply channel is the visitor's choice (C already had it).
- Changed from C: the headline; the capsule added; blocks 136 px tall on desktop (C had 168) so hero, blocks and the whole form fit 1440x900; smaller block words on phones so the H1 stays the biggest type; a three-column tile only from xl (at 1024 the name field would be 79 px wide); errors on the dark background in coral `#ff9b8a` (red `#b3261e` fails contrast on navy); rings as borders and outlines so they survive forced colours; the "You picked..." recap dropped; the reply promise sits once by Send and once in the steps, and the capsule carries the rupee promise instead.

---

## 1. Concept

The page is a short headline over a small wall of four solid colour blocks that answer "What do you need?" (grow in lime, brand in tangerine, build in cyan, not sure in indigo), with one cream tile under them for a line about the project, a name and a WhatsApp number or an email. A brief takes one tap, a sentence and two short fields. At 1440x900 the hero, the blocks and the whole form (Send included) fit one viewport with 59 px to spare, and on a 390 phone the page drops from 7.14 screens to 3.32 including the unchanged footer.

---

## 2. Decisions (every open choice, resolved)

| Question | Decision | Why |
|---|---|---|
| Headline | "Start a project." | It confirms the click that brought them here (every "Start a project" button). The H1 kicker still says "Contact Marketlube". |
| Answer capsule | Yes, two sentences under the H1 | House rule (SEO-PRACTICES §3: who, what, where, since when). Carries the rupee promise. |
| Email vs "email or WhatsApp" | **Either one; at least one required.** Both fields always visible, WhatsApp first | Kerala and Gulf buyers live on WhatsApp. Both visible so autofill fills both. |
| Budget | **Not asked.** Register writes `not-given` | The strategist qualifies budget on the reply or call; it is the field people stall on. Revisit after 4 weeks (risk 1). |
| Market | **Not asked.** Guessed from the phone's country code, then the email ending; labelled "guessed" | One less decision; the guess is good for +91/+971/.in/.ae, and "Not given" is honest when unknown. |
| Company | **Not asked** | The message and email domain usually carry it; the strategist asks if not. |
| The 14 service chips | **Four need blocks**: grow, brand, build, not sure (pick one or more) | The three service pillars plus an honest "help me choose". Old slugs still validate server-side. |
| Message | Required, 10 to 5,000 characters, no counter | "A line about it" is the minimum to reply well. |
| Direct lines | In the hero: three pills on phones, three hairline rows from md, plus OfficeStatus | The WhatsApp pill is hidden on /contact, so this is the one-tap route. |
| Below the form | "What happens next" strip, then the unchanged footer | Everything else duplicated the footer or was not about contacting us. |
| No-JS / pre-hydration | Send is disabled until the form hydrates; the form has `method="post"`; a `<noscript>` line points to WhatsApp and email | Fixes today's bug: a tap before hydration does a GET that puts name, email and phone in the URL. |
| Header CTA on /contact | Links to `#brief` with `aria-current="page"` | Today it links to the page you are on and nothing happens. |

---

## 3. Hero

### 3.1 Copy (typographic apostrophes in UI copy, as today; no em dashes, no spaced en dashes, no ellipses)

- **Breadcrumbs** (existing component, keeps BreadcrumbList JSON-LD): "Home / Contact".
- **H1** (one element, server-rendered in `page.tsx`, `id="contact-h1"`):
  - Display: `DisplayTitle lines={["Start a project."]}` → "Start a project."
  - Kicker (inside the same H1, own block line, unchanged text): "Contact Marketlube, growth partner in Calicut & the Gulf"
  - H1 text: "Start a project. Contact Marketlube, growth partner in Calicut & the Gulf". Carries "Contact Marketlube" and the title's place.
- **Capsule** (`<p>`, server-rendered): "We’re one team in Calicut, working across Kerala, India and the GCC since 2022. We grow, brand and build, and every rupee you spend has to earn its keep." The first sentence in fg-2, the second in fg (today's emphasis pattern). The year comes from `site.founded`.
- **Title** (unchanged): "Contact Marketlube: Calicut & the Gulf" (51 characters with " | Marketlube").
- **Description** (unchanged, 148 characters, still true): "Contact Marketlube, the growth partner in Calicut, Kerala. Send a brief, WhatsApp or call. We reply within one working day to India and GCC brands."
- **ContactPage JSON-LD**: unchanged.
- **Direct lines** (wrapper `data-track-location="contact-hero"`, values from `src/content/site.ts`):
  - Phones (< md): `<ul aria-label="Rather talk?">` of three pills reading "WhatsApp", "Call", "Email".
    - aria-labels (start with the visible text): "WhatsApp +91 90616 63675 (opens in a new tab)", "Call +91 90616 63675", "Email hello@marketlube.in".
  - md and up: a 13 px fg-3 label "Rather talk?" above three hairline rows:
    - "WhatsApp" · "+91 90616 63675" (plus an sr-only " (opens in a new tab)")
    - "Call" · "+91 90616 63675"
    - "Email" · "hello@marketlube.in"
  - WhatsApp href: `${site.whatsapp}?text=${encodeURIComponent("Hi Marketlube, I'd like to start a project.")}`, `target="_blank" rel="noopener noreferrer"`. Call: `site.phoneHref`. Email: `mailto:${site.email}`.
  - Under the lines: `<OfficeStatus />` (existing, already in the header bundle): "Open now · 3:42 pm in Calicut", "Closed · opens 9:30 am", "Closed · opens 9:30 am tomorrow" or "Closed · opens Monday 9:30 am". Its invisible placeholder holds the line, so nothing shifts.
- **Removed from the hero:** the eyebrow "Contact · Calicut & the Gulf" (repeats the kicker), the three-line display "Tell us / what you’re / building.", the 45-word intro, the 76 px direct-line rows with notes.

### 3.2 Layout

One `<section aria-labelledby="contact-h1">` holds crumbs, hero and form (no bottom padding; the steps section follows). Inside `container-x`:

```
<section pt-[calc(var(--nav-h)+1.25rem)] md:pt-[calc(var(--nav-h)+2rem)]>
  crumbs
  <div grid gap-5 mt-5 | md:grid-cols-[minmax(0,1fr)_17rem] md:items-end md:gap-8 md:mt-5 | lg:grid-cols-[minmax(0,1fr)_25rem]>
    <div> H1 + capsule </div>
    <div data-track-location="contact-hero"> direct lines + OfficeStatus </div>
  </div>
  <div id="brief" class="hero-fade mt-8 md:mt-7" style="--d:0.3s"> <ContactFormLazy/> </div>
</section>
<NextSteps/>
```

Type:
- Display: `text-display-l` at every width (36 px at 390, 34 at 360, 55 at 768, 67 at 1024, 88 at 1440), one line from 360 up to 1440 (measured). `mb-[calc(0.12em+0.75rem)] md:mb-[calc(0.12em+1rem)]`.
- Kicker: `text-h3 font-normal tracking-[-0.02em] text-fg-2 max-w-[28ch]`, two lines at every width.
- Capsule: `mt-3.5 text-[0.9375rem] leading-[1.55] max-w-[52ch]` on phones (4 lines at 390); `md:mt-4 md:text-lead`; `lg:max-w-[64ch]` (2 lines at 1440).

Direct lines:
- Phones: `grid grid-cols-[1.3fr_1fr_1fr] gap-2`. Each pill: `h-11 rounded-pill border border-white/28 text-[0.9375rem] font-medium`, centred, a 20 px solid square (`rounded-[5px]`, WhatsApp green #3cd282, sun #ffd23f, cyan #4cc9ff) holding a 12 px ink glyph (SocialIcon whatsapp, lucide Phone, lucide Mail). Hover or press: `bg-white/6` in duration-hover, `active:scale-[0.97]`. OfficeStatus `mt-2.5`.
- md and up: label `mb-2 text-[0.8125rem] text-fg-3`; `<ul class="border-t border-line">`; rows `flex min-h-11 items-center gap-3 border-b border-line`: 24 px square (`rounded-[6px]`) with a 14 px ink glyph, label `w-[4.5rem] text-[0.8125rem] text-fg-3`, value `tnum flex-1 whitespace-nowrap text-[0.9375rem] font-medium text-fg`, hover value lime #c6f432 (duration-hover). ArrowRight 16 px fg-4 only from lg (at 768 it pushed the page 5 px wide), nudges 2 px in duration-hover-move. OfficeStatus `mt-2.5`. The column is bottom-aligned with the capsule.

Measured positions (sketch, CSS px):

| | 390x844 | 768x1024 | 1440x900 |
|---|---|---|---|
| Crumbs | 84 | 100 | 100 |
| Display | 132 to 168 (36 px, one line) | 148 to 203 | 148 to 236 (88 px) |
| Kicker | 184 to 237 | 225 to 284 | 262 to 333 |
| Capsule | 251 to 344 (4 lines) | 300 to 417 | 349 to 414 (2 lines) |
| Direct lines + status | 364 to 438 (pills 364 to 408) | 254 to 417 (right, 17rem) | 251 to 414 (right, 25rem) |

### 3.3 Motion (CSS hooks that exist today, no JS, LCP-safe)

- Display words: `.hero-word` rise (70 ms stagger) from first paint.
- Kicker: `.hero-lift` at `--d 0.2s` (today it uses `.hero-fade`; it must be transform-only, because a two-line kicker can be the LCP element; see SEO-BUILD-STATUS G13).
- Capsule: `.hero-lift` at `--d 0.3s`. On phones the four-line capsule is the largest text box and the likely LCP; it never starts at opacity 0.
- Direct lines and status: `.hero-fade` at `--d 0.36s`.
- Form (`#brief` wrapper in `page.tsx`): `.hero-fade` at `--d 0.3s`. The wrapper is server-rendered and stays mounted while the lazy placeholder swaps for the form, so the entrance plays once.
- Reduced motion: nothing animates (existing media query). No loops, glows, glass or parallax.
- LCP at 1440: the display line (about 730x88) beats the largest block word (145x52). Solid fills are not LCP candidates and the page has no image in the first viewport (the office photo is gone).

---

## 4. The form

`ContactForm.tsx` is rewritten (about 420 lines instead of 689), still behind `ContactFormLazy` (`next/dynamic`, SSR on), so the blocks and fields paint without JS and its chunk stays off every other page. The wrapper keeps `data-clarity-mask="True"`.

`<form noValidate method="post" aria-labelledby="contact-h1" onSubmit={handleSubmit(onSubmit, onInvalid)}>`. DOM order = tab order: need blocks, message, name, WhatsApp, email, privacy link, Send.

### 4.1 Need blocks (on the dark page, not in the tile)

`<fieldset id="lead-need" aria-describedby="lead-need-error" (only while it has an error)>`

- Legend (`mb-2.5 md:mb-3`): "What do you need?" (15 px, 500, fg) then "Pick one or more" (13 px, fg-3).
- Four `<label>` blocks in a CSS module `need.module.css` (the quiet state needs `:has()`):

| value | word | blurb | fill | type | quiet colour |
|---|---|---|---|---|---|
| `grow` | grow | Ads, social, SEO | #c6f432 | ink #0b0d12 | #c6f432 |
| `brand` | brand | Identity, packaging, video | #ff6b2c | ink | #ff6b2c |
| `build` | build | Websites, CRMs, apps | #4cc9ff | ink | #4cc9ff |
| `not-sure` | not sure | Help me choose | #280cf2 | white (8.7:1) | #9d8fff (7.5:1 on bg) |

- Each label wraps a native `<input type="checkbox" name="services" value="grow" id="lead-need-grow" class="sr-only">`, with `aria-labelledby="lead-need-grow-word"` (name "grow") and `aria-describedby="lead-need-grow-blurb"` (description "Ads, social, SEO").
- Grid: `grid-cols-2 gap-2` on phones; `md:grid-cols-4 md:gap-2.5`.
- Block: `relative block cursor-pointer container-type:size`, height 112 px (phones) / 132 (md) / 136 (lg), radius 8 / 10 (md), a 2 px border in the fill colour (so sizes never change between states).
  - Word: bottom-left (`left 12 px`, `lg:left 18 px`), 600, tracking -0.06em, line-height 1, `font-size: min(17cqw, 30cqh)` on phones (29 px at 390), `min(19cqw, 34cqh)` at md, `min(18cqw, 38cqh)` at lg (52 px at 1440). Bottom 0.16em for "grow" (descender, the WordTile rule), 0.06em for the rest.
  - Blurb: top-left (`12/10 px`, `lg: 18/16 px`), 13 px (14 from lg), 500, opacity 0.8, `right: 44px` so it never runs under the tick.
  - Tick box: top-right, 24 px, radius 6, `border: 2px solid currentColor`, opacity 0.55.
- States:
  - At rest (nothing picked): all four solid, tick boxes empty.
  - Picked: stays solid; the tick box fills with currentColor and shows a 2.5 px check drawn in the fill colour; scale 0.85 to 1 in 150 ms.
  - Once anything is picked, the unpicked blocks go quiet: transparent fill, 2 px border and word in the quiet colour. Solid means picked, outlined means not picked, and the tick carries the state too (never colour alone).
  - Hover (`@media (hover:hover) and (pointer:fine)`): tick to full opacity; word lifts 2 px (duration-hover-move, ease-hover); a quiet block fills with its colour at 14%.
  - Press: `scale 0.98`.
  - Focus: `.block:has(:focus-visible) { outline: 3px solid #fff; outline-offset: 3px }`.
  - Forced colours: borders survive; checked blocks add `outline: 3px solid Highlight`.
  - Colour changes in duration-hover (150 ms); transforms off under reduced motion.
- Keyboard: Space toggles natively; Enter on a block toggles it (`preventDefault` + `click()`), never submits.
- Error (under the grid, on the dark page, id `lead-need-error`): 13 px coral `#ff9b8a` with a 14 px AlertCircle: "Pick at least one, or “not sure”."

### 4.2 The talk tile

Cream `#f1ece2`, ink type, `mt-2 md:mt-2.5`, radius 8 / 10 (md), padding 16 / 20 (md) / 24 (xl).
- Phones: one column in DOM order.
- md to lg (768 to 1279): `grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-x-5` (message | name and reply), then a full-width send row: privacy and promise left, Send right.
- xl (1280 and up): `grid-cols-[5fr_4fr_3fr] gap-x-6` (message | name and reply | promise, privacy, Send), Send bottom-aligned with the Email field.

Field boxes (name, WhatsApp, email): `flex h-12 items-center rounded-md border border-[#0b0d12]/15 bg-[#fbf9f4]`, hover border ink/35 (duration-hover); `focus-within`: border ink plus a 3 px `rgb(40 12 242/0.2)` ring (the input's own global focus ring is suppressed, as today). Invalid: border `#b3261e/60`. The real `<label for>` sits inside the box as a visible prefix: `w-24 shrink-0 pl-3.5 text-[0.875rem] font-medium text-[#0b0d12]/70`. Inputs: `h-full min-w-0 flex-1 bg-transparent pr-3.5 text-base` (16 px at every width, so iOS never zooms). Placeholders ink/60.

Fields in order:

1. **Message** (required). Label above (13 px, 500, ink/75, `mb-2`): "Tell us a little more". `<textarea id="lead-message" rows={4} maxLength={5000} data-lenis-prevent>`: 16 px, line-height 1.5, 112 px tall and `resize-none` on phones; from md it fills its column (`flex-1 min-h-[9.5rem] resize-y`). No counter. Placeholder follows the picks (hint only, the label never changes):
   - nothing picked, or more than one: "What are you working on, and what would a great result look like?"
   - grow only: "What you sell, where, and how your ads or socials are doing today."
   - brand only: "What the brand is, who it’s for, and what needs a new look."
   - build only: "What it needs to do. A website, a store, a CRM, an app?"
   - not sure only: "Where the business is today, and where you want it in a year."
   - Errors: "Add a line or two, so we know where to start." (under 10 characters) / "Keep it under 5,000 characters."
2. **Name** (required). Prefix label "Name". `id="lead-name" type="text" autoComplete="name" autoCapitalize="words" enterKeyHint="next" maxLength={120}`, placeholder "Anjali Menon". Errors: "Tell us your name." / "That’s a bit long. Shorten it a little."
3. **Where should we reply?** `<fieldset aria-describedby="lead-reach-error" (only while it shows)>`, `mt-4`. Legend: "Where should we reply?" (13 px, 500, ink/75) with "One is enough" (13 px, ink/62).
   - **WhatsApp** (prefix label "WhatsApp"): `id="lead-phone" type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="next" maxLength={40}`, placeholder "+91 or +971 number". Errors: "Digits, spaces and + only." / "That number looks too short." (fewer than 7 digits) / "That number looks too long."
   - **Email** (prefix label "Email"), `mt-2`: `id="lead-email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} enterKeyHint="send" maxLength={200}`, placeholder "you@company.com". Error: "Enter a valid email, like you@company.com."
   - Both empty: one error under the fieldset (id `lead-reach-error`), both inputs get `aria-invalid` and `aria-describedby="lead-reach-error"`: "Add a WhatsApp number or an email, so we can reply."
4. **Honeypot** `lead-website`: unchanged (off-screen, `tabIndex={-1}`, `aria-hidden`).

Errors inside the tile: 13 px `#b3261e` with a 14 px AlertCircle, `mt-1.5`, directly under the box, id `<field>-error`, tied by `aria-describedby`, `aria-invalid` on the input. They keep today's small fade-in, but **no per-field `role="alert"`**.

### 4.3 Send area

DOM order: promise, privacy, Send. Phones: `flex-col-reverse gap-3` so Send sits right under the last field. md to lg: a full-width row, `flex-row-reverse items-center justify-between`. xl: a column with the promise at the top and Send at the bottom.

- Promise (14 px ink, 15 px at xl): "**A strategist, not a bot,** reads every brief and replies within one working day." (first phrase weight 500).
- Privacy (13 px ink/65): "By sending this you agree to our [privacy policy](/privacy-policy). No newsletters, no spam." (link underlined, `underline-offset-4`).
- Send: `type="submit"`, ink #0b0d12 pill, `h-13` (52 px), cream text, 16 px/500, full width on phones and in the xl column, `min-w-[12.5rem]` from md to lg. Label "Send brief" plus ArrowRight (nudges 2 px, duration-hover-move). Hover fill indigo #280cf2 (duration-hover), `active:scale-[0.97]`.
  - `disabled` until the component has mounted (`const [ready, setReady] = useState(false); useEffect(() => setReady(true), [])`), styled the same as enabled. With the default button disabled, the browser cannot submit implicitly either, so nothing can go out as a GET before hydration.
- `<noscript>` inside the tile (13 px ink/70): "This form needs JavaScript. WhatsApp or email us instead, using the links above."

### 4.4 States

- **Idle**: as above. No autofocus anywhere.
- **Validation (client)**: `useForm({ resolver, mode: "onSubmit", reValidateMode: "onChange", shouldFocusError: false })`.
  - `onInvalid(errors)`: focus the first invalid control in this order: services (`lead-need-grow`), message, name, phone, email, reach (`lead-phone`). Use `el.focus({ preventScroll: true })`, then `lenis.scrollTo(el, { offset: -(navH + 96) })` (instant under reduced motion; `scrollIntoView({ block: "center" })` without Lenis).
  - One sr-only `aria-live="polite"` line (id `brief-status`) set on each failed submit: "Check one thing: your name." / "Check 3 things: what you need, your name and a WhatsApp number or an email." Items: services "what you need", message "a line about the project", name "your name", phone "your WhatsApp number", email "your email", reach "a WhatsApp number or an email".
  - The Send wrapper shakes (0.45 s, ±10 px) only when motion is allowed.
- **Submitting**: Send `disabled` with `aria-busy`; the label rolls to a spinner and "Sending" (no ellipsis). Fields keep their values.
- **Server 400**: an alert (`role="alert"`, bg `#b3261e/8`, text `#8c1d17`, 14 px) with the route's message "Some fields look invalid. Check and try again." No fallback (the visitor can fix it).
- **429, 503, 502, 500, offline** (never a fake "sent"): the same alert with the message, then two 44 px pills (`data-track-location="contact-fallback"`): "WhatsApp the brief" (#3cd282, ink, WhatsApp glyph) and "Email the brief" (ink/8, Mail glyph), both pre-filled (§7.3). Send reads "Try again".
  - 429 (client text): "Too many messages from this network. WhatsApp or email your brief instead. Nothing you typed is lost."
  - 503 (route, unchanged): "Our form can’t send right now, so your brief hasn’t reached us. WhatsApp or email it instead. Nothing you typed is lost."
  - 502 (route, unchanged): "Your brief didn’t go through on our side. WhatsApp or email it instead. Nothing you typed is lost."
  - 500 (route, unchanged): "Something went wrong on our side. WhatsApp or email your brief instead. Nothing you typed is lost."
  - Offline (client, unchanged): "Couldn’t reach our server. WhatsApp or email your brief instead. Nothing you typed is lost."
  - Placement: phones, directly above Send; md and up, a full-width row at the bottom of the tile (`col-span-full`).
- **Success**: `ml:lead` fires first. If the panel's top is above the viewport, `bringPanelIntoView` (Lenis, nav offset, as today). From md up, the panel's `min-height` is pinned to the measured height of blocks plus tile before the swap (so the steps below do not jump); on phones it is auto. The form fades out (200 ms), then one solid tile in the colour of the first pick (order grow, brand, build, not sure) fades and rises in (300 ms, 8 px):
  - A 56 px circle (ink on lime, tangerine and cyan; white on indigo) whose check, in the tile colour, draws in 450 ms after 150 ms (static under reduced motion).
  - `<h2 tabIndex={-1}>` (text-h2, `max-w-[16ch]`, focused with `preventScroll`): "Thanks, {first name}. It’s with a strategist now."
  - One line (text-lead, ink/80, or white/85 on indigo):
    - WhatsApp only: "We’ll reply on WhatsApp at {number} within one working day."
    - Email only: "We’ll reply to {email} within one working day."
    - Both: "We’ll reply on WhatsApp or by email within one working day."
  - Actions: a pill "Need it sooner? WhatsApp us" (`h-12`; ink with cream text, or white with ink text on indigo; `data-track-location="contact-success"`; prefill "Hi Marketlube, I just sent a brief on your website.") and a link "See the work" (`/work`, underlined, `min-h-11`).
  - A small text button (`min-h-11`, 14 px, underlined): "Send another brief". It keeps name, WhatsApp and email, clears the picks and the message, and focuses `lead-need-grow`.

### 4.5 Keyboard and Enter

- Tab: grow, brand, build, not sure, message, name, WhatsApp, email, privacy link, Send.
- Blocks: Space or Enter toggles; Enter never submits.
- Message: Enter adds a new line; Cmd/Ctrl+Enter calls `form.requestSubmit()`.
- Touch (`pointer: coarse`): Enter in Name moves to WhatsApp, Enter in WhatsApp moves to Email (`TEXT_FIELDS = ["lead-name", "lead-phone", "lead-email"]`); Enter in Email (keyboard key reads "send") submits.
- Fine pointers: Enter in any one-line field submits natively (validation catches gaps).
- Targets: blocks 112 to 136 px, fields 48, Send 52, pills 44, fallback pills 44, "Send another brief" 44; at least 8 px between neighbours.

### 4.6 Placeholder and hydration

- `ContactFormLazy` takes no props. Its `loading` renders `<BriefShell />`: a static, `aria-hidden`, `inert` copy of the idle form (legend, four blocks with words, blurbs and empty tick boxes, the cream tile with its labels, empty field boxes and a Send pill as a `<span>`).
- `BriefShell` and `ContactForm` build from the same presentational pieces in `BriefParts.tsx` (no hooks, no `"use client"` needed: `NeedBlock`, `FieldBox`, `TileGrid`, `SendArea`), so the placeholder and the form cannot drift and the client-side hand-off is invisible (no CLS, no flash).
- On a direct load the real form comes in the same response but streams after the footer, in a hidden segment (`<div hidden id="S:0">`); React's inline script swaps it for the shell before hydration, at the same size, and hydration only enables Send (same look), so nothing moves. Without JavaScript that swap never runs: the inert shell stays, and a `<noscript>` line in page.tsx (inside `#brief`, outside the Suspense) says "This form needs JavaScript. WhatsApp or email us instead, using the links above."

---

## 5. Below the form

1. **"What happens next"**: `NextSteps.tsx` rewritten as a server component with zero JS: `<section aria-labelledby="next-title" class="container-x pb-14 pt-12 md:pt-14 lg:pb-24 lg:pt-[4.5rem]">`. No slab, no numbers, no badges.
   - H2 (`id="next-title"`, text-h3, 600, `mb-3`): "What happens next"
   - `<ol>`; each `<li>` has `border-t border-line-2`, a "when" (13 px fg-3) and a "what" (15 px fg, 17 px from lg):
     - "Within one working day" / "A strategist reads your brief and replies, on WhatsApp or by email."
     - "When it suits you" / "A 30-minute call on Google Meet, by phone or at our Calicut office."
     - "Within 48 hours of the call" / "Your plan in writing: scope, timeline and cost."
   - Phones: rows in `grid-cols-[8.25rem_minmax(0,1fr)] gap-3 py-3`. md: three columns. lg: `grid-cols-[3fr_9fr]` with the H2 left and three step columns. At 1440 its heading shows at the bottom of the first viewport.
2. **The site footer, unchanged.** It already carries the display email, WhatsApp and phone, the HiLITE Business Park NAP, hours, "Get directions", the Calicut and Dubai desk clocks and every market link.

The floating WhatsApp pill stays hidden on /contact (existing WhatsAppPill rule).

**Removed, and why**
- Eyebrow "Contact · Calicut & the Gulf": repeats the kicker word for word.
- The 45-word intro: replaced by the capsule; the address lives in the footer.
- Three 76 px direct-line rows with notes: now 44 px pills or rows.
- Unsplash Kozhikode photo, "Meet in person", "Plan a visit on WhatsApp", "Get directions": a stock placeholder (not our office) plus a repeat of the footer's address, hours, directions and clocks. When a real office photo exists, it belongs on /about.
- The lime "What happens after you hit send." slab (736 px on a phone): condensed into the strip above, and no second lime mass beside the lime "grow" block.
- "From Calicut to the Gulf." markets list (7 rows, more than one phone screen) and its /work and /services links: navigation, not conversion. The footer lists every market page; the header links Work and Services; the success panel links /work.
- In the form: company, the 6 market chips, the 14 service chips, the 5 budget tiles, the progress hairline, the 20-character counter, "About two minutes" and the recap chips on success.

**Page length (sketch, footer at today's measured heights: 1,119 px on phones, 1,371 px at 1440)**

| Viewport | Total | Screens | Above the footer | Today |
|---|---|---|---|---|
| 390x844 | 2,806 px | 3.32 | 1,687 px (2.0) | 6,026 px, 7.14 |
| 360x740 | 2,827 px | 3.82 | 1,708 px | |
| 768x1024 | 2,313 px | 2.26 | 1,194 px | |
| 1440x900 | 2,493 px | 2.77 | 1,122 px | 4,509 px, 5.01 |
| 390, error with fallback | +209 px | 3.57 | | |

`docs/MOBILE-DESIGN-PLAN.md` and `scripts/mobile-audit.mjs`: contact budget 7.5 becomes **3.5** (checked at 390). The hero-plus-form section is 1.5 screens at 390; its name matches the existing `/form|brief|project|contact|tell/i` allowance of 2.0.

---

## 6. Wireframes (y in CSS px, measured on the sketch)

### 390 x 844 (Safari's visible fold is about 664)

```
   0 +--------------------------------------+
     | marketlube.                 ( Menu ) |  header 64
  84 | Home / Contact                       |  crumbs
 132 | Start a project.                     |  H1 display, display-l 36 px, one line
 184 | Contact Marketlube, growth           |  H1 kicker, h3 22 px, fg-2
     | partner in Calicut & the Gulf        |
 251 | We're one team in Calicut, working   |  capsule 15 px, 4 lines
     | across Kerala, India and the GCC     |
     | since 2022. We grow, brand and build,|
     | and every rupee you spend has to ... |
 364 | ([W] WhatsApp) ([C] Call) ([@] Email)|  pills 44 px, 1.3fr / 1fr / 1fr
 418 | * Open now . 3:42 pm in Calicut      |  OfficeStatus
 470 | What do you need?  Pick one or more  |  legend
 503 | +----------------++----------------+ |
     | |Ads, social, SEO||Identity,    [ ]| |  lime | tangerine, 112 px
     | |             [ ]||packaging, video| |
     | |grow            ||brand           | |  words 29 px
 615 | +----------------++----------------+ |
 623 | +----------------++----------------+ |
     | |Websites, CRMs, ||Help me choose[ ]| |  cyan | indigo (white type)
 664 |- - - - - - Safari visible fold - - - |
     | |build           ||not sure        | |
 735 | +----------------++----------------+ |
 743 | +--- cream tile ---------------------+ |
     | | Tell us a little more             | |
 787 | | [What are you working on, and    ]| |  textarea 112, 16 px
     | | [what would a great result look  ]| |
 899 | | [like?                           ]| |
 916 | | [Name     | Anjali Menon         ]| |  48 px, label inside
     | | Where should we reply? One is enough|
1006 | | [WhatsApp | +91 or +971 number   ]| |
1062 | | [Email    | you@company.com      ]| |
     | | (alert + fallback pills, on error)| |
1125 | | (        Send brief  ->          )| |  ink pill 52
     | | A strategist, not a bot, reads    | |
     | | every brief and replies within    | |
     | | one working day.                  | |
     | | By sending this you agree to our  | |
     | | privacy policy. No newsletters... | |
1295 | +-----------------------------------+ |
1343 | What happens next                    |  H2, h3
     | ------------------------------------ |
     | Within one     A strategist reads    |
     | working day    your brief and        |
     |                replies, on WhatsApp  |
     |                or by email.          |
     | ------------------------------------ |
     | When it suits  A 30-minute call on   |
     | you            Google Meet, by phone |
     |                or at our Calicut ... |
     | ------------------------------------ |
     | Within 48      Your plan in writing: |
     | hours of the   scope, timeline and   |
     | call           cost.                 |
1687 +--------------------------------------+
     | site footer, unchanged (1,119 px)    |
2806 +--------------------------------------+  3.32 screens (today 7.14)
```

Picked (brand + build) at 390: brand and build stay solid with filled ticks; grow becomes a lime outline with a lime word, not sure an outline and word in #9d8fff.

### 1440 x 900 (container 1280, x 80 to 1360)

```
   0 +------------------------------------------------------------------------------------------------+
     | marketlube.        Work  Services v  Industries v  Case studies  About  Blog  (Start a project)  |  64
 100 | Home / Contact                                                                                   |
     |                                                                                                  |
 148 | Start a project.                (display-l 88 px, one line)       Rather talk?                    |
     |                                                                   ------------------------------ |
     |                                                                   [#] WhatsApp  +91 90616 63675 ->|
 262 | Contact Marketlube, growth partner                                [#] Call      +91 90616 63675 ->|
     | in Calicut & the Gulf            (h3 31 px, fg-2)                 [#] Email  hello@marketlube.in ->|
 349 | We're one team in Calicut, working across Kerala, India and the  * Open now . 3:42 pm in Calicut  |
     | GCC since 2022. We grow, brand and build, and every rupee you    (25rem column, bottom-aligned,  |
 414 | spend has to earn its keep.             (lead 21 px, 2 lines)     251 to 414)                     |
 442 | What do you need?  Pick one or more                                                              |
 477 | +-----------------------+ +-----------------------+ +-----------------------+ +-----------------------+
     | |Ads, social, SEO    [ ]| |Identity, packaging, [ ]| |Websites, CRMs, apps [ ]| |Help me choose      [ ]|
     | |                       | |video                  | |                       | |                       |
     | |grow                   | |brand                  | |build                  | |not sure               |
 613 | +-----------------------+ +-----------------------+ +-----------------------+ +-----------------------+
     |   lime #c6f432              tangerine #ff6b2c         cyan #4cc9ff              indigo #280cf2 (white)
 623 | +-- cream tile, padding 24, grid 5fr | 4fr | 3fr ----------------------------------------------------+
     | | Tell us a little more           | [Name     | Anjali Menon      ] | A strategist, not a bot,    |
 675 | | +-----------------------------+ | Where should we reply? One is.. | reads every brief and       |
     | | |What are you working on, and | | [WhatsApp | +91 or +971 number] | replies within one working  |
     | | |what would a great result    | | [Email    | you@company.com   ] | day.                        |
     | | |look like?                   | |                                 | By sending this you agree...|
 841 | | +-----------------------------+ |                                 | (     Send brief  ->      ) |  789 to 841
     | | (on failure: a full-width alert row with "WhatsApp the brief" and "Email the brief")         |
 865 | +---------------------------------------------------------------------------------------------+
 900 |= = = = = = = = = = = = fold (59 px under Send) = = = = = What happens next (heading peeks in) = =|
     | What happens next | Within one working day   | When it suits you        | Within 48 hours of the call
     |                   | A strategist reads your  | A 30-minute call on      | Your plan in writing:
     |                   | brief and replies, on... | Google Meet, by phone... | scope, timeline and cost.
1122 +------------------------------------------------------------------------------------------------+
     | site footer, unchanged (1,371 px)                                                                |
2493 +------------------------------------------------------------------------------------------------+  2.77 screens
```

Success at 1440: blocks and tile become one solid tile in the first pick's colour, pinned to the form's height (477 to 865):

```
+------------------------------------------------------------------------------+
| (ink circle, drawn check)                                                    |
| Thanks, Anjali. It's with a strategist now.            (h2, takes focus)     |
| We'll reply on WhatsApp at +971 50 123 4567 within one working day.          |
| ( Need it sooner? WhatsApp us )   See the work ->                            |
| Send another brief                                                           |
+------------------------------------------------------------------------------+
```

### 768 x 1024 (summary)

Display (55 px, one line) 148 to 203, kicker and 4-line capsule to 417 on the left; "Rather talk?" rows and status in a 17rem right column, bottom-aligned (254 to 417). Blocks four across, 132 px (480 to 612). Tile 622 to 933: message | name and reply, then privacy left and Send right (857 to 909). The whole form is in the first screen. Steps in three columns, then the footer. Total 2.26 screens.

Other laptops: at 1280x800 Send sits at 809 to 861 (the blocks and the top of the tile are in the first screen); at 1366x768 the same, about 90 px below the fold. The one-viewport promise is for 1440x900.

---

## 7. Data changes

### 7.1 `src/app/contact/_components/lead.ts` (content-free, zod/mini, ships to the client)

- **Add** `NEEDS = [{ value: "grow", label: "Grow" }, { value: "brand", label: "Brand" }, { value: "build", label: "Build" }, { value: "not-sure", label: "Not sure yet" }] as const` and `type NeedValue`. Visual data (words, blurbs, colours) lives in `BriefParts.tsx`, not here.
- **Add** `NOT_GIVEN = "not-given"`.
- **Keep** `MARKETS` (values and labels unchanged), `marketLabel` (now returns "Not given" for `not-given`), the attribution keys, `ATTRIBUTION_STORAGE_KEY`, `cleanAttribution`.
- **Delete** `BUDGETS`, `budgetLabel`, `NOT_SURE` (now a `NEEDS` value with the same slug), `REQUIRED_FIELDS`.
- `MESSAGE_MIN = 10`.
- **Schema** (keys in form order; `services` keeps its name so the payload, `ml:lead` and the register column keep theirs):

```ts
export const leadSchema = z
  .object({
    services: z
      .array(z.string().check(z.trim(), z.minLength(1), z.maxLength(60)))
      .check(z.minLength(1, "Pick at least one, or “not sure”."), z.maxLength(12)),
    message: z.string().check(
      z.trim(),
      z.minLength(MESSAGE_MIN, "Add a line or two, so we know where to start."),
      z.maxLength(5000, "Keep it under 5,000 characters."),
    ),
    name: z.string().check(z.trim(), z.minLength(2, "Tell us your name."), z.maxLength(120, TOO_LONG)),
    phone: z._default(z.optional(z.string().check(
      z.trim(),
      z.maxLength(40, "That number looks too long."),
      z.regex(/^[+\d\s().-]*$/, "Digits, spaces and + only."),
      z.refine((v) => !v || v.replace(/\D/g, "").length >= 7, "That number looks too short."),
    )), ""),
    email: z._default(z.optional(z.string().check(
      z.trim(),
      z.maxLength(200, TOO_LONG),
      z.refine((v) => !v || isEmail(v), "Enter a valid email, like you@company.com."),
    )), ""),
    website: /* honeypot, unchanged */,
    attribution: /* unchanged */,
  })
  .check(
    z.refine((l) => Boolean(String(l?.phone ?? "").trim() || String(l?.email ?? "").trim()), {
      path: ["reach"],
      message: "Add a WhatsApp number or an email, so we can reply.",
      when: () => true, // zod 4 skips object refinements after field issues otherwise
    }),
  );
```

  `isEmail` uses zod's own email check (`z.email().safeParse(v).success`, or its exported regex) so the rule matches today's. The client offers only `NEEDS` values; the array stays `string[]` so old tabs pass (the route checks the values).
- **Add helpers**
  - `needLabel(v)` and `needList(values, label = needLabel)`: "Brand", "Brand and Build", "Grow, Brand and Build".
  - `guessMarket(phone, email): { market: MarketValue | "not-given"; from: "phone" | "email" | "none" }`
    - Phone first: strip spaces, brackets, dots and hyphens; a leading `00` becomes `+`. `+971` uae, `+966` ksa, `+974` qatar, `+965` / `+968` / `+973` other-gcc, `+91` india, any other `+code` other. A bare `/^0?[6-9]\d{9}$/` is india. A bare local `05...` is ambiguous (UAE or KSA) and falls through.
    - Then the email ending: `.in` (incl. `.co.in`) india, `.ae` uae, `.sa` ksa, `.qa` qatar, `.kw` / `.om` / `.bh` other-gcc.
    - Else `{ market: "not-given", from: "none" }`.
  - `replyOn(lead)`: `"whatsapp" | "email" | "both"`.
- Resolver in `ContactForm.tsx` maps the `reach` issue to `errors.reach` (typed as `FieldErrors<LeadInput & { reach?: string }>`). Add a resolver unit test: an empty submit returns services, message, name and reach errors together.

### 7.2 `src/app/api/contact/route.ts`

- Imports: `NEEDS, needList, guessMarket, marketLabel, replyOn, cleanAttribution, leadSchema` (drop `NOT_SURE`, `budgetLabel`).
- `TOPIC_NAMES = new Map([...NEEDS.map((n) => [n.value, n.label]), ...services.map((s) => [s.slug, s.name])])` (was `SERVICE_NAMES`). The existing `every((s) => TOPIC_NAMES.has(s))` check stays, so a tab opened before the deploy (14 old slugs plus company, market and budget, which the schema strips) still sends.
- Per lead: `const guess = guessMarket(lead.phone, lead.email); const reply = replyOn(lead);`
  - `marketText`: "Not given", or `${marketLabel(guess.market)} (guessed from the phone number)` / `(guessed from the email address)`.
- `leadRows` (email body and dev echo), in order:
  1. "Name": name
  2. "Needs": `needList(lead.services, (s) => TOPIC_NAMES.get(s) ?? s)`, e.g. "Brand and Build"
  3. "WhatsApp or phone": number or "Not given"
  4. "Email": address or "Not given"
  5. "Market": `marketText`, e.g. "UAE (guessed from the phone number)"
  6. "Message": message
- After the table, when the number can be dialled internationally, a line `<p><a href="https://wa.me/{digits}">Reply on WhatsApp</a></p>`. Digits: drop everything but digits; a `+` or `00` prefix keeps the code; a bare Indian mobile gets `91`; anything else gets no link (the number is in the table). Digits only, so nothing to escape.
- `sourceRows`: its "Market" row uses `marketText`.
- `replyTo: lead.email || undefined`.
- Subject: `` `New lead ${id}: ${lead.name} · ${lead.services.map((s) => TOPIC_NAMES.get(s) ?? s).join(" + ")} · ${guess.market === "not-given" ? "market not given" : marketLabel(guess.market)}${reply === "whatsapp" ? " · WhatsApp only" : ""} · via ${src.slice(0, 60)}` ``. Example: "New lead ML-20260930-014233-k7f2: Anjali Menon · Brand + Build · UAE · WhatsApp only · via google".
- **Register row** (`LEAD_WEBHOOK_URL`). Every column is always present; a field the form no longer asks becomes `"not-given"`, never a missing key:

```json
{
  "id": "ML-20260930-014233-k7f2",
  "time": "2026-09-30T01:42:33.000Z",
  "market": "uae",                 // guess, or "not-given"
  "services": ["brand", "build"],  // need picks (old slugs from stale tabs pass through)
  "budget": "not-given",           // no longer asked
  "attribution": { },              // unchanged
  "name": "Anjali Menon",
  "email": "not-given",            // or the address
  "phone": "+971 50 123 4567",     // or "not-given" (was "")
  "emailed": true,
  "market_from": "phone",          // new: "phone" | "email" | "none"
  "reply_on": "whatsapp",          // new: "whatsapp" | "email" | "both"
  "form": "pick-v1"                // new: form version, to compare lead quality across changes
}
```

  New columns are appended after `emailed`, so a sheet script that writes by position keeps working. The message stays out of the register (the email carries it). The webhook is not live yet (founder), so `phone` moving from `""` to `"not-given"` breaks nothing.
- The PII-free `[lead]` log line: `{ id, market: guess.market, marketFrom: guess.from, reply, source, medium, campaign }`.
- Unchanged: honeypot silent ok, `cleanAttribution` before the parse, the 5-per-hour rate limit, lead id, `after()` register, HEAD 204, 503 without `RESEND_API_KEY`, 502 and 500 codes and copy, `CONTACT_DEV_ECHO`.
- Header comment: new row shape, `services` meaning, `reply_on`, `market_from`, `form`.

### 7.3 `ContactForm.tsx`: fallback text and `ml:lead`

`briefText(lead)` (WhatsApp `?text=` and the mailto body). The WhatsApp and Email lines appear only when given:

```
Hi Marketlube, here's my brief (the website form couldn't send it):

Name: Anjali Menon
Need: Brand and Build
WhatsApp: +971 50 123 4567
Email: anjali@teatoday.in

We are launching a protein snack range in Dubai and need packaging plus a Shopify store.
```

- A message over 1,200 characters is cut at the last space before 1,200 and ends " (shortened to fit)". No ellipsis character.
- Mailto subject: "Project brief from {name}".
- `ml:lead` on success (window CustomEvent, no personal data, same three keys, so `AnalyticsClient` and consent handling are untouched): `{ market: guessMarket(lead.phone, lead.email).market, services: lead.services, budget: "not-given" }`. GA4 `generate_lead.services` now carries grow, brand, build or not-sure.
- Attribution: unchanged (`sessionStorage` "ml-attrib" plus the page path).

### 7.4 Other files

- `src/app/contact/page.tsx`: new hero (§3), `#brief` wrapper, compact NextSteps. Keep `TITLE`, `DESCRIPTION`, `buildMetadata`, `contactPageJsonLd`, `Breadcrumbs`. Drop `next/image`, `services`, `locations`, `LINES`, `PILLAR_TONE`, `TextLink`, `MarketRow`, the office figure and the markets section.
- `src/app/contact/_components/ContactFormLazy.tsx`: no props; `loading: () => <BriefShell />`.
- New `src/app/contact/_components/BriefParts.tsx` (presentational pieces plus `BriefShell`) and `need.module.css`.
- `src/app/contact/_components/NextSteps.tsx`: the compact strip (§5).
- `src/app/contact/_components/OfficeStatus.tsx`: unchanged.
- `src/components/layout/Header.tsx`: when `pathname === "/contact"`, the desktop "Start a project" and the menu's sticky "Start a project" link to `#brief` with `aria-current="page"` (Lenis `anchors: true` and the global `[id] { scroll-margin-top }` handle the scroll). No focus is moved, so no keyboard pops up.
- `src/components/analytics/AnalyticsClient.tsx`: comment only (services now means need picks; budget is "not-given").
- `src/app/privacy-policy/page.tsx`, "What you send us", same PR:
  - Old: "...your name, email address, phone or WhatsApp number (optional), company or brand, the market you sell in, the services you're interested in, a rough budget and your message."
  - New: "When you use the contact form we receive your name, a WhatsApp number or an email address (or both), what you need help with and your message. We use the number's country code or the ending of the email address to guess which market you're in, so the right strategist replies. If you email or WhatsApp us, we receive whatever you include in those messages."
- `docs/MOBILE-DESIGN-PLAN.md`: contact budget 7.5 to 3.5 (the budgets line, the route table, the `/contact` M5 section, the acceptance list); drop "The Kozhikode photo moves below the form" and `enterkeyhint="send"` on the old last field.
- `scripts/mobile-audit.mjs`: `[/^\/contact$/, 3.5]`.
- `docs/SEO-BUILD-STATUS.md`: A7 and D-11 notes get the new register shape; the G15 fixture body becomes `{"services":["grow"],"message":"Test lead from the gate run.","name":"Gate Test","phone":"+91 90000 00000","email":""}` and G15 adds "neither phone nor email → 400".

---

## 8. Build checklist and acceptance

Build in the repo; production builds only in a scratchpad snapshot (SEO-BUILD-STATUS §6); Playwright and Lighthouse through the `heavy` wrapper; never start or stop the :3111 dev server.

1. `npm run check:dashes` and `seo-lint` on a scratchpad build: one H1 containing "Contact Marketlube" and "Calicut & the Gulf"; title and description unchanged; no em dash or spaced en dash in page HTML, the API's emails and errors, or WhatsApp prefills.
2. Playwright at 320, 360, 390, 768, 1024, 1440: no horizontal overflow; all inputs 16 px; all targets ≥ 44 px; at 390 the top row of blocks ends above 664 and the page is ≤ 3.5 screens; at 1440x900 Send's bottom is ≤ 900. Re-measure and correct any number in this spec that moves.
3. Lighthouse mobile on /contact: LCP element is in the hero (capsule or kicker at 390, display at 1440); CLS 0 on a direct load and on a client-side visit from `/` (placeholder shell).
4. JS: `/contact` ≤ today's 292.7 KB gz (§5 method); the form chunk is absent from every other route.
5. Keyboard: full tab walk; Enter on a block toggles; Cmd/Ctrl+Enter sends from the message; a failed submit focuses the first invalid control and announces one summary.
6. Screen readers: VoiceOver iOS and NVDA read "grow, checkbox, not checked, Ads, social, SEO" inside the "What do you need?" group; field boxes announce "Name", "WhatsApp", "Email"; errors are read once.
7. API (with and without `RESEND_API_KEY`, `CONTACT_DEV_ECHO=1` locally): WhatsApp-only lead → register `reply_on: "whatsapp"`, `email: "not-given"`, subject "· WhatsApp only"; email-only lead → `replyTo` set; a stale payload with 14-chip slugs, company, market and budget → accepted; neither phone nor email → 400; empty body → 400; HEAD → 204.
8. Forced colours (Windows High Contrast emulation): block borders, ticks and the checked outline visible.
9. Reduced motion: no word rise, no fades, no shake, static check.

---

## 9. Risks

1. **Lead quality versus volume.** Company, budget and an explicit market are gone; 14 services become 4 needs. The strategist qualifies on the reply or call; the register keeps every column (`not-given` or a guess) and a `form` version, so the founder can compare. If briefs feel too thin after 4 weeks, add one optional "Rough budget" select row in the tile (+64 px), not back to chips. **The founder should confirm he accepts this trade.**
2. **Market guess can be wrong** (expat numbers, a Gulf firm on a .com, a Kerala brand selling in the UAE). It is always labelled "guessed" with its source, `not-given` when unknown, and never shown to the visitor.
3. **WhatsApp-only leads** have no `replyTo`; the team replies from the "Reply on WhatsApp" link in the email. A typo in the only contact detail loses the lead (same as a typo in today's email).
4. **Blocks as controls.** Solid blocks at rest might read as decoration or as "already selected". Mitigations: square tick boxes, "Pick one or more", hover and press feedback, the quiet outline after the first pick, and the "What do you need?" legend right above. Test with 3 to 5 people on a phone; if taps lag, switch the rest state to all-outlined (one CSS change).
5. **`:has()` quiet state** needs Safari 15.4+ / Chrome 105+; where missing, blocks stay solid with ticks (graceful).
6. **Zod 4 object refinement** is skipped after field issues unless `when` is set; covered by the resolver unit test.
7. **Analytics semantics.** GA4 `generate_lead.services` becomes need keys and `budget` becomes `not-given`; the register's `services` column changes meaning at release. Both are inert today (IDs not set), so no history breaks.
8. **CLS on client-side visits** depends on `BriefShell` matching the form; building both from `BriefParts.tsx` makes it structural, but verify with a `/` to `/contact` layout-shift trace at 390 and 1440.
9. **Send disabled until hydration.** If the form chunk fails to load, Send stays disabled; the direct lines above still work, and no PII can leak into a URL. A full no-JS path (form posts to `/api/contact`, route answers a small HTML page) is a possible follow-up, not in this pass.
10. **SEO.** The page loses about 150 words, the markets list and its 7 body links (the footer still links every market page on this URL). Title, description, H1 place, capsule, ContactPage JSON-LD and breadcrumbs stay. It is a brand-navigational page (SEO-KEYWORDS P2).
11. **Headline tone.** "Start a project." is a task, not a greeting; people who came via "Contact" in the footer still see "Contact Marketlube" in the H1 kicker and the direct lines first. If the founder wants warmer, "Let’s talk." fits the same slot on one line at every width.
12. **Laptops below 900 px tall** (1366x768, 1280x800) show the blocks and the top of the tile, with Send one short scroll away.
13. **Privacy policy and docs** must change in the same PR, or the policy lists fields the form no longer collects.
14. **Sketch numbers are not build numbers.** Every y value here comes from a static sketch with the site's tokens and Poppins; re-measure the build (checklist 2) before sign-off.

---

## 10. As built (30 Sep 2026)

Measured on the real page (dev server, Chrome via Playwright), not the sketch. Screenshots: scratchpad `contact-build/final/` (390, 768, 1440; idle, picked, error, submitting, fallback, success, success-indigo) and `contact-build/extra/` (320, 360, 1024, 1280x800, 1366x768, forced colours).

| | Sketch | Built |
|---|---|---|
| 390x844 total | 2,806 px, 3.32 screens | 2,809 px, 3.33 screens |
| 390 first row of blocks ends | under 664 | 621 |
| 390 with error / with fallback | +209 px | 3.46 / 3.60 screens |
| 768x1024 total | 2.26 screens | 3.01 screens (the real footer is taller at 768 than the sketch assumed); the whole form is still in the first screen (Send ends at 913) |
| 1440x900 Send bottom | 841 | 841 (59 px to spare) |
| 1280x800 / 1366x768 Send bottom | 861 / about 90 below the fold | 861 / 836 |
| LCP | display line at 1440 | the capsule at 390 **and** 1440 (the display is split into per-word spans, so each word is its own candidate); transform-only, 60 to 72 ms on a production build |
| CLS | 0 | 0 on a direct load and on a client visit from / (390 and 1440, production build) |
| /contact first-load JS | at or below 292.7 KB gz | 292.5 KB gz; the form chunk is preloaded on /contact only |

Changes from the spec, and why:
- **BriefShell is the page's server-rendered `<Suspense>` fallback**, not ContactFormLazy's `loading` slot. As a `loading` component it shipped in the /contact page chunk (+2.8 KB gz, and zod came with it through lead.ts: 306 KB before the fix). Now ContactFormLazy has no `loading`, the lazy form suspends to `<Suspense fallback={<BriefShell />}>` in page.tsx, and the shell costs no JavaScript. Same behaviour: a client visit shows the shell until the chunk arrives, a direct load swaps it for the form's HTML at the same size (React's inline streaming script does the swap, so without JavaScript only the shell and the noscript line show).
- **NEEDS lives in `needs.ts`** (zod-free), re-exported by lead.ts, so the parts the page renders never pull in zod.
- **Field prefix labels are 6.5rem wide**, not `w-24`: at 96 px "WhatsApp" ran into its placeholder (the sketch used 104 px).
- **The error alert sits above the send row from 768 to 1279** (not at the very bottom), so its links come before Send in both reading and tab order; from 1280 it is the full-width bottom row.
- **Send area at 768 to 1279**: the promise and the privacy note sit side by side on the left (promise first), Send on the right.
- **Success tile**: "Send another brief" shares the row with "See the work"; from 1280 the first pick's word ("brand", "not sure") sits big in the bottom-right corner, sized to its length, like its block. The tile keeps the form's height from md (427 px at 1440, 496 at 768).
- **Resolver core** is `validateLead()` in lead.ts; `scripts/lead.test.mjs` (`node --experimental-strip-types --test scripts/lead.test.mjs`) checks that an empty submit reports services, message, name and reach together, the market guess, the need list and the reply channel.
- A failed submit only scrolls when the first problem is out of view (at 1440 the whole form is on screen).

### 10.1 Review fixes (30 Sep 2026)

- **Phone headline**: "Start a project." has its own size under md, `clamp(2.5rem, 12.4vw, 3.25rem)` (40 px at 320, 45 at 360, 48 at 390, 52 from 420), one line at every width; from md the shared display-l. At 390 the first row of blocks ends at 635 and the page is 3.34 screens.
- **Direct lines at md**: the right column is 18rem (was 17rem), so "hello@marketlube.in" fits its row at 768 (168 px for 157 px of text); kicker and capsule keep their line counts.
- **Form entrance**: `#brief` lifts (transform only, from 0.12 s) instead of fading from 0, so the form is on screen from the first frame.
- **Fallback when a retry can't help** (503, 500, 429): "WhatsApp the brief" (52 px, green) and "Email the brief" (48 px) are the main buttons, full width on phones; Send turns quiet (outlined "Try again"). After a 502 or a dropped connection "Try again" stays the ink button. From 1280 the alert is the tile's first row (the columns move under it), so it comes before Send on screen as in tab order. The links carry what the fields hold now (an edit after the failure goes out); the text is cut by code points, made well-formed (a split emoji or lone surrogate took the page down) and shortened until the encoded link fits (WhatsApp about 6,000 characters, mailto body 1,800). Logic in `_components/fallback.ts`, covered by `scripts/lead.test.mjs`.
- **One request at a time**: a guard in the submit handler; Cmd/Ctrl+Enter and a second click during "Sending" send nothing (1 POST, 1 `ml:lead`, measured). Send stays focusable while sending (`aria-disabled`), so keyboard focus stays on it and lands on "Try again".
- **`ml:lead`** is not fired for a filled honeypot (the thank-you still shows).
- **Phones typed without +** ("91 98470 12345", "971501234567") get their market guess and the "Reply on WhatsApp" link (`normalisePhone` in lead.ts, shared with the route). A phone has at most 15 digits.
- **Errors**: the need checkboxes carry `aria-invalid` and point to the need error; a failed submit scrolls to the question (the need fieldset with its legend, the message with its label, the reply fieldset), never leaving it under the header.
- **Contrast**: field edges ink 45% (3.1:1), hover 70%, invalid solid red, focus solid ink plus a 2 px indigo outline; quiet ticks 0.7 and quiet blurbs 0.9 opacity. Solid blocks lighten a step on hover (fine pointers).
- **Small**: no Name placeholder (it read as a filled value); "privacy policy" never wraps; "What happens next" sits beside its steps only from 1280 (at 1024 the heading broke as "What / happens next").
