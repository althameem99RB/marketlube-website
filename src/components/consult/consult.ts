/**
 * The consultation form's logic (consultant release, spec §5): what the
 * form asks, who a request goes to, the WhatsApp message, the checks and the
 * analytics event. Pure and hook-free, and client-safe (no site.ts, no
 * env), so scripts/consult.test.mjs can check every rule here.
 *
 * One paid hour with a co-founder (free for Marketlube clients, a written
 * action plan within 24 hours). The form never posts to our server: it
 * always hands off to WhatsApp, whatever site.contact.mode says (there is
 * no email mode for consultations), and every request goes to the same
 * business number, whoever it is for.
 *
 * Topics decide who the visitor meets (consultantsFor): marketing, ads,
 * social and branding are Fidal's; systems, leads, CRM or ERP, AI,
 * projects, tech, SEO and scaling are Althameem's; sales and e-commerce
 * span both; a mix books a combined session; "Not sure yet" alone asks us
 * to suggest, and drops out once anything else is ticked.
 *
 * Deep links tick a topic: /people/fidal-p#topic-ads-audit (topicFromHash).
 * Fragments only, never ?topic=. The post validator mirrors the fragment
 * list (CONSULT_FRAGMENTS, scripts/validate-posts.mjs), and the test checks
 * the two agree.
 *
 * The message goes through the brief's own text helpers (contact
 * fallback.ts): well-formed before it is encoded, and only the note is ever
 * cut to fit a link (WhatsApp 6,000 encoded characters; an email less),
 * ending " (shortened to fit)". The page is a path only, so WhatsApp builds
 * no link preview.
 */
import * as z from "zod/mini";
import {
  MAIL_BODY_MAX,
  MAILTO_MAX,
  WHATSAPP_TEXT_MAX,
  encodeText,
  fitMessage,
  wellFormed,
  type HandoffLinks,
} from "@/app/contact/_components/fallback";

/* ———————————————— what the form asks ———————————————— */

/** Who a topic belongs to; "undecided" is "Not sure yet" */
export type Owner = "fidal" | "althameem" | "both" | "undecided";
/** Who the request is for: an Owner, or "none" while nothing is ticked */
export type ConsultWith = Owner | "none";

/** The three chip groups, in order; "Not sure yet" follows them, in no group */
export const GROUPS = [
  { key: "fidal", legend: "Marketing and brand (Fidal P)" },
  { key: "althameem", legend: "Systems, AI and growth (Althameem Ali)" },
  { key: "both", legend: "Both of us" },
] as const;
export type GroupKey = (typeof GROUPS)[number]["key"];

/** The topics, in table order (the message lists them in this order). Each chip's wrapper is id="topic-<slug>" */
export const TOPICS = [
  { slug: "marketing", label: "Marketing strategy", group: "fidal", owner: "fidal" },
  { slug: "ads-audit", label: "Ads audit (Meta, Google)", group: "fidal", owner: "fidal" },
  { slug: "social", label: "Social media and creatives", group: "fidal", owner: "fidal" },
  { slug: "branding", label: "Branding and packaging", group: "fidal", owner: "fidal" },
  { slug: "systems", label: "Making the business systematic", group: "althameem", owner: "althameem" },
  { slug: "leads", label: "Leads and follow-up", group: "althameem", owner: "althameem" },
  { slug: "crm-erp", label: "CRM or ERP", group: "althameem", owner: "althameem" },
  { slug: "ai", label: "AI in your business", group: "althameem", owner: "althameem" },
  { slug: "projects", label: "Projects and operations", group: "althameem", owner: "althameem" },
  { slug: "tech", label: "Website, app or tech", group: "althameem", owner: "althameem" },
  { slug: "seo", label: "SEO and AI search", group: "althameem", owner: "althameem" },
  { slug: "scaling", label: "Scaling the business", group: "althameem", owner: "althameem" },
  { slug: "sales", label: "Sales", group: "both", owner: "both" },
  { slug: "ecommerce", label: "E-commerce growth", group: "both", owner: "both" },
  { slug: "not-sure", label: "Not sure yet", group: null, owner: "undecided" },
] as const satisfies readonly { slug: string; label: string; group: GroupKey | null; owner: Owner }[];
export type TopicSlug = (typeof TOPICS)[number]["slug"];
export const NOT_SURE = "not-sure";

