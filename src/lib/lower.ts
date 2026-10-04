/**
 * A name inside a sentence: capitalised words lower-cased, acronyms and the
 * brand kept ("SEO & AI Search" → "SEO & AI search", "UI/UX Design" →
 * "UI/UX design", "Selected Marketlube work" → "selected Marketlube work",
 * "SaaS Explainer Videos" → "SaaS explainer videos", never "saaS").
 * Plain `toLowerCase()` wrote "seo & ai search" in visible captions.
 */
export function inSentence(name: string): string {
  return name.replace(/\b(?!Marketlube\b|SaaS\b)([A-Z])(?=[a-z])/g, (c) => c.toLowerCase());
}
