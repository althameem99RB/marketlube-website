/**
 * WhatsApp links to our number (site.whatsapp) with a first message that
 * says the enquiry came from the website (founder, 4 Oct 2026: website
 * enquiries go to WhatsApp "from marketlube"). The visitor can edit it before
 * sending; it only tells whoever answers where the chat started and, when the
 * page knows it, what the visitor was looking at. Analytics still counts the
 * click as whatsapp_click (AnalyticsClient matches wa.me/<digits>).
 */
import { site } from "@/content/site";

const href = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** "Hi Marketlube, I'm messaging from marketlube.in about <about>." (the topic is optional) */
export function whatsappHref(about?: string): string {
  return href(about ? `Hi Marketlube, I'm messaging from marketlube.in about ${about}.` : "Hi Marketlube, I'm messaging from marketlube.in.");
}

/** Client components that know the page: names it, e.g. "from marketlube.in/services/branding" */
export function whatsappHrefForPath(pathname: string | null | undefined): string {
  const path = pathname && pathname !== "/" ? pathname.split(/[?#]/)[0] : "";
  return href(`Hi Marketlube, I'm messaging from marketlube.in${path}.`);
}
