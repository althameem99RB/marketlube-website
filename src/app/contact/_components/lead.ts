/**
 * Lead contract shared by the contact form (client) and POST /api/contact
 * (server). The server re-validates every request with this same schema;
 * sharing it keeps both sides in lockstep, it never means trusting the
 * client. Content-free on purpose: this file ships in the client bundle.
 * zod/mini (functional checks, tree-shakes) instead of classic zod: the
 * same rules and messages at a fraction of the client weight.
 *
 * The brief ("Pick, then talk", Sep 2026): what they need (one or more of
 * four needs), a line about the project, a name, and a WhatsApp number or an
 * email (one is enough, at least one is required). Company, budget and an
 * explicit market are no longer asked: the market is guessed from the phone
 * code or the email ending (guessMarket), and the register writes
 * "not-given" for the rest, so every column stays meaningful.
 */
import * as z from "zod/mini";
import { NEEDS, type NeedValue } from "./needs";

/** Where the customer base is (drives routing to the Kerala or Gulf desk) */
export const MARKETS = [
  { value: "india", label: "India" },
  { value: "uae", label: "UAE" },
  { value: "ksa", label: "Saudi Arabia" },
  { value: "qatar", label: "Qatar" },
  { value: "other-gcc", label: "Other GCC" },
  { value: "other", label: "Other" },
] as const;
export type MarketValue = (typeof MARKETS)[number]["value"];

/** The four needs (grow, brand, build, not-sure): see needs.ts */
export { NEEDS, type NeedValue };

/** A field the form no longer asks for (register rows keep the column) */
export const NOT_GIVEN = "not-given";

const TOO_LONG = "That’s a bit long. Shorten it a little.";

/**
 * Lead attribution (SEO-BUILD-BRIEF A7: "lead register with source, UTM,
 * referrer and market"). The site's analytics bootstrap stores the first
 * touch of the session in sessionStorage "ml-attrib" (UTM tags, click IDs,
 * the external referrer and the landing path); the form adds the page it
 * was sent from. Every field is optional (a lead without attribution is
 * still a lead) and capped at 500 characters. `cleanAttribution` runs on
 * both sides: the client sends only known string keys, and the server
 * truncates instead of rejecting, so a long referrer can never cost us a
 * brief.
 */
export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
  "referrer",
  "landing",
  "page",
] as const;
export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

/** sessionStorage key the analytics bootstrap writes (first touch per session) */
export const ATTRIBUTION_STORAGE_KEY = "ml-attrib";
const ATTRIBUTION_MAX = 500;

/** Known keys only, non-empty strings only, each capped at 500 characters */
export function cleanAttribution(raw: unknown): Attribution {
  const out: Attribution = {};
  if (!raw || typeof raw !== "object") return out;
  for (const key of ATTRIBUTION_KEYS) {
    const v = (raw as Record<string, unknown>)[key];
    // control characters out (they could reach an email subject), then cap
    const clean = typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim() : "";
    if (clean) out[key] = clean.slice(0, ATTRIBUTION_MAX);
  }
  return out;
}

const attributionField = z.optional(z.string().check(z.maxLength(ATTRIBUTION_MAX)));
const attributionSchema = z.object(
  Object.fromEntries(ATTRIBUTION_KEYS.map((k) => [k, attributionField])) as Record<
    AttributionKey,
    typeof attributionField
  >,
);

const emailFormat = z.email();
/** zod's own email check, for a field that may also be empty */
export const isEmail = (v: string) => emailFormat.safeParse(v).success;

export const MESSAGE_MIN = 10;

/** Digits in a phone number (spaces, brackets, dots, hyphens and + ignored) */
const digitCount = (v: string) => v.replace(/\D/g, "").length;

/** E.164 allows at most 15 digits, country code included */
const PHONE_DIGITS_MAX = 15;

/**
 * A phone number in one comparable form: separators out, a leading 00
 * becomes +, and a country code typed without its + gets one ("91 98470
 * 12345", "971501234567": common in Kerala and the Gulf). Only India and
 * the GCC codes, and only at their full national length, so a bare local
 * number is never mistaken for one.
 */
export function normalisePhone(phone: string | undefined): string {
  let p = String(phone ?? "").replace(/[\s().-]/g, "");
  if (p.startsWith("00")) p = `+${p.slice(2)}`;
  else if (/^(?:91[6-9]\d{9}|97[134]\d{8,9}|96[568]\d{8,9})$/.test(p)) p = `+${p}`;
  return p;
}

