/**
 * "Don't see yours?" — one flat lime block under the industries grid, ink
 * type, a plain arrow link to /contact. The whole block is the link.
 */
import Link from "@/components/ui/IntentLink";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

export function NotListedStrip() {
  return (
    <Reveal y={16} className="mt-2 md:mt-2.5">
      <Link
        href="/contact"
        className="group flex flex-col gap-6 rounded-[6px] bg-[#c6f432] px-5 py-6 text-[#0b0d12] outline-offset-2 focus-visible:outline-2 focus-visible:outline-white sm:px-7 md:flex-row md:items-end md:justify-between md:py-8"
      >
        <div>
          <p className="text-[clamp(1.75rem,1.2rem+1.8vw,2.75rem)] font-semibold leading-[1] tracking-[-0.045em]">
            Don&apos;t see your industry?
          </p>
          <p className="mt-3 max-w-[60ch] text-[0.9375rem] leading-relaxed opacity-80">
            The playbook travels. Tell us what you sell, who buys it and where, and we&apos;ll map the channels, the
            content and the numbers for your category.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 text-[0.9375rem] font-semibold">
          <span className="border-b border-current pb-0.5">Tell us about it</span>
          <ArrowRight
            aria-hidden
            strokeWidth={2}
            className="size-4 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1"
          />
        </span>
      </Link>
    </Reveal>
  );
}
