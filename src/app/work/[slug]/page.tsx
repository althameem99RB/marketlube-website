/**
 * /work/[slug] — one project, image-led and editorial (8 sections):
 *   hero (cover picks its own layout) → overview + credits → gallery →
 *   approach → outcome → related work → next project → CTA.
 * Works for real, media-based showcases and mock-based concept projects.
 * Honesty: metrics render only when the project carries them (concepts
 * only) and are labelled illustrative; real projects show what shipped,
 * never numbers; concepts are noindex and flagged in the hero.
 */
import type { Metadata } from "next";
import type { MockArt as MockArtValue } from "@/content/types";
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CTABand } from "@/components/sections/CTABand";
import { ProjectGrid } from "@/components/cards/ProjectCard";
import { Media } from "@/components/ui/Media";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { FilmWatch } from "@/components/film/FilmWatch";
import { mediaFilm } from "@/components/film/film-items";
import { MockArt } from "@/components/art/MockArt";
import { MockSheet } from "@/components/art/mock/MockStyles";
import { NameBlock } from "@/components/art/NameBlock";
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/ui/Disclosure";
import { LinkedText } from "@/components/ui/LinkedText";
import fold from "@/components/case-studies/case.module.css";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseHero, MetaLinks, type CoverMode } from "@/app/work/_components/CaseHero";
import { CaseGallery } from "@/app/work/_components/CaseGallery";
import { LivingSite } from "@/components/work-slider/LivingSite";
import { LivePause } from "@/components/work-slider/LiveStill";
import { LiveStillIsland } from "@/components/work-slider/LiveStillIsland";
import { captureFor } from "@/lib/work-slides";
import { liveProject } from "@/lib/live-stills";
import { NextProject } from "@/app/work/_components/NextProject";
import {
  artImageUrl,
  artShareImage,
  categoryColor,
  categoryLabel,
  categoryType,
  galleryCaption,
  hasIndustryPage,
  hasServicePage,
  hasWorkPage,
  industryName,
  inkOn,
  marketPage,
  orderProjects,
  posterSrc,
  projectDescription,
  projectReels,
  projectTitle,
  serviceName,
} from "@/app/work/_components/project-meta";
import { getProject, projectIndustry, projects, projectYear, relatedProjects } from "@/content/projects";
import { getCaseStudy } from "@/content/case-studies";
import { isCaseStudyLinkable } from "@/components/case-studies/linkable";
import { cn } from "@/lib/cn";
import { hasFilm, isGoneItem, media } from "@/content/media";
import { buildMetadata, creativeWorkJsonLd } from "@/lib/seo";
import { industryIndexable, projectIndexable } from "@/lib/gates";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

/**
 * One page per project, except projects whose proof lives on a case study
 * (`caseStudy`): those link straight to /case-studies/{slug} and have no
 * /work URL (one intent, one URL — SEO-BUILD-BRIEF B7).
 */
const withPage = projects.filter(hasWorkPage);

