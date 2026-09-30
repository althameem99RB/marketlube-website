/**
 * The four needs the brief asks about (the three service pillars plus an
 * honest "help me choose"). Its own zod-free module: BriefParts (which the
 * page chunk carries for the placeholder) imports it, and lead.ts would
 * pull zod into every /contact first load. "not-sure" keeps the old chip's
 * slug, so older rows read the same. Words, blurbs and colours live in
 * BriefParts.tsx.
 */
export const NEEDS = [
  { value: "grow", label: "Grow" },
  { value: "brand", label: "Brand" },
  { value: "build", label: "Build" },
  { value: "not-sure", label: "Not sure yet" },
] as const;
export type NeedValue = (typeof NEEDS)[number]["value"];
