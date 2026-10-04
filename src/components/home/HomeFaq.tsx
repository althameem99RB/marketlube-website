/**
 * Home FAQ — the heading and one solid green WhatsApp block (the real
 * number, the real hours) on the left; the <details> accordion (FAQPage
 * JSON-LD, answers stay in the DOM for search) on the right. No chat
 * mock-ups, no glass — a flat colour block with ink type, like the hero.
 */
import Link from "@/components/ui/IntentLink";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { FAQ } from "@/components/ui/FAQ";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { SocialIcon } from "@/components/ui/Icon";
import { homeFaqs } from "@/content/company";
import { site } from "@/content/site";
import { whatsappHref } from "@/lib/whatsapp";

const line =
  "inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] text-fg-2 transition-colors duration-150 hover:text-fg";

export function HomeFaq() {
  if (!homeFaqs.length) return null;
  return (
    <section aria-label="Frequently asked questions" className="bg-bg-2">
      <div className="container-x section-y grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:sticky lg:top-[104px] lg:col-span-5 lg:self-start">
          <SplitHeading className="max-w-[12ch] text-h2 text-fg">Questions, answered.</SplitHeading>
          <p className="mt-4 max-w-[40ch] leading-relaxed text-fg-2">
            Pricing, timelines, markets and who owns what. For anything else, ask the team directly.
          </p>

          {/* phones: one compact green row (mobile plan §6, home row 11); sm+: the block */}
          <a
            href={whatsappHref("a question")}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 grid max-w-[28rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 rounded-[8px] bg-[#3cd282] px-4 py-3 text-[#0b0d12] transition-colors duration-150 hover:bg-[#5ee39a] sm:mt-8 sm:block sm:p-6"
          >
            <span className="contents sm:flex sm:items-start sm:justify-between sm:gap-4">
              <span className="text-[1.0625rem] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[clamp(1.375rem,1.2rem+0.8vw,1.875rem)] sm:tracking-[-0.03em]">
                Ask us on WhatsApp.
              </span>
              <SocialIcon
                name="whatsapp"
                className="col-start-2 row-span-2 row-start-1 size-6 shrink-0 self-center sm:mt-1 sm:self-auto"
              />
            </span>
            <span className="col-start-1 row-start-2 mt-1 flex items-end justify-between gap-4 sm:mt-8">
              <span className="text-[0.8125rem] leading-snug text-[#0b0d12]/80 sm:text-[0.875rem]">
                {site.phone}
                <br />
                Replies Mon–Sat, <span className="whitespace-nowrap">9:30 am to 6:30 pm IST</span>
              </span>
              <ArrowRight
                aria-hidden
                className="size-6 shrink-0 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1 max-sm:hidden"
                strokeWidth={2}
              />
            </span>
          </a>

          <div className="mt-2 flex flex-wrap gap-x-6 sm:mt-3">
            <a href={`mailto:${site.email}`} className={line}>
              <Mail aria-hidden className="size-4" strokeWidth={1.75} /> {site.email}
            </a>
            <Link href="/contact" className={line}>
              <MapPin aria-hidden className="size-4" strokeWidth={1.75} /> HiLITE Business Park, Calicut
            </Link>
          </div>
        </div>

        <FAQ items={homeFaqs} className="lg:col-span-7" />
      </div>
    </section>
  );
}
