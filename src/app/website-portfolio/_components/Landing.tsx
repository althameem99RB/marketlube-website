/**
 * The landing-page view of the website portfolio: the PDF's story as one scrolling page. Server rendered (this is
 * the page Google and AI crawlers read); the motion is CSS in the hero and one client island below it
 * (LandingMotion: rises, wipes, counters, the steps' growth). Each section's data-pf-slide is the slide it
 * matches, so the two views open on each other's place (view.ts).
 */
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Download, Mail } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  PF_CONCEPTS,
  PF_INTRO,
  PF_LOGO_ORDER,
  PF_PDF,
  PF_PROCESS,
  PF_RESULTS,
  PF_SERVICES,
  PF_XALE,
} from "@/content/website-portfolio";
import { Checks, LogoMark, PriceCard, ProjectInfo, ScreensPair, toneClass } from "./parts";
import { Wall } from "./Wall";
import { PlayButton } from "./ViewDock";
import { LandingMotion } from "./LandingMotion";
import type { PfData } from "./types";

const FIRST_PROJECT = 4;

export function Landing({ data }: { data: PfData }) {
  const { projects } = data;
  const byId = new Map(projects.map((p) => [p.id, p]));
  const logos = PF_LOGO_ORDER.flatMap((id) => byId.get(id) ?? []);
  const after = FIRST_PROJECT + projects.length;

  return (
    <div className="pf-landing" data-pf-landing="">
      {/* ———————— 0 · cover ———————— */}
      <section className="pfl-hero" data-pf-slide="0" aria-labelledby="pf-title">
        <Wall tiles={data.wall} className="pfl-hero-wall" />
        <div className="container-wide pfl-hero-in">
          <div className="pfl-card pf-t-sun">
            <p className="pfl-card-eyebrow">{PF_INTRO.eyebrow}</p>
            <h1 id="pf-title" className="pfl-h1">
              <span className="pfl-h1-line">
                <span>Websites</span>
              </span>{" "}
              <span className="pfl-h1-line">
                <span>
                  we&apos;ve <b>built</b>.
                </span>
              </span>
            </h1>
            <p className="pfl-card-line">{PF_INTRO.coverLine}</p>
            <ul className="pfl-markets" aria-label="Where we work">
              {PF_INTRO.markets.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <div className="pfl-actions">
              <PlayButton />
              <a href={PF_PDF.href} className="pfl-pdf" download>
                <Download aria-hidden />
                <span>Download the PDF</span>
              </a>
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
              We build websites that <b>get found</b>.
            </h2>
            <p className="pf-lead" data-pf-in="rise">
              {PF_INTRO.lead}
            </p>
          </div>
          <ul className="pfl-stats" data-pf-group="">
            {PF_INTRO.stats.map((s) => (
              <li key={s.label} className={cn("pf-block pfl-stat", toneClass(s.tone))} data-pf-in="wipe">
                <p className="pfl-stat-v">
                  {s.count ? <span data-pf-count={s.value}>{s.value}</span> : s.value}
                </p>
                <p className="pfl-stat-l">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ———————— 2 · what we build ———————— */}
      <section className="pfl-sec" data-pf-slide="2" aria-labelledby="pf-build">
        <div className="container-wide">
          <div className="pfl-head" data-pf-group="">
            <p className="pf-eyebrow" data-pf-in="rise">
              What we build
            </p>
            <h2 id="pf-build" className="pf-h2" data-pf-in="rise">
              Every website, <b>built to be found</b>.
            </h2>
          </div>
          <ul className="pfl-services" data-pf-group="">
            {PF_SERVICES.map((s) => (
              <li key={s.title} className={cn("pf-block pfl-service", toneClass(s.tone))} data-pf-in="wipe">
                <h3 className="pfl-service-t">{s.title}</h3>
                <p className="pfl-service-b">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ———————— 3 · brands ———————— */}
      <section className="pfl-brands pf-t-electric" data-pf-slide="3" aria-labelledby="pf-brands">
        <div className="container-wide">
          <div className="pfl-head" data-pf-group="">
            <p className="pf-eyebrow" data-pf-in="rise">
              Selected work
            </p>
            <h2 id="pf-brands" className="pf-h2" data-pf-in="rise">
              Brands we&apos;ve built <b>websites</b> for.
            </h2>
          </div>
          <ul className="pfl-logos" data-pf-group="">
            {logos.map((p) => (
              <li key={p.id} data-pf-in="pop">
                <a href={`#work-${p.id}`} className="pf-logo" style={{ background: p.logo.bg }}>
                  <LogoMark p={p} sizes="(min-width: 1024px) 220px, 40vw" />
                </a>
              </li>
            ))}
          </ul>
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
                Eight projects, <b>up close</b>.
              </h2>
            </div>
            <p className="pf-lead" data-pf-in="rise">
              Every site below is shown as it is: its own home page, scrolling in a browser and on a phone.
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

      {/* ———————— 4 to 11 · the projects ———————— */}
      <div className="pfl-work">
        {projects.map((p, i) => (
          <article
            key={p.id}
            id={`work-${p.id}`}
            className="pfl-proj container-wide"
            data-pf-slide={FIRST_PROJECT + i}
            data-side={i % 2 === 0 ? "left" : "right"}
            aria-label={p.name}
          >
            <div className={cn("pf-block pf-info", toneClass(p.tone))} data-pf-group="" data-pf-in={i % 2 === 0 ? "wipe-l" : "wipe-r"}>
              <ProjectInfo p={p} heading="h3" />
            </div>
            <div className="pf-block pf-screens pf-t-surf" data-pf-group="" data-pf-in="rise">
              {p.caption && <p className="pf-caption">{p.caption}</p>}
              <ScreensPair
                frames={p.frames}
                name={p.name}
                domain={p.id === "zajel" ? undefined : p.domain}
                live
                sizes={{ d: "(min-width: 1360px) 700px, (min-width: 1024px) 50vw, 86vw", m: "(min-width: 1024px) 190px, 26vw" }}
              />
            </div>
          </article>
        ))}
      </div>

      {/* ———————— 12 · results ———————— */}
      <section className="pfl-sec" data-pf-slide={after} aria-labelledby="pf-results">
        <div className="container-wide">
          <div className="pfl-head" data-pf-group="">
            <p className="pf-eyebrow" data-pf-in="rise">
              Results
            </p>
            <h2 id="pf-results" className="pf-h2" data-pf-in="rise">
              Websites that <b>bring work</b>.
            </h2>
          </div>
          <ul className="pfl-results" data-pf-group="">
            {PF_RESULTS.cards.map((c) => (
              <li key={c.label} className={cn("pf-block pfl-result", toneClass(c.tone))} data-pf-in="wipe">
                <p className="pfl-result-c">{c.client}</p>
                <p className="pfl-result-v">{c.value}</p>
                <p className="pfl-result-l">{c.label}</p>
                <p className="pfl-result-n">{PF_RESULTS.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ———————— 13 · seen on Google ———————— */}
      <section className="pfl-proof pf-t-white" data-pf-slide={after + 1} aria-labelledby="pf-proof">
        <div className="container-wide">
          <div className="pfl-head pfl-head-row" data-pf-group="">
            <div>
              <p className="pf-eyebrow" data-pf-in="rise">
                Seen on Google
              </p>
              <h2 id="pf-proof" className="pf-h2" data-pf-in="rise">
                Our sites, <b>on page one</b>.
              </h2>
            </div>
            <p className="pf-lead" data-pf-in="rise">
              {PF_RESULTS.proofLead}
            </p>
          </div>
          <div className="pfl-serps" data-pf-group="">
            {PF_RESULTS.proof.map((s, i) => (
              <figure key={s.src} className="pfl-serp" data-pf-drift={i === 0 ? "-20" : "20"}>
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

      {/* ———————— 14 · Xale CRM ———————— */}
      <section className="pfl-sec" data-pf-slide={after + 2} aria-labelledby="pf-xale">
        <div className="container-wide pfl-proj pfl-xale" data-side="left">
          <div className="pf-block pf-info pf-t-lime" data-pf-group="" data-pf-in="wipe-l">
            <div className="pf-info-top">
              <p className="pf-kind" data-pf-in="rise">
                {PF_XALE.eyebrow}
              </p>
              <h2 id="pf-xale" className="pf-name pf-name-xl" data-pf-in="rise">
                Every enquiry, <b>followed up</b>.
              </h2>
              <p className="pf-line" data-pf-in="rise">
                {PF_XALE.lead}
              </p>
            </div>
            <div className="pf-info-foot">
              <Checks items={PF_XALE.points} />
              <p className="pf-fine" data-pf-in="rise">
                {PF_XALE.note}
              </p>
            </div>
          </div>
          <div className="pf-block pf-screens pf-t-surf" data-pf-in="rise">
            <ScreensPair
              frames={data.xale}
              name="Xale CRM"
              domain="xale.in"
              live
              sizes={{ d: "(min-width: 1360px) 700px, (min-width: 1024px) 50vw, 86vw", m: "(min-width: 1024px) 190px, 26vw" }}
            />
          </div>
        </div>
      </section>

      {/* ———————— 15 · concept builds ———————— */}
      <section className="pfl-sec pfl-concepts" data-pf-slide={after + 3} aria-labelledby="pf-concepts">
        <div className="container-wide pfl-concepts-head">
          <div className="pfl-head" data-pf-group="">
            <p className="pf-eyebrow" data-pf-in="rise">
              {PF_CONCEPTS.eyebrow}
            </p>
            <h2 id="pf-concepts" className="pf-h2" data-pf-in="rise">
              Built for <b>your industry</b>.
            </h2>
            <p className="pf-lead" data-pf-in="rise">
              {PF_CONCEPTS.lead}
            </p>
          </div>
          <Link href="/projects" className="pf-block pf-t-sun pfl-concepts-count" data-pf-in="wipe">
            <span className="pfl-concepts-n">
              <span data-pf-count={data.concepts.length}>{data.concepts.length}</span>
            </span>
            <span className="pfl-concepts-l">concept websites for industries we serve in Kerala and the Gulf.</span>
            <span className="pfl-concepts-go">
              See every concept build <ArrowRight aria-hidden />
            </span>
          </Link>
        </div>
        <div className="pfl-marquee" data-pf-in="rise">
          {[0, 1].map((row) => {
            const list = data.concepts.filter((_, i) => i % 2 === row);
            return (
              <div key={row} className="pfl-marquee-row" data-reverse={row === 1 ? "" : undefined}>
                <ul className="pfl-marquee-track">
                  {[0, 1].map((copy) =>
                    list.map((c) => (
                      <li key={`${copy}-${c.slug}`} aria-hidden={copy === 1 || undefined}>
                        <Link href={`/projects/${c.slug}`} className="pfl-concept" tabIndex={copy === 1 ? -1 : undefined}>
                          <span className="pfl-concept-img">
                            <Image src={c.src} alt="" width={c.width} height={c.height} sizes="(min-width: 768px) 360px, 240px" />
                          </span>
                          <span className="pfl-concept-l">
                            <b>Concept</b> {c.label}
                          </span>
                        </Link>
                      </li>
                    )),
                  )}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* ———————— 16 · how we work ———————— */}
      <section className="pfl-sec" data-pf-slide={after + 4} aria-labelledby="pf-process">
        <div className="container-wide">
          <div className="pfl-head pfl-head-row" data-pf-group="">
            <div>
              <p className="pf-eyebrow" data-pf-in="rise">
                How we work
              </p>
              <h2 id="pf-process" className="pf-h2" data-pf-in="rise">
                From brief to <b>live</b>.
              </h2>
            </div>
            <p className="pf-lead" data-pf-in="rise">
              {PF_PROCESS.note}
            </p>
          </div>
          <ol className="pfl-steps" data-pf-group="">
            {PF_PROCESS.steps.map((s, i) => (
              <li
                key={s.title}
                className={cn("pf-block pfl-step", toneClass(s.tone))}
                style={{ "--h": `${56 + i * 11}%` } as CSSProperties}
                data-pf-in="grow"
              >
                <h3 className="pfl-step-t">{s.title}</h3>
                <p className="pfl-step-b">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ———————— 17 · contact ———————— */}
      <section className="pfl-sec pfl-contact-sec" data-pf-slide={after + 5} aria-labelledby="pf-contact">
        <div className="container-wide">
          <div className="pfl-contact pf-t-electric" data-pf-in="wipe">
            <div className="pfl-contact-in" data-pf-group="">
              <p className="pf-eyebrow" data-pf-in="rise">
                marketlube.
              </p>
              <h2 id="pf-contact" className="pf-h2 pfl-contact-h" data-pf-in="rise">
                Let&apos;s build <b>yours</b>.
              </h2>
              <PriceCard />
              <div className="pfl-contact-actions" data-pf-in="rise">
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
              <p className="pfl-contact-addr" data-pf-in="rise">
                {data.contact.address}
              </p>
            </div>
            <Wall tiles={data.wall.slice().reverse()} cols={3} className="pfl-contact-wall" sizes="(min-width: 1024px) 260px, 160px" speed={1.2} />
          </div>
        </div>
      </section>

      <LandingMotion />
    </div>
  );
}
