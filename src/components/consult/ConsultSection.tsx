/**
 * The consultation section (consultant release, spec §2.7, §3.7, §4.2,
 * §5): one shared block on /people/fidal-p#consult,
 * /people/althameem-ali#consult and /business-consultation#book. In order:
 * the H2 and its intro, anything the page puts before the form (`before`:
 * the steps on /business-consultation), the form (lazy, behind its
 * same-size server shell), the project-call line, the direct rows
 * (WhatsApp, email, call), the contact line, the Google rating line and
 * the FAQ. The section carries data-track-location="consult", so a click
 * on a direct row counts as link_location "consult" (the form's own links
 * count as "consult-form").
 *
 * The FAQ is pitch, so it never gets FAQPage markup. The rating is text
 * only, never markup (PRACTICES §5.4: no self-ratings in schema). Server
 * Component.
 *
 *   <ConsultSection
 *     id="consult"
 *     heading="Book a consultation with Fidal."
 *     intro="One hour with Fidal on your marketing, ..."
 *     whatsappAbout="a consultation with Fidal"
 *     contactLine={consultContactLine("Fidal")}
 *     faq={[...]}
 *   />
 */
import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { FAQ } from "@/components/ui/FAQ";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { site } from "@/content/site";
import type { FAQ as FAQItem } from "@/content/types";
import { cn } from "@/lib/cn";
import { whatsappHref } from "@/lib/whatsapp";
import { ConsultFormLazy } from "./ConsultFormLazy";
import { ConsultShell } from "./ConsultShell";

// the contact line lives in a plain module, so the person pages' word count can read it without these components
export { consultContactLine } from "./contact-line";

/**
 * Marketlube's Google Business Profile rating, as read on the day (the
 * founder's Cowork report, docs/research/cowork-report-2026-10-07.md). On
 * the release day, re-read it and print that day's figures and date; if
 * nobody can read them, the 7 October line ships.
 */
export const GOOGLE_RATING = { stars: "4.8", reviews: 70, read: "7 October 2026" } as const;

/** "Marketlube on Google: 4.8 from 70 reviews (our Business Profile, read 7 October 2026)." Text only, never markup */
export function RatingLine({ className }: { className?: string }) {
  return (
    <p className={cn("text-[0.9375rem] leading-relaxed text-fg-2", className)}>
      Marketlube{" "}
      <a
        href={site.address.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg"
      >
        on Google
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      : {GOOGLE_RATING.stars} from {GOOGLE_RATING.reviews} reviews (our Business Profile, read {GOOGLE_RATING.read}).
    </p>
  );
}

type Row = { label: string; value: string; href: string; tone: string; icon: ReactNode; newTab?: boolean };

/** WhatsApp, email and call: the rows under the form */
function DirectRows({ whatsappAbout }: { whatsappAbout: string }) {
  const rows: Row[] = [
    {
      label: "WhatsApp",
      value: site.phone,
      href: whatsappHref(whatsappAbout),
      tone: "#3cd282",
      icon: <SocialIcon name="whatsapp" className="size-[18px]" />,
      newTab: true,
    },
    { label: "Email", value: site.email, href: `mailto:${site.email}`, tone: "#4cc9ff", icon: <Mail aria-hidden className="size-[18px]" strokeWidth={2} /> },
    { label: "Call", value: site.phone, href: site.phoneHref, tone: "#ffd23f", icon: <Phone aria-hidden className="size-[18px]" strokeWidth={2} /> },
  ];
  return (
    <ul aria-label="Or reach us directly" className="mt-8 grid border-t border-line md:grid-cols-3 md:gap-x-8">
      {rows.map((r) => (
        <li key={r.label} className="border-b border-line">
          <a
            href={r.href}
            {...(r.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group/line flex min-h-11 items-center gap-4 py-4"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-[8px] text-[#0b0d12]" style={{ backgroundColor: r.tone }}>
              {r.icon}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.8125rem] text-fg-3">{r.label}</span>
              <span className="tnum mt-0.5 block break-words text-[1rem] font-medium text-fg transition-colors duration-150 group-hover/line:text-[#c6f432]">
                {r.value}
                {r.newTab && <span className="sr-only"> (opens in a new tab)</span>}
              </span>
            </span>
            <ArrowRight
              aria-hidden
              className="size-4 shrink-0 text-fg-4 transition-[color,translate] duration-200 group-hover/line:translate-x-0.5 group-hover/line:text-fg"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ConsultSection({
  id,
  heading,
  intro,
  before,
  whatsappAbout,
  contactLine,
  rating = true,
  faq,
  faqHeading,
  formLabel,
  className,
}: {
  /** "consult" on a person page, "book" on /business-consultation: links ending #consult or #book land here */
  id: string;
  heading: string;
  intro?: ReactNode;
  /** Between the heading and the form (the steps on /business-consultation) */
  before?: ReactNode;
  /** The WhatsApp row's opening message: whatsappHref("a consultation with Fidal") */
  whatsappAbout: string;
  /** The person pages' line under the rows (consultContactLine) */
  contactLine?: string;
  /** The Google rating line at the foot (on /business-consultation it sits under "Who will you meet?" instead) */
  rating?: boolean;
  /** Pitch FAQ (no informational flags, no markup) */
  faq?: FAQItem[];
  faqHeading?: string;
  /** The form's accessible name (default: the heading without its full stop) */
  formLabel?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-label={heading.replace(/\.$/, "")}
      data-track-location="consult"
      className={cn("container-x section-y scroll-mt-24 border-t border-line", className)}
    >
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <SplitHeading className="max-w-[16ch] text-display-l text-fg lg:col-span-7">{heading}</SplitHeading>
        {intro && (
          <div className="max-w-[52ch] leading-relaxed text-fg-2 lg:col-span-5 lg:justify-self-end">
            {typeof intro === "string" ? <p>{intro}</p> : intro}
          </div>
        )}
      </div>

      {before}

      {/* The form. A lift, never a fade: it is on screen from the first frame. Without JavaScript only the
          inert shell shows, and the noscript line says so */}
      <div className="mt-10 md:mt-14">
        <noscript>
          <p className="mb-4 max-w-[52ch] text-[0.9375rem] leading-[1.5] text-fg">
            This form needs JavaScript. WhatsApp, email or call us instead, using the links below.
          </p>
        </noscript>
        <Suspense fallback={<ConsultShell />}>
          <ConsultFormLazy label={formLabel ?? heading.replace(/\.$/, "")} />
        </Suspense>
      </div>

      <p className="mt-5 text-[0.9375rem] leading-relaxed text-fg-2">
        Want us to do the work instead?{" "}
        <Link
          href="/contact"
          className="font-medium text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg"
        >
          Book a free 30-minute project call
        </Link>
        .
      </p>

      <DirectRows whatsappAbout={whatsappAbout} />

      {contactLine && <p className="mt-6 max-w-[64ch] text-[0.9375rem] leading-relaxed text-fg-2">{contactLine}</p>}

      {rating && <RatingLine className="mt-4" />}

      {faq && faq.length > 0 && (
        <div className="mt-14 md:mt-20">
          {faqHeading && <h3 className="mb-6 text-h3 text-fg md:mb-8">{faqHeading}</h3>}
          <FAQ items={faq} schema={false} />
        </div>
      )}
    </section>
  );
}
