"use client";

/**
 * The /contact brief ("Pick, then talk"): four need blocks on the dark page
 * (native checkboxes under solid colour blocks), then one cream tile with a
 * line about the project, a name and a WhatsApp number or an email (one is
 * enough). Parts are shared with the placeholder (BriefParts), so a
 * client-side visit shows no shift. Validation is the shared lead.ts schema
 * through a tiny resolver (no extra dependency); the server re-validates.
 *
 * States: idle, submitting (spinner and label roll), success (one solid
 * tile in the colour of the first pick, with a drawn check) or error. A
 * failed submit focuses the first problem and sets one polite live-region
 * line; each field's error is tied to it with aria-describedby (no burst of
 * role="alert"). When the server can't send (no mail key, provider down,
 * rate limit, offline) the alert offers the brief pre-filled on WhatsApp
 * and email (built from what the fields hold now, so an edit after the
 * failure goes out too), so a lead is never lost and never shown a fake
 * "sent". When a retry can't help (no mail key, rate limit, server error)
 * those two links are the main action and "Try again" goes quiet; after a
 * provider error or a dropped connection "Try again" stays the main button.
 *
 * Before hydration Send is disabled (it looks the same), so a tap can never
 * submit the form natively and put a name or number in a URL. While a brief
 * is sending, Send stays focusable (aria-disabled, so keyboard focus is
 * never dropped to the page) and one guard lets only one request out,
 * whatever triggered it (a click, Enter, Cmd/Ctrl+Enter).
 * Keyboard: Space or Enter toggles a block (Enter never submits);
 * Cmd/Ctrl+Enter sends from the message. Touch keyboards: Enter in Name and
 * WhatsApp moves on; Enter in Email ("send") submits.
 *
 * Attribution (A7): on submit the session's first-touch data (sessionStorage
 * "ml-attrib": UTM tags, click IDs, referrer, landing page) plus the current
 * path ride along as `attribution`. On success the form fires `ml:lead` on
 * window ({ market, services, budget }, no personal data; the market is
 * the guess, the budget "not-given") for the analytics layer to count; not
 * for a filled honeypot (the server's silent ok for bots is not a lead).
 */
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useForm, useWatch, type Control, type FieldErrors, type Resolver } from "react-hook-form";
import { AnimatePresence, m, useAnimationControls, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { AlertCircle, ArrowRight, Loader2, Mail } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ease } from "@/components/motion/MotionProvider";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import {
  ATTRIBUTION_STORAGE_KEY,
  NOT_GIVEN,
  cleanAttribution,
  guessMarket,
  replyOn,
  validateLead,
  type Attribution,
  type Lead,
  type LeadInput,
} from "./lead";
import {
  FieldBox,
  NEED_LOOK,
  NEED_VALUES,
  NeedBlock,
  NeedLegend,
  ReplyLegend,
  SendArea,
  SendLabel,
  TileGrid,
  fieldEdgeCls,
  fieldInputCls,
  messageBoxCls,
  messageHint,
  messageLabelCls,
  needGridCls,
  sendButtonCls,
  sendQuietCls,
} from "./BriefParts";
import { MAIL_BODY_MAX, WHATSAPP_TEXT_MAX, briefText, encodeText } from "./fallback";

type FormValues = LeadInput & { reach?: string };

/** Session first-touch attribution + the page the brief is sent from */
function readAttribution(): Attribution {
  let stored: unknown = null;
  try {
    stored = JSON.parse(window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY) ?? "null");
  } catch {
    // storage blocked or malformed: the lead still goes, just without a source
  }
  return cleanAttribution({ ...(stored && typeof stored === "object" ? stored : {}), page: window.location.pathname });
}

/** zod → react-hook-form (first issue per field; "reach" = neither WhatsApp nor email) */
const resolver: Resolver<FormValues, unknown, Lead> = async (values) => {
  const result = validateLead(values);
  if (result.ok) return { values: result.data, errors: {} };
  const errors: FieldErrors<FormValues> = {};
  for (const [key, message] of Object.entries(result.errors)) {
    (errors as Record<string, { type: string; message: string }>)[key] = { type: "validate", message };
  }
  return { values: {}, errors };
};

/**
 * First problem first: the order a failed submit focuses and reads them.
 * `show` is what is scrolled into view: the question with its control (the
 * need fieldset with its legend, the message with its label, the reply
 * fieldset), so the question is never left under the sticky header.
 */