export function generateStaticParams() {
  return withPage.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !hasWorkPage(project)) return {};
  const { title, absolute } = projectTitle(project);
  const meta = buildMetadata({
    title,
    absoluteTitle: absolute,
    description: projectDescription(project),
    path: `/work/${project.slug}`,
    noindex: !projectIndexable(project), // concepts (review copy only); no real project is held back (1 Oct 2026)
    type: project.template === "case-study" ? "article" : "website",
  });
  // pictures of the client's own site (not our build) never become the share card: the site's own card stays
  const share = project.clientSitePictures ? undefined : artShareImage(project.cover);
  if (share) {
    // a card that is not a crop of the cover (Tejori's three posts) carries its own alt
    const item = project.cover.type === "media" ? media[project.cover.key] : undefined;
    const alt = item ? (item.shareAlt ?? item.alt) : project.title;
    meta.openGraph = { ...meta.openGraph, images: [{ ...share, alt }] };
    meta.twitter = { ...meta.twitter, images: [share.url] };
  }
  return meta;
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !hasWorkPage(project)) notFound();

  const path = `/work/${project.slug}`;
  const ind = projectIndustry(project);
  const industry = ind ? industryName(ind) : undefined;
  const year = projectYear(project);
  const market = marketPage(project.market);
  const services = project.services.map((s) => ({
    slug: s,
    name: serviceName(s),
    href: hasServicePage(s) ? `/services/${s}` : undefined,
  }));
  // the industry page only while it passes its gate (SpiderWorks plan 24b-2, D53k): a held-out industry is plain text
  // in the credits and "More in …" hides (Tejori's and Tailor on Wheels' social pages, while jewellery and fashion are held)
  const industryHref = ind && hasIndustryPage(ind) && industryIndexable(ind) ? `/industries/${ind}` : undefined;
  // The case study this project is one part of (Skymark): linked from the credits and the closing links
  const story = project.story && isCaseStudyLinkable(project.story) ? getCaseStudy(project.story) : undefined;
  const storyHref = story ? `/case-studies/${story.slug}` : undefined;

  const ordered = orderProjects(withPage);
  const at = ordered.findIndex((p) => p.slug === project.slug);
  const next = ordered.length > 1 ? ordered[(at + 1) % ordered.length] : null;
  // related cards may open a case study (ProjectCard → projectHref); only the "next" block needs a /work page
  const related = relatedProjects(project, 4)
    .filter((p) => p.slug !== next?.slug)
    .slice(0, 3);
  // a website we built among them comes alive over its card (ProjectCard's LiveSlot), under one Pause
  const relatedLive = related.some((p) => liveProject(p));
  const color = categoryColor(project.category);
  const ink = inkOn(color);

  const challenge = project.challenge.split(/\n\n+/).filter(Boolean);
  const metrics = project.metrics?.length ? project.metrics : null;

  // Cover: pick the layout that shows the work whole. Pictures of the client's own site (not our build) never
  // stand for the project: its hero is the flat block its cards draw (NameBlock), and the cover joins the gallery
  // headed and captioned as that site.
  const cover = project.cover;
  const clientSite = project.clientSitePictures;
  const coverItem = cover.type === "media" ? media[cover.key] : null;
  const mode: CoverMode = clientSite
    ? "wide"
    : !coverItem
      ? "mock"
      : coverItem.kind === "video"
        ? coverItem.ratio < 0.8
          ? "reels"
          : "wide"
        : coverItem.ratio >= 1.3
          ? "wide"
          : "split";

  let coverNode: React.ReactNode;
  // a film cover (and the reels beside it) opens whole, with its sound, in the film viewer: the page's films are one set
  const coverFilm = !clientSite && cover.type === "media" && coverItem?.kind === "video" ? mediaFilm(cover.key) : undefined;
  if (clientSite) coverNode = <NameBlock name={project.title} color={project.accent} label={clientSite.label} />;
  // a cover whose file went with Cloudinary (src/lib/gone-media.ts): the flat block every card of the project shows
  else if (cover.type === "media" && coverItem && isGoneItem(coverItem)) coverNode = <NameBlock name={project.title} color={project.accent} />;
  else if (cover.type === "mock") coverNode = <MockArt art={cover} sizes="(min-width: 1600px) 1600px, 100vw" priority />;
  // a film that plays (a lost film's still draws below as a picture, through <Media>)
  else if (coverItem && hasFilm(coverItem))
    coverNode = (
      <>
        <InViewVideo id={cover.key} width={mode === "wide" ? 1080 : 540} className="absolute inset-0 size-full object-cover" />
        {coverFilm && <FilmWatch film={coverFilm} set="work" label={coverItem.alt} text="Watch with sound" />}
      </>
    );
  else
    coverNode = (
      <Media
        id={cover.key}
        priority
        sizes={mode === "split" ? "(min-width: 1600px) 800px, (min-width: 768px) 50vw, 100vw" : "(min-width: 1600px) 1600px, 100vw"}
      />
    );

  const sideReels =
    mode === "reels"
      ? projectReels(project)
          .filter((k) => !(cover.type === "media" && cover.key === k))
          .slice(0, 2)
          .map((k) => {
            const film = mediaFilm(k);
            return (
              <span key={k} className="contents">
                <Image src={posterSrc(media[k])} alt={media[k].alt} fill sizes="(min-width: 768px) 16vw, 40vw" className="object-cover" />
                {film && <FilmWatch film={film} set="work" label={media[k].alt} className="max-sm:bottom-2 max-sm:left-2 max-sm:px-3" />}
              </span>
            );
          })
      : undefined;
  // a site we built that the capture run recorded: its home page scrolls at the top of the gallery
  // (a desktop frame and a phone), in place of the frozen captures of the same page (furnixrHomeLong
  // and furnixrHomeMobile)
  const living = project.real ? captureFor({ project: project.slug }) : undefined;
  const gallery = [...(clientSite ? [cover] : []), ...project.gallery].filter(
    (a) =>
      !(mode === "reels" && a.type === "media" && projectReels(project).slice(0, 3).includes(a.key)) &&
      !(living && a.type === "media" && (a.key.endsWith("HomeLong") || a.key.endsWith("HomeMobile"))),
  );

  // Every code-drawn mockup on the page (cover, gallery, related and next tiles):
  // one stylesheet with just their rules (TileArt draws a mock cover as <MockArt>)
  const mockArts = [cover, ...gallery, ...related.map((p) => p.cover), ...(next ? [next.cover] : [])].filter(
    (a): a is MockArtValue => a.type === "mock",
  );

  const description = projectDescription(project);
  // Both templates: CreativeWork with dateCreated = the year. No project has a
  // known publish date, so no Article with an invented `${year}-01-01`
  // datePublished (SEO-BUILD-BRIEF B4, SEO-PRACTICES §3 "real dates only").
  const jsonLd = creativeWorkJsonLd({
    name: `${project.title}: ${categoryType(project.category)}`,
    description,
    path,
    client: project.client,
    genre: categoryLabel(project.category),
    // a picture of the client's own site is not an image of our work
    image: project.clientSitePictures ? undefined : artImageUrl(project.cover),
    year,
  });

  // Phones read these as a 2-column table; `wide` rows span both columns
  const credits: { label: string; value: React.ReactNode; wide?: boolean }[] = [
    { label: "Client", value: project.client },
    ...(industry ? [{ label: "Industry", value: <MetaLinks links={[{ name: industry, href: industryHref }]} /> }] : []),
    { label: "Market", value: <MetaLinks links={[{ name: project.location, href: market?.path }]} /> },
    ...(year ? [{ label: "Year", value: <span className="tnum">{year}</span> }] : []),
    { label: "Services", value: <MetaLinks links={services} />, wide: true },
    ...(story && storyHref
      ? [{ label: "Full story", value: <TextLink href={storyHref}>{`${story.name} case study`}</TextLink>, wide: true }]
      : []),
  ];

  return (
    <>
      <MockSheet arts={mockArts} />
      <JsonLd data={jsonLd} />

      <CaseHero
        crumbs={[
          { name: "Work", path: "/work" },
          { name: project.title, path },
        ]}
        category={categoryLabel(project.category)}
        color={color}
        ink={ink}
        byline={[project.client !== project.title ? project.client : undefined, industry].filter(Boolean).join(" · ") || project.client}
        year={year}
        concept={!project.real}
        title={project.title}
        tagline={project.tagline}
        mode={mode}
        ratio={coverItem?.ratio}
        cover={coverNode}
        reels={sideReels}
        caption={
          clientSite
            ? undefined
            : coverItem
              ? isGoneItem(coverItem)
                ? undefined
                : coverItem.alt
              : "Concept visual: a code-drawn mockup for an illustrative project, not client work."
        }
      />

      {/* ——— Overview + credits ——— */}
      <section id="overview" aria-labelledby="overview-h" className="container-x section-y">
        <div className="grid gap-8 md:gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 id="overview-h" className="mb-5 text-[0.875rem] font-medium text-fg-3">
              Overview
            </h2>
            <Reveal>
              <p className="text-[clamp(1.375rem,1.1rem+1.1vw,2.125rem)] font-medium leading-[1.28] tracking-[-0.022em] text-fg">
                {project.summary}
              </p>
            </Reveal>
            {challenge.length > 0 && (
              <>
                <h3 className="mb-4 mt-9 text-[0.875rem] font-medium text-fg-3 md:mt-16">The brief</h3>
                <div className="max-w-[62ch] space-y-5">
                  <p className="text-lead text-fg-2">{challenge[0]}</p>
                  {/* phones: the rest of the brief folds behind "Read more" (in the HTML; open from md up) */}
                  {challenge.length > 1 && (
                    <Disclosure
                      variant="more"
                      openFrom="md"
                      summary="Read more"
                      summaryOpen="Show less"
                      className="-mt-3 md:mt-5"
                      summaryClassName={fold.phoneOnly}
                      contentClassName="space-y-5 md:pt-0"
                    >
                      {challenge.slice(1).map((para, i) => (
                        <p key={i} className="text-lead text-fg-2">
                          {para}
                        </p>
                      ))}
                    </Disclosure>
                  )}
                </div>
              </>
            )}
          </div>

          <aside aria-label="Credits" className="lg:col-span-4 lg:col-start-9">
            <dl className="grid grid-cols-2 gap-x-4 border-t border-line md:block">
              {credits.map((c) => (
                <Credit key={c.label} label={c.label} wide={c.wide}>
                  {c.value}
                </Credit>
              ))}
              {project.deliverables.length > 0 && (
                <Credit label="Deliverables" wide>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1 md:block md:space-y-1">
                    {project.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </Credit>
              )}
              {project.stack && project.stack.length > 0 && (
                <Credit label="Built with" wide>
                  {project.stack.join(", ")}
                </Credit>
              )}
            </dl>
          </aside>
        </div>
      </section>

      {/* ——— Gallery ——— */}
      {(gallery.length > 0 || living) && (
        <section id="gallery" aria-labelledby="gallery-h" className="container-wide pb-[var(--space-section)]">
          <div className="mb-6 flex flex-col gap-1 border-t border-line pt-4 md:mb-9 md:flex-row md:items-baseline md:justify-between md:gap-8">
            <h2 id="gallery-h" className="text-[1.125rem] font-medium tracking-[-0.01em] text-fg md:text-[1.25rem]">
              {/* the client's own site (not our build) is never headed as our work */}
              {project.clientSitePictures?.heading ?? (project.real ? "The work" : "Concept visuals")}
            </h2>
            <p className="max-w-[56ch] text-[0.875rem] text-fg-3">
              {project.clientSitePictures?.caption ??
                (project.real
                  ? galleryCaption(project)
                  : `Code-drawn mockups for ${project.title}, an illustrative project, not client work.`)}
            </p>
          </div>
          {living && <LivingSite capture={living} className={gallery.length ? "mb-8 md:mb-12" : undefined} />}
          {gallery.length > 0 && <CaseGallery arts={gallery} title={project.title} concept={!project.real} />}
        </section>
      )}

      {/* ——— Approach: plain steps, no numbering ——— */}
      {project.approach.length > 0 && (
        <section id="approach" aria-labelledby="approach-h" className="border-t border-line">
          <div className="container-x section-y grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <h2 id="approach-h" className="max-w-[12ch] text-h2 text-fg lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
                How we approached it
              </h2>
            </div>
            <ol className="border-t border-line lg:col-span-8">
              {project.approach.map((step) => (
                <li key={step.title} className="grid gap-2 border-b border-line py-6 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-8 md:py-8">
                  <h3 className="text-[1.1875rem] font-medium leading-snug tracking-[-0.015em] text-fg">{step.title}</h3>
                  {/* a step may carry one in-body link (Step.link; another site opens in a new tab) */}
                  <p className="text-fg-2">
                    <LinkedText text={step.body} link={step.link} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ——— Outcome: what changed (illustrative KPIs on concepts only) ——— */}
      <section id="outcome" aria-labelledby="outcome-h" className="border-t border-line">
        <div className="container-x section-y grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 id="outcome-h" className="max-w-[12ch] text-h2 text-fg">
              {metrics ? "What changed" : "The outcome"}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="max-w-[40ch] text-[clamp(1.25rem,1.05rem+0.8vw,1.75rem)] font-medium leading-[1.35] tracking-[-0.02em] text-fg">
              {project.outcome}
            </p>
            {project.outcomeNotes?.map((note) => (
              <p key={note} className="mt-5 max-w-[56ch] leading-relaxed text-fg-2">
                {note}
              </p>
            ))}

            {metrics && (
              <>
                <ul className="mt-10 grid grid-cols-2 gap-2 md:mt-12 md:gap-3 lg:grid-cols-3">
                  {metrics.map((m, i) => {
                    const bg = i === 0 ? color : i % 2 ? "#f1ece2" : "#ffffff";
                    return (
                      <li
                        key={m.label}
                        className="flex min-h-[9.5rem] flex-col justify-between gap-6 rounded-[4px] p-4 md:min-h-[11rem] md:p-6"
                        style={{ background: bg, color: inkOn(bg) }}
                      >
                        <span className="tnum text-[clamp(2rem,1.5rem+2vw,3.25rem)] font-semibold leading-none tracking-[-0.04em]">
                          {m.value}
                        </span>
                        <span className="text-[0.875rem] leading-snug md:text-[0.9375rem]">{m.label}</span>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-3 text-[0.8125rem] text-fg-3">
                  Illustrative figures for a concept project, not a client result.
                </p>
              </>
            )}

            {/* In-body links: the services, industry and market this proves (both ways) */}
            <div className="mt-12 border-t border-line pt-5 md:mt-14">
              <p className="text-[0.875rem] text-fg-3">Explore what made it</p>
              <ul className="mt-3 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-8">
                {story && storyHref && (
                  <li>
                    <TextLink href={storyHref}>{`The full ${story.name} story`}</TextLink>
                  </li>
                )}
                {services
                  .filter((s) => s.href)
                  .map((s) => (
                    <li key={s.slug}>
                      <TextLink href={s.href!}>{s.name} services</TextLink>
                    </li>
                  ))}
                {industryHref && (
                  <li>
                    <TextLink href={industryHref}>More in {industry}</TextLink>
                  </li>
                )}
                {market && (
                  <li>
                    <TextLink href={market.path}>Marketing in {market.name}</TextLink>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Related work ——— */}
      {related.length > 0 && (
        <section
          id="related"
          aria-labelledby="related-h"
          className="border-t border-line"
          data-live-group={relatedLive ? "" : undefined}
        >
          <div className="container-x section-y">
            <div className="mb-8 flex items-baseline justify-between gap-6 md:mb-10">
              <h2 id="related-h" className="text-h2 text-fg">
                More work
              </h2>
              {relatedLive ? (
                <div className="flex items-center gap-6">
                  <LivePause label="the site previews in more work" />
                  <TextLink href="/work">All work</TextLink>
                </div>
              ) : (
                <TextLink href="/work">All work</TextLink>
              )}
            </div>
            <ProjectGrid projects={related} rail="More work" />
          </div>
          {relatedLive && <LiveStillIsland />}
        </section>
      )}

      {next && (
        <NextProject
          project={next}
          label={categoryLabel(next.category)}
          color={categoryColor(next.category)}
          ink={inkOn(categoryColor(next.category))}
        />
      )}

      {/* the project's own client never shows in its closing card (CTABand hideClients) */}
      <CTABand
        title="Want work like this?"
        lead="Tell us what you're building. A strategist replies within one working day, and after a short call the plan, the timeline and the quote follow in writing within 48 hours."
        hideClients={[...new Set([project.client, project.title])]}
      />
    </>
  );
}

/** Phones: label over value, two to a row (wide ones span both). md up: label | value rows. */
function Credit({ label, wide, children }: { label: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "min-w-0 border-b border-line pb-1.5 pt-2.5 text-[0.9375rem] leading-snug md:grid md:grid-cols-[6.5rem_minmax(0,1fr)] md:gap-4 md:py-3.5",
        wide && "col-span-2",
      )}
    >
      <dt className="text-[0.8125rem] text-fg-3 md:text-[0.9375rem]">{label}</dt>
      {/* phones: short values share a row with 44 px links, so they centre on the same line */}
      <dd className={cn("mt-1 text-fg md:mt-0", !wide && "max-md:flex max-md:min-h-11 max-md:flex-wrap max-md:items-center")}>
        {children}
      </dd>
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group/tl inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-fg">
      <span className="underline decoration-line-3 underline-offset-4 transition-colors duration-hover ease-hover group-hover/tl:decoration-fg">
        {children}
      </span>
      <ArrowRight
        aria-hidden
        className="size-3.5 transition-transform duration-hover-move ease-hover group-hover/tl:translate-x-0.5"
      />
    </Link>
  );
}
