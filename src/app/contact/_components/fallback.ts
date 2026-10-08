/**
 * The brief as plain text, for a WhatsApp ?text= or a mailto body. Pure and
 * hook-free, so scripts/lead.test.mjs can check it. Two paths use it:
 *  · WhatsApp mode (site.contact.mode, the default since 2 Oct 2026): Send
 *    opens WhatsApp to our number with this text typed in, and the page's
 *    "Prefer email?" link carries it as a mailto. It opens with
 *    BRIEF_OPENING.handoff ("I'd like to start a project. My details from
 *    your website:"), because nothing failed.
 *  · email mode: the fallback links the form offers when the server can't
 *    take the brief. Only these open with BRIEF_OPENING.fallback ("the
 *    website form couldn't send it"), because only then is that true.
 *
 * The text carries everything the visitor gave: name, every need picked
 * (with the line its block shows, "Grow (ads, social, SEO)"), the WhatsApp
 * number, the email, the page they came from when the form knows it, then
 * the message.
 *
 * Two things can never happen here, because both paths promise the brief
 * gets through:
 *  · a throw: encodeURIComponent throws on a lone surrogate (half an emoji
 *    left by a cut, or pasted in), which took the whole page down. Text is
 *    cut by code points and made well-formed before it is encoded;
 *  · a link too long to open: the message (5,000 characters at most, the
 *    form's own limit) is cut until the encoded text fits the channel
 *    (Malayalam or Arabic encode to 6 to 9 URL characters each). WhatsApp
 *    gets 6,000 encoded characters (under common 8 KB request-line limits;
 *    wa.me took 12,000 on 2 Oct 2026, but the apps were not tested that
 *    far); a mailto body gets 1,800, and the handoff's gets less when a
 *    long name in the subject would take the whole link past 2,000 (some
 *    Windows browsers and mail clients refuse a mailto link over about
 *    2,000 characters; Chromium's Windows limit for app links is 2,048).
 *    English encodes to about 1.4 URL characters each, so an English
 *    message reaches WhatsApp whole up to about 4,100 characters and an
 *    email up to about 1,050; Malayalam, about 700 and 180.
 * A shortened message ends " (shortened to fit)" (no ellipsis character),
 * and fitBrief also hands back the part left out (`rest`). The handoff cuts
 * each channel on its own (handoffLinks): the email holds less, so it can be
 * cut where WhatsApp's text isn't, or sooner. The tile says which one has
 * only the first part and copies that one's own rest, so pasting it after
 * the first part leaves no gap.
 *
 * The text goes only into a navigation (window.open, location), never into
 * an href on the page: analytics tags record the href of a clicked link.
 */
import { NEEDS, needList, type Lead } from "./lead";

export const WHATSAPP_TEXT_MAX = 6000;
export const MAIL_BODY_MAX = 1800;
/** The handoff's whole mailto link, subject and all: its body gets what's left, up to MAIL_BODY_MAX */
export const MAILTO_MAX = 2000;
/** The form's own limit (lead.ts); the encoded caps above do the real cutting */
const MESSAGE_MAX = 5000;
const SHORTENED = "(shortened to fit)";

/** How the text opens: WhatsApp mode's Send (the default), or email mode's fallback after the server couldn't send */
export const BRIEF_OPENING = {
  handoff: "Hi Marketlube, I'd like to start a project. My details from your website:",
  fallback: "Hi Marketlube, here's my brief (the website form couldn't send it):",
} as const;

/** `page`: the page the visitor came from, as the form shows it ("/services/seo-company-kerala") */
export type BriefLead = Pick<Lead, "name" | "services" | "phone" | "email" | "message"> & { page?: string };

/** Lone surrogates replaced (U+FFFD), so encodeURIComponent never throws */
export function wellFormed(s: string): string {
  const str = String(s ?? "");
  if (typeof str.toWellFormed === "function") return str.toWellFormed();
  return Array.from(str, (c) => (c.length === 1 && c >= "\uD800" && c <= "\uDFFF" ? "�" : c)).join("");
}

/** "Grow (ads, social, SEO)": the need and the line on its block; an unknown value as it came */
function needWithBlurb(value: string): string {
  const need = NEEDS.find((n) => n.value === value);
  return need ? `${need.label} (${need.blurb.charAt(0).toLowerCase()}${need.blurb.slice(1)})` : wellFormed(value);
}

/**
 * The first n characters (code points), cut back to the last space when it
 * is near. Always a prefix of the message (as a string), so the part left
 * out is what follows it.
 */
function keptPart(chars: string[], n: number): string {
  const cut = chars.slice(0, n).join("");
  const space = cut.lastIndexOf(" ");
  return (space > (n * 2) / 3 ? cut.slice(0, space) : cut).trimEnd();
}

