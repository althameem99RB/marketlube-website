"use client";

/**
 * The /contact brief ("Pick, then talk"): four need blocks on the dark page
 * (native checkboxes under solid colour blocks), then one cream tile with a
 * line about the project, a name and a WhatsApp number or an email (one is
 * enough). Parts are shared with the placeholder (BriefParts), so a
 * client-side visit shows no shift. Validation is the shared lead.ts schema
 * through a tiny resolver (no extra dependency); the server re-validates.
 *
 * Where Send goes is one setting, site.contact.mode:
 *
 * WhatsApp mode (the default since 2 Oct 2026, while no mail line is set
 * up). Send ("Send on WhatsApp") checks the brief right in the submit event
 * (validateLead is synchronous) and, when it passes, opens WhatsApp to our
 * number with everything typed in (fallback.ts: name, each need with its
 * block's line, WhatsApp, email, the page they came from, the message).
 * Nothing awaits before it opens, so it stays inside the tap, click or key
 * press: phones and tablets (a coarse pointer, or an iOS or Android
 * browser) go to wa.me in the same tab, which the WhatsApp app takes over
 * (iOS universal link, Android app link);
 * desktops get a new tab, and a blocked one is noticed (window.open answers
 * null). Then the handoff tile, in the colour of the first pick: press send
 * in WhatsApp, "Open WhatsApp" (a real link that opens the same text, in
 * case nothing opened), "Prefer email?" (a mailto with the same brief) and
 * "Edit your brief" (back to the form, every field kept). When the message
 * was too long for a link (an email holds less than WhatsApp), the tile
 * says which one has only the first part and offers to copy that one's
 * rest. No server call. It fires `ml:whatsapp`
 * ({ location: "contact-form" }) for the analytics layer: a whatsapp_click,
 * intent rather than a lead, since nobody has pressed send yet; never
 * `ml:lead`. An invalid brief opens nothing.
 *
 * Email mode (once Resend is set up). States: idle, submitting (spinner and
 * label roll), success (one solid tile in the colour of the first pick, with
 * a drawn check) or error. When the server can't send (no mail key,
 * provider down, rate limit, offline) the alert offers the brief pre-filled
 * on WhatsApp and email (built from what the fields hold now, so an edit
 * after the failure goes out too), so a lead is never lost and never shown
 * a fake "sent". When a retry can't help (no mail key, rate limit, server
 * error) those two links are the main action and "Try again" goes quiet;
 * after a provider error or a dropped connection "Try again" stays the main
 * button.
 *
 * Both modes: the brief never sits in an href. Analytics tags record the
 * href of a clicked link (Clarity's click events do, whatever the masking),
 * so every link that opens the brief points at our bare number or address,
 * and a click opens the full text (briefLink).
 * A failed submit focuses the first problem and sets one polite
 * live-region line; each field's error is tied to it with aria-describedby
 * (no burst of role="alert"). The ending tile takes focus on its heading.
 * Before hydration Send is disabled (it looks the same), so a tap can never
 * submit the form natively and put a name or number in a URL. While a brief
 * is sending, Send stays focusable (aria-disabled, so keyboard focus is
 * never dropped to the page) and one guard lets only one request (or one
 * WhatsApp handoff) out, whatever triggered it (a click, a double tap,
 * Enter, Cmd/Ctrl+Enter).
 * Keyboard: Space or Enter toggles a block (Enter never submits);
 * Cmd/Ctrl+Enter sends from the message. Touch keyboards: Enter in Name and
 * WhatsApp moves on; Enter in Email ("send") submits.
 *
 * Attribution (A7), email mode: on submit the session's first-touch data
 * (sessionStorage "ml-attrib": UTM tags, click IDs, referrer, landing page)
 * plus the current path ride along as `attribution`. On success the form
 * fires `ml:lead` on window ({ market, services, budget }, no personal data;
 * the market is the guess, the budget "not-given") for the analytics layer
 * to count; not for a filled honeypot (the server's silent ok for bots is
 * not a lead). WhatsApp mode keeps only the page they came from (a path, in
 * the message), and a filled honeypot still hands off (a person has to press
 * send in WhatsApp anyway) but isn't counted.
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
  type MouseEvent,
  type ReactNode,
} from "react";
import { useForm, useWatch, type Control, type FieldErrors, type Resolver } from "react-hook-form";
import { AnimatePresence, m, useAnimationControls, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { AlertCircle, ArrowRight, Check, Copy, Loader2, Mail } from "lucide-react";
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
  SEND_TEXT,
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
import {
  BRIEF_OPENING,
  MAIL_BODY_MAX,
  WHATSAPP_TEXT_MAX,
  briefText,
  encodeText,
  handoffLinks,
  type HandoffLinks,
} from "./fallback";

type FormValues = LeadInput & { reach?: string };

/** Send opens WhatsApp with the brief (true) or posts it to /api/contact (false): site.ts */
const WHATSAPP_MODE = site.contact.mode === "whatsapp";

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

