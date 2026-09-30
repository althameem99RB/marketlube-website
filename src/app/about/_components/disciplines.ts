/**
 * The five disciplines under one roof — "the crew" on /about and the
 * teams we hire for on /careers. Describes what each craft owns; no team
 * names, head-counts or photos (honesty rules, docs/BUILD-GUIDE.md).
 */
import type { IconName } from "@/components/ui/Icon";
import type { ServiceSlug } from "@/content/types";

export interface Discipline {
  name: string;
  icon: IconName;
  /** One line on what this craft does for a client */
  body: string;
  /** What it owns on an engagement (chips) */
  owns: string[];
  /** Service page that shows the craft best */
  service?: ServiceSlug;
}

export const disciplines: Discipline[] = [
  {
    name: "Strategy",
    icon: "Compass",
    body: "Positioning, research and media plans that set the numbers every other decision answers to.",
    owns: ["Positioning", "Media plans", "Reporting"],
  },
  {
    name: "Design",
    icon: "PenTool",
    body: "Identities, packaging, social and interfaces built as systems, not one-off posts.",
    owns: ["Identity", "Packaging", "UI/UX"],
    service: "branding",
  },
  {
    name: "Video",
    icon: "Clapperboard",
    body: "Reels, product films and brand stories, from the script to the final grade.",
    owns: ["Reels", "Product films", "Edits"],
    service: "video-production",
  },
  {
    name: "Engineering",
    icon: "CodeXml",
    body: "Websites, stores, CRMs and apps that turn attention into enquiries and revenue.",
    owns: ["Websites", "CRMs", "Apps"],
    service: "web-development",
  },
  {
    name: "Performance",
    icon: "TrendingUp",
    body: "Meta, Google and search, with every rupee and dirham tracked to a lead or a sale.",
    owns: ["Paid media", "SEO", "Analytics"],
    service: "performance-marketing",
  },
];