const marked = (kept: string) => (kept ? `${kept} ${SHORTENED}` : SHORTENED);

/** The brief for one channel, and what its cap left out */
export type FittedBrief = {
  /** The text, its encoded form within the cap */
  text: string;
  /** The message had to be cut (the text ends " (shortened to fit)") */
  shortened: boolean;
  /** The part of the message left out, trimmed ("" when nothing was) */
  rest: string;
};

/**
 * `head`, a blank line, then `message`, the message shortened (to at most
 * `maxChars` characters, cut back to a space when one is near, ending
 * " (shortened to fit)") until encodeURIComponent of the whole text fits
 * `maxEncoded`. Only the message is ever cut. Both texts must already be
 * well-formed (wellFormed). Shared by the brief (fitBrief) and the
 * consultation request (src/components/consult/consult.ts, its note).
 */
export function fitMessage(head: string, message: string, maxEncoded: number, maxChars: number = MESSAGE_MAX): FittedBrief {
  const chars = Array.from(message);
  const fits = (t: string) => encodeURIComponent(t).length <= maxEncoded;

  const full = `${head}\n\n${message}`;
  if (chars.length <= maxChars && fits(full)) return { text: full, shortened: false, rest: "" };

  // the longest cut (at most maxChars characters) whose text still fits
  const withCut = (n: number) => `${head}\n\n${marked(keptPart(chars, n))}`;
  let lo = 0;
  let hi = Math.min(chars.length, maxChars);
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (fits(withCut(mid))) lo = mid;
    else hi = mid - 1;
  }
  const kept = keptPart(chars, lo);
  return { text: `${head}\n\n${marked(kept)}`, shortened: true, rest: message.slice(kept.length).trim() };
}

/** The brief, its message shortened until encodeURIComponent(text) fits `maxEncoded` */
export function fitBrief(
  lead: BriefLead,
  maxEncoded: number = WHATSAPP_TEXT_MAX,
  opening: string = BRIEF_OPENING.handoff,
): FittedBrief {
  const services = lead.services ?? [];
  const head = [
    opening,
    "",
    `Name: ${wellFormed(lead.name)}`,
    `${services.length > 1 ? "Needs" : "Need"}: ${needList(services, needWithBlurb)}`,
    ...(lead.phone ? [`WhatsApp: ${wellFormed(lead.phone)}`] : []),
    ...(lead.email ? [`Email: ${wellFormed(lead.email)}`] : []),
    ...(lead.page ? [`Page: ${wellFormed(lead.page)}`] : []),
  ].join("\n");
  return fitMessage(head, wellFormed(lead.message), maxEncoded);
}

/** Just the text (fitBrief) */
export function briefText(
  lead: BriefLead,
  maxEncoded: number = WHATSAPP_TEXT_MAX,
  opening: string = BRIEF_OPENING.handoff,
): string {
  return fitBrief(lead, maxEncoded, opening).text;
}

/** encodeURIComponent that can't throw */
export const encodeText = (s: string) => encodeURIComponent(wellFormed(s));

/** WhatsApp mode's two links, each with the brief cut for its own channel (handoffLinks) */
export type HandoffLinks = {
  /** wa.me with the brief typed in: what Send and "Open WhatsApp" open */
  wa: string;
  /** mailto: with the subject and the brief: what "Prefer email?" opens */
  mail: string;
  /** WhatsApp's text has only the first part of the message */
  shortened: boolean;
  /** What WhatsApp's text left out ("" when it took it all) */
  rest: string;
  /** The email has only the first part (always so when WhatsApp's text has) */
  mailShortened: boolean;
  /** What the email left out: it starts where the email stops, sooner than WhatsApp's rest */
  mailRest: string;
};

/**
 * The links WhatsApp mode's Send hands off with (site.contact.mode): wa.me
 * for `whatsapp` (our number) and a mailto for `email` (our address), both
 * opening with BRIEF_OPENING.handoff. The email holds less (MAIL_BODY_MAX
 * for the body, MAILTO_MAX for the whole link, so a long name in the
 * subject leaves the body less room), so each channel is cut on its own and
 * says what it left out.
 */
export function handoffLinks(lead: BriefLead, whatsapp: string, email: string): HandoffLinks {
  const wa = fitBrief(lead, WHATSAPP_TEXT_MAX);
  const mailHead = `mailto:${email}?subject=${encodeText(`Project brief from ${lead.name}`)}&body=`;
  const mail = fitBrief(lead, Math.min(MAIL_BODY_MAX, MAILTO_MAX - mailHead.length));
  return {
    wa: `${whatsapp}?text=${encodeText(wa.text)}`,
    mail: mailHead + encodeText(mail.text),
    shortened: wa.shortened,
    rest: wa.rest,
    mailShortened: mail.shortened,
    mailRest: mail.rest,
  };
}
