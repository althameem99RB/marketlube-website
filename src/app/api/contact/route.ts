import { NextResponse, after } from "next/server";
import { Resend } from "resend";
import {
  NEEDS,
  NOT_GIVEN,
  cleanAttribution,
  guessMarket,
  leadSchema,
  marketLabel,
  needList,
  normalisePhone,
  replyOn,
  type Attribution,
  type Lead,
} from "@/app/contact/_components/lead";
import { services } from "@/content/services";
import { site } from "@/content/site";

/**
 * POST /api/contact — lead intake.
 * Re-validates with the shared schema in contact/_components/lead.ts (the
 * server never trusts client validation), then emails the lead via Resend.
 * Every accepted lead gets an id (time + random) that appears in the email
 * subject, the email body, the register row and the log line, so one lead
 * can be traced end to end (SEO-BUILD-BRIEF A7, PRACTICES §9).
 *
 * Env (docs/progress/final-c-platform.md → "Contact form env vars"):
 *   RESEND_API_KEY      required — without it the route answers 503 and the
 *                       form offers WhatsApp / a pre-filled email instead.
 *                       A visitor never sees "sent" for a lead nobody got.
 *   CONTACT_TO_EMAIL    inbox for leads (default: site.email,
 *                       hello@marketlube.in)
 *   CONTACT_FROM_EMAIL  sender on the Resend-verified marketlube.in domain,
 *                       e.g. "Marketlube Website <leads@marketlube.in>". Any
 *                       other domain is warned about once per instance.
 *                       Default is Resend's test sender, which only delivers
 *                       to the Resend account owner's own address.
 *   LEAD_WEBHOOK_URL    optional lead register: every accepted lead is POSTed
 *                       there as one JSON row, e.g. a Google Sheets Apps
 *                       Script web app. Every column is always present, in
 *                       this order: id, time, market (guessed, or
 *                       "not-given"), services (the need picks: grow, brand,
 *                       build, not-sure; old service slugs from a stale tab
 *                       pass through), budget ("not-given": the form no
 *                       longer asks), attribution, name, email (or
 *                       "not-given"), phone (or "not-given"), emailed, then
 *                       market_from ("phone" | "email" | "none"), reply_on
 *                       ("whatsapp" | "email" | "both") and form ("pick-v1").
 *                       New columns go after `emailed`, so a sheet script
 *                       that writes by position keeps working. The message
 *                       stays out of the register (the email carries it).
 *                       Sent after the reply with a 3 s timeout, so it never
 *                       delays or breaks the visitor's answer. Unset: the
 *                       inbox (every email carries the source rows) is the
 *                       register.
 *   CONTACT_DEV_ECHO=1  local testing only (ignored in production builds):
 *                       log the lead and answer ok without a key.
 * The form asks for a WhatsApp number or an email (at least one). A
 * WhatsApp-only lead has no replyTo: its email carries a "Reply on WhatsApp"
 * link and "WhatsApp only" in the subject. The market is not asked; it is
 * guessed from the phone's country code, then the email ending, and always
 * labelled as a guess.
 * Logs: one `[lead]` line per accepted lead with id, market (and where the
 * guess came from), reply channel and source; never a name, email, phone or
 * message.
 */

/**
 * Values the form can send in `services`, with their names for the email:
 * the four needs, plus every service slug (the old chips), so a tab opened
 * before the deploy still sends.
 */
const TOPIC_NAMES = new Map<string, string>([
  ...NEEDS.map((n) => [n.value, n.label] as [string, string]),
  ...services.map((s) => [s.slug, s.name] as [string, string]),
]);
const topicName = (v: string) => TOPIC_NAMES.get(v) ?? v;

/** Register value for a field the visitor left empty */
const orNotGiven = (v: string) => v || NOT_GIVEN;

/**
 * wa.me digits for a reply link, or "" when the number can't be dialled
 * internationally: + or 00 keeps its country code (so does an India or GCC
 * code typed without its +, see normalisePhone), a bare Indian mobile gets
 * 91, anything else gets no link.
 */
function whatsappDigits(phone: string): string {
  const p = normalisePhone(phone);
  if (/^\+\d{7,15}$/.test(p)) return p.slice(1);
  const india = p.match(/^0?([6-9]\d{9})$/);
  return india ? `91${india[1]}` : "";
}

/** "UAE (guessed from the phone number)", or "Not given" */
function marketText(guess: ReturnType<typeof guessMarket>): string {
  if (guess.from === "none") return "Not given";
  return `${marketLabel(guess.market)} (guessed from the ${guess.from === "phone" ? "phone number" : "email address"})`;
}