/** The fragment a topic's chip carries (its wrapper's id) */
export const topicId = (slug: string) => `topic-${slug}`;

/**
 * Every fragment a link may use on a page with the form: one per topic,
 * plus the form's own section (#consult on a person page, #book on
 * /business-consultation). scripts/validate-posts.mjs keeps a copy.
 */
export const CONSULT_FRAGMENTS = [...TOPICS.map((t) => topicId(t.slug)), "consult", "book"];

export const AGE_BANDS = [
  { value: "pre-launch", label: "Not launched yet" },
  { value: "under-1", label: "Under 1 year" },
  { value: "1-3", label: "1 to 3 years" },
  { value: "3-10", label: "3 to 10 years" },
  { value: "over-10", label: "Over 10 years" },
] as const;

/** Do you use a CRM or ERP? (optional) */
export const CRM_USE = [
  { value: "yes", label: "Yes" },
  { value: "not-yet", label: "Not yet" },
] as const;

/** Shown on "Yes"; "Other" asks for the tool's name */
export const CRM_TOOLS = [
  { value: "zoho", label: "Zoho" },
  { value: "hubspot", label: "HubSpot" },
  { value: "salesforce", label: "Salesforce" },
  { value: "odoo", label: "Odoo" },
  { value: "tally", label: "Tally" },
  { value: "xale", label: "Xale" },
  { value: "custom", label: "Custom-built" },
  { value: "other", label: "Other" },
] as const;
export const OTHER_TOOL = "other";

export const TEAM_SIZES = [
  { value: "1", label: "Just me" },
  { value: "2-10", label: "2 to 10" },
  { value: "11-50", label: "11 to 50" },
  { value: "51-200", label: "51 to 200" },
  { value: "over-200", label: "Over 200" },
] as const;

/** Online or at our office? (optional) */
export const SESSIONS = [
  { value: "online", label: "Online" },
  { value: "office", label: "At our Calicut office" },
] as const;

/** Field limits (the inputs carry the same maxLength) */
export const LIMITS = { brand: 120, website: 200, other: 60, name: 120, note: 1000, trap: 500 } as const;

/* ———————————————— who the visitor meets ———————————————— */

const TOPIC_BY_SLUG = new Map<string, (typeof TOPICS)[number]>(TOPICS.map((t) => [t.slug, t]));

/**
 * The ticked topics that count, in table order: unknown slugs dropped, and
 * "Not sure yet" dropped once anything else is ticked.
 */
export function effectiveTopics(topics: readonly string[] | undefined): TopicSlug[] {
  const ticked = new Set(topics ?? []);
  const known = TOPICS.filter((t) => ticked.has(t.slug)).map((t) => t.slug);
  return known.some((s) => s !== NOT_SURE) ? known.filter((s) => s !== NOT_SURE) : known;
}

/**
 * Who the request is for: nothing ticked → "none"; only "Not sure yet" →
 * "undecided"; every topic Fidal's → "fidal"; every one Althameem's →
 * "althameem"; a topic that spans both, or a mix → "both".
 */
export function consultantsFor(topics: readonly string[] | undefined): ConsultWith {
  const owners = new Set(effectiveTopics(topics).map((s) => TOPIC_BY_SLUG.get(s)!.owner));
  if (!owners.size) return "none";
  if (owners.has("undecided")) return "undecided";
  if (owners.size === 1 && owners.has("fidal")) return "fidal";
  if (owners.size === 1 && owners.has("althameem")) return "althameem";
  return "both";
}

