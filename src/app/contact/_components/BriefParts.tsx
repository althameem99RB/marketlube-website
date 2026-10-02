/**
 * Presentational parts of the /contact brief ("Pick, then talk"), shared by
 * the live form (ContactForm, in the lazy chunk) and its placeholder
 * (BriefShell, the page's server-rendered Suspense fallback while the form
 * chunk loads). Both are built from these parts, so they
 * cannot drift apart and a visit from another page shows no layout shift.
 * No hooks, no state and no "use client": the page renders it on the
 * server, the form imports it on the client.
 *
 * Layout: the four need blocks sit on the dark page; one cream tile under
 * them holds the message, the name, the reply fields and Send.
 *  · phones: one column (message, name, WhatsApp, email, then Send);
 *  · 768 to 1279: message | name and reply, then a full-width send row;
 *  · 1280 and up: message | name and reply | promise, privacy and Send.
 */
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { NEEDS, type NeedValue } from "./needs";
import s from "./need.module.css";

/** Each block's line ("Ads, social, SEO"): one source with the brief's text (needs.ts) */
const BLURB = Object.fromEntries(NEEDS.map((n) => [n.value, n.blurb])) as Record<NeedValue, string>;

/** How each need looks: the word on the block, its blurb and its colours */
export const NEED_LOOK: Record<NeedValue, { word: string; blurb: string; fill: string; ink: string; quiet: string }> = {
  grow: { word: "grow", blurb: BLURB.grow, fill: "#c6f432", ink: "#0b0d12", quiet: "#c6f432" },
  brand: { word: "brand", blurb: BLURB.brand, fill: "#ff6b2c", ink: "#0b0d12", quiet: "#ff6b2c" },
  build: { word: "build", blurb: BLURB.build, fill: "#4cc9ff", ink: "#0b0d12", quiet: "#4cc9ff" },
  // white on indigo 8.7:1; the quiet outline in #9d8fff (7.5:1 on the page)
  "not-sure": { word: "not sure", blurb: BLURB["not-sure"], fill: "#280cf2", ink: "#ffffff", quiet: "#9d8fff" },
};

export const NEED_VALUES = NEEDS.map((n) => n.value);

/** Message placeholder that follows the picks (a hint only; the label never changes) */
export function messageHint(picks: readonly string[]) {
  if (picks.length === 1) {
    switch (picks[0]) {
      case "grow":
        return "What you sell, where, and how your ads or socials are doing today.";
      case "brand":
        return "What the brand is, who it’s for, and what needs a new look.";
      case "build":
        return "What it needs to do. A website, a store, a CRM, an app?";
      case "not-sure":
        return "Where the business is today, and where you want it in a year.";
    }
  }
  return "What are you working on, and what would a great result look like?";
}

/* ———————————————— Need blocks ———————————————— */

export const needGridCls = s.grid;

export function NeedLegend({ as: Tag = "legend" }: { as?: "legend" | "p" }) {
  return (
    <Tag className="mb-2.5 flex items-baseline gap-2.5 p-0 text-[0.9375rem] font-medium leading-6 text-fg md:mb-3">
      What do you need?
      <span className="text-[0.8125rem] font-normal text-fg-3">Pick one or more</span>
    </Tag>
  );
}

/**
 * One block. `input` is the native checkbox (the live form); the shell
 * passes none. `ids` off in the shell, so ids never repeat.
 */
export function NeedBlock({ need, input, ids = true }: { need: NeedValue; input?: ReactNode; ids?: boolean }) {
  const look = NEED_LOOK[need];
  const id = `lead-need-${need}`;
  return (
    <label
      className={s.block}
      style={{ "--fill": look.fill, "--ink": look.ink, "--quiet": look.quiet } as CSSProperties}
    >
      {input}
      <span id={ids ? `${id}-blurb` : undefined} className={s.blurb}>
        {look.blurb}
      </span>
      <span id={ids ? `${id}-word` : undefined} className={s.word} data-descender={/[gjpqy]/.test(look.word) || undefined}>
        {look.word}
      </span>
      <span aria-hidden className={s.tick}>
        <svg viewBox="0 0 16 16" fill="none" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
        </svg>
      </span>
    </label>
  );
}

/* ———————————————— The cream tile ———————————————— */

