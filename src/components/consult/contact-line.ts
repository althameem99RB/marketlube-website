/**
 * The person pages' contact line under the consultation rows (consultant
 * spec §2.7, §3.7), built from the master NAP so it prints the office as
 * site.nap does. Plain data and server-safe: the person pages' word count
 * (src/app/people/_lib/profile.ts, which src/lib/indexable.ts imports for
 * the sitemaps) reads it without importing the consultation components.
 * ConsultSection re-exports it.
 */
import { site } from "@/content/site";

/** The office line of the master NAP, without the brand */
const OFFICE = site.nap.replace(/^Marketlube, /, "");

/** "Or reach Fidal through the Marketlube team: ...": the person pages' contact line, from the NAP */
export function consultContactLine(first: string) {
  return `Or reach ${first} through the Marketlube team: WhatsApp ${site.phone} or email ${site.email}. The office at ${OFFICE} is open Monday to Saturday.`;
}