/** The line under the chips (aria-live="polite") */
export function liveLine(who: ConsultWith): string {
  switch (who) {
    case "fidal":
      return "You're booking a consultation with Fidal P.";
    case "althameem":
      return "You're booking a consultation with Althameem Ali.";
    case "both":
      return "You're booking a combined consultation with Fidal P and Althameem Ali.";
    case "undecided":
      return "We'll suggest who you meet once we've read your answers.";
    default:
      return "Tick what you need, and we'll show who you'll meet.";
  }
}

/** The topic a URL fragment ticks ("#topic-ads-audit" → "ads-audit"); anything else, #consult and #book included, ticks nothing */
export function topicFromHash(hash: string | null | undefined): TopicSlug | undefined {
  const m = /^#topic-([a-z0-9-]+)$/.exec(String(hash ?? "").trim());
  const topic = m ? TOPIC_BY_SLUG.get(m[1]) : undefined;
  return topic?.slug;
}

/* ———————————————— checks ———————————————— */

export const ERRORS = {
  topics: "Pick at least one topic, or Not sure yet.",
  brand: "Add your brand or business name (a working name is fine).",
  age: "Pick how old the business is.",
  team: "Pick your team size.",
  crmOther: "Name the other tool, or untick Other.",
  name: "Add your name.",
  tooLong: "That’s a bit long. Shorten it a little.",
} as const;

/** The one polite live-region line after a failed send */
export const ERROR_SUMMARY = "Some answers need a look; the first one is selected.";

/** Control characters out: one-line fields lose them all (a pasted line break becomes a space), the note keeps its line breaks */
const CONTROL_LINE = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g;
const CONTROL_NOTE = /[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u2028\u2029]+/g;
const line = (v: unknown) => (typeof v === "string" ? v.replace(CONTROL_LINE, " ") : "");
const noteText = (v: unknown) => (typeof v === "string" ? v.replace(/\r\n?/g, "\n").replace(CONTROL_NOTE, " ") : "");
const list = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

/** What the form holds, as a plain object (react-hook-form's values) */
export type ConsultInput = {
  topics?: unknown;
  brand?: unknown;
  age?: unknown;
  website?: unknown;
  crm?: unknown;
  crmTools?: unknown;
  crmOther?: unknown;
  team?: unknown;
  session?: unknown;
  client?: unknown;
  name?: unknown;
  note?: unknown;
  ml_trap?: unknown;
};

const values = <T extends readonly { value: string }[]>(options: T) => options.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]];

const consultSchema = z
  .object({
    topics: z.array(z.string()).check(z.minLength(1, ERRORS.topics)),
    brand: z.string().check(z.trim(), z.minLength(2, ERRORS.brand), z.maxLength(LIMITS.brand, ERRORS.tooLong)),
    age: z.enum(values(AGE_BANDS), ERRORS.age),
    website: z.string().check(z.trim(), z.maxLength(LIMITS.website, ERRORS.tooLong)),
    crm: z.enum(["", ...values(CRM_USE)]),
    crmTools: z.array(z.enum(values(CRM_TOOLS))),
    crmOther: z.string().check(z.trim(), z.maxLength(LIMITS.other, ERRORS.tooLong)),
    team: z.enum(values(TEAM_SIZES), ERRORS.team),
    session: z.enum(["", ...values(SESSIONS)]),
    client: z.boolean(),
    name: z.string().check(z.trim(), z.minLength(2, ERRORS.name), z.maxLength(LIMITS.name, ERRORS.tooLong)),
    note: z.string().check(z.trim(), z.maxLength(LIMITS.note, ERRORS.tooLong)),
    ml_trap: z.string().check(z.maxLength(LIMITS.trap)),
  })
  .check(
    // "Other" ticked under Yes needs its name; `when` runs this even when another field failed
    z.refine((c) => c.crm !== "yes" || !c.crmTools.includes(OTHER_TOOL) || c.crmOther.trim().length >= 2, {
      path: ["crmOther"],
      message: ERRORS.crmOther,
      when: () => true,
    }),
  );

