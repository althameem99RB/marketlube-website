/**
 * The consultation form's presentational parts, shared by the live form
 * (ConsultForm, in the lazy chunk) and its placeholder (ConsultShell, the
 * section's server-rendered Suspense fallback while that chunk loads), so
 * the two can't drift apart and the swap moves nothing. No hooks, no state
 * and no "use client": the section renders the shell on the server, the
 * form imports the parts on the client.
 *
 * Layout ("Pick, then talk", as /contact): the topics on the dark page, in
 * three owner groups and "Not sure yet", with the line that says who the
 * visitor will meet; then one cream tile with the rest of the questions,
 * the terms, Send and the privacy note.
 *  · phones: one column, in the form's order;
 *  · from 768: the tile's questions in two columns (2 to 5, then 6 to 10),
 *    then the send row; from 1024 each topic group's legend takes a
 *    column of its own.
 *
 * The shell carries the same id="topic-<slug>" on each chip, so a deep link
 * (/people/fidal-p#topic-ads-audit) scrolls to its chip before any
 * JavaScript runs; the form ticks it once it mounts (topicFromHash).
 */
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/cn";
import {
  AGE_BANDS,
  CRM_USE,
  GROUPS,
  SESSIONS,
  TEAM_SIZES,
  TOPICS,
  liveLine,
  topicId,
  type ConsultWith,
  type Owner,
  type TopicSlug,
} from "./consult";
import s from "./consult.module.css";

/* ———————————————— colours ———————————————— */

/** Each owner's colour block: lime for Fidal, cyan for Althameem, tangerine for both, indigo for "Not sure yet" */
export const OWNER_LOOK: Record<Owner, { fill: string; ink: string; quiet: string }> = {
  fidal: { fill: "#c6f432", ink: "#0b0d12", quiet: "#c6f432" },
  althameem: { fill: "#4cc9ff", ink: "#0b0d12", quiet: "#4cc9ff" },
  both: { fill: "#ff6b2c", ink: "#0b0d12", quiet: "#ff6b2c" },
  // white on indigo 8.7:1; the quiet outline in #9d8fff (7.5:1 on the page)
  undecided: { fill: "#280cf2", ink: "#ffffff", quiet: "#9d8fff" },
};

const lookVars = (owner: Owner) => {
  const l = OWNER_LOOK[owner];
  return { "--fill": l.fill, "--ink": l.ink, "--quiet": l.quiet } as CSSProperties;
};

/* ———————————————— chips ———————————————— */

function TickMark() {
  return (
    <svg viewBox="0 0 16 16" fill="none" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  );
}

/**
 * One topic chip, in its owner's colour. The wrapper is the deep-link
 * target (id="topic-<slug>", in the shell too). `input` is the native
 * checkbox (the live form); the shell passes none.
 */
export function TopicChip({ slug, input }: { slug: TopicSlug; input?: ReactNode }) {
  const topic = TOPICS.find((t) => t.slug === slug)!;
  return (
    <label id={topicId(slug)} className={s.chip} style={lookVars(topic.owner)}>
      {input}
      <span aria-hidden className={s.tick}>
        <TickMark />
      </span>
      {topic.label}
    </label>
  );
}

/** One choice on the cream tile: a radio (`round`) or a checkbox chip in ink */
export function ChoiceChip({ label, input, round }: { label: string; input?: ReactNode; round?: boolean }) {
  return (
    <label className={s.choice}>
      {input}
      <span aria-hidden className={s.tick} data-round={round || undefined}>
        <TickMark />
      </span>
      {label}
    </label>
  );
}

/* ———————————————— the topics (dark page) ———————————————— */

export const topicLegendCls = "mb-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 p-0 text-[0.9375rem] font-medium leading-6 text-fg md:mb-4";

/**
 * "What do you want help with?": three owner groups (each a fieldset with
 * its legend), then "Not sure yet" in no group, then the live line. The
 * live form passes `input` (each topic's checkbox), its error node and the
 * live line's text; the shell passes nothing.
 */
export function TopicsField({
  input,
  who = "none",
  error,
  describedBy,
  fieldsetId,
}: {
  input?: (slug: TopicSlug) => ReactNode;
  who?: ConsultWith;
  error?: ReactNode;
  describedBy?: string;
  fieldsetId?: string;
}) {
  const loose = TOPICS.filter((t) => t.group === null);
  return (
    <fieldset id={fieldsetId} aria-describedby={describedBy} className="m-0 min-w-0 border-0 p-0">
      <legend className={topicLegendCls}>
        What do you want help with?
        <span className="text-[0.8125rem] font-normal text-fg-3">Tick one or more</span>
      </legend>
      <div className={s.groups}>
        {GROUPS.map((g) => (
          <fieldset key={g.key} className={s.group}>
            <legend>
              <span aria-hidden className={s.swatch} style={lookVars(g.key)} />
              {g.legend}
            </legend>
            <div className={s.chips}>
              {TOPICS.filter((t) => t.group === g.key).map((t) => (
                <TopicChip key={t.slug} slug={t.slug} input={input?.(t.slug)} />
              ))}
            </div>
          </fieldset>
        ))}
        <div className={s.loose}>
          <div className={s.chips}>
            {loose.map((t) => (
              <TopicChip key={t.slug} slug={t.slug} input={input?.(t.slug)} />
            ))}
          </div>
        </div>
      </div>
      {error}
      <LiveLine who={who} live={Boolean(input)} />
    </fieldset>
  );
}

