// Every crop that hides meaningful content, deduplicated by (surface, page, picture), with widths,
// worst cut, one selector, the component file, the data entry and the evidence shot if any.
import fs from 'fs';
import path from 'path';
import { surface } from './surface.mjs';
import { DIR as ROOT } from './config.mjs';
const crops = JSON.parse(fs.readFileSync(`${ROOT}/crops.json`, 'utf8'));
const relays = fs.existsSync(`${ROOT}/relay-crops.json`) ? JSON.parse(fs.readFileSync(`${ROOT}/relay-crops.json`, 'utf8')) : [];
const shots = fs.existsSync(`${ROOT}/shots`) ? fs.readdirSync(`${ROOT}/shots`) : [];

const COMPONENT = {
  '/work grid': 'src/app/work/_components/archive-layout.ts (slot) + ProjectTile.tsx (box) + TileArt.tsx (object-cover)',
  'home wall (hero)': 'src/components/home/wall/WallTile.tsx + wall/layout.ts (CLASS_ASPECT) + src/content/wall.ts',
  'home: selected work rail': 'src/components/home/WorkRail.tsx (aspect-[4/3] cards) + src/lib/work-slides.ts cards()',
  'home: case studies + stores (ProofStory)': 'src/components/home/ProofStory.tsx',
  'home: services bento': 'src/components/home/ServicesBento.tsx (relay cells) + ServiceVisual.tsx',
  'home: industries proof': 'src/components/home/IndustriesProof.tsx (relay cells)',
  'home: process story': 'src/components/home/process/ProcessStory.tsx + visuals.tsx (deal())',
  'closing card: work column': 'src/components/sections/CTABand.tsx → work-slider/static.tsx DriftColumn (ratio clamped 0.8 to 1.5)',
  '/case-studies hub (CaseList)': 'src/components/case-studies/CaseList.tsx (cover cell)',
  '/case-studies/branding hub (BrandTile)': 'src/components/brand-studies/BrandTile.tsx (cover cell)',
  'service: hero wall (HeroWall)': 'src/app/services/_components/HeroWall.tsx (SLOT/BOX, suits(), fallback) + pic.tsx',
  'service: work section (ServiceWork)': 'src/app/services/_components/ServiceWork.tsx (ProjectTile 4:3 + TileArt; CaseFeature)',
  'service: included (Included)': 'src/app/services/_components/Included.tsx (deal() wide/square/square; 16:10, 4:3, phones 5:6)',
  'service: brand studies strip': 'src/components/brand-studies/BrandStudiesStrip.tsx',
  'service: stores showcase': 'src/components/showcase/EcommerceShowcase.tsx',
  'service: SaaS reels': 'src/components/showcase/SaasVideoShowcase.tsx',
};
const dataEntry = (x) => {
  if (x.key) return `media.ts ${x.key}`;
  const id = x.id.replace(/^(local|image|video|unsplash):/, '');
  if (/\/case-studies\/branding\//.test(id)) return `brand-studies.ts (${id})`;
  if (/serp-/.test(id)) return `case-studies.ts rankings evidence (${id})`;
  if (/\/case-studies\//.test(id)) return `case-studies.ts (${id})`;
  if (/\/ai-videos\//.test(id)) return `ai-videos.ts (${id})`;
  if (/\/saas-videos\//.test(id)) return `showcase/saas-videos.ts (${id})`;
  if (/\/work\/scroll\//.test(id)) return `site-captures.ts (${id})`;
  return id;
};
function kind(x) {
  const id = x.id + ' ' + (x.key || '');
  const c = x.crop, cut = x.cut;
  if (/unsplash/.test(id)) return null; // placeholder photography, not our work
  // phone mockups on a flat ground (scripts/agent-tools/phone-mockup): the phone is the subject, the ground is mat
  if (/instagram-profile|-ig-reels|ig-phone|social(Kuruva|Shine|Blazeemco|Defzen|Willmount|BigDeals)|evergreenProfile|proteinMobile|skymarkMobile|hilineMobile|hilineLaptop|skymarkLaptop|accoundingsDash|willmount-our-grid|bigdeals-our-feed|hiline-first-site-laptop/.test(id))
    return x.maxCut >= 0.04 ? 'device mockup cut' : null;
  if (/serp-/.test(id)) return c.r + c.l > 0.25 ? 'search result text cut' : null;
  // the TasHeel frame's caption and face sit at the top and its focus keeps the top: only a top crop hides them
  if (/presenter-reel/.test(id)) return c.t > 0.03 ? 'ad / poster text cut' : null;
  if (/vona-meta-ad|saas-videos|v-9_pyh67y|reelFestival|tejori/.test(id)) return x.maxCrop > 0.12 ? 'ad / poster text cut' : null;
  if (/three-chairs|reel-frames|ad-frames/.test(id)) return c.l + c.r > 0.2 ? 'three-frame composite cut' : null;
  if (/bosqFilm|evergreenFilmStudio|still-lime-chair|v-1_zqpsrn|v-14_mce5dt|v-11_lh5t06/.test(id)) return x.maxCrop > 0.2 ? 'product (chair) cut' : null;
  if (/evergreenFeed|socialTailor|socialDark|2a_oqo7fn|2-012_nbrmz2/.test(id)) return c.t + c.b > 0.15 ? 'post grid text cut' : null;
  if (/case-studies\/branding\//.test(id)) return c.l + c.r > 0.2 ? 'brand page / cover text cut' : null;
  if (x.nr && x.nr < 0.62 && /mobile|-390|app-|Mobile/.test(id)) return c.t > 0.04 ? 'page header / logo cut (phone capture)' : null;
  if (/desktop|site-|home-hero|clarix-home|college-profile|location-page|whatsapp-crm|customs|portal|projects-board|leads|reports|hscHome|hscProduct|hscCollection|furnixrHome|furnixrProduct|furnixrCollection|xaleSeoPage|clarixSeoGuide|xale-feature-grid|v1738043356|ig-profile-header/.test(id))
    return c.l > 0.03 || c.r > 0.35 ? 'page headline / logo cut (site screenshot)' : null;
  return null;
}
const IN = /^(\/work grid|home wall|home: (selected|case studies|services bento|industries|process)|closing card: work|\/case-studies|service: (hero wall|work section|included|brand studies|stores|SaaS))/;
const rows = new Map();
const add = (x, surf, src) => {
  const k = kind(x);
  if (!k) return;
  const key = `${surf}|${x.page}|${x.key || x.id}`;
  const r = rows.get(key) || { surface: surf, page: x.page, piece: x.key || x.id.replace(/^(local|image|video):/, ''), kind: k, widths: new Set(), sites: new Set(), worst: null, src };
  r.widths.add(x.width);
  r.sites.add(x.site || 'local (relay frames)');
  if (!r.worst || x.maxCut > r.worst.maxCut || (x.site === 'prod' && r.worst.site !== 'prod' && x.maxCut >= r.worst.maxCut)) r.worst = x;
  rows.set(key, r);
};
for (const x of crops) {
  if (x.cls !== 'subject-cut' && x.cls !== 'heavy-crop') continue;
  const s = surface(x);
  if (!IN.test(s)) continue;
  add(x, s, 'dom');
}
for (const x of relays) {
  if (x.cls !== 'subject-cut' && x.cls !== 'heavy-crop') continue;
  const s = x.page === 'home' ? (/Sixteen/.test(x.section) ? 'home: services bento' : /Fluent/.test(x.section) ? 'home: industries proof' : /Five steps/.test(x.section) ? 'home: process story' : 'home: other') : /^(Work that|More work)/.test(x.section) ? 'service: work section (ServiceWork)' : /included/i.test(x.section) ? 'service: included (Included)' : 'service: hero wall (HeroWall)';
  add({ ...x, site: 'local (relay frames)', maxCrop: Math.max(x.crop.t, x.crop.b, x.crop.l, x.crop.r) }, s, 'relay');
}
const list = [...rows.values()].map((r) => {
  const w = r.worst;
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  const pslug = slug(r.page);
  const kslug = slug(w.key || String(w.id).split('/').pop().replace(/\.[a-z]+$/, ''));
  const shot = shots.find((f) => f.includes(`_${pslug}_`) && f.includes(kslug) && f.endsWith('__compare.png'));
  const pct = (v) => Math.round(v * 100);
  return {
    kind: r.kind, surface: r.surface, page: r.page, piece: r.piece, widths: [...r.widths].sort((a, b) => a - b), sites: [...r.sites],
    worstWidth: w.width, box: `${w.box?.w ? Math.round(w.box.w) + 'x' + Math.round(w.box.h) + ' ' : ''}(${w.br}:1)`, picture: `${w.nr}:1`,
    cut: `top ${pct(w.cut.t)}% · bottom ${pct(w.cut.b)}% · left ${pct(w.cut.l)}% · right ${pct(w.cut.r)}% of what it shows`,
    crop: w.crop, maxCut: w.maxCut, sel: w.sel || `relay cell ${w.cell} (piece ${w.k + 1}) in "${w.section}"`, component: COMPONENT[r.surface] || r.surface,
    data: dataEntry(w), focus: w.pos || w.focus || '', shot: shot ? `shots/${shot}` : '', src: r.src,
  };
}).sort((a, b) => a.kind.localeCompare(b.kind) || b.maxCut - a.maxCut);
fs.writeFileSync(`${ROOT}/findings.json`, JSON.stringify(list, null, 1));
const by = {};
for (const r of list) by[r.kind] = (by[r.kind] || 0) + 1;
console.log(list.length, by);
