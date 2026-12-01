/**
 * The landing-page view of a category portfolio: its story as one scrolling page. Server rendered (the page Google
 * and AI crawlers read); the motion is the website portfolio's island (LandingMotion: rises, wipes, counters, the
 * steps' growth). Each section's data-pf-slide is the slide it matches (types.ts slideOrder), so the two views open on
 * each other's place.
 */
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { LandingMotion } from "@/app/website-portfolio/_components/LandingMotion";
import { cn } from "@/lib/cn";
import { PlayButton } from "./Dock";
import { MediaBlock } from "./media";
import { Offer, ProjectInfo, tileTone, toneClass, Wall } from "./parts";
import { plain, rich } from "./rich";
import { slideOrder, type PkData } from "./types";

export function Landing({ data }: { data: PkData }) {
  const { def, projects } = data;
  const at = slideOrder(data);
  const ids = new Set(projects.map((p) => p.id));
  const long = Math.max(...def.cover.lines.map((l) => plain(l).length)) > 10;

  return (
    <div className="pf-landing" data-pf-landing="">
      {/* ———————— 0 · cover ———————— */}
      <section className="pfl-hero" data-pf-slide="0" aria-labelledby="pf-title">
        <Wall tiles={data.wall} shape={def.cover.wall} cols={def.cover.wall === "wide" ? 4 : 6} className="pfl-hero-wall" />
        <div className="container-wide pfl-hero-in">
          <div className="pfl-card pf-t-sun">
            <p className="pfl-card-eyebrow">{def.cover.eyebrow}</p>
            <h1 id="pf-title" className="pfl-h1" data-long={long ? "" : undefined}>
              <span className="pfl-h1-line">
                <span>{rich(def.cover.lines[0])}</span>
              </span>{" "}
              <span className="pfl-h1-line">
                <span>{rich(def.cover.lines[1])}</span>
              </span>
            </h1>
            <p className="pfl-card-line">{def.cover.line}</p>
            <ul className="pfl-markets" aria-label="Where we work">
              {def.cover.markets.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <div className="pfl-actions">
              <PlayButton />
              <Link href="/work" className="pfl-pdf">
                <span>All our work</span>
                <ArrowRight aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ———————— 1 · who we are ———————— */}
      <section className="pfl-sec" data-pf-slide="1" aria-labelledby="pf-intro">
        <div className="container-wide">
          <div className="pfl-head" data-pf-group="">
            <p className="pf-eyebrow" data-pf-in="rise">
              Who we are
            </p>
            <h2 id="pf-intro" className="pf-h2" data-pf-in="rise">
              {rich(def.intro.head)}
            </h2>
            <p className="pf-lead" data-pf-in="rise">
              {def.intro.lead}
            </p>
          </div>
          <ul className="pfl-stats" data-pf-group="">
            {def.intro.stats.map((s) => (
              <li key={s.label} className={cn("pf-block pfl-stat", toneClass(s.tone))} data-pf-in="wipe">
                <p className="pfl-stat-v">{s.count && typeof s.value === "number" ? <span data-pf-count={s.value}>{s.value}</span> : s.value}</p>
                <p className="pfl-stat-l">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ———————— 2 · what we do ———————— */}
      <section className="pfl-sec" data-pf-slide="2" aria-labelledby="pf-build">
        <div className="container-wide">
          <div className="pfl-head" data-pf-group="">
            <p className="pf-eyebrow" data-pf-in="rise">
              What we do
            </p>
            <h2 id="pf-build" className="pf-h2" data-pf-in="rise">
              {rich(def.services.head)}
            </h2>
          </div>
          <ul className="pfl-services" data-pf-group="">
            {def.services.items.map((s) => (
              <li key={s.title} className={cn("pf-block pfl-service", toneClass(s.tone))} data-pf-in="wipe">
                <h3 className="pfl-service-t">{s.title}</h3>
                <p className="pfl-service-b">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ———————— 3 · the brands ———————— */}
      <section className="pfl-brands pf-t-electric" data-pf-slide="3" aria-labelledby="pf-brands">
        <div className="container-wide">
          <div className="pfl-head" data-pf-group="">
            <p className="pf-eyebrow" data-pf-in="rise">
              Selected work
            </p>
            <h2 id="pf-brands" className="pf-h2" data-pf-in="rise">
              {rich(def.clients.head)}
            </h2>
          </div>
          <ul className="pk-names" data-pf-group="" data-many={def.clients.names.length > 12 ? "" : undefined}>
            {def.clients.names.map((c, i) => {
              const cls = cn("pk-name", toneClass(tileTone(i)));
              return (
                <li key={c.name} data-pf-in="pop">
                  {c.to && ids.has(c.to) ? (
                    <a href={`#work-${c.to}`} className={cls}>
                      <span>{c.name}</span>
                    </a>
                  ) : (
                    <span className={cls}>
                      <span>{c.name}</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {def.clients.note && (
            <p className="pk-names-note" data-pf-in="rise">
              {def.clients.note}
            </p>
          )}
        </div>
      </section>

      {/* ———————— the work, as an index ———————— */}
      <section className="pfl-sec pfl-index-sec" aria-labelledby="pf-index">
        <div className="container-wide">
          <div className="pfl-head pfl-head-row" data-pf-group="">
            <div>
              <p className="pf-eyebrow" data-pf-in="rise">
                The work
              </p>
              <h2 id="pf-index" className="pf-h2" data-pf-in="rise">
                {rich(def.work.head)}
              </h2>
            </div>
            <p className="pf-lead" data-pf-in="rise">
              {def.work.lead}
            </p>
          </div>
          <ol className="pfl-index" data-pf-group="">
            {projects.map((p) => (
              <li key={p.id} data-pf-in="rise">
                <a href={`#work-${p.id}`} className="pfl-index-row" style={{ "--fill": `var(--pf-${p.tone})`, "--ink": `var(--pf-${p.tone}-fg)` } as CSSProperties}>
                  <span className="pfl-index-name">{p.name}</span>
                  <span className="pfl-index-kind">{p.kind}</span>
                  <span className="pfl-index-go" aria-hidden>
                    <ArrowRight />
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ———————— the projects ———————— */}
      <div className="pfl-work">
        {projects.map((p, i) => (
          <article
            key={p.id}
            id={`work-${p.id}`}
            className="pfl-proj container-wide"
            data-pf-slide={at.firstProject + i}
            data-side={i % 2 === 0 ? "left" : "right"}
            aria-label={p.name}
          >
            <div className={cn("pf-block pf-info", toneClass(p.tone))} data-pf-group="" data-pf-in={i % 2 === 0 ? "wipe-l" : "wipe-r"}>
              <ProjectInfo p={p} heading="h3" />
            </div>
            <MediaBlock media={p.media} name={p.name} caption={p.caption} set={`pf-${p.id}`} view="page" enter="rise" />
          </article>
        ))}
      </div>

      {/* ———————— results ———————— */}
      {def.results && (
        <section className="pfl-sec" data-pf-slide={at.results} aria-labelledby="pf-results">
          <div className="container-wide">
            <div className="pfl-head" data-pf-group="">
              <p className="pf-eyebrow" data-pf-in="rise">
                Results
              </p>
              <h2 id="pf-results" className="pf-h2" data-pf-in="rise">
                {rich(def.results.head)}
              </h2>
            </div>
            <ul className="pfl-results" data-pf-group="">
              {def.results.cards.map((c) => (
                <li key={`${c.client}-${c.label}`} className={cn("pf-block pfl-result", toneClass(c.tone))} data-pf-in="wipe">
                  <p className="pfl-result-c">{c.client}</p>
                  <p className="pfl-result-v">{c.value}</p>
                  <p className="pfl-result-l">{c.label}</p>
                  <p className="pfl-result-n">{c.note ?? def.results!.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ———————— proof ———————— */}
      {def.proof && (
        <section className="pfl-proof pf-t-white" data-pf-slide={at.proof} aria-labelledby="pf-proof">
          <div className="container-wide">
            <div className="pfl-head pfl-head-row" data-pf-group="">
              <div>
                <p className="pf-eyebrow" data-pf-in="rise">
                  {def.proof.eyebrow}
                </p>
                <h2 id="pf-proof" className="pf-h2" data-pf-in="rise">
                  {rich(def.proof.head)}
                </h2>
              </div>
              <p className="pf-lead" data-pf-in="rise">
                {def.proof.lead}
              </p>
            </div>
            <div className="pfl-serps" data-pf-group="">
              {def.proof.items.map((s, i) => (
                <figure key={s.src} className="pfl-serp" data-pf-drift={i % 2 === 0 ? "-20" : "20"}>
                  <div className="pfl-serp-img" data-pf-in="rise">
                    <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 1024px) 46vw, 92vw" />
                  </div>
                  <figcaption>
                    <b>{s.client}</b>, {s.what}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ———————— how we work ———————— */}
      <section className="pfl-sec" data-pf-slide={at.process} aria-labelledby="pf-process">
        <div className="container-wide">
          <div className="pfl-head pfl-head-row" data-pf-group="">
            <div>
              <p className="pf-eyebrow" data-pf-in="rise">
                How we work
              </p>
              <h2 id="pf-process" className="pf-h2" data-pf-in="rise">
                {rich(def.process.head)}
              </h2>
            </div>
            <p className="pf-lead" data-pf-in="rise">
              {def.process.note}
            </p>
          </div>
          <ol className="pfl-steps" data-pf-group="">
            {def.process.steps.map((s, i) => (
              <li key={s.title} className={cn("pf-block pfl-step", toneClass(s.tone))} style={{ "--h": `${56 + i * 11}%` } as CSSProperties} data-pf-in="grow">
                <h3 className="pfl-step-t">{s.title}</h3>
                <p className="pfl-step-b">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ———————— the other portfolios ———————— */}
      <section className="pfl-sec pk-others-sec" aria-labelledby="pf-others">
        <div className="container-wide">
          <div className="pfl-head" data-pf-group="">
            <p className="pf-eyebrow" data-pf-in="rise">
              More of our work
            </p>
            <h2 id="pf-others" className="pf-h2" data-pf-in="rise">
              One portfolio for <b>each thing we do</b>.
            </h2>
          </div>
          <ul className="pk-others" data-pf-group="">
            {data.others.map((o, i) => (
              <li key={o.href} data-pf-in="pop">
                {/* a plain link: each portfolio opens fresh, and here on its page view like this one */}
                <a href={`${o.href}?view=page`} className={cn("pk-other", toneClass(tileTone(i)))}>
                  <span>{o.label}</span>
                  <ArrowRight aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ———————— contact ———————— */}
      <section className="pfl-sec pfl-contact-sec" data-pf-slide={at.contact} aria-labelledby="pf-contact">
        <div className="container-wide">
          <div className="pfl-contact pf-t-electric" data-pf-in="wipe">
            <div className="pfl-contact-in" data-pf-group="">
              <p className="pf-eyebrow" data-pf-in="rise">
                marketlube.
              </p>
              <h2 id="pf-contact" className="pf-h2 pfl-contact-h" data-pf-in="rise">
                {rich(def.contact.head)}
              </h2>
              <Offer contact={def.contact} />
              <div className="pfl-contact-actions" data-pf-in="rise">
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
              <p className="pfl-contact-addr" data-pf-in="rise">
                {data.contact.address}
              </p>
            </div>
            <Wall
              tiles={data.wall.slice().reverse()}
              shape={def.cover.wall}
              cols={def.cover.wall === "wide" ? 3 : 4}
              className="pfl-contact-wall"
              sizes="(min-width: 1024px) 260px, 160px"
              speed={1.2}
            />
          </div>
        </div>
      </section>

      <LandingMotion />
    </div>
  );
}
