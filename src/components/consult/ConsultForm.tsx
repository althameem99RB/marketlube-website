"use client";

/**
 * The consultation form (consultant release, spec §5): one shared form on
 * /people/fidal-p#consult, /people/althameem-ali#consult and
 * /business-consultation#book. The topics on the dark page decide who the
 * visitor meets (the live line says so as they tick); one cream tile asks
 * the rest. Its logic, copy and checks live in consult.ts; its parts and
 * placeholder in ConsultShell.tsx, so the server-rendered shell and this
 * form are the same size.
 *
 * Send ("Book on WhatsApp") is the /contact hand-off, always, whatever
 * site.contact.mode says: the request is checked right in the submit event
 * (validateConsult is synchronous) and, when it passes, WhatsApp opens to
 * our number with every answer typed in. Nothing is awaited before it
 * opens, so it stays inside the tap, click or key press: phones and
 * tablets (a coarse pointer, or an iOS or Android browser) go to wa.me in
 * the same tab, which the app takes over; desktops get a new tab, and a
 * blocked one is noticed (window.open answers null). One hand-off at a
 * time. Then the confirmation tile, in the colour of who they'll meet:
 * press send in WhatsApp, "Open WhatsApp" (a real link to the same text,
 * data-track-skip), "Prefer email?" (a mailto with the same text) and "Edit
 * your request" (back to the form, every answer kept). The text never sits
 * in an href (Clarity and GA4 record the hrefs of clicked links): every
 * link points at our bare number or address, and a click opens the full
 * text (requestLink). No server call, nothing stored.
 *
 * Counting (AnalyticsClient, after consent): each hand-off fires
 * `ml:whatsapp` ({ location: "consult-form" }, a whatsapp_click) and
 * `ml:consult` (consult_request with the choices ticked, never the name,
 * brand, website, other tool or note). A filled honeypot (ml_trap) still
 * hands off, since a person has to press send in WhatsApp anyway, but
 * neither event fires (shouldCount).
 *
 * Deep links: on mount, location.hash ticks its topic
 * (#topic-ads-audit); a hashchange does the same for in-page links, and so
 * does a click on a same-page link to a topic fragment (a client-side link
 * changes the hash without a hashchange). #consult and #book tick nothing.
 * If the browser's jump to the chip was lost in the swap from the shell to
 * this form (the page still at the top), the form makes the jump itself.
 *
 * Errors: one polite live-region line, a message under each answer that
 * needs a look, and focus on the first one. Space or Enter toggles a chip
 * (Enter never submits); Cmd/Ctrl+Enter sends from the note. Before
 * hydration Send is disabled (it looks the same), so a tap can never submit
 * the form natively. Everything typed or shown is masked in Clarity
 * (data-clarity-mask), the tile included.
 */
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { useForm, useWatch, type FieldErrors, type Resolver } from "react-hook-form";
import { AnimatePresence, m, useAnimationControls } from "motion/react";
import { useLenis } from "lenis/react";
import { AlertCircle, Check, Copy, Mail } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ease } from "@/components/motion/MotionProvider";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import type { HandoffLinks } from "@/app/contact/_components/fallback";
import {
  AGE_BANDS,
  CRM_TOOLS,
  CRM_USE,
  ERROR_SUMMARY,
  LIMITS,
  OTHER_TOOL,
  SESSIONS,
  TEAM_SIZES,
  consultEvent,
  consultLinks,
  consultantsFor,
  shouldCount,
  tileBody,
  topicFromHash,
  topicId,
  validateConsult,
  type Consult,
  type ConsultErrorKey,
  type ConsultWith,
  type TopicSlug,
} from "./consult";
import {
  ChoiceChip,
  ChoiceGroup,
  ConsultTile,
  OWNER_LOOK,
  QUESTIONS,
  SendArea,
  SendLabel,
  TextQuestion,
  TileColumns,
  TopicsField,
  boxCls,
  edgeCls,
  noteCls,
  sendButtonCls,
} from "./ConsultShell";

type FormValues = {
  topics: string[];
  brand: string;
  age: string;
  website: string;
  crm: string;
  crmTools: string[];
  crmOther: string;
  team: string;
  session: string;
  client: boolean;
  name: string;
  note: string;
  ml_trap: string;
};

const DEFAULTS: FormValues = {
  topics: [],
  brand: "",
  age: "",
  website: "",
  crm: "",
  crmTools: [],
  crmOther: "",
  team: "",
  session: "",
  client: false,
  name: "",
  note: "",
  ml_trap: "",
};

