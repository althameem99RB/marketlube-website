/**
 * Images a blog post may show, each with its real pixel size. Posts are plain
 * markdown (CONTENT-AUTHORING §3), so a screenshot goes in as
 * `![alt](/path.webp "caption")`: the post template (mdx-components.tsx)
 * reads the size here so the picture holds its space while it loads (no
 * layout shift), runs it through next/image and the site's loader, and fails
 * the build on an image that isn't listed. scripts/validate-posts.mjs checks
 * that every post image is listed here, has alt text and exists in public/.
 *
 * Only our own screenshots and work: never stock captioned as client work,
 * and a ranking screenshot only as a privacy-safe crop with its evidence
 * pack (PRACTICES §3; docs/research/ranking-evidence/).
 */
export const blogFigures: Readonly<Record<string, { width: number; height: number }>> = {
  // Xale CRM on Google for "best academy crm": the founder's own search, 7 Oct 2026 15:34 IST, cropped from
  // the search box to Xale's result (docs/research/ranking-evidence/2026-10-07/README.md). First shown in E6
  // coaching-centre-marketing-strategy; the same crop is the verified row on /case-studies/xale
  "/case-studies/xale/serp-best-academy-crm-2026-10-07.webp": { width: 1500, height: 923 },
  // push 25 (IT plan §16): the ERP page's labelled sample screen, made-up data, reused in IT2 erp-implementation; a
  // /samples/ image renders as SampleScreen in a flat Mac frame, its alt starting "Sample screen:" and its caption
  // saying "Sample screen" (mdx-components.tsx and scripts/validate-posts.mjs check both)
  "/samples/erp-ai-accounting.webp": { width: 2880, height: 1800 },
  // the post ai-video-production-process (27 Oct 2026): frames from our Tagus Global reel "Ordinary boxes crush"
  "/blog/ai-video-production-process/ply-split.webp": { width: 720, height: 1280 },
  "/blog/ai-video-production-process/press-and-lens.webp": { width: 720, height: 1280 },
};