export type Consult = z.output<typeof consultSchema>;
export type ConsultErrorKey = "topics" | "brand" | "age" | "website" | "crmOther" | "team" | "name" | "note";

/**
 * The form's values, cleaned (control characters out, unknown topics and
 * tools dropped, tools cleared unless the answer is Yes), then checked. The
 * parsed request, or the first message per field.
 */
export function validateConsult(
  input: ConsultInput,
): { ok: true; data: Consult } | { ok: false; errors: Partial<Record<ConsultErrorKey, string>> } {
  const crm = typeof input.crm === "string" ? input.crm : "";
  const tools = crm === "yes" ? list(input.crmTools).filter((t) => CRM_TOOLS.some((o) => o.value === t)) : [];
  const cleaned = {
    topics: effectiveTopics(list(input.topics)),
    brand: line(input.brand),
    age: typeof input.age === "string" ? input.age : "",
    website: line(input.website),
    crm,
    crmTools: tools,
    crmOther: tools.includes(OTHER_TOOL) ? line(input.crmOther) : "",
    team: typeof input.team === "string" ? input.team : "",
    session: typeof input.session === "string" ? input.session : "",
    client: input.client === true,
    name: line(input.name),
    note: noteText(input.note),
    ml_trap: line(input.ml_trap).slice(0, LIMITS.trap),
  };
  const result = consultSchema.safeParse(cleaned);
  if (result.success) return { ok: true, data: result.data };
  const errors: Partial<Record<ConsultErrorKey, string>> = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as ConsultErrorKey | undefined;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return { ok: false, errors };
}

/** Counted in analytics? Not when the honeypot (ml_trap) is filled: the request still hands off, a person has to press send anyway */
export function shouldCount(c: { ml_trap?: unknown }): boolean {
  return !String(c.ml_trap ?? "").trim();
}

/* ———————————————— the WhatsApp message ———————————————— */

export const CONSULT_OPENING = "Hi Marketlube, I'd like to book a consultation. My details from marketlube.in:";

const CONSULTATION_LINE: Record<ConsultWith, string> = {
  fidal: "with Fidal P",
  althameem: "with Althameem Ali",
  both: "combined, with Fidal P and Althameem Ali",
  undecided: "please suggest who I should meet",
  none: "please suggest who I should meet",
};

const labelOf = (options: readonly { value: string; label: string }[], value: string) =>
  options.find((o) => o.value === value)?.label ?? value;
/** "Under 1 year" → "under 1 year": a value inside a line reads lower case, as "online" and "not given" do */
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** "CRM or ERP:": the tools ("Other: <name>"), "yes" (no tool ticked), "not yet" or "not given" */
function crmLine(c: Consult): string {
  if (c.crm === "not-yet") return "not yet";
  if (c.crm !== "yes") return "not given";
  if (!c.crmTools.length) return "yes";
  return CRM_TOOLS.filter((t) => c.crmTools.includes(t.value))
    .map((t) => (t.value === OTHER_TOOL ? `Other: ${wellFormed(c.crmOther)}` : t.label))
    .join(", ");
}

/** The lines above the note, without a trailing blank line */
export function consultHead(c: Consult, page: string): string {
  const topics = effectiveTopics(c.topics);
  return [
    CONSULT_OPENING,
    "",
    `Consultation: ${CONSULTATION_LINE[consultantsFor(topics)]}`,
    `Help with: ${topics.map((s) => TOPIC_BY_SLUG.get(s)!.label).join(", ")}`,
    `Brand: ${wellFormed(c.brand)}`,
    `Business age: ${lower(labelOf(AGE_BANDS, c.age))}`,
    `Website: ${c.website ? wellFormed(c.website) : "not given"}`,
    `CRM or ERP: ${crmLine(c)}`,
    `Team size: ${lower(labelOf(TEAM_SIZES, c.team))}`,
    `Session: ${c.session === "online" ? "online" : c.session === "office" ? "at the Calicut office" : "no preference"}`,
    `Marketlube client: ${c.client ? "yes" : "no"}`,
    `Name: ${wellFormed(c.name)}`,
    `Page: ${wellFormed(page.split(/[?#]/)[0] || "/")}`,
  ].join("\n");
}