/** validateConsult → react-hook-form (first message per answer) */
const resolver: Resolver<FormValues> = async (values) => {
  const result = validateConsult(values);
  if (result.ok) return { values, errors: {} };
  const errors: FieldErrors<FormValues> = {};
  for (const [key, message] of Object.entries(result.errors)) {
    (errors as Record<string, { type: string; message: string }>)[key] = { type: "validate", message };
  }
  return { values: {}, errors };
};

/**
 * First problem first: the order a failed send focuses them. `show` is
 * what is scrolled into view (the question with its control), so the
 * question is never left under the sticky header.
 */
const ERROR_ORDER: { key: ConsultErrorKey; focus: string; show: string }[] = [
  { key: "topics", focus: "consult-topic-marketing", show: "consult-topics" },
  { key: "brand", focus: "consult-brand", show: "consult-brand" },
  { key: "age", focus: "consult-age-pre-launch", show: "consult-age" },
  { key: "website", focus: "consult-website", show: "consult-website" },
  { key: "crmOther", focus: "consult-crm-other", show: "consult-crm" },
  { key: "team", focus: "consult-team-1", show: "consult-team" },
  { key: "name", focus: "consult-name", show: "consult-name" },
  { key: "note", focus: "consult-note", show: "consult-note" },
];

type Status = "idle" | "handoff";
/** A request handed to WhatsApp: both links (kept here, never in an href), who it's for, and whether the new tab opened (touch: assumed) */
type HandedOff = HandoffLinks & { who: ConsultWith; client: boolean; opened: boolean; newTab: boolean };

const subscribeNothing = () => () => {};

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
            "mt-2 flex items-start gap-1.5 text-[0.8125rem] leading-[1.4]",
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