/** Who the visitor will meet, as they tick (aria-live in the form; plain text in the shell) */
export function LiveLine({ who, live }: { who: ConsultWith; live?: boolean }) {
  const look = who === "none" ? undefined : OWNER_LOOK[who];
  return (
    <p
      {...(live ? { role: "status", "aria-live": "polite" as const } : {})}
      className="mt-4 flex min-h-6 items-center gap-2.5 text-[0.9375rem] leading-6 text-fg"
    >
      <span
        aria-hidden
        className="size-2.5 shrink-0 border border-fg-3"
        style={look ? { backgroundColor: look.fill, borderColor: look.fill } : undefined}
      />
      {liveLine(who)}
    </p>
  );
}

/* ———————————————— the cream tile ———————————————— */

export function ConsultTile({ children }: { children: ReactNode }) {
  return (
    <div className="mt-6 rounded-[8px] bg-[#f1ece2] p-4 text-[#0b0d12] max-[359px]:p-3 md:mt-8 md:rounded-[10px] md:p-6 xl:p-8">
      {children}
    </div>
  );
}

/** The tile's questions: one column on phones, two from 768 (2 to 5 | 6 to 10) */
export function TileColumns({ first, second }: { first: ReactNode; second: ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-x-8 xl:gap-x-12">
      <div className="grid min-w-0 content-start gap-6">{first}</div>
      <div className="grid min-w-0 content-start gap-6">{second}</div>
    </div>
  );
}

export const questionCls = "mb-2 block p-0 text-[0.875rem] font-medium leading-5 text-[#0b0d12]/80";
const hintCls = "font-normal text-[#0b0d12]/62";

/** A chip question: a fieldset with its legend, chips wrapping */
export function ChoiceGroup({
  legend,
  hint,
  children,
  invalid,
  id,
  describedBy,
  after,
}: {
  legend: string;
  hint?: string;
  children: ReactNode;
  invalid?: boolean;
  id?: string;
  describedBy?: string;
  after?: ReactNode;
}) {
  return (
    <fieldset id={id} aria-describedby={describedBy} className={cn("m-0 min-w-0 border-0 p-0", invalid && s.invalid)}>
      <legend className={questionCls}>
        {legend}
        {hint && <span className={hintCls}> {hint}</span>}
      </legend>
      <div className="flex flex-wrap gap-2">{children}</div>
      {after}
    </fieldset>
  );
}

/** A one-line box (input in the form, a same-size span in the shell); 16 px at every width, so iOS never zooms */
export const boxCls =
  "block h-12 w-full min-w-0 rounded-md border bg-[#fbf9f4] px-3.5 text-base text-[#0b0d12] placeholder:text-[#0b0d12]/60 transition-[border-color] duration-hover ease-hover focus-visible:rounded-md! focus-visible:border-[#0b0d12] focus-visible:shadow-none! focus-visible:outline-2! focus-visible:outline-offset-0! focus-visible:outline-[#280cf2]!";
export const noteCls =
  "block h-28 w-full resize-y rounded-md border bg-[#fbf9f4] px-3.5 py-2.5 text-base leading-[1.5] text-[#0b0d12] placeholder:text-[#0b0d12]/60 transition-[border-color] duration-hover ease-hover focus-visible:rounded-md! focus-visible:border-[#0b0d12] focus-visible:shadow-none! focus-visible:outline-2! focus-visible:outline-offset-0! focus-visible:outline-[#280cf2]! md:h-32";
/** Field edges: ink at 45% (3.1:1, WCAG 1.4.11), 70% on hover; solid red when invalid (5.5:1) */
export const edgeCls = (invalid?: boolean) => (invalid ? "border-[#b3261e]" : "border-[#0b0d12]/45 hover:border-[#0b0d12]/70");

/** A text question: its label above the box */
export function TextQuestion({ htmlFor, label, hint, children }: { htmlFor?: string; label: string; hint?: string; children: ReactNode }) {
  const text = (
    <>
      {label}
      {hint && <span className={hintCls}> {hint}</span>}
    </>
  );
  return (
    <div className="min-w-0">
      {htmlFor ? (
        <label htmlFor={htmlFor} className={questionCls}>
          {text}
        </label>
      ) : (
        <span className={questionCls}>{text}</span>
      )}
      {children}
    </div>
  );
}

/* ———————————————— send ———————————————— */

export const SEND_TEXT = "Book on WhatsApp";