export const leadSchema = z
  .object({
    /**
     * Need picks. Stays string[] (not an enum) so a tab opened before a
     * deploy still passes here; the route checks every value it accepts.
     */
    services: z
      .array(z.string().check(z.trim(), z.minLength(1), z.maxLength(60)))
      .check(z.minLength(1, "Pick at least one, or “not sure”."), z.maxLength(12)),
    message: z
      .string()
      .check(
        z.trim(),
        z.minLength(MESSAGE_MIN, "Add a line or two, so we know where to start."),
        z.maxLength(5000, "Keep it under 5,000 characters."),
      ),
    name: z.string().check(z.trim(), z.minLength(2, "Tell us your name."), z.maxLength(120, TOO_LONG)),
    /** WhatsApp number (optional on its own; see the reach check below) */
    phone: z._default(
      z.optional(
        z.string().check(
          z.trim(),
          z.maxLength(40, "That number looks too long."),
          z.regex(/^[+\d\s().-]*$/, "Digits, spaces and + only."),
          z.refine((v) => !v || digitCount(v) >= 7, "That number looks too short."),
          z.refine((v) => !v || digitCount(v) <= PHONE_DIGITS_MAX, "That number looks too long."),
        ),
      ),
      "",
    ),
    email: z._default(
      z.optional(
        z.string().check(
          z.trim(),
          z.maxLength(200, TOO_LONG),
          z.refine((v) => !v || isEmail(v), "Enter a valid email, like you@company.com."),
        ),
      ),
      "",
    ),
    /** Honeypot: humans never see it, bots fill it. The server drops those. */
    website: z._default(z.optional(z.string().check(z.maxLength(500))), ""),
    /** Where the lead came from: set on submit, never typed by the visitor */
    attribution: z.optional(attributionSchema),
  })
  .check(
    // One way to reply is required. `when` makes zod 4 run this even when a
    // field already failed, so an empty submit shows every error at once.
    z.refine(
      (l) => {
        const v = (l ?? {}) as { phone?: unknown; email?: unknown };
        return Boolean(String(v.phone ?? "").trim() || String(v.email ?? "").trim());
      },
      { path: ["reach"], message: "Add a WhatsApp number or an email, so we can reply.", when: () => true },
    ),
  );

/** What the form holds (before defaults/trim) */
export type LeadInput = z.input<typeof leadSchema>;
/** What the server works with (after parsing) */
export type Lead = z.output<typeof leadSchema>;
/** Where an error can sit: a field, or "reach" (neither WhatsApp nor email) */
export type LeadErrorKey = keyof LeadInput | "reach";

/**
 * The form's resolver core: the parsed lead, or the first message per field
 * (plus "reach"). Pure, so scripts/lead.test.mjs can check that an empty
 * submit reports services, message, name and reach together.
 */
export function validateLead(
  values: unknown,
): { ok: true; data: Lead } | { ok: false; errors: Partial<Record<LeadErrorKey, string>> } {
  const result = leadSchema.safeParse(values);
  if (result.success) return { ok: true, data: result.data };
  const errors: Partial<Record<LeadErrorKey, string>> = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as LeadErrorKey | undefined;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return { ok: false, errors };
}

export function marketLabel(value: string) {
  if (value === NOT_GIVEN) return "Not given";
  return MARKETS.find((m) => m.value === value)?.label ?? value;
}

export function needLabel(value: string) {
  return NEEDS.find((n) => n.value === value)?.label ?? value;
}

/** "Brand", "Brand and Build", "Grow, Brand and Build" */
export function needList(values: readonly string[], label: (v: string) => string = needLabel) {
  const names = values.map(label);
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

const PHONE_CODES: [string, MarketValue][] = [
  ["971", "uae"],
  ["966", "ksa"],
  ["974", "qatar"],
  ["965", "other-gcc"],
  ["968", "other-gcc"],
  ["973", "other-gcc"],
  ["91", "india"],
];
const EMAIL_ENDINGS: [RegExp, MarketValue][] = [
  [/\.in$/, "india"],
  [/\.ae$/, "uae"],
  [/\.sa$/, "ksa"],
  [/\.qa$/, "qatar"],
  [/\.(kw|om|bh)$/, "other-gcc"],
];

/**
 * The market, guessed (never shown to the visitor, always labelled as a
 * guess in the lead email): the phone's country code first (with or without
 * its +), then the email ending. A bare local "05…" number could be UAE or
 * KSA, so it falls through.
 */
export function guessMarket(
  phone: string | undefined,
  email: string | undefined,
): { market: MarketValue | typeof NOT_GIVEN; from: "phone" | "email" | "none" } {
  const p = normalisePhone(phone);
  if (/^\+\d/.test(p)) {
    const hit = PHONE_CODES.find(([code]) => p.startsWith(`+${code}`));
    return { market: hit ? hit[1] : "other", from: "phone" };
  }
  if (/^0?[6-9]\d{9}$/.test(p)) return { market: "india", from: "phone" };

  const domain = String(email ?? "").trim().toLowerCase().split("@")[1] ?? "";
  const end = domain ? EMAIL_ENDINGS.find(([re]) => re.test(domain)) : undefined;
  if (end) return { market: end[1], from: "email" };
  return { market: NOT_GIVEN, from: "none" };
}

/** How the visitor wants a reply, from what they gave */
export function replyOn(lead: { phone?: string; email?: string }): "whatsapp" | "email" | "both" {
  const phone = Boolean(lead.phone?.trim());
  const email = Boolean(lead.email?.trim());
  if (phone && email) return "both";
  return phone ? "whatsapp" : "email";
}