export function ConsultForm({ label = "Book a consultation" }: { label?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [handedOff, setHandedOff] = useState<HandedOff | null>(null);
  const [summary, setSummary] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  /** The field to focus when the form comes back from the tile */
  const focusOnMount = useRef<string | null>(null);
  /** One hand-off per request: a double tap opens one tab, not two */
  const handing = useRef(false);
  const shake = useAnimationControls();
  const lenis = useLenis();
  // false in the server HTML and while hydrating: Send stays disabled until the form works
  const hydrated = useSyncExternalStore(subscribeNothing, () => true, () => false);

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    clearErrors,
    control,
    formState: { errors, isSubmitted },
  } = useForm<FormValues>({
    resolver,
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldFocusError: false,
    defaultValues: DEFAULTS,
  });

  // read by the deep-link listeners without re-running their effect (which would re-tick the fragment's topic)
  const submitted = useRef(false);
  useEffect(() => {
    submitted.current = isSubmitted;
  }, [isSubmitted]);

  const topics = useWatch({ control, name: "topics" }) ?? [];
  const crm = useWatch({ control, name: "crm" });
  const tools = useWatch({ control, name: "crmTools" }) ?? [];
  const who = consultantsFor(topics);

  // "Not yet" (or no answer) hides the tools and clears them
  useEffect(() => {
    if (crm === "yes") return;
    if ((getValues("crmTools") ?? []).length) setValue("crmTools", []);
    if (getValues("crmOther")) setValue("crmOther", "");
    clearErrors("crmOther");
  }, [crm, getValues, setValue, clearErrors]);

  // Deep links: /people/fidal-p#topic-ads-audit ticks "Ads audit" (added to what is ticked)
  useEffect(() => {
    const tick = (slug: TopicSlug | undefined) => {
      if (!slug) return;
      const now = getValues("topics") ?? [];
      if (now.includes(slug)) return;
      setValue("topics", [...now, slug], { shouldValidate: submitted.current });
    };
    const landed = topicFromHash(window.location.hash);
    tick(landed);
    // The browser scrolls to the fragment's chip in the server shell, but when React swaps the shell for
    // this form before that scroll runs, the browser drops it and the page stays at the top (seen on a
    // phone in the QA of 8 Oct 2026). Then take the visitor to the chip now, at once, as the browser
    // would have; never if it got there, or if the visitor has scrolled since.
    const chip = landed ? document.getElementById(topicId(landed)) : null;
    if (chip && rootRef.current?.contains(chip) && window.scrollY < 1 && chip.getBoundingClientRect().top >= window.innerHeight)
      chip.scrollIntoView({ block: "start", behavior: "instant" });
    const onHash = () => tick(topicFromHash(window.location.hash));
    // a client-side link (next/link) changes the hash without a hashchange: read same-page topic links as they're clicked
    const onClick = (e: globalThis.MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!a) return;
      try {
        const url = new URL(a.getAttribute("href") ?? "", window.location.href);
        if (url.origin === window.location.origin && url.pathname === window.location.pathname) tick(topicFromHash(url.hash));
      } catch {
        // not a URL: nothing to tick
      }
    };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [getValues, setValue]);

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

  function announce(text: string) {
    // clear first, so the same line is read again on a second attempt
    setSummary("");
    window.setTimeout(() => setSummary(text), 60);
  }

  const onInvalid = (errs: FieldErrors<FormValues>) => {
    const first = ERROR_ORDER.find((e) => errs[e.key as keyof FormValues]);
    if (!first) return;
    const el = document.getElementById(first.focus);
    if (el) {
      el.focus({ preventScroll: true });
      bringIntoView(document.getElementById(first.show) ?? el, 24);
    }
    announce(ERROR_SUMMARY);
    void shake.start({ x: [0, -10, 9, -6, 4, 0], transition: { duration: 0.45, ease: "easeOut" } });
  };

  /**
   * Opens WhatsApp with the request. Called from the submit event itself,
   * before anything is awaited, so a desktop browser lets the new tab
   * through instead of blocking it as a popup.
   */
  function handOff(c: Consult) {
    handing.current = true;
    const links = consultLinks(c, window.location.pathname, site.whatsapp, site.email);
    // a phone or tablet: a touch screen first, or an iOS or Android browser, whatever it reports
    const sameTab =
      window.matchMedia("(pointer: coarse)").matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    // intent, not a lead (nobody has pressed send yet), sent before this tab may leave; never for a filled honeypot
    if (shouldCount(c)) {
      window.dispatchEvent(new CustomEvent("ml:whatsapp", { detail: { location: "consult-form" } }));
      window.dispatchEvent(new CustomEvent("ml:consult", { detail: consultEvent(c) }));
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
    clearErrors();
    setSummary("");
    setHandedOff({ ...links, who: consultantsFor(c.topics), client: c.client, opened, newTab: !sameTab });
    setStatus("handoff");
    requestAnimationFrame(() => rootRef.current && bringIntoView(rootRef.current, 16));
  }

  const onFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (handing.current) return;
    // checked here, in the event itself: WhatsApp has to open before anything is awaited
    const checked = validateConsult(getValues());
    if (checked.ok) {
      handOff(checked.data);
      return;
    }
    // not valid: react-hook-form marks every answer that needs a look, then onInvalid focuses the first
    void handleSubmit(() => {}, onInvalid)(e);
  };

  /** Enter toggles a chip, like Space, and never submits; Cmd/Ctrl+Enter sends from the note */
  function onKeyDown(e: KeyboardEvent<HTMLFormElement>) {
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    const t = e.target;
    if (t instanceof HTMLTextAreaElement) {
      if (e.metaKey || e.ctrlKey) {
        e.preventDefault();
        if (!handing.current) e.currentTarget.requestSubmit();
      }
      return;
    }
    if (t instanceof HTMLInputElement && (t.type === "checkbox" || t.type === "radio")) {
      e.preventDefault();
      t.click();
    }
  }

  /** From the tile back to the form, every answer as it was */
  function editRequest() {
    handing.current = false;
    focusOnMount.current = "consult-topic-marketing";
    setHandedOff(null);
    setStatus("idle");
  }

  const setFormRef = (el: HTMLFormElement | null) => {
    const id = focusOnMount.current;
    if (el && id) {
      focusOnMount.current = null;
      requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }));
    }
  };

  const err = (key: ConsultErrorKey) => (errors as Record<string, { message?: string } | undefined>)[key]?.message;
  const invalid = (key: ConsultErrorKey) => (err(key) ? true : undefined);
  const describe = (key: ConsultErrorKey) => (err(key) ? `consult-${key}-error` : undefined);

  return (
    // data-clarity-mask: Microsoft Clarity masks everything typed or shown here, the tile included
    <div ref={rootRef} data-clarity-mask="True" data-track-location="consult-form" className="relative">
      <p role="status" aria-live="polite" className="sr-only">
        {summary}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        {status === "handoff" && handedOff ? (
          <Handoff key="handoff" handedOff={handedOff} onEdit={editRequest} />
        ) : (
          <m.form
            key="form"
            ref={setFormRef}
            noValidate
            method="post"
            aria-label={label}
            onSubmit={onFormSubmit}
            onKeyDown={onKeyDown}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2, ease: ease.out } }}
            transition={{ duration: 0.3, ease: ease.out }}
          >
            {/* 1. Topics: on the dark page, in their owners' colours */}
            <TopicsField
              fieldsetId="consult-topics"
              who={who}
              describedBy={describe("topics")}
              error={<ErrorText id="consult-topics-error" message={err("topics")} onDark />}
              input={(slug) => (
                <input
                  type="checkbox"
                  value={slug}
                  id={`consult-topic-${slug}`}
                  aria-invalid={invalid("topics")}
                  className="sr-only"
                  {...register("topics")}
                />
              )}
            />

            {/* 2 to 10: the cream tile */}
            <ConsultTile>
              <TileColumns
                first={
                  <>
                    <TextQuestion htmlFor="consult-brand" label={QUESTIONS.brand.label} hint={QUESTIONS.brand.hint}>
                      <input
                        id="consult-brand"
                        type="text"
                        autoComplete="organization"
                        maxLength={LIMITS.brand}
                        aria-invalid={invalid("brand")}
                        aria-describedby={describe("brand")}
                        className={cn(boxCls, edgeCls(Boolean(err("brand"))))}
                        {...register("brand")}
                      />
                      <ErrorText id="consult-brand-error" message={err("brand")} />
                    </TextQuestion>

                    <ChoiceGroup
                      id="consult-age"
                      legend={QUESTIONS.age.legend}
                      invalid={Boolean(err("age"))}
                      describedBy={describe("age")}
                      after={<ErrorText id="consult-age-error" message={err("age")} />}
                    >
                      {AGE_BANDS.map((o) => (
                        <ChoiceChip
                          key={o.value}
                          label={o.label}
                          round
                          input={
                            <input
                              type="radio"
                              value={o.value}
                              id={`consult-age-${o.value}`}
                              aria-invalid={invalid("age")}
                              className="sr-only"
                              {...register("age")}
                            />
                          }
                        />
                      ))}
                    </ChoiceGroup>

                    <TextQuestion htmlFor="consult-website" label={QUESTIONS.website.label} hint={QUESTIONS.website.hint}>
                      <input
                        id="consult-website"
                        type="text"
                        autoComplete="url"
                        autoCapitalize="none"
                        spellCheck={false}
                        maxLength={LIMITS.website}
                        aria-invalid={invalid("website")}
                        aria-describedby={describe("website")}
                        className={cn(boxCls, edgeCls(Boolean(err("website"))))}
                        {...register("website")}
                      />
                      <ErrorText id="consult-website-error" message={err("website")} />
                    </TextQuestion>

                    <ChoiceGroup
                      id="consult-crm"
                      legend={QUESTIONS.crm.legend}
                      after={
                        crm === "yes" && (
                          <div className="mt-4 grid gap-4">
                            <ChoiceGroup legend={QUESTIONS.tools.legend}>
                              {CRM_TOOLS.map((o) => (
                                <ChoiceChip
                                  key={o.value}
                                  label={o.label}
                                  input={
                                    <input
                                      type="checkbox"
                                      value={o.value}
                                      id={`consult-tool-${o.value}`}
                                      className="sr-only"
                                      {...register("crmTools")}
                                    />
                                  }
                                />
                              ))}
                            </ChoiceGroup>
                            {tools.includes(OTHER_TOOL) && (
                              <TextQuestion htmlFor="consult-crm-other" label={QUESTIONS.other.label}>
                                <input
                                  id="consult-crm-other"
                                  type="text"
                                  autoComplete="off"
                                  maxLength={LIMITS.other}
                                  aria-invalid={invalid("crmOther")}
                                  aria-describedby={describe("crmOther")}
                                  className={cn(boxCls, edgeCls(Boolean(err("crmOther"))))}
                                  {...register("crmOther")}
                                />
                                <ErrorText id="consult-crmOther-error" message={err("crmOther")} />
                              </TextQuestion>
                            )}
                          </div>
                        )
                      }
                    >
                      {CRM_USE.map((o) => (
                        <ChoiceChip
                          key={o.value}
                          label={o.label}
                          round
                          input={
                            <input type="radio" value={o.value} id={`consult-crm-${o.value}`} className="sr-only" {...register("crm")} />
                          }
                        />
                      ))}
                    </ChoiceGroup>
                  </>
                }
                second={
                  <>
                    <ChoiceGroup
                      id="consult-team"
                      legend={QUESTIONS.team.legend}
                      invalid={Boolean(err("team"))}
                      describedBy={describe("team")}
                      after={<ErrorText id="consult-team-error" message={err("team")} />}
                    >
                      {TEAM_SIZES.map((o) => (
                        <ChoiceChip
                          key={o.value}
                          label={o.label}
                          round
                          input={
                            <input
                              type="radio"
                              value={o.value}
                              id={`consult-team-${o.value}`}
                              aria-invalid={invalid("team")}
                              className="sr-only"
                              {...register("team")}
                            />
                          }
                        />
                      ))}
                    </ChoiceGroup>

                    <ChoiceGroup id="consult-session" legend={QUESTIONS.session.legend}>
                      {SESSIONS.map((o) => (
                        <ChoiceChip
                          key={o.value}
                          label={o.label}
                          round
                          input={
                            <input type="radio" value={o.value} id={`consult-session-${o.value}`} className="sr-only" {...register("session")} />
                          }
                        />
                      ))}
                    </ChoiceGroup>

                    <div>
                      <ChoiceChip
                        label={QUESTIONS.client.label}
                        input={<input type="checkbox" id="consult-client" className="sr-only" {...register("client")} />}
                      />
                    </div>

                    <TextQuestion htmlFor="consult-name" label={QUESTIONS.name.label}>
                      <input
                        id="consult-name"
                        type="text"
                        autoComplete="name"
                        autoCapitalize="words"
                        maxLength={LIMITS.name}
                        aria-invalid={invalid("name")}
                        aria-describedby={describe("name")}
                        className={cn(boxCls, edgeCls(Boolean(err("name"))))}
                        {...register("name")}
                      />
                      <ErrorText id="consult-name-error" message={err("name")} />
                    </TextQuestion>

                    <TextQuestion htmlFor="consult-note" label={QUESTIONS.note.label} hint={QUESTIONS.note.hint}>
                      <textarea
                        id="consult-note"
                        rows={4}
                        maxLength={LIMITS.note}
                        data-lenis-prevent
                        aria-invalid={invalid("note")}
                        aria-describedby={describe("note")}
                        className={cn(noteCls, edgeCls(Boolean(err("note"))))}
                        {...register("note")}
                      />
                      <ErrorText id="consult-note-error" message={err("note")} />
                    </TextQuestion>
                  </>
                }
              />

              {/* Honeypot: off-screen, skipped by keyboard and screen readers. Filled, it still hands off, uncounted */}
              <div aria-hidden className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                <label htmlFor="consult-trap">Leave this empty</label>
                <input id="consult-trap" type="text" aria-hidden="true" tabIndex={-1} autoComplete="off" {...register("ml_trap")} />
              </div>

              <SendArea
                button={
                  <m.div animate={shake} className="md:shrink-0">
                    {/* Disabled only before hydration */}
                    <button type="submit" disabled={!hydrated} className={sendButtonCls}>
                      <SendLabel />
                    </button>
                  </m.div>
                }
              />
            </ConsultTile>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ———————————————— Links that open the request ———————————————— */