export const sendButtonCls =
  "group/btn relative inline-flex h-13 w-full items-center justify-center gap-2.5 overflow-hidden rounded-pill bg-[#0b0d12] px-8 text-[1rem] font-medium text-[#f1ece2] transition-[background-color,scale] duration-hover ease-hover hover:bg-[#280cf2] focus-visible:rounded-pill! active:scale-[0.97] disabled:cursor-default md:w-auto md:min-w-[14rem]";

export function SendLabel() {
  return (
    <>
      <SocialIcon name="whatsapp" className="size-4 shrink-0" />
      {SEND_TEXT}
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-hover-move ease-hover group-hover/btn:translate-x-0.5"
        strokeWidth={2}
      />
    </>
  );
}

/**
 * The terms (above Send), Send, and the privacy note (under it), in that
 * order in the DOM and on screen: phones stack them; from 768 the terms
 * sit beside Send and the privacy note spans the row under both.
 */
export function SendArea({ button, shell }: { button: ReactNode; shell?: boolean }) {
  const linkCls = "whitespace-nowrap text-[#0b0d12] underline decoration-[#0b0d12]/35 underline-offset-4";
  return (
    <div className="mt-7 grid gap-4 border-t border-[#0b0d12]/15 pt-5 md:mt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-x-8 md:pt-6">
      <p className="max-w-[60ch] text-[0.9375rem] leading-[1.5]">
        <span className="font-medium">A paid one-hour session,</span> online or at our office in HiLITE Business Park,
        Calicut, with a written action plan within 24 hours. Free for Marketlube clients. We share the fee and times on
        WhatsApp.
      </p>
      {button}
      <p className="max-w-[86ch] text-[0.8125rem] leading-[1.5] text-[#0b0d12]/70 md:col-span-2">
        Nothing you type is stored on our website: WhatsApp opens with your answers, and they reach us only when you
        press send there. If you&rsquo;ve accepted analytics, we count the request with the topics and choices you
        ticked, never your name, brand, website or note. Please don&rsquo;t share passwords or ad account logins.{" "}
        {shell ? (
          <span className={linkCls}>Privacy policy</span>
        ) : (
          <Link href="/privacy-policy" className={cn(linkCls, "hover:decoration-[#0b0d12]")}>
            Privacy policy
          </Link>
        )}
      </p>
    </div>
  );
}

/* ———————————————— labels for the cream questions ———————————————— */

export const QUESTIONS = {
  brand: { label: "Brand or business name", hint: "(a working name is fine)" },
  age: { legend: "How old is the business?" },
  website: { label: "Website or Instagram", hint: "(optional)" },
  crm: { legend: "Do you use a CRM or ERP?" },
  tools: { legend: "Which ones?" },
  other: { label: "Name the other tool" },
  team: { legend: "Team size" },
  session: { legend: "Online or at our office?" },
  client: { label: "I'm a Marketlube client" },
  name: { label: "Your name" },
  note: { label: "Anything we should know?", hint: "(optional)" },
} as const;

/* ———————————————— placeholder ———————————————— */

/**
 * Static, inert copy of the idle form, built from the same parts at the
 * same sizes: the section's server-rendered Suspense fallback for the lazy
 * form, so it costs no JavaScript. It keeps the chips' ids, so a deep link
 * lands on its chip before the form is there.
 */
export function ConsultShell() {
  const span = (extra?: string) => <span className={cn(boxCls, edgeCls(), "flex items-center", extra)} />;
  return (
    <div aria-hidden inert>
      <TopicsField />
      <ConsultTile>
        <TileColumns
          first={
            <>
              <TextQuestion label={QUESTIONS.brand.label} hint={QUESTIONS.brand.hint}>
                {span()}
              </TextQuestion>
              <ChoiceGroup legend={QUESTIONS.age.legend}>
                {AGE_BANDS.map((o) => (
                  <ChoiceChip key={o.value} label={o.label} round />
                ))}
              </ChoiceGroup>
              <TextQuestion label={QUESTIONS.website.label} hint={QUESTIONS.website.hint}>
                {span()}
              </TextQuestion>
              <ChoiceGroup legend={QUESTIONS.crm.legend}>
                {CRM_USE.map((o) => (
                  <ChoiceChip key={o.value} label={o.label} round />
                ))}
              </ChoiceGroup>
            </>
          }
          second={
            <>
              <ChoiceGroup legend={QUESTIONS.team.legend}>
                {TEAM_SIZES.map((o) => (
                  <ChoiceChip key={o.value} label={o.label} round />
                ))}
              </ChoiceGroup>
              <ChoiceGroup legend={QUESTIONS.session.legend}>
                {SESSIONS.map((o) => (
                  <ChoiceChip key={o.value} label={o.label} round />
                ))}
              </ChoiceGroup>
              <div>
                <ChoiceChip label={QUESTIONS.client.label} />
              </div>
              <TextQuestion label={QUESTIONS.name.label}>{span()}</TextQuestion>
              <TextQuestion label={QUESTIONS.note.label} hint={QUESTIONS.note.hint}>
                <span className={cn(noteCls, edgeCls(), "resize-none")} />
              </TextQuestion>
            </>
          }
        />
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
      </ConsultTile>
    </div>
  );
}