/** The Navigation API, where the browser has it (not in every TypeScript DOM lib yet) */
type NavigationLike = { currentEntry?: { index: number } | null; entries?: () => { url: string | null }[] };

/**
 * The page the visitor came to /contact from, for the brief's "Page:" line:
 * a path ("/services/seo-company-kerala", "home page" for /), or "" when the
 * browser can't tell. First this tab's history (the Navigation API, where
 * the browser has it), then a same-site referrer (a full page load from
 * another of our pages), then the session's first page (the live site's
 * first touch). Paths only: no query (UTM tags and click IDs stay out of
 * the message) and no host (WhatsApp would turn a full URL into a preview).
 */
function cameFrom(): string {
  const here = window.location.pathname;
  const pathOf = (url: string | null | undefined) => {
    if (!url) return "";
    try {
      const u = new URL(url, window.location.href);
      return u.origin === window.location.origin && u.pathname !== here ? u.pathname : "";
    } catch {
      return "";
    }
  };
  let path = "";
  try {
    const nav = (window as unknown as { navigation?: NavigationLike }).navigation;
    const entries = nav?.entries?.() ?? [];
    for (let i = (nav?.currentEntry?.index ?? 0) - 1; i >= 0 && !path; i--) path = pathOf(entries[i]?.url);
  } catch {
    // no history to read: the referrer or the first touch below
  }
  if (!path) path = pathOf(document.referrer);
  if (!path) path = pathOf(readAttribution().landing);
  return path === "/" ? "home page" : path.slice(0, 120);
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

type Status = "idle" | "submitting" | "success" | "error" | "handoff";
type Sent = { name: string; phone: string; email: string; services: string[] };
/**
 * A brief handed to WhatsApp: the two full links (kept here, never put in
 * an href) with what each one's cap left out of a long message (WhatsApp's
 * text and the email are cut on their own: fallback.ts handoffLinks), and
 * whether the new tab opened (touch: assumed)
 */
type HandedOff = HandoffLinks & {
  name: string;
  services: string[];
  opened: boolean;
  newTab: boolean;
};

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
  /** WhatsApp mode: the brief handed to WhatsApp (powers the handoff tile) */
  const [handedOff, setHandedOff] = useState<HandedOff | null>(null);
  /** Set when the server couldn't take the brief: powers the fallback links */
  const [unsent, setUnsent] = useState<Lead | null>(null);
  /** HTTP status of the last failure (0 = no answer: offline or blocked) */
  const [failCode, setFailCode] = useState(0);
  const [summary, setSummary] = useState("");
  const [doneHeight, setDoneHeight] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  /** The field to focus when the form comes back (another brief, or an edit) */
  const focusOnMount = useRef<string | null>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  /** One request at a time, whatever sends it (click, Enter, Cmd/Ctrl+Enter) */
  const inFlight = useRef(false);
  /** One WhatsApp handoff per brief: a double tap (or a tap while the form fades out) opens one tab, not two */
  const handing = useRef(false);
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

  /**
   * WhatsApp mode's Send: WhatsApp opens to our number with the whole brief
   * typed in. Called from the submit event itself, before anything is
   * awaited, so it runs inside the tap, click or key press: a desktop browser
   * lets the new tab through instead of blocking it as a popup.
   *  · phones and tablets (a coarse pointer, or an iOS or Android browser):
   *    this tab goes to wa.me, which the WhatsApp app takes over (iOS
   *    universal link, Android app link) while this page stays as it is.
   *    Without the app, WhatsApp's own page offers to continue, and Back
   *    comes back here.
   *  · desktop: a new tab (WhatsApp's page, then the desktop app or WhatsApp
   *    Web). A blocked tab is noticed (window.open answers null) and the
   *    handoff tile says so.
   * Either way the tile then offers the same link and the same brief by email
   * (both kept in state, never in an href: briefLink), each cut for its own
   * channel when the message is long.
   */
  function handOff(lead: Lead) {
    handing.current = true;
    const links = handoffLinks({ ...lead, page: cameFrom() }, site.whatsapp, site.email);
    // A phone or tablet: a touch screen first, or an iOS or Android browser,
    // whatever it reports (a stylus can make a phone's pointer "fine")
    const sameTab =
      window.matchMedia("(pointer: coarse)").matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    // Intent, not a lead (nobody has pressed send yet): one whatsapp_click
    // "contact-form" per handoff, sent before this tab may leave. The tile's
    // own "Open WhatsApp" is skipped by the click listener, so a second try
    // doesn't count twice. A filled honeypot still hands off, uncounted.
    if (!lead.website) {
      window.dispatchEvent(new CustomEvent("ml:whatsapp", { detail: { location: "contact-form" } }));
    }
    let opened = true;
    if (sameTab) {
      window.location.assign(links.wa);
    } else {
      const tab = window.open(links.wa, "_blank");
      opened = Boolean(tab);
      try {
        if (tab) tab.opener = null;
      } catch {
        // the new tab already left about:blank: nothing to cut
      }
    }
    // from md the handoff tile keeps the form's height, so nothing below jumps
    setDoneHeight(formRef.current?.getBoundingClientRect().height ?? 0);
    clearErrors();
    setSummary("");
    setHandedOff({ ...links, name: lead.name, services: lead.services, opened, newTab: !sameTab });
    setStatus("handoff");
    requestAnimationFrame(() => rootRef.current && bringIntoView(rootRef.current, 16));
  }

  const onSubmit = async (lead: Lead) => {
    // WhatsApp mode hands off from onFormSubmit; this only runs if the
    // resolver passed what validateLead failed a moment earlier (it can't)
    if (WHATSAPP_MODE) {
      if (!handing.current) handOff(lead);
      return;
    }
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

  /** One request (or handoff) at a time: a second submit while one is out does nothing */
  const onFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    if (inFlight.current || handing.current) {
      e.preventDefault();
      return;
    }
    if (WHATSAPP_MODE) {
      // Checked here, in the event itself (validateLead is synchronous):
      // WhatsApp has to open before anything is awaited, or a desktop
      // browser blocks the new tab as a popup
      e.preventDefault();
      const checked = validateLead(getValues());
      if (checked.ok) {
        handOff(checked.data);
        return;
      }
      // not valid: the usual path below marks, focuses and announces every problem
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
    focusOnMount.current = "lead-need-grow";
    setSent(null);
    setStatus("idle");
  }

  /** From the handoff tile back to the form, every field as it was (the form keeps its values) */
  function editBrief() {
    handing.current = false;
    focusOnMount.current = "lead-need-grow";
    setHandedOff(null);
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
    const id = focusOnMount.current;
    if (el && id) {
      focusOnMount.current = null;
      requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }));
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
        ) : status === "handoff" && handedOff ? (
          <Handoff key="handoff" handedOff={handedOff} minHeight={doneHeight} onEdit={editBrief} />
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
                            <SendLabel text={status === "error" ? "Try again" : SEND_TEXT} />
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

/* ———————————————— Links that open the brief ———————————————— */

/**
 * For a link whose href stays bare (our number, our address) while a click
 * opens `full`, the brief typed in. Analytics tags record the href of a
 * clicked link: Clarity's click and context-menu events keep it whatever
 * the masking (data-clarity-mask only blanks hrefs in its page snapshots),
 * and GA4's outbound clicks keep it too. So the name, number, email and
 * message never sit in an href; they live only in the navigation the click
 * starts. `newTab`: a new tab (WhatsApp on a desktop), else this tab (a
 * mailto, or WhatsApp on a phone, where the app takes the link over). A
 * middle click opens the brief too, not the bare chat. Keyboard activation
 * fires the same click.
 */
function briefLink(full: string, newTab: boolean) {
  const go = () => {
    if (newTab) window.open(full, "_blank", "noopener,noreferrer");
    else window.location.assign(full);
  };
  return {
    onClick: (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      go();
    },
    onAuxClick: (e: MouseEvent<HTMLAnchorElement>) => {
      if (e.button !== 1) return;
      e.preventDefault();
      go();
    },
  };
}

/**
 * `text` on the clipboard: the Clipboard API, else (an older or locked-down
 * browser, some in-app ones) a hidden, selected textarea inside `host`, so
 * the text never leaves the form's Clarity-masked region. Focus comes back
 * to where it was.
 */
async function copyText(text: string, host: HTMLElement): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const back = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const area = document.createElement("textarea");
    area.value = text;
    area.readOnly = true;
    area.tabIndex = -1;
    area.setAttribute("aria-hidden", "true");
    area.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none";
    host.append(area);
    try {
      area.select();
      area.setSelectionRange(0, text.length);
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      area.remove();
      back?.focus({ preventScroll: true });
    }
  }
}