const ERROR_ORDER = [
  { key: "services", focus: "lead-need-grow", show: "lead-need", say: "what you need" },
  { key: "message", focus: "lead-message", show: "lead-message-col", say: "a line about the project" },
  { key: "name", focus: "lead-name", show: "lead-name", say: "your name" },
  { key: "phone", focus: "lead-phone", show: "lead-reach", say: "your WhatsApp number" },
  { key: "email", focus: "lead-email", show: "lead-reach", say: "your email" },
  { key: "reach", focus: "lead-phone", show: "lead-reach", say: "a WhatsApp number or an email" },
] as const;

/** Failures a retry can't fix (no mail key, rate limit, server error): the fallback leads */
const FALLBACK_FIRST = new Set([429, 500, 503]);

/** One-line fields in keyboard order (Enter walks through them on touch) */
const TEXT_FIELDS = ["lead-name", "lead-phone", "lead-email"];

type Status = "idle" | "submitting" | "success" | "error";
type Sent = { name: string; phone: string; email: string; services: string[] };

const subscribeNothing = () => () => {};

/** "a", "a and b", "a, b and c" */
function joinWords(words: string[]) {
  return words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`;
}

function ErrorText({ id, message, onDark }: { id: string; message?: string; onDark?: boolean }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <m.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: ease.out }}
          className={cn(
            "mt-1.5 flex items-start gap-1.5 text-[0.8125rem] leading-[1.4]",
            onDark ? "text-[#ff9b8a]" : "text-[#b3261e]",
          )}
        >
          <AlertCircle aria-hidden className="mt-px size-3.5 shrink-0" strokeWidth={2} />
          {message}
        </m.p>
      )}
    </AnimatePresence>
  );
}

/* ———————————————— Form ———————————————— */

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [sent, setSent] = useState<Sent | null>(null);
  /** Set when the server couldn't take the brief: powers the fallback links */
  const [unsent, setUnsent] = useState<Lead | null>(null);
  /** HTTP status of the last failure (0 = no answer: offline or blocked) */
  const [failCode, setFailCode] = useState(0);
  const [summary, setSummary] = useState("");
  const [doneHeight, setDoneHeight] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const focusNeedOnMount = useRef(false);
  const alertRef = useRef<HTMLDivElement>(null);
  /** One request at a time, whatever sends it (click, Enter, Cmd/Ctrl+Enter) */
  const inFlight = useRef(false);
  const shake = useAnimationControls();
  const lenis = useLenis();
  // false in the server HTML and while hydrating: Send stays disabled until the form works
  const hydrated = useSyncExternalStore(subscribeNothing, () => true, () => false);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    clearErrors,
    control,
    formState: { errors },
  } = useForm<FormValues, unknown, Lead>({
    resolver,
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldFocusError: false,
    defaultValues: { services: [], message: "", name: "", phone: "", email: "", website: "" },
  });

  // Arriving from the closing card's asking tile (/contact?need=grow|brand|build, a pointer
  // click on a question): pre-pick that need once, only while nothing is picked yet
  useEffect(() => {
    const need = new URLSearchParams(window.location.search).get("need");
    if (need && (NEED_VALUES as readonly string[]).includes(need) && (getValues("services") ?? []).length === 0) {
      setValue("services", [need]);
    }
  }, [getValues, setValue]);

  const picks = useWatch({ control, name: "services" }) ?? [];
  const submitting = status === "submitting";
  const fallbackFirst = status === "error" && !!unsent && FALLBACK_FIRST.has(failCode);

  // "reach" is not a field, so typing a number or an email clears it here
  const clearReach = () => {
    const { phone, email } = getValues();
    if (errors.reach && (String(phone ?? "").trim() || String(email ?? "").trim())) clearErrors("reach");
  };

  function navOffset() {
    return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 64;
  }

  function bringIntoView(el: HTMLElement, gap: number) {
    const top = el.getBoundingClientRect().top;
    const nav = navOffset();
    if (top >= nav + 16 && top <= window.innerHeight - 96) return;
    const offset = -(nav + gap);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) lenis.scrollTo(el, { offset, duration: 0.8, immediate: reduce });
    else window.scrollTo({ top: top + window.scrollY + offset });
  }

  function nudge() {
    void shake.start({ x: [0, -10, 9, -6, 4, 0], transition: { duration: 0.45, ease: "easeOut" } });
  }

  function announce(text: string) {
    // clear first, so the same message is read again on a second attempt
    setSummary("");
    window.setTimeout(() => setSummary(text), 60);
  }

  const onInvalid = (errs: FieldErrors<FormValues>) => {
    const found = ERROR_ORDER.filter((e) => errs[e.key]);
    if (!found.length) return;
    const el = document.getElementById(found[0].focus);
    if (el) {
      el.focus({ preventScroll: true });
      bringIntoView(document.getElementById(found[0].show) ?? el, 24);
    }
    const things = joinWords(found.map((e) => e.say));
    announce(found.length === 1 ? `Check one thing: ${things}.` : `Check ${found.length} things: ${things}.`);
    nudge();
  };

  const onSubmit = async (lead: Lead) => {
    setStatus("submitting");
    setErrorMessage("");
    setUnsent(null);
    setFailCode(0);
    setSummary("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, attribution: readAttribution() }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && json?.ok) {
        // Conversion signal for the analytics layer: no personal data. A
        // filled honeypot gets the same thank-you (bots learn nothing) but
        // is not counted: the server dropped it.
        if (!lead.website) {
          window.dispatchEvent(
            new CustomEvent("ml:lead", {
              detail: { market: guessMarket(lead.phone, lead.email).market, services: lead.services, budget: NOT_GIVEN },
            }),
          );
        }
        // from md the thank-you tile keeps the form's height, so nothing below jumps
        setDoneHeight(formRef.current?.getBoundingClientRect().height ?? 0);
        setSent({ name: lead.name, phone: lead.phone, email: lead.email, services: lead.services });
        setStatus("success");
        requestAnimationFrame(() => rootRef.current && bringIntoView(rootRef.current, 16));
        return;
      }
      setErrorMessage(
        res.status === 429
          ? "Too many messages from this network. WhatsApp or email your brief instead. Nothing you typed is lost."
          : (json?.error ??
              (res.status === 400
                ? "Some fields look invalid. Check and try again."
                : "Your brief didn’t go through on our side. WhatsApp or email it instead. Nothing you typed is lost.")),
      );
      // Anything but a validation reply means the brief is stuck: offer the
      // pre-filled WhatsApp / email routes
      if (res.status !== 400) setUnsent(lead);
      setFailCode(res.status);
      setStatus("error");
      nudge();
    } catch {
      setErrorMessage("Couldn’t reach our server. WhatsApp or email your brief instead. Nothing you typed is lost.");
      setUnsent(lead);
      setFailCode(0);
      setStatus("error");
      nudge();
    }
  };

  /** One request at a time: a second submit while one is out does nothing */
  const onFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    if (inFlight.current) {
      e.preventDefault();
      return;
    }
    inFlight.current = true;
    try {
      await handleSubmit(onSubmit, onInvalid)(e);
    } finally {
      inFlight.current = false;
    }
  };

  // The alert (with the fallback links) must be seen: scroll only when it
  // landed out of view (at 1440, 768 and on phones it lands on screen)
  useEffect(() => {
    if (status === "error" && alertRef.current) bringIntoView(alertRef.current, 24);
  }, [status]); // bringIntoView reads the DOM at call time; only a new status matters

  function sendAnother() {
    const { name, phone, email } = getValues();
    reset({ services: [], message: "", name, phone, email, website: "" });
    focusNeedOnMount.current = true;
    setSent(null);
    setStatus("idle");
  }

  /** Touch: Enter in Name / WhatsApp moves on; Enter in Email submits (the key reads "send") */
  function onFieldEnter(e: KeyboardEvent<HTMLFormElement>) {
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    const t = e.target;
    if (t instanceof HTMLTextAreaElement && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      if (!inFlight.current) e.currentTarget.requestSubmit();
      return;
    }
    if (!(t instanceof HTMLInputElement)) return;
    if (t.type === "checkbox") {
      // Enter toggles a block like Space, and never submits
      e.preventDefault();
      t.click();
      return;
    }
    const i = TEXT_FIELDS.indexOf(t.id);
    if (i < 0 || i === TEXT_FIELDS.length - 1 || !window.matchMedia("(pointer: coarse)").matches) return;
    e.preventDefault();
    document.getElementById(TEXT_FIELDS[i + 1])?.focus();
  }

  const setFormRef = (el: HTMLFormElement | null) => {
    formRef.current = el;
    if (el && focusNeedOnMount.current) {
      focusNeedOnMount.current = false;
      requestAnimationFrame(() => document.getElementById("lead-need-grow")?.focus({ preventScroll: true }));
    }
  };

  const invalid = (key: keyof FormValues) => (errors[key] ? true : undefined);
  const describedBy = (...ids: (string | false | undefined)[]) => ids.filter(Boolean).join(" ") || undefined;
  const reachError = errors.reach?.message;

  return (
    // data-clarity-mask: Microsoft Clarity masks everything typed or shown in the
    // form, whatever the project's masking setting (privacy policy #cookies)
    <div ref={rootRef} data-clarity-mask="True" className="relative">
      <p id="brief-status" role="status" aria-live="polite" className="sr-only">
        {summary}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        {status === "success" && sent ? (
          <Success key="success" sent={sent} minHeight={doneHeight} onAnother={sendAnother} />
        ) : (
          <m.form
            key="form"
            ref={setFormRef}
            noValidate
            method="post"
            aria-labelledby="contact-h1"
            onSubmit={onFormSubmit}
            onKeyDown={onFieldEnter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2, ease: ease.out } }}
            transition={{ duration: 0.3, ease: ease.out }}
          >
            {/* 1. What they need: four blocks on the dark page */}
            <fieldset
              id="lead-need"
              aria-describedby={errors.services ? "lead-need-error" : undefined}
              className="m-0 min-w-0 border-0 p-0"
            >
              <NeedLegend />
              <div className={needGridCls}>
                {NEED_VALUES.map((need) => (
                  <NeedBlock
                    key={need}
                    need={need}
                    input={
                      <input
                        type="checkbox"
                        value={need}
                        id={`lead-need-${need}`}
                        aria-labelledby={`lead-need-${need}-word`}
                        aria-describedby={describedBy(`lead-need-${need}-blurb`, errors.services && "lead-need-error")}
                        aria-invalid={invalid("services")}
                        className="sr-only"
                        {...register("services")}
                      />
                    }
                  />
                ))}
              </div>
              <ErrorText id="lead-need-error" message={errors.services?.message} onDark />
            </fieldset>

            {/* 2. The talk tile */}
            <TileGrid>
              <div id="lead-message-col" className="flex min-w-0 flex-col">
                <label htmlFor="lead-message" className={messageLabelCls}>
                  Tell us a little more
                </label>
                <textarea
                  id="lead-message"
                  rows={4}
                  maxLength={5000}
                  data-lenis-prevent
                  placeholder={messageHint(picks)}
                  aria-invalid={invalid("message")}
                  aria-describedby={errors.message ? "lead-message-error" : undefined}
                  className={cn(
                    messageBoxCls,
                    errors.message ? "border-[#b3261e]" : cn(fieldEdgeCls, "hover:border-[#0b0d12]/70"),
                    "focus-visible:rounded-md! focus-visible:border-[#0b0d12] focus-visible:shadow-none! focus-visible:outline-2! focus-visible:outline-offset-0! focus-visible:outline-[#280cf2]!",
                  )}
                  {...register("message")}
                />
                <ErrorText id="lead-message-error" message={errors.message?.message} />
              </div>

              <div className="min-w-0">
                <FieldBox id="lead-name" label="Name" invalid={!!errors.name}>
                  <input
                    id="lead-name"
                    type="text"
                    autoComplete="name"
                    autoCapitalize="words"
                    enterKeyHint="next"
                    maxLength={120}
                    aria-invalid={invalid("name")}
                    aria-describedby={errors.name ? "lead-name-error" : undefined}
                    className={fieldInputCls}
                    {...register("name")}
                  />
                </FieldBox>
                <ErrorText id="lead-name-error" message={errors.name?.message} />

                <fieldset
                  id="lead-reach"
                  aria-describedby={reachError ? "lead-reach-error" : undefined}
                  className="m-0 mt-4 min-w-0 border-0 p-0"
                >
                  <ReplyLegend />
                  <FieldBox id="lead-phone" label="WhatsApp" invalid={!!errors.phone || !!reachError}>
                    <input
                      id="lead-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      enterKeyHint="next"
                      maxLength={40}
                      placeholder="+91 or +971 number"
                      aria-invalid={errors.phone || reachError ? true : undefined}
                      aria-describedby={describedBy(errors.phone && "lead-phone-error", reachError && "lead-reach-error")}
                      className={fieldInputCls}
                      {...register("phone", { onChange: clearReach })}
                    />
                  </FieldBox>
                  <ErrorText id="lead-phone-error" message={errors.phone?.message} />
                  <div className="mt-2">
                    <FieldBox id="lead-email" label="Email" invalid={!!errors.email || !!reachError}>
                      <input
                        id="lead-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="send"
                        maxLength={200}
                        placeholder="you@company.com"
                        aria-invalid={errors.email || reachError ? true : undefined}
                        aria-describedby={describedBy(errors.email && "lead-email-error", reachError && "lead-reach-error")}
                        className={fieldInputCls}
                        {...register("email", { onChange: clearReach })}
                      />
                    </FieldBox>
                  </div>
                  <ErrorText id="lead-email-error" message={errors.email?.message} />
                  <ErrorText id="lead-reach-error" message={reachError} />
                </fieldset>

                {/* Honeypot: off-screen, skipped by keyboard and screen readers */}
                <div aria-hidden className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor="lead-website">Website</label>
                  <input id="lead-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
                </div>
              </div>

              <AnimatePresence initial={false}>
                {status === "error" && errorMessage && (
                  <m.div
                    key="alert"
                    ref={alertRef}
                    role="alert"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: ease.out }}
                    className="rounded-md bg-[#b3261e]/[0.08] px-4 py-3 text-[0.875rem] leading-[1.45] text-[#8c1d17] md:col-span-full xl:row-start-1"
                  >
                    <p className="flex items-start gap-2.5">
                      <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
                      {errorMessage}
                    </p>
                    {unsent && <Fallback control={control} snapshot={unsent} primary={fallbackFirst} />}
                  </m.div>
                )}
              </AnimatePresence>

              <SendArea
                alertAbove={status === "error" && !!errorMessage}
                button={
                  <m.div animate={shake} className="md:shrink-0">
                    {/* Disabled only before hydration. While sending it stays
                        focusable (aria-disabled): the onFormSubmit guard stops
                        a second request, and keyboard focus stays here */}
                    <button
                      type="submit"
                      disabled={!hydrated}
                      aria-disabled={submitting || undefined}
                      aria-busy={submitting || undefined}
                      className={cn(sendButtonCls, fallbackFirst && sendQuietCls, submitting && "cursor-wait")}
                    >
                      <AnimatePresence mode="popLayout" initial={false}>
                        <m.span
                          key={submitting ? "sending" : status === "error" ? "again" : "idle"}
                          initial={{ y: "120%", opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: "-120%", opacity: 0 }}
                          transition={{ duration: 0.3, ease: ease.out }}
                          className="relative flex"
                        >
                          {submitting ? (
                            <span className="flex items-center gap-2">
                              <Loader2 aria-hidden className="size-4 animate-spin" strokeWidth={2.25} />
                              Sending
                            </span>
                          ) : (
                            <SendLabel text={status === "error" ? "Try again" : "Send brief"} />
                          )}
                        </m.span>
                      </AnimatePresence>
                    </button>
                  </m.div>
                }
              />
            </TileGrid>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ———————————————— Fallback (server couldn't take the brief) ———————————————— */

/**
 * The brief pre-filled on WhatsApp and email. Built from what the fields
 * hold now (an edit after the failure goes out too); while they don't
 * validate, from the brief as it was sent. `primary` when a retry can't
 * help: the two links become the main buttons (full width on phones).
 */
function Fallback({
  control,
  snapshot,
  primary,
}: {
  control: Control<FormValues, unknown, Lead>;
  snapshot: Lead;
  primary: boolean;
}) {
  const live = validateLead(useWatch({ control }));
  const lead = live.ok ? live.data : snapshot;
  const wa = encodeText(briefText(lead, WHATSAPP_TEXT_MAX));
  const body = encodeText(briefText(lead, MAIL_BODY_MAX));
  const subject = encodeText(`Project brief from ${lead.name}`);
  const btn =
    "inline-flex items-center justify-center gap-2 rounded-pill px-5 font-medium text-[#0b0d12] transition-colors duration-hover ease-hover focus-visible:rounded-pill!";
  return (
    <div className="mt-3 grid gap-2 md:flex md:flex-wrap md:gap-2.5" data-track-location="contact-fallback">
      <a
        href={`${site.whatsapp}?text=${wa}`}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          btn,
          "bg-[#3cd282] hover:bg-[#5ee29b]",
          primary ? "h-13 text-[1rem] md:h-12 md:text-[0.9375rem]" : "min-h-11 text-[0.875rem]",
        )}
      >
        <SocialIcon name="whatsapp" className="size-4" />
        WhatsApp the brief
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a
        href={`mailto:${site.email}?subject=${subject}&body=${body}`}
        className={cn(
          btn,
          "bg-[#0b0d12]/[0.08] hover:bg-[#0b0d12]/[0.14]",
          primary ? "h-12 text-[0.9375rem]" : "min-h-11 text-[0.875rem]",
        )}
      >
        <Mail aria-hidden className="size-4" strokeWidth={2} />
        Email the brief
      </a>
    </div>
  );
}

/* ———————————————— Success ———————————————— */

function Success({ sent, minHeight, onAnother }: { sent: Sent; minHeight: number; onAnother: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const first = sent.name.trim().split(/\s+/)[0];
  const pick = NEED_VALUES.find((v) => sent.services.includes(v)) ?? "grow";
  const look = NEED_LOOK[pick];
  const onIndigo = pick === "not-sure";
  const reply = replyOn(sent);
  // the picked word, big, bottom right (as on its block): sized to its length
  const wordEm = look.word.length * 0.52;

  // Move focus to the confirmation so screen readers announce it
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <m.div
      key="success"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3, ease: ease.out }}
      className="relative flex flex-col justify-center overflow-hidden rounded-[8px] px-5 py-7 [container-type:inline-size] md:min-h-[var(--done-h)] md:rounded-[10px] md:px-8 md:py-8 xl:px-10"
      style={{ backgroundColor: look.fill, color: look.ink, "--done-h": `${minHeight}px` } as CSSProperties}
    >
      <svg viewBox="0 0 56 56" aria-hidden className="size-14 shrink-0">
        <circle cx="28" cy="28" r="28" fill={onIndigo ? "#ffffff" : "#0b0d12"} />
        <m.path
          d="M17.5 29 24.5 36 38.5 21"
          fill="none"
          stroke={look.fill}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : 0.15, ease: ease.out }}
        />
      </svg>

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="relative mt-5 max-w-[18ch] text-h2 focus-visible:shadow-none! focus-visible:outline-none! md:mt-6"
      >
        Thanks, {first}. It’s with a strategist now.
      </h2>
      <p className="relative mt-3 max-w-[40ch] text-lead xl:max-w-[36rem]">
        {reply === "whatsapp" ? (
          <>
            We’ll reply on WhatsApp at <span className="tnum whitespace-nowrap font-medium">{sent.phone}</span> within
            one working day.
          </>
        ) : reply === "email" ? (
          <>
            We’ll reply to <span className="font-medium">{sent.email}</span> within one working day.
          </>
        ) : (
          "We’ll reply on WhatsApp or by email within one working day."
        )}
      </p>

      <div className="relative mt-6 flex flex-wrap items-center gap-x-6 gap-y-2" data-track-location="contact-success">
        <a
          href={`${site.whatsapp}?text=${encodeURIComponent("Hi Marketlube, I just sent a brief on your website.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex h-12 items-center gap-2 rounded-pill px-5 text-[0.9375rem] font-medium transition-opacity duration-hover ease-hover hover:opacity-85 focus-visible:rounded-pill! max-sm:basis-full max-sm:justify-center",
            onIndigo ? "bg-white text-[#0b0d12]" : "bg-[#0b0d12] text-[#f1ece2]",
          )}
        >
          <SocialIcon name="whatsapp" className="size-4" />
          Need it sooner? WhatsApp us
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <Link
          href="/work"
          className="group/w inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium underline decoration-current/35 underline-offset-4 hover:decoration-current"
        >
          See the work
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-hover-move ease-hover group-hover/w:translate-x-0.5"
          />
        </Link>
        <button
          type="button"
          onClick={onAnother}
          className="inline-flex min-h-11 items-center text-[0.9375rem] underline decoration-current/35 underline-offset-4 opacity-80 transition-opacity duration-hover ease-hover hover:opacity-100"
        >
          Send another brief
        </button>
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute right-10 hidden select-none whitespace-nowrap font-semibold leading-none tracking-[-0.06em] xl:block"
        style={{
          fontSize: `min(11rem, ${(40 / wordEm).toFixed(2)}cqw)`,
          bottom: /[gjpqy]/.test(look.word) ? "0.16em" : "0.06em",
        }}
      >
        {look.word}
      </span>
    </m.div>
  );
}
