"use client";

/**
 * The slides view of a category portfolio: the landing page's story, one slide at a time, on the shared deck engine
 * (src/components/deck/Deck.tsx: keys, swipe, wheel, the address keeps the slide). As on the website portfolio:
 *   - a colour curtain between slides (portfolio.css, .pf-deck, data-dir);
 *   - the work runs only on the slide in front of you (pages turn, previews play, the site scrolls); the others
 *     hold a still;
 *   - the Page | Slides switch, a grid of every slide (G), Esc back to the page.
 * Loaded only when the slides open (Host, next/dynamic).
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LayoutGrid, Mail, X } from "lucide-react";
import { closeSlides, noteSlide } from "@/app/website-portfolio/_components/view";
import { Deck, useDeck, type DeckSlide } from "@/components/deck/Deck";
import { filmViewerOpen } from "@/components/film/viewer-state";
import { PF_TONES, type PfTone } from "@/content/website-portfolio";
import { cn } from "@/lib/cn";
import { ViewSwitch } from "./Dock";
import { MediaBlock } from "./media";
import { Offer, ProjectInfo, tileTone, toneClass, Wall } from "./parts";
import { plain, rich } from "./rich";
import { slideOrder, type PkData, type PkProjectData } from "./types";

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

function ProjectSlide({ p, i, side }: { p: PkProjectData; i: number; side: "left" | "right" }) {
  const deck = useDeck();
  const live = deck?.index === i;
  return (
    <S tone={p.tone}>
      <div className="pfs-proj" data-side={side}>
        <div className={cn("pf-block pf-info zr", toneClass(p.tone))} style={zi(0)} data-long={p.name.length > 17 ? "" : undefined}>
          <ProjectInfo p={p} heading="h2" />
        </div>
        <MediaBlock media={p.media} name={p.name} caption={p.caption} live={live} set={`pfs-${p.id}`} view="slides" className="zr" style={zi(2)} />
      </div>
    </S>
  );
}

function NamesSlide({ data, first }: { data: PkData; first: number }) {
  const deck = useDeck();
  const { names, note, head } = data.def.clients;
  return (
    <S tone="electric">
      <Head eyebrow="Selected work">{rich(head)}</Head>
      <ul className="pk-names" data-many={names.length > 12 ? "" : undefined}>
        {names.map((c, n) => {
          const k = c.to ? data.projects.findIndex((p) => p.id === c.to) : -1;
          const cls = cn("pk-name", toneClass(tileTone(n)));
          return (
            <li key={c.name} className="zr" style={zi(2 + n)}>
              {k >= 0 ? (
                <button type="button" className={cls} onClick={() => deck?.go(first + k)} aria-label={`${c.name}: go to its slide`}>
                  <span>{c.name}</span>
                </button>
              ) : (
                <span className={cls}>
                  <span>{c.name}</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
      {note && (
        <p className="pk-names-note zr" style={zi(3 + names.length)}>
          {note}
        </p>
      )}
    </S>
  );
}

function buildSlides(data: PkData): { slides: DeckSlide[]; tones: PfTone[]; thumbs: (string | undefined)[] } {
  const { def, projects } = data;
  const at = slideOrder(data);
  const shape = def.cover.wall;
  const long = Math.max(...def.cover.lines.map((l) => plain(l).length)) > 10;
  const list: { s: DeckSlide; tone: PfTone; thumb?: string }[] = [
    {
      tone: "sun",
      thumb: projects[0]?.thumb,
      s: {
        id: "cover",
        title: plain(`${def.cover.lines[0]} ${def.cover.lines[1]}`).replace(/\.$/, ""),
        theme: "night",
        content: (
          <S tone="sun" className="pfs-cover">
            <Wall tiles={data.wall} shape={shape} cols={shape === "wide" ? 4 : 6} className="pfs-cover-wall" sizes="(max-aspect-ratio: 4/5) 40vw, 20vw" />
            <div className="pfs-cover-card pf-t-sun zr" style={zi(0)}>
              <div className="pfs-cover-top">
                <p className="pfs-wordmark">
                  marketlube<span>.</span>
                </p>
                <p className="pfs-cover-year">Portfolio 2026</p>
              </div>
              <h2 className="pfs-cover-h" data-long={long ? "" : undefined}>
                {rich(def.cover.lines[0])} <span>{rich(def.cover.lines[1])}</span>
              </h2>
              <p className="pfs-cover-line">{def.cover.line}</p>
              <ul className="pfl-markets">
                {def.cover.markets.map((m) => (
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
            <Head eyebrow="Who we are" lead={def.intro.lead}>
              {rich(def.intro.head)}
            </Head>
            <ul className="pfs-stats">
              {def.intro.stats.map((s, n) => (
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
        id: "services",
        title: "What we do",
        theme: "night",
        content: (
          <S tone="lime">
            <Head eyebrow="What we do">{rich(def.services.head)}</Head>
            <ul className="pfs-services">
              {def.services.items.map((s, n) => (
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
    { tone: "electric", s: { id: "brands", title: plain(def.clients.head).replace(/\.$/, ""), theme: "electric", content: <NamesSlide data={data} first={at.firstProject} /> } },
    ...projects.map((p, k) => ({
      tone: p.tone,
      thumb: p.thumb,
      // "work-": a project may be called what a fixed slide is ("services")
      s: { id: `work-${p.id}`, title: p.name, theme: "night", content: <ProjectSlide p={p} i={at.firstProject + k} side={k % 2 === 0 ? ("left" as const) : ("right" as const)} /> },
    })),
  ];

  if (def.results) {
    const r = def.results;
    list.push({
      tone: "sun",
      s: {
        id: "results",
        title: "Results",
        theme: "night",
        content: (
          <S tone="sun">
            <Head eyebrow="Results">{rich(r.head)}</Head>
            <ul className="pfs-results" data-n={r.cards.length}>
              {r.cards.map((c, n) => (
                <li key={`${c.client}-${c.label}`} className={cn("pf-block pfs-result zr", toneClass(c.tone))} style={zi(2 + n)}>
                  <p className="pfs-result-c">{c.client}</p>
                  <p className="pfs-result-v">{c.value}</p>
                  <p className="pfs-result-l">{c.label}</p>
                  <p className="pfs-result-n">{c.note ?? r.note}</p>
                </li>
              ))}
            </ul>
          </S>
        ),
      },
    });
  }

  if (def.proof) {
    const pr = def.proof;
    list.push({
      tone: "white",
      thumb: pr.items[0]?.src,
      s: {
        id: "proof",
        title: pr.eyebrow,
        theme: "white",
        content: (
          <S tone="white">
            <Head eyebrow={pr.eyebrow} lead={pr.lead}>
              {rich(pr.head)}
            </Head>
            <div className="pfs-serps">
              {pr.items.map((s, n) => (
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
    });
  }

  list.push(
    {
      tone: "cream",
      s: {
        id: "process",
        title: "How we work",
        theme: "night",
        content: (
          <S tone="cream">
            <Head eyebrow="How we work" lead={def.process.note}>
              {rich(def.process.head)}
            </Head>
            <ol className="pfs-steps">
              {def.process.steps.map((s, n) => (
                <li key={s.title} className={cn("pf-block pfs-step zr", toneClass(s.tone))} style={{ ...zi(3 + n), "--h": `${56 + n * 11}%` } as CSSProperties}>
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
        title: plain(def.contact.head).replace(/\.$/, ""),
        theme: "night",
        content: (
          <S tone="electric">
            <div className="pfs-contact pf-t-electric zr" style={zi(0)}>
              <div className="pfs-contact-in">
                <p className="pfs-wordmark">
                  marketlube<span>.</span>
                </p>
                <h2 className="pfs-h2 pfs-contact-h">{rich(def.contact.head)}</h2>
                <Offer contact={def.contact} />
                <div className="pfs-contact-actions">
                  <Link href="/contact" className="pf-btn pf-btn-sun">
                    {def.contact.cta} <ArrowRight aria-hidden />
                  </Link>
                  <a href={data.contact.whatsapp} className="pf-btn pf-btn-line" target="_blank" rel="noopener">
                    WhatsApp {data.contact.phone}
                  </a>
                  <a href={`mailto:${data.contact.email}`} className="pf-btn pf-btn-line">
                    <Mail aria-hidden /> {data.contact.email}
                  </a>
                </div>
                <p className="pfs-addr">{data.contact.address}</p>
                <p className="pk-more">
                  <span>More portfolios</span>
                  {data.others.map((o) => (
                    // a plain link: the next portfolio opens fresh, on its own slides (the default view)
                    <a key={o.href} href={o.href}>
                      {o.label}
                    </a>
                  ))}
                </p>
              </div>
              <Wall
                tiles={data.wall.slice().reverse()}
                shape={shape}
                cols={shape === "wide" ? 3 : 4}
                className="pfs-contact-wall"
                sizes="(max-aspect-ratio: 4/5) 30vw, 14vw"
                speed={1.2}
              />
            </div>
          </S>
        ),
      },
    },
  );
  return { slides: list.map((x) => x.s), tones: list.map((x) => x.tone), thumbs: list.map((x) => x.thumb) };
}

/** The top bar's tools: they know the slide (useDeck) */
function DeckTools({ slides, tones, thumbs }: { slides: DeckSlide[]; tones: PfTone[]; thumbs: (string | undefined)[] }) {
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

  // G: the grid · Esc: close the grid, else back to the page (before the deck's own keys)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      // a film is open over the slides: every key is the viewer's
      if (filmViewerOpen()) return;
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

export function Slides({ data, closing }: { data: PkData; closing: boolean }) {
  const [{ slides, tones, thumbs }] = useState(() => buildSlides(data));
  // data-pf-ready (the curtain between slides) is set by DeckTools on the first move, never by React here
  return (
    <div className="zd-root pf-deck pk-deck" data-zdeck="" data-pf-closing={closing ? "" : undefined}>
      <Deck
        slides={slides}
        label={`Marketlube ${data.def.label.toLowerCase()}`}
        brand={
          <>
            <span className="pfs-wordmark pfs-wordmark-sm">
              marketlube<span>.</span>
            </span>
            <span className="zd-hide-sm">{data.def.label}</span>
          </>
        }
        tools={<DeckTools slides={slides} tones={tones} thumbs={thumbs} />}
      />
    </div>
  );
}
