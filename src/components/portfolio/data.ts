/**
 * Resolves a portfolio's definition (src/content/portfolios) into what the engine draws: each film looked up in the
 * list that publishes it (so its title, client and files are never typed twice), each site capture through the same
 * gates as the website portfolio, the wall's tiles from the work itself. Server only: it reads the content modules
 * and IS_LIVE.
 */
import { AI_VIDEO_RATIO, aiVideos, formatLength, type AiVideo } from "@/content/ai-videos";
import { caseStudies, type CaseReel } from "@/content/case-studies";
import { brandFilm, lintoraTour, odantaTour, safardeskTour, type Film } from "@/content/films";
import { motionVideos } from "@/content/motion-videos";
import { portfolios } from "@/content/portfolios";
import type { PkMediaSpec, Portfolio } from "@/content/portfolios/types";
import { saasVideos } from "@/content/showcase/saas-videos";
import { site } from "@/content/site";
import { videoEdits } from "@/content/video-edits";
import { ZAJEL_LINKABLE } from "@/components/case-studies/linkable";
import { aiFilm, caseReelFilm, saasFilm, siteFilm } from "@/components/film/film-items";
import { IS_LIVE } from "@/lib/env";
import { visibleSiteCaptures } from "@/lib/site-captures";
import { siteProps } from "@/lib/work-slides";
import type { PkData, PkFilm, PkMedia, PkProjectData, PkWallTile } from "./types";

const TOURS: Record<string, { film: Film; title: string; line: string; sub: string }> = {
  "get-it-sorted": { film: brandFilm, title: "Get it sorted", line: "Marketlube brand film · motion designed in code", sub: "Marketlube brand film" },
  "odanta-tour": { film: odantaTour, title: odantaTour.title, line: "Sample screens with made-up data · motion designed in code", sub: "Dental clinic software" },
  "lintora-tour": { film: lintoraTour, title: lintoraTour.title, line: "Sample screens with made-up data · motion designed in code", sub: "Construction ERP" },
  "safardesk-tour": { film: safardeskTour, title: safardeskTour.title, line: "Sample screens with made-up data · motion designed in code", sub: "School transport software" },
};

function fromList(list: AiVideo[], id: string, sub: (v: AiVideo) => string | undefined): PkFilm | null {
  const v = list.find((x) => x.id === id);
  const item = v && aiFilm(v);
  if (!v || !item || !v.src || !v.poster) return null;
  return {
    id: v.id,
    title: v.title,
    sub: sub(v),
    length: v.length ? formatLength(v.length) : undefined,
    ratio: AI_VIDEO_RATIO[v.format],
    preview: v.src,
    poster: v.poster,
    item,
  };
}

/** A case study's reel by its file name: "vona-school-of-design/vona-meta-ad-gcc-placements" */
function caseReel(id: string): PkFilm | null {
  const [slug, file] = id.split("/");
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study || !file) return null;
  let hit: CaseReel | null = null;
  const walk = (o: unknown) => {
    if (hit || !o || typeof o !== "object") return;
    if (Array.isArray(o)) return o.forEach(walk);
    const r = o as Partial<CaseReel>;
    if (typeof r.src === "string" && r.src.endsWith(`/${file}.mp4`) && r.poster && r.width && r.height && r.title) {
      hit = r as CaseReel;
      return;
    }
    Object.values(o).forEach(walk);
  };
  walk(study);
  if (!hit) return null;
  const r = hit as CaseReel;
  return {
    id: file,
    title: r.title,
    sub: r.meta.split(" · ").slice(-1)[0],
    ratio: r.width / r.height,
    preview: r.src,
    poster: r.poster,
    item: { ...caseReelFilm(r, study.name), id: file },
  };
}

function film(from: Extract<PkMediaSpec, { kind: "films" }>["from"], id: string): PkFilm | null {
  switch (from) {
    case "edits":
      return fromList(videoEdits, id, (v) => v.client);
    case "ai":
      return fromList(aiVideos, id, (v) => v.client);
    case "motion":
      return fromList(motionVideos, id, () => "Marketlube");
    case "saas": {
      const v = saasVideos.find((x) => x.id === id);
      if (!v) return null;
      return {
        id: v.id,
        title: v.title,
        sub: v.meta.split(" · ")[0],
        length: formatLength(v.full.seconds),
        ratio: v.width / v.height,
        preview: v.src,
        poster: v.poster,
        item: saasFilm(v),
      };
    }
    case "tours": {
      const t = TOURS[id];
      if (!t) return null;
      const f = t.film;
      return {
        id: f.id,
        title: t.title,
        sub: t.sub,
        length: formatLength(f.seconds),
        ratio: f.wide.width / f.wide.height,
        // no light preview exists for these: the poster stands, the viewer plays the film
        preview: "",
        poster: f.wide.poster,
        item: siteFilm(f, { title: t.title, line: t.line, ai: "AI voice-over" }),
      };
    }
    case "case":
      return caseReel(id);
  }
}