/**
 * Basic in-memory rate limit: max 5 submissions per IP per hour.
 * Per-instance only — resets on redeploy and is not shared across
 * serverless instances/regions. Good enough as a first speed bump.
 */
const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** "ML-20260930-014233-k7f2": UTC time to the second + 4 random characters */
function newLeadId(now: Date): string {
  const t = now.toISOString().replace(/[-:]/g, "").slice(0, 15).replace("T", "-");
  const rand = crypto.randomUUID().replace(/-/g, "").slice(0, 4);
  return `ML-${t}-${rand}`;
}

/** Where the lead came from, in words: UTM source → referrer → "Direct" */
function sourceOf(a: Attribution): { source: string; medium: string; campaign: string } {
  let referrerHost = "";
  if (a.referrer) {
    try {
      referrerHost = new URL(a.referrer).hostname;
    } catch {
      referrerHost = a.referrer.slice(0, 80);
    }
  }
  const source = a.utm_source || (a.gclid ? "google (gclid)" : a.fbclid ? "meta (fbclid)" : referrerHost || "direct");
  const medium = a.utm_medium || (a.gclid || a.fbclid ? "paid (click id)" : referrerHost ? "referral" : "none");
  return { source, medium, campaign: a.utm_campaign || "none" };
}

/** Lead as labelled rows: shared by the email body and the dev echo log */
function leadRows(lead: Lead, market: string): [string, string][] {
  return [
    ["Name", lead.name],
    ["Needs", needList(lead.services, topicName)],
    ["WhatsApp or phone", lead.phone || "Not given"],
    ["Email", lead.email || "Not given"],
    ["Market", market],
    ["Message", lead.message],
  ];
}

/** Attribution as labelled rows: Source, Medium, Campaign, Referrer, Landing page, Market */
function sourceRows(id: string, receivedAt: Date, market: string, a: Attribution): [string, string][] {
  const { source, medium, campaign } = sourceOf(a);
  return [
    ["Lead ID", id],
    ["Received", `${receivedAt.toISOString()} (UTC)`],
    ["Source", source],
    ["Medium", medium],
    ["Campaign", campaign],
    ...(a.utm_term ? ([["Term", a.utm_term]] as [string, string][]) : []),
    ...(a.utm_content ? ([["Content", a.utm_content]] as [string, string][]) : []),
    ...(a.gclid || a.fbclid ? ([["Ad click ID", a.gclid ? `gclid ${a.gclid}` : `fbclid ${a.fbclid}`]] as [string, string][]) : []),
    ["Referrer", a.referrer || "None"],
    ["Landing page", a.landing || "Not recorded"],
    ["Form page", a.page || "Not recorded"],
    ["Market", market],
  ];
}

function table(rows: [string, string][]): string {
  const tr = rows
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:8px 16px 8px 0;font-weight:600;vertical-align:top;white-space:nowrap;">${label}</td>
          <td style="padding:8px 0;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");
  return `<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse;">${tr}</table>`;
}

function leadHtml(lead: Lead, market: string, source: [string, string][]): string {
  const wa = whatsappDigits(lead.phone);
  // digits only, so there is nothing to escape
  const replyLink = wa
    ? `<p style="font-family:sans-serif;font-size:14px;margin-top:16px;"><a href="https://wa.me/${wa}">Reply on WhatsApp</a></p>`
    : "";
  return `<h2 style="font-family:sans-serif;">New lead from marketlube.in</h2>
    ${table(leadRows(lead, market))}
    ${replyLink}
    <h3 style="font-family:sans-serif;margin-top:24px;">Where it came from</h3>
    ${table(source)}`;
}

/** Warn once per instance when the sender is not on the verified marketlube.in domain */
let senderChecked = false;
function checkSender(from: string | undefined) {
  if (senderChecked) return;
  senderChecked = true;
  const f = (from ?? "").trim().toLowerCase();
  if (!f.endsWith("@marketlube.in>") && !f.endsWith("@marketlube.in")) {
    console.warn(
      "[contact] CONTACT_FROM_EMAIL is not an @marketlube.in address. Set it to a sender on the Resend-verified domain, e.g. \"Marketlube Website <leads@marketlube.in>\".",
    );
  }
}