export function TileGrid({ children }: { children: ReactNode }) {
  return (
    <div className="mt-2 grid gap-4 rounded-[8px] bg-[#f1ece2] p-4 text-[#0b0d12] max-[359px]:p-3 md:mt-2.5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-x-5 md:gap-y-5 md:rounded-[10px] md:p-5 xl:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)] xl:gap-x-6 xl:p-6">
      {children}
    </div>
  );
}

/**
 * The message label: a 44 px tap target around its 20 px line (it was 20 px tall, under WCAG
 * 2.5.8's 24). The negative margins keep the line and the box under it where they were: 12 px
 * up into the tile's padding, 4 px under the box's top edge (the box comes later, so it keeps
 * that strip). The shell's copy uses it too, so the swap to the form moves nothing.
 */
export const messageLabelCls =
  "-mb-1 -mt-3 flex min-h-11 items-center text-[0.8125rem] font-medium leading-5 text-[#0b0d12]/75";

/**
 * Field edges: ink at 45% on the field fill (3.1:1, WCAG 1.4.11), 70% on
 * hover, solid ink plus a 2 px indigo outline on focus, solid red when
 * invalid (5.5:1). The shell uses the resting edge.
 */
export const fieldEdgeCls = "border-[#0b0d12]/45";

/** The message box (textarea in the form, a same-size span in the shell) */
export const messageBoxCls =
  "block h-28 w-full resize-none rounded-md border bg-[#fbf9f4] px-3.5 py-2.5 text-base leading-[1.5] text-[#0b0d12] placeholder:text-[#0b0d12]/60 transition-[border-color] duration-hover ease-hover md:h-auto md:min-h-[9.5rem] md:flex-1 md:resize-y";

/** Field frame: a one-line box with its real label as a visible prefix */
export function FieldBox({
  id,
  label,
  invalid,
  shell,
  children,
}: {
  id: string;
  label: string;
  invalid?: boolean;
  shell?: boolean;
  children: ReactNode;
}) {
  // under 360 px (Slide Over, 320 px phones) a slimmer label (13 px, so "WhatsApp" still fits its
  // 72 px) leaves the placeholders room: "+91 or +971 number" and "you@company.com" end inside the box
  const labelCls =
    "flex w-[6.5rem] shrink-0 items-center self-stretch pl-3.5 text-[0.875rem] font-medium text-[#0b0d12]/70 max-[359px]:w-[5rem] max-[359px]:pl-2 max-[359px]:text-[0.8125rem]";
  return (
    <div
      className={cn(
        "flex h-12 items-center rounded-md border bg-[#fbf9f4] transition-[border-color] duration-hover ease-hover focus-within:border-[#0b0d12] focus-within:outline-2 focus-within:outline-offset-0 focus-within:outline-[#280cf2]",
        invalid ? "border-[#b3261e]" : cn(fieldEdgeCls, "hover:border-[#0b0d12]/70"),
      )}
    >
      {shell ? (
        <span className={labelCls}>{label}</span>
      ) : (
        <label htmlFor={id} className={labelCls}>
          {label}
        </label>
      )}
      {children}
    </div>
  );
}

/** One-line input inside a FieldBox; 16 px at every width, so iOS never zooms */
export const fieldInputCls =
  "h-full min-w-0 flex-1 bg-transparent pr-3.5 text-base text-[#0b0d12] placeholder:text-[#0b0d12]/60 focus-visible:rounded-none! focus-visible:shadow-none! focus-visible:outline-none! max-[359px]:pr-2.5";

export function ReplyLegend({ as: Tag = "legend" }: { as?: "legend" | "p" }) {
  return (
    <Tag className="mb-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 p-0 text-[0.8125rem] font-medium leading-5 text-[#0b0d12]/75">
      Where should we reply?
      <span className="font-normal text-[#0b0d12]/62">One is enough</span>
    </Tag>
  );
}

/* ———————————————— Send area ———————————————— */

export const sendButtonCls =
  "group/btn relative inline-flex h-13 w-full items-center justify-center overflow-hidden rounded-pill bg-[#0b0d12] px-8 text-[1rem] font-medium text-[#f1ece2] transition-[background-color,border-color,scale] duration-hover ease-hover hover:bg-[#280cf2] focus-visible:rounded-pill! active:scale-[0.97] md:w-auto md:min-w-[12.5rem] xl:w-full";

/** Send as the quiet second choice ("Try again" when a retry can't help and the fallback leads) */
export const sendQuietCls =
  "border-[1.5px] border-[#0b0d12]/25 bg-transparent text-[#0b0d12] hover:border-[#0b0d12]/60 hover:bg-[#0b0d12]/[0.05]";