/* ———————————————— Fallback (email mode: the server couldn't take the brief) ———————————————— */

/**
 * The brief pre-filled on WhatsApp and email. Built from what the fields
 * hold now (an edit after the failure goes out too); while they don't
 * validate, from the brief as it was sent. `primary` when a retry can't
 * help: the two links become the main buttons (full width on phones). The
 * only text that says the form couldn't send it (BRIEF_OPENING.fallback).
 * The hrefs stay bare; a click opens the brief (briefLink).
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
  const wa = encodeText(briefText(lead, WHATSAPP_TEXT_MAX, BRIEF_OPENING.fallback));
  const body = encodeText(briefText(lead, MAIL_BODY_MAX, BRIEF_OPENING.fallback));
  const subject = encodeText(`Project brief from ${lead.name}`);
  const btn =
    "inline-flex items-center justify-center gap-2 rounded-pill px-5 font-medium text-[#0b0d12] transition-colors duration-hover ease-hover focus-visible:rounded-pill!";
  return (
    <div className="mt-3 grid gap-2 md:flex md:flex-wrap md:gap-2.5" data-track-location="contact-fallback">
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        {...briefLink(`${site.whatsapp}?text=${wa}`, true)}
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
        href={`mailto:${site.email}`}
        {...briefLink(`mailto:${site.email}?subject=${subject}&body=${body}`, false)}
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

/* ———————————————— Endings: sent (email mode) or handed to WhatsApp ———————————————— */

