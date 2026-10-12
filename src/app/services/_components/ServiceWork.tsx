/**
 * Proof — the case study for this discipline (a flat block in the case
 * study's own colour with its headline figure, beside its real screenshot),
 * real client work tagged with the service, other case studies that list
 * it, and the industries we run it for as plain links. Concepts never show
 * here. With no case study and no tagged work it falls back to featured
 * real work under an honest "More work from the team" heading.
 * Showcase pages (AI videos, the live stores) join the case-study links via
 * service-meta. `linksOnly` renders just that closing row of links — for a
 * page whose proof is a dedicated showcase (e-commerce → #stores).
 * Service ↔ project links go both ways (PRACTICES §3): the closing row also
 * names, as plain text links, every other real project tagged with the
 * service ("More branding work"), with no count cap, except the ones already
 * shown as a card here, filed under a case study on this page, or linked by
 * the showcase above (`skipHrefs`).
 * Phones (mobile plan §6): the case study and the projects share one
 * SwipeRail (the case study first, its colour block beside its capture);
 * from sm up the rail is the same grid as before — the case study across
 * the full width, the projects two or three to a row. A closing row of more
 * than four links folds on phones behind one "More proof" row (Disclosure
 * openFrom="sm": links in the HTML, always open from sm). A page with proof
 * notes or a sample screen under its proof folds them into that row too,
 * with its links whatever their count (ProofFold, push 25 final pass: the
 * IT pages within 10.5 screens at 390).
 *
 * The project cards come newest first, in the order the service's work feed
 * gives (src/lib/work-slides.ts: a fresh head rotating daily, the older
 * work rotating too), so a new project leads here with no change (founder,
 * 30 Sep 2026: the sections showed our old work). A card whose project has
 * more than one picture for this service relays them (its cover first, one
 * card changing at a time every 3.4 s, the RelayIsland runtime loading only
 * when the section nears the screen); the card's title always names what
 * shows. A project with a living site capture keeps its still (its capture
 * plays over it). The Pause sits beside "See all work", only when a card
 * moves.
 *
 * A cover that shows a website we built (the case study's: Clarix's BCA
 * guide, Xale's home page, ZAJEL's new site; a card's: the stores, the
 * Skymark design; src/lib/live-stills.ts) comes alive: its own page
 * scrolls over the still after load, one at a time (LiveSlot +
 * LiveStillIsland), under the same Pause (its own beside "See all work"
 * when no card relays).
 *
 * Push 25 (IT plan §17.1): a case study's card names what it is by the
 * house rule (src/components/case-studies/kind-label.ts: "Client", Xale
 * "Built by the team behind Marketlube", ReelsBuddy "A Marketlube
 * company"; never "Our own product"). The page's `proofNotes` follow the
 * cards under "Also from our team", each with its label, and a sample
 * screen placed under the proof comes after them (<SampleScreen>); on
 * phones both sit in the "More proof" fold under the case study. The
 * cards, the person line and the link rows are other entities' words, so
 * they carry data-lint-template: the sibling IT pages' overlap and
 * unique-facts lints read only the page's own copy.
 *
 * Push 24b (SpiderWorks plan 24b-5): each industry in "Industries we do
 * this for" names one project that lists both this service and that
 * industry (industryPick): a published client case study first, then a
 * published brand study (not a proposal), then a real project; never a
 * concept, one of our own products or an ownStake project. Each pick's page
 * already prints both, so no new fact is written here.
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { Industry, IndustrySlug, Project, ProofNote, SampleArt, Service, ServiceSlug } from "@/content/types";
import { caseStudies, getCaseStudy, type CaseStudy } from "@/content/case-studies";
import { brandStudies, brandStudyPath } from "@/content/brand-studies";
import { caseKindLabel } from "@/components/case-studies/kind-label";
import { isCaseStudyLinkable } from "@/components/case-studies/linkable";
import { SampleScreen } from "@/components/art/SampleScreen";
import { isHeldHref } from "@/components/ui/LinkedText";
import { brandStudyIndexable, caseStudyIndexable } from "@/lib/gates";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { Disclosure } from "@/components/ui/Disclosure";
import { cn } from "@/lib/cn";
import { getIndustry } from "@/content/industries";
import { projectIndustry, projectsByService } from "@/content/projects";
import { projectHref, toTileData } from "@/app/work/_components/project-meta";
import { ProjectTile } from "@/app/work/_components/ProjectTile";
import { TileArt } from "@/app/work/_components/TileArt";
import { LiveStillIsland, RelayIsland } from "@/components/work-slider/RelayIsland";
import { RelayFrame, StaticControl } from "@/components/work-slider/static";
import type { LayerSlide } from "@/components/work-slider/relay";
import { LivePause, LiveSlot } from "@/components/work-slider/LiveStill";
import { captureFor, library, serviceSlides, toClient } from "@/lib/work-slides";
import { liveImage, liveProject, type LiveStill } from "@/lib/live-stills";
import { inSentence } from "@/lib/lower";
import { industryIndexable } from "@/lib/gates";
import { outsideLinkProps } from "@/lib/xale-links";
import { caseStudiesFor, MORE_PROOF, SEE_ALL, workForService, workHref, type ProofLink } from "./service-meta";

/** A project card's picture sizes (as ProjectCard's rail variant: a SwipeRail card on phones, the grid from sm) */
const CARD_SIZES = "(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 82vw";
/** At most this many pictures relay in one card (their slides ride in the page's HTML: perf budget, 2 Oct 2026) */
const CARD_MAX = 3;