function media(spec: PkMediaSpec, name: string): { media: PkMedia; thumb?: string } | null {
  switch (spec.kind) {
    case "pages":
      return {
        media: { kind: "pages", pages: spec.pages, frame: spec.frame ?? "plain", fit: spec.fit ?? "cover" },
        thumb: spec.pages[0]?.src,
      };
    case "grid":
      return {
        media: { kind: "grid", images: spec.images, cols: spec.cols ?? 3, ratio: spec.ratio ?? "4 / 5" },
        thumb: spec.images[0]?.src,
      };
    case "films": {
      const films = spec.ids.flatMap((id) => film(spec.from, id) ?? []);
      if (films.length !== spec.ids.length) {
        const missing = spec.ids.filter((id) => !films.some((f) => id.endsWith(f.id)));
        throw new Error(`portfolio: ${name}: no film for ${spec.from} ${missing.join(", ")}`);
      }
      return { media: { kind: "films", films }, thumb: films[0]?.poster };
    }
    case "site": {
      const caps = visibleSiteCaptures({ zajelLinkable: ZAJEL_LINKABLE, live: IS_LIVE });
      const c = caps.find((x) => x.slug === spec.capture);
      // gated off this build (ZAJEL where it may not be linked): the project is left out, like the website portfolio
      if (!c) return null;
      const hi = c.desktop.hi;
      const poster = spec.poster ?? { d: `/website-portfolio/wall/${c.slug}-d.webp`, m: `/website-portfolio/wall/${c.slug}-m.webp` };
      return {
        media: {
          kind: "site",
          frames: {
            desktop: { ...siteProps(c, "desktop", { alt: true, domain: true }), ...(hi ? { hi: { src: hi.src, width: hi.width } } : {}) },
            mobile: siteProps(c, "mobile"),
            poster,
            bg: c.desktop.bg,
          },
          domain: c.gate === "zajel" ? undefined : c.domain,
        },
        thumb: poster.d,
      };
    }
  }
}

/** The pictures a project lends the wall, each with its ratio (width / height) */
function wallShots(m: PkMedia): { src: string; ratio: number }[] {
  switch (m.kind) {
    case "pages":
      return m.pages.map((p) => ({ src: p.src, ratio: p.width / p.height }));
    case "grid":
      return m.images.map((p) => ({ src: p.src, ratio: p.width / p.height }));
    case "films":
      return m.films.map((f) => ({ src: f.poster, ratio: f.ratio }));
    case "site":
      return [{ src: m.frames.poster.d, ratio: 1.6 }];
  }
}

const FITS: Record<Portfolio["cover"]["wall"], (r: number) => boolean> = {
  wide: (r) => r > 1.2,
  tall: (r) => r < 0.85,
  square: (r) => r >= 0.7 && r <= 1.35,
};

export function portfolioData(def: Portfolio): PkData {
  const projects: PkProjectData[] = def.projects.flatMap((p) => {
    if (p.gate === "zajel" && !ZAJEL_LINKABLE) return [];
    const m = media(p.media, `${def.slug}/${p.id}`);
    return m ? [{ ...p, media: m.media, thumb: m.thumb }] : [];
  });

  // the wall: the work's own pictures, taken a few from each project in turn, with the word tiles between them
  const fits = FITS[def.cover.wall];
  const per = projects.map((p) => wallShots(p.media).filter((s) => fits(s.ratio)));
  const shots: string[] = [];
  for (let round = 0; round < 4 && shots.length < 20; round++) {
    for (const list of per) {
      const s = list[round];
      if (s && !shots.includes(s.src)) shots.push(s.src);
    }
  }
  for (const src of def.cover.extra ?? []) if (!shots.includes(src)) shots.push(src);
  const words = def.cover.words;
  const at = new Map<number, PkWallTile>([1, 6, 11, 12].flatMap((slot, i) => (words[i] ? [[slot, words[i]] as [number, PkWallTile]] : [])));
  const wall: PkWallTile[] = [];
  for (let i = 0, s = 0; s < shots.length; i++) {
    const w = at.get(i);
    if (w) wall.push(w);
    else wall.push({ src: shots[s++] });
  }

  const { projects: _projects, ...rest } = def;
  void _projects;
  return {
    def: rest,
    path: `/${def.slug}`,
    projects,
    wall,
    others: [
      { href: "/website-portfolio", label: "Websites" },
      ...portfolios.filter((p) => p.slug !== def.slug).map((p) => ({ href: `/${p.slug}`, label: p.short })),
    ],
    contact: {
      whatsapp: site.whatsapp,
      email: site.email,
      phone: site.phone,
      address: site.nap.replace(/^Marketlube, /, "").replace(/, India$/, ""),
    },
  };
}
