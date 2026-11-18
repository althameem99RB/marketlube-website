"use client";

/**
 * The slides view of the website portfolio: the PDF's 18 slides, one at a time, on the shared deck engine
 * (src/components/deck/Deck.tsx: keys, swipe, wheel, the address keeps the slide). What this view adds:
 *   - a colour curtain between slides: the new slide wipes in from the side you are heading to, led by a band of
 *     its own colour, while the old one slides back (portfolio.css, .pf-deck, data-dir);
 *   - the sites scroll only on the slide in front of you (the others hold a small still of their first screen),
 *     and the next and previous slides' pages are fetched ahead;
 *   - the Page | Slides switch, a grid of every slide (G), Esc back to the page.
 * Loaded only when the slides open (SlidesHost, next/dynamic).
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LayoutGrid, Mail, X } from "lucide-react";
import { Deck, useDeck, type DeckSlide } from "@/components/deck/Deck";
import { cn } from "@/lib/cn";
import {
  PF_CONCEPTS,
  PF_INTRO,
  PF_LOGO_ORDER,
  PF_PDF,
  PF_PROCESS,
  PF_RESULTS,
  PF_SERVICES,
  PF_TONES,
  PF_XALE,
  type PfTone,
} from "@/content/website-portfolio";
import { Checks, LogoMark, PriceCard, ProjectInfo, ScreensPair, toneClass } from "./parts";
import { Wall } from "./Wall";
import { ViewSwitch } from "./ViewDock";
import { closeSlides, noteSlide } from "./view";
import type { PfData, PfFrames, PfProjectData } from "./types";

const FIRST_PROJECT = 4;
const pad = (n: number) => String(n).padStart(2, "0");

/** One slide's body: its colour (the curtain that leads it in) and the stagger index of each piece (.zr, --i) */
function S({ tone, className, children }: { tone: PfTone; className?: string; children: ReactNode }) {
  return (
    <div className={cn("pfs", className)} style={{ "--wipe": PF_TONES[tone].bg } as CSSProperties}>
      <span className="pfs-curtain" aria-hidden />
      {children}
    </div>
  );
}
const zi = (i: number) => ({ "--i": i }) as CSSProperties;

function Head({ eyebrow, children, lead }: { eyebrow: string; children: ReactNode; lead?: string }) {
  return (
    <div className="pfs-head">
      <p className="pf-eyebrow zr" style={zi(0)}>
        {eyebrow}
      </p>
      <h2 className="pfs-h2 zr" style={zi(1)}>
        {children}
      </h2>
      {lead && (
        <p className="pfs-lead zr" style={zi(2)}>
          {lead}
        </p>
      )}
    </div>
  );
}

/** Is this slide the one in front of you? */
function useLive(i: number) {
  const d = useDeck();
  return d?.index === i;
}

function ProjectSlide({ p, i, side }: { p: PfProjectData; i: number; side: "left" | "right" }) {
  const live = useLive(i);
  return (
    <S tone={p.tone}>
      <div className="pfs-proj" data-side={side}>
        <div className={cn("pf-block pf-info zr", toneClass(p.tone))} style={zi(0)} data-long={p.name.length > 17 ? "" : undefined}>
          <ProjectInfo p={p} heading="h2" />
        </div>
        <div className="pf-block pf-screens pf-t-surf zr" style={zi(2)}>
          {p.caption && <p className="pf-caption">{p.caption}</p>}
          <ScreensPair
            frames={p.frames}
            name={p.name}
            domain={p.id === "zajel" ? undefined : p.domain}
            live={live}
            sizes={{ d: "(max-aspect-ratio: 4/5) 86vw, 46vw", m: "(max-aspect-ratio: 4/5) 26vw, 12vw" }}
          />
        </div>
      </div>
    </S>
  );
}