/**
 * Send's words, the same in the form and the placeholder: in WhatsApp mode
 * (site.contact.mode) Send opens WhatsApp with the brief typed in, so it says so
 */
export const SEND_TEXT = site.contact.mode === "whatsapp" ? "Send on WhatsApp" : "Send brief";

export function SendLabel({ text = SEND_TEXT }: { text?: string }) {
  return (
    <span className="relative flex items-center gap-2">
      {text}
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-hover-move ease-hover group-hover/btn:translate-x-0.5"
        strokeWidth={2}
      />
    </span>
  );
}

/**
 * Promise, privacy, then Send (DOM and tab order). Phones: Send first
 * (right under the email field), then the promise and the note. 768 to
 * 1279: the two notes on the left, Send on the right. 1280 and up: the
 * third column, promise at the top and Send at the bottom. `alertAbove`:
 * from 1280 the error alert is a full-width first row of the tile (so it
 * comes before Send on screen, as it does in tab order), and the three
 * columns move to the second row.
 */
export function SendArea({ button, shell, alertAbove }: { button: ReactNode; shell?: boolean; alertAbove?: boolean }) {
  const privacyCls = "whitespace-nowrap text-[#0b0d12] underline decoration-[#0b0d12]/35 underline-offset-4";
  return (
    <div
      className={cn(
        "flex flex-col-reverse gap-3 md:col-span-full md:flex-row md:items-center md:justify-between md:gap-6 xl:col-span-1 xl:col-start-3 xl:row-start-1 xl:flex-col xl:items-stretch xl:gap-4",
        alertAbove && "xl:row-start-2",
      )}
    >
      <div className="grid gap-2 md:max-w-[36rem] md:flex-1 md:grid-cols-2 md:gap-5 xl:flex xl:max-w-none xl:flex-col xl:gap-3">
        <p className="text-[0.875rem] leading-[1.45] xl:text-[0.9375rem]">
          <span className="font-medium">A strategist, not a bot,</span> reads every brief and replies within one working
          day.
        </p>
        <p className="text-[0.8125rem] leading-[1.45] text-[#0b0d12]/65 xl:mt-auto">
          By sending this you agree to our{" "}
          {shell ? (
            <span className={privacyCls}>privacy policy</span>
          ) : (
            <Link href="/privacy-policy" className={cn(privacyCls, "hover:decoration-[#0b0d12]")}>
              privacy policy
            </Link>
          )}
          . No newsletters, no spam.
        </p>
      </div>
      {button}
    </div>
  );
}

/* ———————————————— Placeholder ———————————————— */

/**
 * Static, inert copy of the idle form, the same parts at the same sizes:
 * the page's server-rendered Suspense fallback for the lazy form, so it
 * costs no JavaScript. It shows until the form chunk is there (on a
 * client-side visit), and a direct load swaps it for the form's HTML before
 * hydration, at the same size.
 */
export function BriefShell() {
  return (
    <div aria-hidden inert>
      <fieldset className="m-0 min-w-0 border-0 p-0">
        <NeedLegend />
        <div className={needGridCls}>
          {NEED_VALUES.map((need) => (
            <NeedBlock key={need} need={need} ids={false} />
          ))}
        </div>
      </fieldset>
      <TileGrid>
        <div className="flex min-w-0 flex-col">
          <span className={messageLabelCls}>Tell us a little more</span>
          <span className={cn(messageBoxCls, fieldEdgeCls, "text-[#0b0d12]/60")}>{messageHint([])}</span>
        </div>
        <div className="min-w-0">
          <FieldBox id="" label="Name" shell>
            <span className={cn(fieldInputCls, "flex items-center")} />
          </FieldBox>
          <fieldset className="m-0 mt-4 min-w-0 border-0 p-0">
            <ReplyLegend />
            <FieldBox id="" label="WhatsApp" shell>
              <span className={cn(fieldInputCls, "flex items-center text-[#0b0d12]/60")}>+91 or +971 number</span>
            </FieldBox>
            <div className="mt-2">
              <FieldBox id="" label="Email" shell>
                <span className={cn(fieldInputCls, "flex items-center text-[#0b0d12]/60")}>you@company.com</span>
              </FieldBox>
            </div>
          </fieldset>
        </div>
        <SendArea
          shell
          button={
            <div className="md:shrink-0">
              <span className={sendButtonCls}>
                <SendLabel />
              </span>
            </div>
          }
        />
      </TileGrid>
    </div>
  );
}