/** The ending tile's colours: the first pick's block */
function doneLook(services: readonly string[]) {
  const pick = NEED_VALUES.find((v) => services.includes(v)) ?? "grow";
  return { look: NEED_LOOK[pick], onIndigo: pick === "not-sure" };
}

const doneHeadingCls =
  "relative mt-5 max-w-[18ch] text-h2 focus-visible:shadow-none! focus-visible:outline-none! md:mt-6";
const doneLeadCls = "relative mt-3 max-w-[40ch] text-lead xl:max-w-[36rem]";
const doneActionsCls = "relative mt-6 flex flex-wrap items-center gap-x-6 gap-y-2";
const donePillCls = (onIndigo: boolean) =>
  cn(
    "inline-flex h-12 items-center gap-2 rounded-pill px-5 text-[0.9375rem] font-medium transition-opacity duration-hover ease-hover hover:opacity-85 focus-visible:rounded-pill! max-sm:basis-full max-sm:justify-center",
    onIndigo ? "bg-white text-[#0b0d12]" : "bg-[#0b0d12] text-[#f1ece2]",
  );
const doneLinkCls =
  "inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium underline decoration-current/35 underline-offset-4 hover:decoration-current";
const doneQuietCls =
  "inline-flex min-h-11 items-center text-[0.9375rem] underline decoration-current/35 underline-offset-4 opacity-80 transition-opacity duration-hover ease-hover hover:opacity-100";