function XaleSlide({ frames, i }: { frames: PfFrames; i: number }) {
  const live = useLive(i);
  return (
    <S tone="lime">
      <div className="pfs-proj" data-side="left">
        <div className="pf-block pf-info pf-t-lime zr" style={zi(0)}>
          <div className="pf-info-top">
            <p className="pf-kind">{PF_XALE.eyebrow}</p>
            <h2 className="pf-name pf-name-xl">
              Every enquiry, <b>followed up</b>.
            </h2>
            <p className="pf-line">{PF_XALE.lead}</p>
          </div>
          <div className="pf-info-foot">
            <Checks items={PF_XALE.points} />
            <p className="pf-fine">{PF_XALE.note}</p>
          </div>
        </div>
        <div className="pf-block pf-screens pf-t-surf zr" style={zi(2)}>
          <ScreensPair
            frames={frames}
            name="Xale CRM"
            domain="xale.in"
            live={live}
            sizes={{ d: "(max-aspect-ratio: 4/5) 86vw, 46vw", m: "(max-aspect-ratio: 4/5) 26vw, 12vw" }}
          />
        </div>
      </div>
    </S>
  );
}

function BrandsSlide({ projects }: { projects: PfProjectData[] }) {
  const deck = useDeck();
  const order = PF_LOGO_ORDER.flatMap((id) => {
    const k = projects.findIndex((p) => p.id === id);
    return k < 0 ? [] : [{ p: projects[k], to: FIRST_PROJECT + k }];
  });
  return (
    <S tone="electric">
      <Head eyebrow="Selected work">
        Brands we&apos;ve built <b>websites</b> for.
      </Head>
      <ul className="pfs-logos">
        {order.map(({ p, to }, n) => (
          <li key={p.id} className="zr" style={zi(2 + n)}>
            <button type="button" className="pf-logo" style={{ background: p.logo.bg }} onClick={() => deck?.go(to)} aria-label={`${p.name}: go to its slide`}>
              <LogoMark p={p} sizes="18vw" />
            </button>
          </li>
        ))}
      </ul>
    </S>
  );
}

