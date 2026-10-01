/**
 * Careers closing band — one flat coral block with ink type (v3: no
 * shader, glow or numbered circles): the ask, a mailto with a prefilled
 * subject, Marketlube's real socials as plain links, and how hiring runs
 * as one plain line (no promised timelines).
 */
import { ArrowUpRight } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { SocialIcon } from "@/components/ui/Icon";
import { C, INK } from "@/components/sections/places/markets";
import { site } from "@/content/site";
import { applyHref } from "./Openings";

const STEPS = ["Send your work", "Meet the team", "Decide together"];

const textLink =
  "relative inline-flex min-h-11 items-center gap-2 font-medium underline decoration-[#0b0d12]/30 underline-offset-4 transition-colors duration-hover ease-hover hover:decoration-[#0b0d12]";

export function ApplyBand() {
  return (
    <section className="container-x pb-[var(--space-section)]">
      <div
        className="grid gap-10 rounded-[8px] px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-14 lg:py-16"
        style={{ backgroundColor: C.coral, color: INK }}
      >
        <div className="lg:col-span-7">
          <p className="text-[0.8125rem] font-semibold">Apply</p>
          <SplitHeading className="mt-8 max-w-[12ch] text-display-l text-[#0b0d12]">
            Show us what you&apos;ve made.
          </SplitHeading>
          <Reveal>
            <p className="mt-6 max-w-[48ch] text-[1.0625rem] leading-relaxed text-[#0b0d12]/80">
              Send your portfolio, reel, GitHub or a campaign you&apos;re proud of to{" "}
              <a href={applyHref("Application: Marketlube careers")} className="font-medium underline underline-offset-4">
                {site.email}
              </a>{" "}
              with your craft in the subject line.
            </p>
          </Reveal>
        </div>

        <Reveal className="flex flex-col gap-6 lg:col-span-5 lg:items-end">
          <a
            href={applyHref("Application: Marketlube careers")}
            className="group inline-flex min-h-12 items-center gap-2 self-start rounded-pill bg-[#0b0d12] px-6 text-[1rem] font-medium text-white transition-colors duration-hover ease-hover hover:bg-[#262a36] lg:self-end"
          >
            Email your work
            <ArrowUpRight
              aria-hidden
              strokeWidth={2}
              className="size-4 transition-transform duration-hover-move ease-hover group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
          <div className="flex flex-wrap gap-x-6 text-[0.9375rem]">
            {/* off-site: a new tab, as in the footer */}
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className={textLink}>
              <SocialIcon name="linkedin" className="size-4" /> LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className={textLink}>
              <SocialIcon name="instagram" className="size-4" /> Instagram
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <p className="text-[0.875rem] leading-relaxed text-[#0b0d12]/75 lg:text-right">
            How it runs: {STEPS.join(" → ")}.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