/**
 * For a link whose href stays bare (our number, our address) while a click
 * opens `full`, the request typed in: analytics tags record the href of a
 * clicked link, so the answers live only in the navigation the click
 * starts. `newTab`: a new tab (WhatsApp on a desktop), else this tab (a
 * mailto, or WhatsApp on a phone). A middle click opens the request too.
 */
function requestLink(full: string, newTab: boolean) {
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

/** `text` on the clipboard: the Clipboard API, else a hidden, selected textarea inside `host` (the masked region); focus comes back */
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

const tileLinkCls =
  "inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium underline decoration-current/35 underline-offset-4 hover:decoration-current";
const tileQuietCls =
  "inline-flex min-h-11 items-center text-[0.9375rem] underline decoration-current/35 underline-offset-4 opacity-80 transition-opacity duration-hover ease-hover hover:opacity-100";

/** A long note cut for one channel: says so, and copies the part left out */
function CopyRest({ id, note, label, rest, done, className }: { id: string; note: string; label: string; rest: string; done: string; className?: string }) {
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
      <button type="button" onClick={copy} aria-describedby={id} className={tileLinkCls}>
        {copied === "yes" ? <Check aria-hidden className="size-4" strokeWidth={2} /> : <Copy aria-hidden className="size-4" strokeWidth={2} />}
        {label}
      </button>
      <p role="status" className="opacity-80">
        {copied === "yes" ? done : copied === "no" ? "Couldn’t copy it here. Edit your request to copy it from the note." : ""}
      </p>
    </div>
  );
}

