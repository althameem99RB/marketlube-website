/**
 * What a case study's card says it is (push 25, IT plan §17.1): "Client"
 * for client work; for our own builds, the house rule's words, never "Our
 * own product" (Xale is made by Xale Private Limited, built by the team
 * behind Marketlube; ReelsBuddy is a Marketlube company). The SEO lint fails
 * "Our own product" within 80 characters of "Xale", and "Marketlube
 * product" anywhere (scripts/lib/it-lint.mjs, own-brand wording).
 */
import type { CaseStudy, CaseStudySlug } from "@/content/case-studies";

const OWN: Partial<Record<CaseStudySlug, string>> = {
  xale: "Built by the team behind Marketlube",
  reelsbuddy: "A Marketlube company",
};

/** "Client", "Built by the team behind Marketlube", "A Marketlube company"; another own build: "Our own venture" */
export function caseKindLabel(cs: Pick<CaseStudy, "slug" | "kind">): string {
  if (cs.kind === "Client") return "Client";
  return OWN[cs.slug] ?? "Our own venture";
}