/**
 * One solid tile in the colour of the first pick: its mark, the words, and
 * from 1280 the picked word, big, bottom right (as on its block). From md
 * it keeps the form's height (`minHeight`), so nothing below jumps.
 */
function DoneTile({
  services,
  minHeight,
  mark,
  children,
}: {
  services: readonly string[];
  minHeight: number;
  mark: ReactNode;
  children: ReactNode;
}) {
  const { look } = doneLook(services);
  // the picked word, sized to its length
  const wordEm = look.word.length * 0.52;
  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3, ease: ease.out }}
      className="relative flex flex-col justify-center overflow-hidden rounded-[8px] px-5 py-7 [container-type:inline-size] md:min-h-[var(--done-h)] md:rounded-[10px] md:px-8 md:py-8 xl:px-10"
      style={{ backgroundColor: look.fill, color: look.ink, "--done-h": `${minHeight}px` } as CSSProperties}
    >
      {mark}
      {children}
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

/** Focus on the ending's heading once it is there, so screen readers announce it */
function useFocusOnMount<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);
  return ref;
}

/* ———————————————— Success (email mode: the server took it) ———————————————— */

function Success({ sent, minHeight, onAnother }: { sent: Sent; minHeight: number; onAnother: () => void }) {
  const headingRef = useFocusOnMount<HTMLHeadingElement>();
  const reduce = useReducedMotion();
  const first = sent.name.trim().split(/\s+/)[0];
  const { look, onIndigo } = doneLook(sent.services);
  const reply = replyOn(sent);

  return (
    <DoneTile
      services={sent.services}
      minHeight={minHeight}
      mark={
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
      }
    >
      <h2 ref={headingRef} tabIndex={-1} className={doneHeadingCls}>
        Thanks, {first}. It’s with a strategist now.
      </h2>
      <p className={doneLeadCls}>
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

      <div className={doneActionsCls} data-track-location="contact-success">
        <a
          href={`${site.whatsapp}?text=${encodeURIComponent("Hi Marketlube, I just sent a brief on your website.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className={donePillCls(onIndigo)}
        >
          <SocialIcon name="whatsapp" className="size-4" />
          Need it sooner? WhatsApp us
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <Link href="/work" className={cn("group/w", doneLinkCls)}>
          See the work
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-hover-move ease-hover group-hover/w:translate-x-0.5"
          />
        </Link>
        <button type="button" onClick={onAnother} className={doneQuietCls}>
          Send another brief
        </button>
      </div>
    </DoneTile>
  );
}

/* ———————————————— Handoff (WhatsApp mode: the brief is in WhatsApp) ———————————————— */

/**
 * One link's "your message was cut" line (`note`, which also describes the
 * button) and a button that copies what that link left out (`rest`), to
 * paste after the first part. The result is read out politely, right under
 * the button.
 */
function CopyRest({
  id,
  note,
  label,
  rest,
  done,
  className,
}: {
  id: string;
  note: string;
  label: string;
  rest: string;
  /** What the status line says once it's copied */
  done: string;
  className?: string;
}) {
  const [copied, setCopied] = useState<"" | "yes" | "no">("");

  async function copy(e: MouseEvent<HTMLButtonElement>) {
    const host = e.currentTarget.parentElement ?? e.currentTarget;
    setCopied((await copyText(rest, host)) ? "yes" : "no");
  }

  return (
    <div className={cn("relative max-w-[48ch] text-[0.9375rem] leading-[1.5]", className)}>
      <p id={id} className="opacity-80">
        {note}
      </p>
      <button type="button" onClick={copy} aria-describedby={id} className={doneLinkCls}>
        {copied === "yes" ? (
          <Check aria-hidden className="size-4" strokeWidth={2} />
        ) : (
          <Copy aria-hidden className="size-4" strokeWidth={2} />
        )}
        {label}
      </button>
      <p role="status" className="opacity-80">
        {copied === "yes"
          ? done
          : copied === "no"
            ? "Couldn’t copy it here. Edit your brief to copy it from the message box."
            : ""}
      </p>
    </div>
  );
}

/**
 * After Send in WhatsApp mode. Never a check mark: nothing is sent until
 * the visitor presses send in WhatsApp, so the tile says exactly that.
 * "Open WhatsApp" is a real link that opens the same text (same tab on
 * touch, so the app takes it; a new tab on desktop), marked
 * data-track-skip: the handoff already counted once. "Prefer email?" is a
 * mailto that opens the same brief, counted as an email_click. Both hrefs
 * stay bare (our number, our address); a click opens the brief
 * (briefLink). A long message is cut to fit each link on its own
 * (handoffLinks), and the tile says so for each: above the buttons when
 * WhatsApp has only the first part ("Copy the rest"), under them when the
 * email has ("Copy the rest for email"; an email holds less, so this can
 * show alone). Each button copies that link's own rest, so it follows that
 * first part with no gap.
 */
function Handoff({ handedOff, minHeight, onEdit }: { handedOff: HandedOff; minHeight: number; onEdit: () => void }) {
  const headingRef = useFocusOnMount<HTMLHeadingElement>();
  const first = handedOff.name.trim().split(/\s+/)[0];
  const { look, onIndigo } = doneLook(handedOff.services);

  return (
    <DoneTile
      services={handedOff.services}
      minHeight={minHeight}
      mark={
        <span
          aria-hidden
          className="grid size-14 shrink-0 place-items-center rounded-full"
          style={{ backgroundColor: onIndigo ? "#ffffff" : "#0b0d12", color: look.fill }}
        >
          <SocialIcon name="whatsapp" className="size-7" />
        </span>
      }
    >
      <h2 ref={headingRef} tabIndex={-1} className={doneHeadingCls}>
        Almost there, {first}. Press send in WhatsApp.
      </h2>
      <p className={doneLeadCls}>
        Your brief is typed in, ready to go to Marketlube on{" "}
        <span className="tnum whitespace-nowrap font-medium">{site.phone}</span>. Once you send it, a strategist replies
        within one working day.
      </p>
      <p className="relative mt-2 max-w-[48ch] text-[0.9375rem] leading-[1.5] opacity-80">
        {handedOff.opened
          ? "WhatsApp didn’t open? The button below has the same brief."
          : "Your browser blocked the new tab, so open WhatsApp with the button below."}
      </p>
      {handedOff.shortened && (
        <CopyRest
          id="handoff-shortened"
          note="Your message was long, so WhatsApp has the first part."
          label="Copy the rest"
          rest={handedOff.rest}
          done="Copied. Paste it into WhatsApp after the first part."
          className="mt-1"
        />
      )}

      <div className={doneActionsCls} data-track-location="contact-form">
        <a
          href={site.whatsapp}
          {...(handedOff.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...briefLink(handedOff.wa, handedOff.newTab)}
          data-track-skip=""
          className={donePillCls(onIndigo)}
        >
          <SocialIcon name="whatsapp" className="size-4" />
          Open WhatsApp
          {handedOff.newTab && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
        <a
          href={`mailto:${site.email}`}
          {...briefLink(handedOff.mail, false)}
          aria-describedby={handedOff.mailShortened ? "handoff-mail-shortened" : undefined}
          className={doneLinkCls}
        >
          <Mail aria-hidden className="size-4" strokeWidth={2} />
          Prefer email?
          <span className="sr-only">
            {handedOff.mailShortened ? ` Send your brief to ${site.email}` : ` Send the same brief to ${site.email}`}
          </span>
        </a>
        <button type="button" onClick={onEdit} className={doneQuietCls}>
          Edit your brief
        </button>
      </div>
      {handedOff.mailShortened && (
        <CopyRest
          id="handoff-mail-shortened"
          note={handedOff.shortened ? "By email, your message is cut to fit too." : "By email, your message is cut to fit."}
          label="Copy the rest for email"
          rest={handedOff.mailRest}
          done="Copied. Paste it into the email after the first part."
          className="mt-3"
        />
      )}
    </DoneTile>
  );
}