function buildSlides(data: PfData): { slides: DeckSlide[]; tones: PfTone[]; thumbs: (string | undefined)[] } {
  const { projects } = data;
  const after = FIRST_PROJECT + projects.length;
  const conceptSix = PF_CONCEPTS.first.flatMap((slug) => data.concepts.find((c) => c.slug === slug) ?? []);
  const list: { s: DeckSlide; tone: PfTone; thumb?: string }[] = [
    {
      tone: "sun",
      thumb: data.projects[0]?.frames.poster.d,
      s: {
        id: "cover",
        title: "Websites we've built",
        theme: "night",
        content: (
          <S tone="sun" className="pfs-cover">
            <Wall tiles={data.wall} className="pfs-cover-wall" sizes="(max-aspect-ratio: 4/5) 40vw, 20vw" />
            <div className="pfs-cover-card pf-t-sun zr" style={zi(0)}>
              <div className="pfs-cover-top">
                <p className="pfs-wordmark">
                  marketlube<span>.</span>
                </p>
                <p className="pfs-cover-year">Portfolio 2026</p>
              </div>
              <h2 className="pfs-cover-h">
                Websites <span>we&apos;ve <b>built</b>.</span>
              </h2>
              <p className="pfs-cover-line">{PF_INTRO.coverLine}</p>
              <ul className="pfl-markets">
                {PF_INTRO.markets.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </S>
        ),
      },
    },
    {
      tone: "electric",
      s: {
        id: "intro",
        title: "Who we are",
        theme: "night",
        content: (
          <S tone="electric">
            <Head eyebrow="Who we are" lead={PF_INTRO.lead}>
              We build websites that <b>get found</b>.
            </Head>
            <ul className="pfs-stats">
              {PF_INTRO.stats.map((s, n) => (
                <li key={s.label} className={cn("pf-block pfs-stat zr", toneClass(s.tone))} style={zi(3 + n)}>
                  <p className="pfs-stat-v">{s.value}</p>
                  <p className="pfs-stat-l">{s.label}</p>
                </li>
              ))}
            </ul>
          </S>
        ),
      },
    },
    {
      tone: "lime",
      s: {
        id: "build",
        title: "What we build",
        theme: "night",
        content: (
          <S tone="lime">
            <Head eyebrow="What we build">
              Every website, <b>built to be found</b>.
            </Head>
            <ul className="pfs-services">
              {PF_SERVICES.map((s, n) => (
                <li key={s.title} className={cn("pf-block pfs-service zr", toneClass(s.tone))} style={zi(2 + n)}>
                  <h3 className="pfs-service-t">{s.title}</h3>
                  <p className="pfs-service-b">{s.body}</p>
                </li>
              ))}
            </ul>
          </S>
        ),
      },
    },
    { tone: "electric", s: { id: "brands", title: "Brands we've built websites for", theme: "electric", content: <BrandsSlide projects={projects} /> } },
    ...projects.map((p, k) => ({
      tone: p.tone,
      thumb: p.frames.poster.d,
      s: { id: p.id, title: p.name, theme: "night", content: <ProjectSlide p={p} i={FIRST_PROJECT + k} side={k % 2 === 0 ? "left" : "right"} /> },
    })),
    {
      tone: "sun",
      s: {
        id: "results",
        title: "Results",
        theme: "night",
        content: (
          <S tone="sun">
            <Head eyebrow="Results">
              Websites that <b>bring work</b>.
            </Head>
            <ul className="pfs-results">
              {PF_RESULTS.cards.map((c, n) => (
                <li key={c.label} className={cn("pf-block pfs-result zr", toneClass(c.tone))} style={zi(2 + n)}>
                  <p className="pfs-result-c">{c.client}</p>
                  <p className="pfs-result-v">{c.value}</p>
                  <p className="pfs-result-l">{c.label}</p>
                  <p className="pfs-result-n">{PF_RESULTS.note}</p>
                </li>
              ))}
            </ul>
          </S>
        ),
      },
    },
    {
      tone: "white",
      s: {
        id: "proof",
        title: "Seen on Google",
        theme: "white",
        content: (
          <S tone="white">
            <Head eyebrow="Seen on Google" lead={PF_RESULTS.proofLead}>
              Our sites, <b>on page one</b>.
            </Head>
            <div className="pfs-serps">
              {PF_RESULTS.proof.map((s, n) => (
                <figure key={s.src} className="pfs-serp zr" style={zi(3 + n)}>
                  <div className="pfs-serp-img">
                    <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(max-aspect-ratio: 4/5) 90vw, 44vw" />
                  </div>
                  <figcaption>
                    <b>{s.client}</b>, {s.what}
                  </figcaption>
                </figure>
              ))}
            </div>
          </S>
        ),
      },
    },
    { tone: "lime", thumb: data.xale.poster.d, s: { id: "xale-crm", title: "Built in: Xale CRM", theme: "night", content: <XaleSlide frames={data.xale} i={after + 2} /> } },
    {
      tone: "sun",
      thumb: conceptSix[0]?.src,
      s: {
        id: "concepts",
        title: "Concept builds",
        theme: "night",
        content: (
          <S tone="sun">
            <div className="pfs-concepts">
              <div className="pfs-concepts-side">
                <Head eyebrow={PF_CONCEPTS.eyebrow} lead={PF_CONCEPTS.lead}>
                  Built for <b>your industry</b>.
                </Head>
                <Link href="/projects" className="pf-block pf-t-sun pfs-count zr" style={zi(3)}>
                  <span className="pfs-count-n">{data.concepts.length}</span>
                  <span className="pfs-count-l">concept websites for industries we serve in Kerala and the Gulf.</span>
                  <span className="pfs-count-go">
                    See them all <ArrowRight aria-hidden />
                  </span>
                </Link>
              </div>
              <ul className="pfs-concept-grid">
                {conceptSix.map((c, n) => (
                  <li key={c.slug} className="zr" style={zi(3 + n)}>
                    <Link href={`/projects/${c.slug}`} className="pfs-concept">
                      <span className="pfs-concept-img">
                        <Image src={c.src} alt="" width={c.width} height={c.height} sizes="(max-aspect-ratio: 4/5) 44vw, 18vw" />
                      </span>
                      <span className="pfs-concept-l">
                        <b>Concept</b> {c.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </S>
        ),
      },
    },
    {
      tone: "cream",
      s: {
        id: "process",
        title: "How we work",
        theme: "night",
        content: (
          <S tone="cream">
            <Head eyebrow="How we work" lead={PF_PROCESS.note}>
              From brief to <b>live</b>.
            </Head>
            <ol className="pfs-steps">
              {PF_PROCESS.steps.map((s, n) => (
                <li
                  key={s.title}
                  className={cn("pf-block pfs-step zr", toneClass(s.tone))}
                  style={{ ...zi(3 + n), "--h": `${56 + n * 11}%` } as CSSProperties}
                >
                  <h3 className="pfs-step-t">{s.title}</h3>
                  <p className="pfs-step-b">{s.body}</p>
                </li>
              ))}
            </ol>
          </S>
        ),
      },
    },
    {
      tone: "electric",
      s: {
        id: "contact",
        title: "Let's build yours",
        theme: "night",
        content: (
          <S tone="electric">
            <div className="pfs-contact pf-t-electric zr" style={zi(0)}>
              <div className="pfs-contact-in">
                <p className="pfs-wordmark">
                  marketlube<span>.</span>
                </p>
                <h2 className="pfs-h2 pfs-contact-h">
                  Let&apos;s build <b>yours</b>.
                </h2>
                <PriceCard />
                <div className="pfs-contact-actions">
                  <Link href="/contact" className="pf-btn pf-btn-sun">
                    Start your website <ArrowRight aria-hidden />
                  </Link>
                  <a href={data.contact.whatsapp} className="pf-btn pf-btn-line" target="_blank" rel="noopener">
                    WhatsApp {data.contact.phone}
                  </a>
                  <a href={`mailto:${data.contact.email}`} className="pf-btn pf-btn-line">
                    <Mail aria-hidden /> {data.contact.email}
                  </a>
                </div>
                <p className="pfs-addr">{data.contact.address}</p>
              </div>
              <Wall tiles={data.wall.slice().reverse()} cols={3} className="pfs-contact-wall" sizes="(max-aspect-ratio: 4/5) 30vw, 14vw" speed={1.2} />
            </div>
          </S>
        ),
      },
    },
  ];
  return { slides: list.map((x) => x.s), tones: list.map((x) => x.tone), thumbs: list.map((x) => x.thumb) };
}

/** The top bar's tools: they know the slide (useDeck) */
function DeckTools({ slides, tones, thumbs, data }: { slides: DeckSlide[]; tones: PfTone[]; thumbs: (string | undefined)[]; data: PfData }) {
  const deck = useDeck();
  const index = deck?.index ?? 0;
  const [grid, setGrid] = useState(false);
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => setHost(document.querySelector<HTMLElement>(".pf-deck")), []);
  useEffect(() => noteSlide(index), [index]);

  // The curtain between slides starts with the first move. Before paint, so the move itself already wipes; the
  // slide the deck opened on (the address's #n, read in the deck's first layout pass) never replays its entrance.
  const opened = useRef<{ index: number; at: number } | null>(null);
  useLayoutEffect(() => {
    const now = performance.now();
    if (!opened.current || now - opened.current.at < 250) {
      opened.current = { index, at: opened.current?.at ?? now };
      return;
    }
    if (index !== opened.current.index) document.querySelector(".pf-deck")?.setAttribute("data-pf-ready", "");
  }, [index]);

  // fetch the pages of the slides on either side, so their sites start at once
  useEffect(() => {
    const frames = (i: number): PfFrames | undefined =>
      i >= FIRST_PROJECT && i < FIRST_PROJECT + data.projects.length
        ? data.projects[i - FIRST_PROJECT].frames
        : i === FIRST_PROJECT + data.projects.length + 2
          ? data.xale
          : undefined;
    const t = setTimeout(() => {
      for (const i of [index + 1, index - 1]) {
        const f = frames(i);
        if (!f?.desktop || !f.mobile) continue;
        const wide = window.devicePixelRatio > 1.5 && f.desktop.hi ? f.desktop.hi.src : f.desktop.src;
        for (const src of [wide, f.mobile.src]) {
          const img = new window.Image();
          img.decoding = "async";
          img.src = src;
        }
      }
    }, 900);
    return () => clearTimeout(t);
  }, [index, data]);

  // G: the grid · Esc: close the grid, else back to the page (before the deck's own keys)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === "Escape") {
        // full screen and the download menu answer Esc themselves
        if (document.fullscreenElement || document.querySelector(".pf-deck .zd-dl-menu:not([hidden])")) return;
        e.preventDefault();
        if (grid) setGrid(false);
        else closeSlides(index);
      } else if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setGrid((g) => !g);
      } else if (grid && /^(Arrow|Page|Home|End| )/.test(e.key)) {
        // the grid scrolls; the slides behind it stay put
        e.stopPropagation();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [grid, index]);

  return (
    <>
      <ViewSwitch value="slides" onPage={() => closeSlides(index)} onSlides={() => {}} className="pf-switch-deck" />
      <button type="button" className="zd-btn zd-btn-icon" onClick={() => setGrid(true)} aria-label="All slides" title="All slides (G)">
        <LayoutGrid aria-hidden />
      </button>
      {grid &&
        host &&
        createPortal(
          <div
            className="pf-grid"
            role="dialog"
            aria-modal="true"
            aria-label="All slides"
            onWheel={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
          >
            <div className="pf-grid-top">
              <p className="pf-grid-title">All slides</p>
              <button type="button" className="zd-btn zd-btn-icon" onClick={() => setGrid(false)} aria-label="Close" autoFocus>
                <X aria-hidden />
              </button>
            </div>
            <ol className="pf-grid-list">
              {slides.map((s, i) => (
                <li key={s.id} style={zi(i)}>
                  <button
                    type="button"
                    className={cn("pf-grid-tile", toneClass(tones[i]))}
                    aria-current={i === index ? "true" : undefined}
                    onClick={() => {
                      deck?.go(i);
                      setGrid(false);
                    }}
                  >
                    {thumbs[i] && (
                      <span className="pf-grid-thumb">
                        <Image src={thumbs[i]!} alt="" width={800} height={500} sizes="(min-width: 1024px) 15vw, 44vw" />
                      </span>
                    )}
                    <span className="pf-grid-n">{pad(i + 1)}</span>
                    <span className="pf-grid-t">{s.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>,
          host,
        )}
    </>
  );
}

export function Slides({ data, closing }: { data: PfData; closing: boolean }) {
  const [{ slides, tones, thumbs }] = useState(() => buildSlides(data));
  // data-pf-ready (the curtain between slides) is set by DeckTools on the first move, never by React here:
  // a re-render must not take it away, and setting it on a timer replayed the open slide's entrance
  return (
    <div className="zd-root pf-deck" data-zdeck="" data-pf-closing={closing ? "" : undefined}>
      <Deck
        slides={slides}
        label="Marketlube website portfolio"
        brand={
          <>
            <span className="pfs-wordmark pfs-wordmark-sm">
              marketlube<span>.</span>
            </span>
            <span className="zd-hide-sm">Website portfolio</span>
          </>
        }
        downloads={[{ href: PF_PDF.href, label: PF_PDF.label, meta: PF_PDF.meta }]}
        tools={<DeckTools slides={slides} tones={tones} thumbs={thumbs} data={data} />}
      />
    </div>
  );
}
