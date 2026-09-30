/**
 * The brief as plain text, for the fallback links the form offers when the
 * server can't take it (WhatsApp ?text= and the mailto body). Pure and
 * hook-free, so scripts/lead.test.mjs can check it.
 *
 * Two things can never happen here, because this runs in the one path that
 * promises "Nothing you typed is lost":
 *  · a throw: encodeURIComponent throws on a lone surrogate (half an emoji
 *    left by a cut, or pasted in), which took the whole page down. Text is
 *    cut by code points and made well-formed before it is encoded;
 *  · a link too long to open: the message is cut to 1,200 characters, then
 *    further until the encoded text fits the channel (Malayalam or Arabic
 *    encode to 6 to 9 URL characters each). WhatsApp gets about 6,000
 *    encoded characters (under common 8 KB request-line limits); a mailto
 *    body gets 1,800 (some Windows mail clients refuse mailto links over
 *    about 2,000).
 * A shortened message ends " (shortened to fit)" (no ellipsis character).
 */
import { needList, type Lead } from "./lead";

export const WHATSAPP_TEXT_MAX = 6000;
export const MAIL_BODY_MAX = 1800;
const MESSAGE_MAX = 1200;
const SHORTENED = "(shortened to fit)";

type BriefLead = Pick<Lead, "name" | "services" | "phone" | "email" | "message">;

/** Lone surrogates replaced (U+FFFD), so encodeURIComponent never throws */
export function wellFormed(s: string): string {
  const str = String(s ?? "");
  if (typeof str.toWellFormed === "function") return str.toWellFormed();
  return Array.from(str, (c) => (c.length === 1 && c >= "\uD800" && c <= "\uDFFF" ? "�" : c)).join("");
}

/** The first n characters (code points), cut back to the last space when it is near */
function cutMessage(chars: string[], n: number): string {
  const cut = chars.slice(0, n).join("");
  const space = cut.lastIndexOf(" ");
  const kept = (space > (n * 2) / 3 ? cut.slice(0, space) : cut).trimEnd();
  return kept ? `${kept} ${SHORTENED}` : SHORTENED;
}

/** The brief, shortened until encodeURIComponent(text) fits `maxEncoded` */
export function briefText(lead: BriefLead, maxEncoded: number = WHATSAPP_TEXT_MAX): string {
  const head = [
    "Hi Marketlube, here's my brief (the website form couldn't send it):",
    "",
    `Name: ${wellFormed(lead.name)}`,
    `Need: ${needList(lead.services)}`,
    ...(lead.phone ? [`WhatsApp: ${lead.phone}`] : []),
    ...(lead.email ? [`Email: ${wellFormed(lead.email)}`] : []),
    "",
  ].join("\n");
  const chars = Array.from(wellFormed(lead.message));
  const fits = (t: string) => encodeURIComponent(t).length <= maxEncoded;

  const full = `${head}\n${chars.join("")}`;
  if (chars.length <= MESSAGE_MAX && fits(full)) return full;

  // the longest cut (at most 1,200 characters) whose text still fits
  const withCut = (n: number) => `${head}\n${cutMessage(chars, n)}`;
  let lo = 0;
  let hi = Math.min(chars.length, MESSAGE_MAX);
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (fits(withCut(mid))) lo = mid;
    else hi = mid - 1;
  }
  return withCut(lo);
}

/** encodeURIComponent that can't throw */
export const encodeText = (s: string) => encodeURIComponent(wellFormed(s));