/** The request for one channel: the head, then the note (if any), only the note cut to fit `maxEncoded` */
export function fitConsult(c: Consult, page: string, maxEncoded: number = WHATSAPP_TEXT_MAX) {
  const head = consultHead(c, page);
  const note = wellFormed(c.note);
  if (!note) return { text: head, shortened: false, rest: "" };
  return fitMessage(head, note, maxEncoded, LIMITS.note);
}

/** Just the WhatsApp text */
export function consultText(c: Consult, page: string, maxEncoded: number = WHATSAPP_TEXT_MAX): string {
  return fitConsult(c, page, maxEncoded).text;
}

/** "Consultation request from <name>": the "Prefer email?" subject */
export const consultSubject = (c: Pick<Consult, "name">) => `Consultation request from ${c.name}`;

/**
 * The two links the hand-off opens: wa.me to our number with the request
 * typed in, and a mailto with the same text ("Prefer email?"), each cut for
 * its own channel (an email holds less). Never put in an href: a click
 * opens them (Clarity and GA4 record the hrefs of clicked links).
 */
export function consultLinks(c: Consult, page: string, whatsapp: string, email: string): HandoffLinks {
  const wa = fitConsult(c, page, WHATSAPP_TEXT_MAX);
  const mailHead = `mailto:${email}?subject=${encodeText(consultSubject(c))}&body=`;
  const mail = fitConsult(c, page, Math.min(MAIL_BODY_MAX, MAILTO_MAX - mailHead.length));
  return {
    wa: `${whatsapp}?text=${encodeText(wa.text)}`,
    mail: mailHead + encodeText(mail.text),
    shortened: wa.shortened,
    rest: wa.rest,
    mailShortened: mail.shortened,
    mailRest: mail.rest,
  };
}

/* ———————————————— after the hand-off ———————————————— */

const SUITS: Record<ConsultWith, string> = {
  fidal: "Fidal",
  althameem: "Thameem",
  both: "both of them",
  undecided: "the right person",
  none: "the right person",
};

/** The confirmation tile's body */
export function tileBody(who: ConsultWith, client: boolean): string {
  return client
    ? `Press send in WhatsApp. We reply within one working day with a few times that suit ${SUITS[who]}. As a Marketlube client, your session is free.`
    : `Press send in WhatsApp. We reply within one working day with the fee and a few times that suit ${SUITS[who]}.`;
}

/* ———————————————— analytics ———————————————— */

const MAX_PARAM = 100;

/**
 * The `ml:consult` detail → GA4 consult_request (AnalyticsClient adds
 * page_path). Choices only: never the brand, website, name, the other
 * tool's name or the note. A list longer than 100 characters is left out.
 */
export function consultEvent(c: Consult): Record<string, string | number> {
  const topics = effectiveTopics(c.topics);
  const topicList = topics.join(",");
  const tools = c.crm === "yes" ? c.crmTools.join(",") : "";
  return {
    consult_with: consultantsFor(topics),
    topic_count: topics.length,
    ...(topicList && topicList.length <= MAX_PARAM ? { topics: topicList } : {}),
    business_age: c.age,
    team_size: c.team,
    crm: c.crm || "unset",
    ...(tools && tools.length <= MAX_PARAM ? { crm_tools: tools } : {}),
    session: c.session || "unset",
    client: c.client ? "yes" : "no",
  };
}