/** Optional lead register (LEAD_WEBHOOK_URL): one JSON row, 3 s timeout, errors logged without PII */
async function registerLead(row: Record<string, unknown>) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) console.warn("[lead] register webhook answered", res.status, "for", row.id);
  } catch (err) {
    console.warn("[lead] register webhook failed for", row.id, err instanceof Error ? err.name : "error");
  }
}

/** Uptime monitors (CUTOVER-RUNBOOK §8.3): proves the function runs; sends nothing */
export function HEAD() {
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  try {
    const body: unknown = await req.json().catch(() => null);
    if (body === null || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request body." },
        { status: 400 },
      );
    }

    // Honeypot filled → pretend success, drop silently (don't teach bots)
    const honeypot = (body as Record<string, unknown>).website;
    if (typeof honeypot === "string" && honeypot.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    // Attribution is cleaned (known keys, capped) before validation, so an
    // over-long referrer or a stray key can never cost us a real brief
    const parsed = leadSchema.safeParse({
      ...(body as Record<string, unknown>),
      attribution: cleanAttribution((body as Record<string, unknown>).attribution),
    });
    if (
      !parsed.success ||
      !parsed.data.services.every((s) => TOPIC_NAMES.has(s))
    ) {
      return NextResponse.json(
        { ok: false, error: "Some fields look invalid. Check and try again." },
        { status: 400 },
      );
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many messages. Try again in an hour." },
        { status: 429 },
      );
    }

    const lead = parsed.data;
    const attribution = cleanAttribution(lead.attribution);
    const receivedAt = new Date();
    const id = newLeadId(receivedAt);
    const guess = guessMarket(lead.phone, lead.email);
    const reply = replyOn(lead);
    const market = marketText(guess);
    const source = sourceRows(id, receivedAt, market, attribution);
    const { source: src, medium, campaign } = sourceOf(attribution);
    // One PII-free line per lead: enough to count leads by source and market
    console.warn("[lead]", { id, market: guess.market, marketFrom: guess.from, reply, source: src, medium, campaign });

    /** Register row, sent after the reply (never blocks it). Every column, always. */
    const register = (emailed: boolean) =>
      after(() =>
        registerLead({
          id,
          time: receivedAt.toISOString(),
          market: guess.market,
          services: lead.services,
          budget: NOT_GIVEN,
          attribution,
          name: lead.name,
          email: orNotGiven(lead.email),
          phone: orNotGiven(lead.phone),
          emailed,
          market_from: guess.from,
          reply_on: reply,
          form: "pick-v1",
        }),
      );

    const key = process.env.RESEND_API_KEY;

    if (!key) {
      if (process.env.NODE_ENV !== "production" && process.env.CONTACT_DEV_ECHO === "1") {
        console.log(
          "[contact] CONTACT_DEV_ECHO is on, so the lead was not emailed:",
          Object.fromEntries([...leadRows(lead, market), ...source]),
        );
        register(false);
        return NextResponse.json({ ok: true });
      }
      register(false);
      // No mail line configured: say so (never fake success). warn survives
      // removeConsole, so the gap shows in the Vercel logs (no lead PII).
      console.warn("[contact] RESEND_API_KEY is not set, so the lead was not sent and the visitor was shown the WhatsApp/email fallback.");
      return NextResponse.json(
        {
          ok: false,
          code: "unavailable",
          error: "Our form can’t send right now, so your brief hasn’t reached us. WhatsApp or email it instead. Nothing you typed is lost.",
        },
        { status: 503 },
      );
    }

    checkSender(process.env.CONTACT_FROM_EMAIL);
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Marketlube Website <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || site.email,
      replyTo: lead.email || undefined,
      subject: `New lead ${id}: ${lead.name.replace(/\s+/g, " ")} · ${lead.services.map(topicName).join(" + ")} · ${
        guess.from === "none" ? "market not given" : marketLabel(guess.market)
      }${reply === "whatsapp" ? " · WhatsApp only" : ""} · via ${src.slice(0, 60)}`,
      html: leadHtml(lead, market, source),
    });
    register(!error);
    if (error) {
      console.error("[contact] Resend error for", id, error);
      return NextResponse.json(
        {
          ok: false,
          code: "unavailable",
          error: "Your brief didn’t go through on our side. WhatsApp or email it instead. Nothing you typed is lost.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] unhandled error:", err);
    return NextResponse.json(
      {
        ok: false,
        code: "unavailable",
        error: "Something went wrong on our side. WhatsApp or email your brief instead. Nothing you typed is lost.",
      },
      { status: 500 },
    );
  }
}
