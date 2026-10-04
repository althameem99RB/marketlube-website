/**
 * Global 404 — "This page came to a full stop." Left-aligned and quiet: a
 * coral-marked label, the H1, one line of help, and a giant "404." in flat
 * white closed by the brand's full stop. Below it, four ways back in the
 * home work wall's language: a 2×2 of REAL Marketlube work for /work, and
 * solid colour word tiles for /services (lime), /blog (cream) and /contact
 * (indigo "hi") — seo-architecture.md §5.3: 404 links to /work, /services,
 * /contact (+ /blog). Server-rendered; CSS-only entrance (hero-fade) and a
 * 1.03 hover zoom. Next adds noindex to not-found responses on its own;
 * the metadata says noindex too, so the live build's layout default
 * ("index, follow" and its preview limits) never reaches a 404 as a second, conflicting robots tag
 * (follow on the live site, nofollow everywhere else, as in the layout).
 */
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { media, cldSrc, type MediaKey } from "@/content/media";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { IS_LIVE } from "@/lib/env";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist or has moved. Explore Marketlube's work, services, blog or contact the team.",
  robots: { index: false, follow: IS_LIVE },
};

const COLLAGE: MediaKey[] = ["teaLogoOrange", "proteinPineapple", "motoCap", "kursiiLogoStage"];
const DOT = "linear-gradient(135deg, #8bddff 0%, #4cc9ff 20%, #1f48ff 55%, #280cf2 85%)";

const fade = (d: string) => ({ "--d": d }) as CSSProperties;

export default function NotFound() {
  return (
    <section className="pb-[var(--space-section)] pt-[calc(var(--nav-h)+2.5rem)] md:pt-[calc(var(--nav-h)+4.5rem)]">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          {/* Giant "404." — decorative; the label and H1 carry the meaning */}
          <p
            aria-hidden
            className="hero-fade flex select-none items-baseline text-[clamp(6.5rem,3rem+14vw,15rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-fg lg:col-start-2 lg:row-start-1"
            style={fade("0.1s")}
          >
            404
            <span className="ml-[0.05em] inline-block size-[0.24em] shrink-0 rounded-full" style={{ backgroundImage: DOT }} />
          </p>

          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <p className="hero-fade flex items-center gap-2.5 text-[0.8125rem] font-medium text-fg-2" style={fade("0.05s")}>
              <span aria-hidden className="size-2 shrink-0 bg-[#ff5b4a]" />
              Error 404 · Page not found
            </p>
            <h1 className="hero-fade mt-6 max-w-[13ch] text-balance text-display-l text-fg" style={fade("0.15s")}>
              This page came to a full stop.
            </h1>
            <p className="hero-fade mt-6 max-w-[48ch] text-pretty text-lead text-fg-2" style={fade("0.25s")}>
              The link may be old, or the page moved when we rebuilt the site. Everything else is still moving,
              so try one of these:
            </p>
          </div>
        </div>

        <nav aria-label="Popular pages" className="hero-fade mt-12 md:mt-16" style={fade("0.35s")}>
          <ul className="grid grid-cols-2 gap-x-2.5 gap-y-7 lg:grid-cols-4">
            <Tile href="/work" label="Work" blurb="Brands, packaging, websites and campaigns we've shipped.">
              <div className="grid size-full grid-cols-2 gap-[3px] bg-bg">
                {COLLAGE.map((k) => (
                  <div key={k} className="relative overflow-hidden">
                    <Image src={cldSrc(media[k])} alt="" fill sizes="(min-width: 1024px) 160px, 25vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </Tile>
            <Tile href="/services" label="Services" blurb={`${services.length} services across Grow, Brand and Build.`}>
              <Word word="services" em={3.73} bg="#c6f432" fg="#0b0d12" />
            </Tile>
            <Tile href="/blog" label="Blog" blurb="Playbooks for brands in Kerala, India and the Gulf.">
              <Word word="blog" em={2.03} bg="#f1ece2" fg="#0b0d12" />
            </Tile>
            <Tile href="/contact" label="Contact" blurb="Tell us what you're building. We reply within a working day.">
              <Word word="hi" em={0.82} bg="#280cf2" fg="#ffffff" />
            </Tile>
          </ul>
        </nav>

        <div className="hero-fade mt-12 flex flex-wrap items-center gap-x-8 gap-y-2" style={fade("0.45s")}>
          <Link
            href="/"
            className="group/home inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-fg transition-colors hover:text-[#c6f432]"
          >
            Back to home
            <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/home:translate-x-0.5" />
          </Link>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Broken link on marketlube.in")}`}
            className="inline-flex min-h-11 items-center text-[0.9375rem] text-fg-3 underline decoration-line-3 underline-offset-4 transition-colors hover:text-fg"
          >
            Tell us where you found this link
          </a>
        </div>
      </div>
    </section>
  );
}

function Tile({ href, label, blurb, children }: { href: string; label: string; blurb: string; children: ReactNode }) {
  return (
    <li className="min-w-0">
      <Link href={href} className="group/nf block">
        <span className="relative block aspect-[4/5] overflow-hidden rounded-[8px] bg-surface-1">
          <span className="absolute inset-0 block transition-transform duration-250 ease-[var(--ease-out-quint)] group-hover/nf:scale-[1.03]">
            {children}
          </span>
        </span>
        <span className="mt-3 flex items-center gap-1.5 text-h4 font-medium text-fg transition-colors group-hover/nf:text-[#c6f432]">
          {label}
          <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/nf:translate-x-0.5" />
        </span>
        <span className="mt-1 block max-w-[30ch] text-[0.875rem] leading-relaxed text-fg-3">{blurb}</span>
      </Link>
    </li>
  );
}

/** Solid colour word tile — the home wall's grammar (word bottom-left) */
function Word({ word, em, bg, fg }: { word: string; em: number; bg: string; fg: string }) {
  return (
    <span aria-hidden className="@container absolute inset-0 block" style={{ background: bg, color: fg }}>
      <span
        className="absolute left-[7cqw] whitespace-nowrap font-semibold leading-none tracking-[-0.06em]"
        style={{
          fontSize: `min(62cqw, ${(86 / em).toFixed(2)}cqw)`,
          // Poppins descenders hang 0.27em below the baseline
          bottom: /[gjpqy]/.test(word) ? "0.14em" : "0.05em",
        }}
      >
        {word}
      </span>
    </span>
  );
}