/* ———————————————— The tile: the request is in WhatsApp ———————————————— */

/** Focus on the tile's heading once it is there, so screen readers announce it */
function useFocusOnMount<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);
  return ref;
}

/**
 * After Send. Never a check mark: nothing is sent until the visitor presses
 * send in WhatsApp. One solid block in the colour of who they'll meet
 * (lime Fidal, cyan Thameem, tangerine both, indigo "we'll suggest").
 */
function Handoff({ handedOff, onEdit }: { handedOff: HandedOff; onEdit: () => void }) {
  const headingRef = useFocusOnMount<HTMLHeadingElement>();
  const look = OWNER_LOOK[handedOff.who === "none" ? "undecided" : handedOff.who];
  const onIndigo = look.ink === "#ffffff";
  const pillCls = cn(
    "inline-flex h-12 items-center gap-2 rounded-pill px-5 text-[0.9375rem] font-medium transition-opacity duration-hover ease-hover hover:opacity-85 focus-visible:rounded-pill! max-sm:basis-full max-sm:justify-center",
    onIndigo ? "bg-white text-[#0b0d12]" : "bg-[#0b0d12] text-[#f1ece2]",
  );
  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3, ease: ease.out }}
      className="relative flex min-h-[22rem] flex-col justify-center overflow-hidden rounded-[8px] px-5 py-8 md:rounded-[10px] md:px-8 md:py-10 xl:px-10"
      style={{ backgroundColor: look.fill, color: look.ink } as CSSProperties}
    >
      <span
        aria-hidden
        className="grid size-14 shrink-0 place-items-center rounded-full"
        style={{ backgroundColor: onIndigo ? "#ffffff" : "#0b0d12", color: look.fill }}
      >
        <SocialIcon name="whatsapp" className="size-7" />
      </span>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="relative mt-5 max-w-[20ch] text-h2 focus-visible:shadow-none! focus-visible:outline-none! md:mt-6"
      >
        WhatsApp is open with your request.
      </h3>
      <p className="relative mt-3 max-w-[48ch] text-lead">{tileBody(handedOff.who, handedOff.client)}</p>
      {!handedOff.opened && (
        <p className="relative mt-2 max-w-[48ch] text-[0.9375rem] font-medium leading-[1.5]">
          Your browser blocked the new tab. Tap Open WhatsApp.
        </p>
      )}
      {handedOff.shortened && (
        <CopyRest
          id="consult-shortened"
          note="Your note was long, so WhatsApp has the first part."
          label="Copy the rest"
          rest={handedOff.rest}
          done="Copied. Paste it into WhatsApp after the first part."
          className="mt-2"
        />
      )}

      <div className="relative mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        <a
          href={site.whatsapp}
          {...(handedOff.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...requestLink(handedOff.wa, handedOff.newTab)}
          data-track-skip=""
          className={pillCls}
        >
          <SocialIcon name="whatsapp" className="size-4" />
          Open WhatsApp
          {handedOff.newTab && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
        <a
          href={`mailto:${site.email}`}
          {...requestLink(handedOff.mail, false)}
          aria-describedby={handedOff.mailShortened ? "consult-mail-shortened" : undefined}
          className={tileLinkCls}
        >
          <Mail aria-hidden className="size-4" strokeWidth={2} />
          Prefer email?
          <span className="sr-only">{` Send the same request to ${site.email}`}</span>
        </a>
        <button type="button" onClick={onEdit} className={tileQuietCls}>
          Edit your request
        </button>
      </div>
      {handedOff.mailShortened && (
        <CopyRest
          id="consult-mail-shortened"
          note={handedOff.shortened ? "By email, your note is cut to fit too." : "By email, your note is cut to fit."}
          label="Copy the rest for email"
          rest={handedOff.mailRest}
          done="Copied. Paste it into the email after the first part."
          className="mt-3"
        />
      )}
    </m.div>
  );
}