/** A project's media keys, cover first */
const keysOf = (p: Project) => [p.cover, ...p.gallery].flatMap((a) => (a.type === "media" ? [a.key] : []));

/**
 * The service's projects in the order its work feed gives them: each project where its first
 * picture stands (fresh work leads and rotates daily; the older work's order rotates too), then
 * projects with no picture in the feed, featured first.
 */
function byFeed(service: Service, list: Project[]): Project[] {
  const feed = serviceSlides(service.slug, { salt: `work:${service.slug}`, head: 3, max: 999, perClient: 999 });
  const rank = new Map<string, number>();
  feed.forEach((s, i) => {
    if (s.mediaKey && !rank.has(s.mediaKey)) rank.set(s.mediaKey, i);
  });
  const pos = (p: Project) => Math.min(Infinity, ...keysOf(p).map((k) => rank.get(k) ?? Infinity));
  return [...list].sort((a, b) => pos(a) - pos(b) || Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

/**
 * A card's pictures: its cover, then the project's other pieces of this service's work, in the
 * project's own order. Empty (the card stays a still) for a project with a living site capture
 * or a single picture.
 */
function cardSlides(service: Service, p: Project): LayerSlide[] {
  if (p.cover.type !== "media" || captureFor({ project: p.slug })) return [];
  const keys = keysOf(p);
  const lib = library();
  const byKey = new Map(lib.flatMap((s) => (s.mediaKey && keys.includes(s.mediaKey) ? [[s.mediaKey, s] as const] : [])));
  const cover = byKey.get(p.cover.key);
  if (!cover) return [];
  const rest = keys.slice(1).flatMap((k) => {
    const s = byKey.get(k);
    return s && s !== cover && s.services.includes(service.slug) ? [s] : [];
  });
  const list = [cover, ...rest].slice(0, CARD_MAX);
  return list.length > 1 ? list.map((s, i) => toClient(s, { href: false, ratio: false, alt: i === 0 })) : [];
}

const ARROW =
  "inline-block transition-transform duration-hover-move ease-hover group-hover/cs:translate-x-1 group-hover/lk:translate-x-1";

/** "Case study · Client", or for our own builds the house rule's words (push 25: never "Our own product") */
function caseLabel(cs: CaseStudy) {
  return `Case study · ${caseKindLabel(cs)}${cs.status === "In progress" ? " · In progress" : ""}`;
}

/** A proof note's label as it reads under the note ("Reported by our team", "As xale.in describes it") */
const noteLabel = (n: ProofNote) => n.label.charAt(0).toUpperCase() + n.label.slice(1);

/**
 * Where a proof note's title links, or nothing: a case study only while it is published and the site may
 * link it, another of our pages unless it is held (a post not public yet), another site in a new tab
 */
function noteHref(n: ProofNote): { href: string; external: boolean } | undefined {
  if (!n.href) return undefined;
  if (/^https?:\/\//.test(n.href)) return { href: n.href, external: true };
  const cs = /^\/case-studies\/([^/#?]+)$/.exec(n.href.split("#")[0]);
  if (cs) {
    const study = getCaseStudy(cs[1]);
    return study && caseStudyIndexable(study) && isCaseStudyLinkable(study.slug) ? { href: n.href, external: false } : undefined;
  }
  return isHeldHref(n.href) ? undefined : { href: n.href, external: false };
}

/**
 * The page's proof notes (Service.proofNotes, push 25): proof described here, each with its label, under
 * "Also from our team" (Reviser: a note in the founder's verb, "we have in place", never reads as "built").
 * A note's title links its case study, page or xale.in page when it has one.
 */
function ProofNotes({ notes, className }: { notes: ProofNote[]; className?: string }) {
  return (
    <div className={cn("border-t border-line pt-8", className)}>
      <h3 className="text-h3 text-fg">Also from our team</h3>
      <ul className="mt-4 border-b border-line md:mt-6">
        {notes.map((n) => {
          const to = noteHref(n);
          return (
            <li key={n.title} className="grid gap-2 border-t border-line py-5 md:grid-cols-12 md:gap-8 md:py-6">
              <h4 className="text-h4 font-semibold text-fg md:col-span-4">
                {to ? (
                  to.external ? (
                    <a href={to.href} {...outsideLinkProps(to.href)} className={`${inline} group/lk gap-1.5`}>
                      {n.title}
                      <span aria-hidden className={ARROW}>
                        ↗
                      </span>
                    </a>
                  ) : (
                    <Link href={to.href} className={`${inline} group/lk gap-1.5`}>
                      {n.title}
                      <span aria-hidden className={ARROW}>
                        →
                      </span>
                    </Link>
                  )
                ) : (
                  n.title
                )}
              </h4>
              <div className="md:col-span-8">
                <p className="max-w-[62ch] text-[1rem] leading-relaxed text-fg-2">{n.body}</p>
                <p className="mt-2 text-[0.8125rem] leading-snug text-fg-3">{noteLabel(n)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The case study's capture sizes (its still's and its living layer's) */
const FEATURE_SIZES = "(min-width: 1360px) 880px, (min-width: 768px) 58vw, (min-width: 640px) 100vw, 42vw";

/**
 * The SEO page's dated Google rows (SpiderWorks plan 24a-6, push 24a): the lead case study's rankings that a dated
 * screenshot shows, with where and when, in the person page's row format (src/app/people/_lib/profile.ts). Only
 * the SEO page prints them, the page CONSENT-REGISTER §1 lists for them; never a Review or AggregateRating.
 */
function datedGoogleRows(service: Service, lead?: CaseStudy): string[] {
  if (service.slug !== "seo" || !lead) return [];
  return lead.rankings
    .filter((r) => r.status === "verified" && r.evidence)
    .map((r) => `“${r.query}” · ${r.result} · ${r.evidence?.seen}`);
}

function CaseFeature({ cs, live, rows = [] }: { cs: CaseStudy; live?: LiveStill; rows?: string[] }) {
  return (
    <Link
      href={`/case-studies/${cs.slug}`}
      className="group/cs grid gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 max-sm:grid-cols-2 max-sm:gap-2 md:grid-cols-12 md:gap-4"
    >
      <div
        className="flex min-h-[15rem] flex-col justify-between gap-8 rounded-[10px] p-6 max-sm:min-h-[12.5rem] max-sm:gap-4 max-sm:rounded-[8px] max-sm:p-4 md:col-span-5 md:p-8 lg:col-span-4"
        style={{ background: cs.color, color: cs.ink }}
      >
        <p className="text-[0.875rem] font-medium opacity-75 max-sm:text-[0.8125rem] max-sm:leading-snug">{caseLabel(cs)}</p>
        <div>
          <p className="text-[clamp(3rem,2.2rem+3.4vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.05em] max-sm:text-[2rem]">
            {cs.word.big}
          </p>
          <p className="mt-3 max-w-[24ch] text-[1.0625rem] font-medium leading-snug max-sm:mt-2 max-sm:text-[0.8125rem]">
            {cs.word.small}
          </p>
        </div>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-surface-1 max-sm:aspect-auto max-sm:rounded-[8px] md:col-span-7 md:aspect-auto md:min-h-[22rem] lg:col-span-8">
        <Image
          src={cs.cover.src}
          alt=""
          fill
          sizes={FEATURE_SIZES}
          className="object-cover transition-transform duration-hover-move ease-hover group-hover/cs:scale-[1.03]"
          style={{ objectPosition: cs.cover.position ?? "50% 0%" }}
        />
        {/* a website we built: its own page scrolls over the still after load (no zoom: it would rescale the page) */}
        {live && <LiveSlot live={live} sizes={FEATURE_SIZES} />}
      </div>
      <div className="mt-2 grid gap-2 max-sm:col-span-2 max-sm:mt-1 md:col-span-12 md:grid-cols-12 md:gap-4">
        <h3 className="text-h3 text-fg transition-colors duration-hover ease-hover group-hover/cs:text-blue-300 md:col-span-5 lg:col-span-4">
          {cs.name}
          {" "}
          <span aria-hidden className={ARROW}>
            →
          </span>
        </h3>
        <p className="max-w-[60ch] text-[1rem] leading-relaxed text-fg-2 max-sm:text-[0.9375rem] md:col-span-7 lg:col-span-8">
          {cs.oneLiner}
        </p>
        {rows.length > 0 && (
          <ul className="mt-1 grid max-w-[60ch] gap-2 border-t border-line pt-3 text-[0.8125rem] leading-snug text-fg-2 md:col-span-7 md:col-start-6 lg:col-span-8 lg:col-start-5">
            {rows.map((row) => (
              <li key={row}>{row}</li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}

const inline = "group/lk inline-flex min-h-11 items-center text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300";

/** "UI/UX Design" → "UI/UX design", "SEO & AI Search" → "SEO & AI search" (acronyms and "SaaS" stay) */
function lowerName(name: string) {
  return name
    .split(" ")
    .map((w) => (/^[A-Z]{2,}(\/[A-Z]{2,})?$/.test(w) || w === "SaaS" ? w : w.toLowerCase()))
    .join(" ");
}

/**
 * Phones: a closing row with more links than this folds behind one "More proof"
 * row (social media marketing had 18 links, 761 px at 390). Fold, never delete:
 * the links stay in the HTML, and from sm the fold is always open with its row
 * hidden, so tablets and desktops show the groups exactly as before.
 */
const FOLD_OVER = 4;

/**
 * One named project per industry (SpiderWorks plan 24b-5): a published client case study listing the service in
 * that industry, then a published brand study (not a proposal), then a real project; never a concept, our own
 * product or an ownStake project (24b-3), and never a project whose industry is an unconfirmed guess
 */
function industryPick(service: ServiceSlug, industry: IndustrySlug): { label: string; href: string } | undefined {
  const cs = caseStudies.find(
    (c) =>
      caseStudyIndexable(c) &&
      isCaseStudyLinkable(c.slug) &&
      c.kind === "Client" &&
      c.industry.slug === industry &&
      c.services.includes(service),
  );
  if (cs) return { label: cs.name, href: `/case-studies/${cs.slug}` };
  const b = brandStudies.find(
    (x) => brandStudyIndexable(x) && !x.proposal && x.industry.slug === industry && x.services.includes(service),
  );
  if (b) return { label: b.name, href: brandStudyPath(b.slug) };
  const p = projectsByService(service).find((x) => x.real && !x.ownStake && projectIndustry(x) === industry);
  return p ? { label: p.title, href: projectHref(p) } : undefined;
}

/** Closing row: every other real project for this service, more case studies + showcases, and the industries we serve */
function ProofLinks({ service, work = [], workLabel = "", proof, showcases, industries, className = "" }: {
  service: ServiceSlug;
  work?: Project[];
  workLabel?: string;
  proof: CaseStudy[];
  showcases: ProofLink[];
  industries: Industry[];
  className?: string;
}) {
  const links: ProofLink[] = [...proof.map((cs) => ({ href: `/case-studies/${cs.slug}`, label: cs.name })), ...showcases];
  const count = work.length + links.length + industries.length;
  if (!count) return null;
  if (count <= FOLD_OVER) {
    return (
      <ProofGroups
        lintTemplate
        service={service}
        work={work}
        workLabel={workLabel}
        links={links}
        showcases={showcases.length > 0}
        industries={industries}
        className={`border-t border-line pt-8 ${className}`}
      />
    );
  }
  return (
    <div className={cn("border-t border-line sm:pt-8", className)} data-lint-template="">
      <Disclosure
        summary={
          <>
            More proof <span className="tnum ml-1 font-normal text-fg-3">{count}</span>
          </>
        }
        openFrom="sm"
        className="border-b-0"
        summaryClassName="border-b border-line supports-[selector(::details-content)]:sm:hidden"
        contentClassName="pb-0 max-sm:pt-6"
      >
        <ProofGroups service={service} work={work} workLabel={workLabel} links={links} showcases={showcases.length > 0} industries={industries} />
      </Disclosure>
    </div>
  );
}

/**
 * Push 25 final pass (MOBILE-DESIGN-PLAN §3.3, a service page within 10.5 screens at 390; round 3 measured the
 * software page at 11.58, ERP 11.29, app and AI 11.05, CRM 10.85): a page with proof notes or a sample screen under
 * its proof folds them on phones, with the closing link groups, behind one "More proof" row under the case study,
 * as the closing row of links already folds on other pages. Fold, never delete: every note, picture and link stays
 * in the HTML, and from sm the fold is always open with its row hidden (Disclosure openFrom="sm"), so tablets and
 * desktops show the section as before. The count names the notes and the links, never the sample (made-up data
 * is no proof). When nothing stands between the notes and the link groups, the notes' closing hairline is the
 * groups' top line (round 3: two hairlines 40 px apart at 390). The row's label is a template; the notes inside
 * stay the page's own copy for the sibling lints.
 */
function ProofFold({ service, notes, sample, work, workLabel, proof, showcases, industries, above, phoneAbove }: {
  service: ServiceSlug;
  notes: ProofNote[];
  sample?: SampleArt;
  work: Project[];
  workLabel: string;
  proof: CaseStudy[];
  showcases: ProofLink[];
  industries: Industry[];
  /** the margin above the first part from sm, as the section set it (the notes, else the sample) */
  above: string;
  /** the fold row's margin on phones (under the case study and the cards) */
  phoneAbove: string;
}) {
  const links: ProofLink[] = [...proof.map((cs) => ({ href: `/case-studies/${cs.slug}`, label: cs.name })), ...showcases];
  const linkCount = work.length + links.length + industries.length;
  // phones: the first part sits right under the fold's row, with no top line or margin of its own
  const first = "max-sm:mt-0 max-sm:border-t-0 max-sm:pt-0";
  return (
    <div className={cn(phoneAbove, "max-sm:border-t max-sm:border-line")}>
      <Disclosure
        summary={
          <span data-lint-template="">
            More proof <span className="tnum ml-1 font-normal text-fg-3">{notes.length + linkCount}</span>
          </span>
        }
        openFrom="sm"
        className="border-b-0"
        summaryClassName="border-b border-line supports-[selector(::details-content)]:sm:hidden"
        contentClassName="pb-0 max-sm:pt-6"
      >
        {notes.length > 0 && <ProofNotes notes={notes} className={cn(above, first)} />}
        {sample && (
          <SampleScreen sample={sample} placement="proof" className={notes.length ? "mt-10 sm:mt-14 md:mt-16" : cn(above, "max-sm:mt-0")} />
        )}
        {linkCount > 0 && (
          <ProofGroups
            lintTemplate
            service={service}
            work={work}
            workLabel={workLabel}
            links={links}
            showcases={showcases.length > 0}
            industries={industries}
            // after the notes, their closing hairline is the groups' line; after a sample, the groups' own
            className={notes.length && !sample ? "mt-8 md:mt-10" : "border-t border-line pt-8 mt-10 sm:mt-14 md:mt-20"}
          />
        )}
      </Disclosure>
    </div>
  );
}

function ProofGroups({ service, work, workLabel, links, showcases, industries, className = "", lintTemplate = false }: {
  /** the page's service: each industry names one project for it (industryPick, 24b-5) */
  service: ServiceSlug;
  work: Project[];
  workLabel: string;
  links: ProofLink[];
  showcases: boolean;
  industries: Industry[];
  className?: string;
  /** link rows are other pages' names: the sibling-overlap lint leaves them out */
  lintTemplate?: boolean;
}) {
  return (
    <div className={`grid gap-8 md:grid-cols-12 md:gap-10 ${className}`} data-lint-template={lintTemplate ? "" : undefined}>
      {work.length > 0 && (
        <div className="md:col-span-12">
          <h3 className="text-[0.9375rem] text-fg-3">{workLabel}</h3>
          <ul className="mt-2 flex flex-wrap gap-x-6">
            {work.map((p) => (
              <li key={p.slug}>
                <Link href={projectHref(p)} className={`${inline} gap-1.5 text-[1.0625rem]`}>
                  {p.title}
                  <span aria-hidden className={ARROW}>
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {/* each linked project's own disclosure, once (HSC's partner line, 24b-6) */}
          {work.some((p) => p.disclosure) && (
            <p className="mt-2 max-w-[60ch] text-[0.8125rem] leading-snug text-fg-3">
              {[...new Set(work.flatMap((p) => (p.disclosure ? [p.disclosure] : [])))].join(" ")}
            </p>
          )}
        </div>
      )}
      {links.length > 0 && (
        <div className={industries.length > 0 ? "md:col-span-5" : "md:col-span-12"}>
          {/* not "More proof": on phones that is the fold's own row just above */}
          <h3 className="text-[0.9375rem] text-fg-3">{showcases ? "More case studies and showcases" : "More case studies"}</h3>
          <ul className="mt-2 flex flex-wrap gap-x-6">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`${inline} gap-1.5 text-[1.0625rem]`}>
                  {l.label}
                  <span aria-hidden className={ARROW}>
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {industries.length > 0 && (
        <div className={links.length > 0 ? "md:col-span-7" : "md:col-span-12"}>
          <h3 className="text-[0.9375rem] text-fg-3">Industries we do this for</h3>
          <ul className="mt-2 flex flex-wrap gap-x-6">
            {industries.map((ind) => {
              const pick = industryPick(service, ind.slug);
              return (
                <li key={ind.slug}>
                  <Link href={`/industries/${ind.slug}`} className={`${inline} gap-1.5 text-[1.0625rem]`}>
                    {ind.name}
                    <span aria-hidden className={ARROW}>
                      →
                    </span>
                  </Link>
                  {/* one named project in this industry for this service (24b-5) */}
                  {pick && (
                    <span className="text-fg-3">
                      {" · "}
                      <Link href={pick.href} className={inline}>
                        {pick.label}
                      </Link>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

/** "Meet <name>, co-founder": one plain text link to the person page who consults on this service */
function PersonLine({ person, className }: { person: ProofLink; className?: string }) {
  return (
    <p className={className} data-lint-template="">
      <Link href={person.href} className={`${inline} gap-1.5 text-[1.0625rem] font-medium`}>
        {person.label}
        <span aria-hidden className={ARROW}>
          →
        </span>
      </Link>
    </p>
  );
}

export function ServiceWork({
  service,
  linksOnly = false,
  person,
  skipHrefs = [],
}: {
  service: Service;
  linksOnly?: boolean;
  /**
   * One plain text link under the proof heading (in the links-only branch, above the links): the
   * co-founder who consults on this service, to the person page (BRIEF A3; consultant spec §7.4)
   */
  person?: ProofLink;
  /** Project pages the page already links elsewhere (the e-commerce showcase's store cards) */
  skipHrefs?: readonly string[];
}) {
  const { lead, more } = caseStudiesFor(service);
  // push 25: proof described on the page (its notes) and a labelled sample screen placed under the proof
  const notes = service.proofNotes ?? [];
  const sample = service.sample?.placement === "proof" ? service.sample : undefined;
  // projects filed under a case study shown here (lead or "more") are that case study: don't repeat them
  const work = workForService(service, 999, [...(lead ? [lead.slug] : []), ...more.map((c) => c.slug)]);
  // the service's own projects newest first (its work feed's order); the featured fallback as it comes
  const top = (work.tagged ? byFeed(service, work.items) : work.items).slice(0, 3);
  // Unrelated featured work only when there is nothing specific to show. A lone project under the case
  // study would sit in one column of three (two empty ones): it joins the "More … work" links instead.
  const picked = work.tagged || !lead ? top : [];
  const items = lead && picked.length === 1 ? [] : picked;
  const specific = Boolean(lead) || work.tagged || notes.length > 0;
  // industries with real proof for this service (services.ts); a gated (noindex) industry page isn't linked
  const industries = service.relatedIndustries
    .filter((slug) => industryIndexable(slug))
    .map((slug) => getIndustry(slug))
    .filter((i): i is Industry => Boolean(i));
  const showcases = MORE_PROOF[service.slug] ?? [];
  const seeAll = SEE_ALL[service.slug] ?? { href: work.tagged ? workHref(service) : "/work", label: "See all work" };

  // Every other real project for this service, as text links (service ↔ project both ways, PRACTICES §3)
  const onPageCases = new Set<string>([...(lead ? [lead.slug] : []), ...more.map((c) => c.slug)]);
  const cards = new Set(linksOnly ? [] : items.map((p) => p.slug));
  const moreWork = projectsByService(service.slug).filter(
    (p) =>
      p.real &&
      !cards.has(p.slug) &&
      !(p.caseStudy && onPageCases.has(p.caseStudy)) &&
      !skipHrefs.includes(projectHref(p)),
  );
  const moreWorkLabel = `More ${lowerName(service.name)} work`;

  if (linksOnly) {
    // The showcase above carries the work; keep its case-study + industry links, and the co-founder line above them
    const proof = lead ? [lead, ...more] : more;
    if (!person && !moreWork.length && !proof.length && !showcases.length && !industries.length && !notes.length && !sample) return null;
    return (
      <section aria-label={`More ${inSentence(service.name)} proof`} className="container-x">
        {person && <PersonLine person={person} className="mb-6 md:mb-8" />}
        {notes.length > 0 && <ProofNotes notes={notes} className="mb-10 md:mb-14" />}
        {sample && <SampleScreen sample={sample} placement="proof" className="mb-10 md:mb-14" />}
        <ProofLinks
          service={service.slug}
          work={moreWork}
          workLabel={moreWorkLabel}
          proof={proof}
          showcases={showcases}
          industries={industries}
        />
      </section>
    );
  }
  if (!lead && !items.length && !moreWork.length && !industries.length && !notes.length && !sample) return null;

  // cards whose project has more than one picture for this service relay them (one group, one Pause)
  const cells: LayerSlide[][] = [];
  const relayAt = new Map<string, number>();
  for (const p of items) {
    const list = cardSlides(service, p);
    if (!list.length) continue;
    relayAt.set(p.slug, cells.length);
    cells.push(list);
  }
  const moves = cells.length > 0;
  // websites we built (the case study's cover, a card that doesn't relay): their own page scrolls over
  // the still after load, one at a time (LiveStillIsland). With relaying cards they share the section's
  // group and its Pause; without, the section is their own group with its own Pause in the same place.
  const leadLive = lead ? liveImage(lead.cover) : undefined;
  const cardLive = new Map(items.flatMap((p) => (relayAt.has(p.slug) ? [] : [[p.slug, liveProject(p)] as const])));
  const living = Boolean(leadLive) || [...cardLive.values()].some(Boolean);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="container-x section-y"
      data-motion-group={moves ? "" : undefined}
      data-live-group={living && !moves ? "" : undefined}
    >
      {moves && <RelayIsland cells={cells} />}
      {living && <LiveStillIsland />}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 id="work-title" className="max-w-[16ch] text-display-l text-fg">
          {specific ? "Work that proves it." : "More work from the team."}
        </h2>
        <div className="flex shrink-0 items-center justify-between gap-6">
          <Link href={seeAll.href} className={`${inline} shrink-0 gap-2 text-[1rem] font-medium`}>
            {seeAll.label}
            <span aria-hidden className={ARROW}>
              →
            </span>
          </Link>
          {moves && <StaticControl label={`the ${inSentence(service.name)} work in this section`} />}
          {!moves && living && <LivePause label={`the ${inSentence(service.name)} site previews in this section`} />}
        </div>
      </div>
      {!specific && items.length > 0 && (
        <p className="mt-4 max-w-[56ch] text-lead text-fg-2">
          Recent brands, websites and systems from the same Calicut team that will run your project.
        </p>
      )}
      {person && <PersonLine person={person} className="mt-3 md:mt-4" />}

      {/* the cards are the case studies' and projects' own words: the sibling-overlap lint leaves them out */}
      {(lead || items.length > 0) && (
        <div data-lint-template="">
        <SwipeRail
          label={lead ? `${lead.name} and more ${service.name.toLowerCase()} work` : `${service.name} work`}
          grid={{ from: "sm", cols: 2, lgCols: 3 }}
          className={lead ? "mt-10 md:mt-14" : "mt-10 sm:mt-12 md:mt-16"}
          listClassName={cn(
            "sm:gap-x-5 sm:gap-y-10",
            // the case study runs across the grid; the gap under it matches the old mt-12 / md:mt-16
            lead && "sm:[&>li:first-child]:col-span-full sm:[&>li:first-child]:mb-2 md:[&>li:first-child]:mb-6",
            // three projects: the third spans the sm row (as before)
            items.length === 3 &&
              (lead
                ? "sm:[&>li:nth-child(4)]:col-span-2 lg:[&>li:nth-child(4)]:col-span-1"
                : "sm:[&>li:nth-child(3)]:col-span-2 lg:[&>li:nth-child(3)]:col-span-1"),
          )}
        >
          {[
            ...(lead ? [<CaseFeature key={lead.slug} cs={lead} live={leadLive} rows={datedGoogleRows(service, lead)} />] : []),
            ...items.map((p) => {
              const k = relayAt.get(p.slug);
              const live = cardLive.get(p.slug);
              return (
                <ProjectTile
                  key={p.slug}
                  data={toTileData(p)}
                  art={
                    k != null ? (
                      <RelayFrame i={k} slides={cells[k]} sizes={CARD_SIZES} chip={false} />
                    ) : (
                      <TileArt project={p} sizes={CARD_SIZES} />
                    )
                  }
                  live={live ? <LiveSlot live={live} sizes={CARD_SIZES} /> : undefined}
                />
              );
            }),
          ]}
        </SwipeRail>
        </div>
      )}

      {/* the notes, a sample under the proof and the closing links: one "More proof" fold on phones (ProofFold) */}
      {notes.length > 0 || sample ? (
        <ProofFold
          service={service.slug}
          notes={notes}
          sample={sample}
          work={moreWork}
          workLabel={moreWorkLabel}
          proof={more}
          showcases={showcases}
          industries={industries}
          above={notes.length && !(lead || items.length > 0) ? "mt-8 md:mt-10" : "mt-10 sm:mt-14 md:mt-16"}
          phoneAbove={notes.length && !(lead || items.length > 0) ? "max-sm:mt-8" : "max-sm:mt-10"}
        />
      ) : (
        <ProofLinks
          service={service.slug}
          work={moreWork}
          workLabel={moreWorkLabel}
          proof={more}
          showcases={showcases}
          industries={industries}
          className="mt-10 sm:mt-14 md:mt-20"
        />
      )}
    </section>
  );
}
