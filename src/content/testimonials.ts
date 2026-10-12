/**
 * PLACEHOLDER testimonials. Attributed to roles/business types only, never
 * to real clients (business types deliberately avoid overlapping the real
 * client list). Quotes stay roughly the same length so the home crossfade
 * doesn't jump.
 *
 * Live site (SEO-PRACTICES §1.3, BRIEF A1): no placeholder quote ships. The
 * founder has no consented quotes yet (29 Sep 2026), so `testimonials` is
 * EMPTY when IS_LIVE and the home quote block hides itself. The review copy,
 * previews and `next dev` keep the placeholders so the design can be judged.
 * To add a real quote: `placeholder: false` plus `consent: { name, date }`
 * (the person who gave written permission, and when); it then shows live.
 * No sample claims Arabic copy or voice-over work (PENDING #22).
 */
import type { Testimonial } from "@/content/types";
import { IS_LIVE } from "@/lib/env";

export const placeholderTestimonials: Testimonial[] = [
  {
    quote:
      "They rebuilt our tracking before touching the budget. For the first time we knew which ads were bringing site visits and bookings, and which were just bringing clicks.",
    name: "Sales Director",
    role: "Sales Director",
    company: "Residential developer, Kochi",
    placeholder: true,
  },
  {
    quote:
      "Brand, packaging, website and launch ads came from one team, on one timeline. No chasing three vendors, no files lost in between. Just a weekly call and clear next steps.",
    name: "Founder",
    role: "Founder",
    company: "D2C Ayurveda skincare brand, Thrissur",
    placeholder: true,
  },
  {
    quote:
      "Wedding season used to be a scramble. Now the shoots, reels and campaigns are planned months ahead, and I get one short report that tells me exactly what worked.",
    name: "Marketing Head",
    role: "Marketing Head",
    company: "Jewellery showroom group, Kozhikode",
    placeholder: true,
  },
  {
    quote:
      "They understood what healthcare ads can and can't say, and built every campaign around that. Enquiries now land straight with our front desk on WhatsApp instead of disappearing.",
    name: "Operations Director",
    role: "Operations Director",
    company: "Multi-specialty clinic, Malappuram",
    placeholder: true,
  },
  {
    quote:
      "Working from Calicut was never an issue. Calls happen in our hours, the creative is made for our market, and our Ramadan campaign was briefed, shot and approved weeks early.",
    name: "Marketing Manager",
    role: "Marketing Manager",
    company: "Car rental company, Dubai",
    placeholder: true,
  },
  {
    quote:
      "Every month starts with a content calendar we approve in one sitting. Shoot days are tight, the reels feel like us, and I no longer spend my evenings writing captions.",
    name: "Founder",
    role: "Founder",
    company: "Restaurant group, Doha",
    placeholder: true,
  },
  {
    quote:
      "They launched our online store with SAR pricing and instalment payments without a single surprise invoice. Scope, cost and dates were agreed in writing before any work began.",
    name: "Co-founder",
    role: "Co-founder",
    company: "Modest-fashion label, Riyadh",
    placeholder: true,
  },
  {
    quote:
      "Enquiries used to live on five counsellors' phones. Their CRM put every lead in one place, with follow-up reminders, and our data is ours to export whenever we want.",
    name: "Admissions Head",
    role: "Admissions Head",
    company: "Professional training institute, Kozhikode",
    placeholder: true,
  },
];

/** What pages render: consented, non-placeholder quotes only on the live site */
export const testimonials: Testimonial[] = IS_LIVE
  ? placeholderTestimonials.filter((t) => !t.placeholder && t.consent)
  : placeholderTestimonials;

/**
 * Review builds only (the live list never holds a placeholder): the quote block
 * says in plain words that these are samples, since the review link is public
 * and shared (30 Sep content audit). Pass it as the block's note.
 */
export const testimonialNote: string | undefined = testimonials.some((t) => t.placeholder)
  ? "Sample quotes, not from real clients. Real client words replace them before launch."
  : undefined;
