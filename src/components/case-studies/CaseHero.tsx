/**
 * Case-study hero: crumbs, one server-rendered H1 (name + keyword tagline),
 * the answer capsule, a quiet fact list, then a small work wall — the best
 * real capture, a flat colour word tile and the phone view (or, for ZAJEL,
 * two place photos). Static on purpose: nothing here waits on JS (LCP-safe).
 *
 * Phones (< 768) reorder the same DOM (flex `order`, wrappers go
 * `display: contents`) so proof comes before prose: H1 + dek → the product
 * capture → the links → the intro's first sentence, a long rest folded
 * behind "Read more" (LedeFold: native <details>, still in the HTML) →
 * facts (two to a row) → the word tile + side view. md up: the layout
 * below, unchanged — the fold is open and inline, one paragraph.
 */
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { CaseStudy } from "@/content/case-studies";
import { Frame } from "./Frame";
import { LedeFold } from "./LedeFold";

export function CaseHero({ cs, hasProof }: { cs: CaseStudy; hasProof: boolean }) {
  const big = cs.word.big;
  // fit the word to its tile: fewer characters → larger type (container units)
  const wordSize = `${Math.min(38, 128 / Math.max(big.length, 2))}cqw`;

  return (
    <section className="pt-[calc(var(--nav-h)+1.75rem)] md:pt-[calc(var(--nav-h)+2.75rem)]">
      <div className="container-wide max-md:flex max-md:flex-col">
        <Breadcrumbs
          items={[
            { name: "Case studies", path: "/case-studies" },
            { name: cs.name, path: `/case-studies/${cs.slug}` },
          ]}
        />

        <div className="mt-8 grid gap-10 max-md:contents lg:mt-10 lg:grid-cols-12 lg:gap-8">
          <div className="max-md:contents lg:col-span-8">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.875rem] font-medium text-fg-3 max-md:order-1 max-md:mt-8">
              <span aria-hidden className="size-2.5 shrink-0" style={{ background: cs.color }} />
              <span className="text-fg-2">{cs.kind === "Product" ? "From the house of Marketlube" : "Client work"}</span>
              <span aria-hidden>·</span>
              <span>{cs.status}</span>
              <span aria-hidden>·</span>
              <span>{cs.industry.label}</span>
            </p>
            <h1 className="mt-5 max-md:order-2">
              <span className="block text-display-xl text-fg">{cs.name}</span>
              <span className="mt-4 block max-w-[24ch] text-balance text-h3 font-medium text-fg-2">
                {cs.tagline}
              </span>
            </h1>
            {/* a <div>, not a <p>: the phone fold (<details>) can't sit inside a paragraph */}
            <div className="mt-7 max-w-[62ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2 max-md:order-5 max-md:mt-4 md:text-lead">
              <LedeFold text={cs.summary} />
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2 max-md:order-4 max-md:mt-3">
              <a
                href={cs.url}
                target="_blank"
                rel="noopener"
                // products: the live product is the main action, a flat pill in its colour
                className={
                  cs.kind === "Product"
                    ? "group inline-flex min-h-12 items-center gap-2 rounded-pill bg-[var(--c)] px-6 text-[0.9375rem] font-medium text-[var(--k)] transition-colors duration-150 hover:bg-white"
                    : "inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-fg underline decoration-white/25 underline-offset-[0.3em] transition-colors duration-150 hover:decoration-white"
                }
                style={cs.kind === "Product" ? ({ "--c": cs.color, "--k": cs.ink } as CSSProperties) : undefined}
              >
                Visit {cs.urlLabel}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              {hasProof ? (
                <a
                  href="#proof"
                  className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-fg-2 underline decoration-white/0 underline-offset-[0.3em] transition-colors duration-150 hover:text-fg hover:decoration-white/60"
                >
                  Jump to the proof
                </a>
              ) : null}
            </div>
          </div>

          <dl className="self-end border-t border-line max-md:order-6 max-md:mt-7 max-md:grid max-md:grid-cols-2 max-md:gap-x-4 lg:col-span-4">
            {cs.facts.map((f) => (
              <div
                key={f.label}
                className="min-w-0 border-b border-line py-3 md:grid md:grid-cols-[7.5rem_1fr] md:gap-4 md:py-3.5"
              >
                <dt className="text-[0.8125rem] text-fg-3">{f.label}</dt>
                <dd className="text-[0.9375rem] leading-snug text-fg max-md:mt-1">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Work wall: real capture + flat word tile + the side view */}
        <div className="mt-12 grid grid-cols-2 gap-2 max-md:contents sm:gap-2.5 md:mt-16 md:h-[clamp(20rem,34vw,33rem)] md:grid-cols-12">
          <Frame
            img={cs.hero}
            preload
            sizes="(min-width: 1600px) 900px, (min-width: 768px) 58vw, 100vw"
            aspect={null}
            caption={false}
            className="col-span-2 max-md:order-3 max-md:mt-6 md:col-span-7 md:h-full"
            boxClassName="aspect-[16/10] md:aspect-auto md:h-full"
          />
          {/* phones: the tile + side view pair up under the facts; md up they join the wall grid */}
          <div className="grid grid-cols-2 gap-2 max-md:order-7 max-md:mt-8 sm:gap-2.5 md:contents">
            <div
              className="@container relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[10px] p-4 md:col-span-2 md:aspect-auto md:h-full"
              style={{ background: cs.color, color: cs.ink }}
            >
              <span className="sr-only">
                {big}: {cs.word.small}
              </span>
              <p aria-hidden className="max-w-[16ch] text-[0.8125rem] font-medium leading-snug opacity-75">
                {cs.word.small}
              </p>
              <p
                aria-hidden
                className="whitespace-nowrap font-semibold leading-[0.9] tracking-[-0.05em]"
                style={{ fontSize: wordSize }}
              >
                {big}
              </p>
            </div>
            <Frame
              img={cs.heroSide}
              sizes="(min-width: 768px) 25vw, 50vw"
              aspect={null}
              caption={false}
              className="md:col-span-3 md:h-full"
              boxClassName="aspect-[3/4] md:aspect-auto md:h-full"
            />
          </div>
        </div>
        <p className="mt-3 text-[0.8125rem] text-fg-3 max-md:order-8">
          {cs.hero.caption}
          {cs.heroSide.caption ? ` · ${cs.heroSide.caption}` : ""}
        </p>
      </div>
    </section>
  );
}
