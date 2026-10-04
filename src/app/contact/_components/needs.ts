/**
 * The four needs the brief asks about (the three service pillars plus an
 * honest "help me choose"). Its own zod-free module: BriefParts (which the
 * page chunk carries for the placeholder) imports it, and lead.ts would
 * pull zod into every /contact first load. "not-sure" keeps the old chip's
 * slug, so older rows read the same. `blurb` is the line on each block and
 * goes into the brief's text (fallback.ts), so the two never differ; words
 * and colours live in BriefParts.tsx.
 */
export const NEEDS = [
  { value: "grow", label: "Grow", blurb: "Ads, social, SEO" },
  { value: "brand", label: "Brand", blurb: "Identity, packaging, video" },
  { value: "build", label: "Build", blurb: "Websites, CRMs, apps" },
  { value: "not-sure", label: "Not sure yet", blurb: "Help me choose" },
] as const;
export type NeedValue = (typeof NEEDS)[number]["value"];
