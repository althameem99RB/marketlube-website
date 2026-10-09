/**
 * Blog category identity — every topic owns one flat SIGNAL colour (the
 * same palette as the home work wall's word tiles). Used by covers, cards,
 * the topic tabs, category mastheads and article pages so a topic reads
 * the same everywhere. Type on a colour fill is always INK.
 */
import type { BlogCategory } from "@/content/types";

/** Type colour on every solid colour fill */
export const INK = "#0b0d12";

export interface Topic {
  slug: BlogCategory;
  /** Short label for tabs and card meta */
  short: string;
  /** Solid signal colour (fills, small squares, rules) */
  accent: string;
  /** Lighter tint for small text on the dark page (≥ 7:1 on #04060e) */
  text: string;
  /** Ink for type on a solid accent fill */
  ink: string;
  /** One big lowercase word for type-led covers and OG images */
  word: string;
}

export const TOPICS: Record<BlogCategory, Topic> = {
  "performance-marketing": {
    slug: "performance-marketing",
    short: "Performance",
    accent: "#c6f432",
    text: "#d9fb74",
    ink: INK,
    word: "ads",
  },
  "social-and-video": {
    slug: "social-and-video",
    short: "Social & Video",
    accent: "#ff5b4a",
    text: "#ff9d92",
    ink: INK,
    word: "reels",
  },
  "seo-and-ai-search": {
    slug: "seo-and-ai-search",
    short: "SEO & AI",
    accent: "#4cc9ff",
    text: "#9be0ff",
    ink: INK,
    word: "search",
  },
  "branding-and-design": {
    slug: "branding-and-design",
    short: "Branding",
    accent: "#ff6b2c",
    text: "#ffa77f",
    ink: INK,
    word: "brand",
  },
  "websites-and-ecommerce": {
    slug: "websites-and-ecommerce",
    short: "Web & Commerce",
    accent: "#f1ece2",
    text: "#f1ece2",
    ink: INK,
    word: "web",
  },
  "crm-and-automation": {
    slug: "crm-and-automation",
    short: "CRM",
    accent: "#3cd282",
    text: "#8fe8b8",
    ink: INK,
    word: "crm",
  },
  // push 25 (IT plan §17.4.14): the light periwinkle of the site's blue scale (blue-200), ink type on it
  "software-erp-and-apps": {
    slug: "software-erp-and-apps",
    short: "Software & ERP",
    accent: "#b9c8ff",
    text: "#dce4ff",
    ink: INK,
    word: "software",
  },
  playbooks: {
    slug: "playbooks",
    short: "Playbooks",
    accent: "#ffd23f",
    text: "#ffe07a",
    ink: INK,
    word: "playbook",
  },
};

export function topicOf(slug: string): Topic {
  return TOPICS[slug as BlogCategory] ?? TOPICS["performance-marketing"];
}

/** "#c6f432" → "198 244 50" for rgb(var / alpha) usage in inline styles */
export function rgbOf(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}
