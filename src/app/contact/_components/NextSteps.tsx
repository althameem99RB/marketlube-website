/**
 * "What happens next": a compact strip under the brief. Server-rendered
 * (its one link prefetches on intent); no slab, no numbers, no badges. Phones: each step is a row with
 * its "when" on the left; md and lg: the heading, then three columns; xl:
 * the heading on the left and the three steps beside it (at lg the left
 * column is too narrow and "What" sat alone on its line). The first step
 * follows site.contact.mode: in WhatsApp mode the brief reaches us as the
 * WhatsApp message the visitor sends (the moment they send it; the row's
 * "within one working day" is the reply).
 *
 * Under the steps, one line for visitors who want advice rather than a
 * project (consultant release, spec §7.8): the paid consultation with the
 * co-founders, free for clients, at /business-consultation.
 */
import Link from "@/components/ui/IntentLink";
import { site } from "@/content/site";

const STEPS = [
  {
    when: "Within one working day",
    what:
      site.contact.mode === "whatsapp"
        ? "A strategist reads your brief on WhatsApp and replies there or by email."
        : "A strategist reads your brief and replies, on WhatsApp or by email.",
  },
  {
    when: "When it suits you",
    what: "A 30-minute call on Google Meet, by phone or at our Calicut office.",
  },
  {
    when: "Within 48 hours of the call",
    what: "Your plan in writing: scope, timeline and cost.",
  },
];

export function NextSteps() {
  return (
    <section
      aria-labelledby="next-title"
      className="container-x pb-14 pt-12 md:pt-14 lg:pb-24 lg:pt-[4.5rem] xl:grid xl:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] xl:gap-6"
    >
      <h2 id="next-title" className="mb-3 text-h3 text-fg md:mb-4 xl:mb-0">
        What happens next
      </h2>
      <ol className="md:grid md:grid-cols-3 md:gap-6">
        {STEPS.map((st) => (
          <li
            key={st.when}
            className="grid grid-cols-[8.25rem_minmax(0,1fr)] gap-3 border-t border-line-2 py-3 md:block md:pb-0 md:pt-3.5"
          >
            <p className="text-[0.8125rem] leading-[1.45] text-fg-3">{st.when}</p>
            <p className="text-[0.9375rem] leading-[1.45] text-fg md:mt-1.5 lg:max-w-[28ch] lg:text-[1.0625rem]">
              {st.what}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-[0.9375rem] leading-[1.5] text-fg-2 md:mt-8 xl:col-start-2">
        Want advice on your business rather than a project?{" "}
        <Link
          href="/business-consultation"
          className="font-medium text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg"
        >
          Book a consultation
        </Link>
        : one paid hour with our co-founders, free for clients.
      </p>
    </section>
  );
}
