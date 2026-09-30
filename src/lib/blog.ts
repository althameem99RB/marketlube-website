/**
 * Blog loader — markdown posts in src/content/blog/*.md with YAML
 * frontmatter. Validated with zod at build time (bad SEO fields fail the
 * build). Server-only: zero client bytes.
 */
import "server-only";
import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { z } from "zod";
import readingTime from "reading-time";
import GithubSlugger from "github-slugger";
import { getFrontmatter } from "next-mdx-remote-client/utils";
import type { BlogPost, IndustrySlug, ServiceSlug } from "@/content/types";
import { AUTHOR_KEYS } from "@/content/site";

const DIR = path.join(process.cwd(), "src/content/blog");

const CATEGORY = z.enum([
  "performance-marketing",
  "social-and-video",
  "seo-and-ai-search",
  "branding-and-design",
  "websites-and-ecommerce",
  "crm-and-automation",
  "playbooks",
]);

/**
 * Real authors only (SEO-PRACTICES §4, BRIEF A2): a key of the authors
 * registry in content/site.ts (scripts/validate-posts.mjs mirrors the list),
 * with no default, so every post names the person who approved it.
 */
const AUTHOR = z.enum(AUTHOR_KEYS);

const Frontmatter = z.object({
  title: z.string().min(10).max(70),
  description: z.string().min(110).max(170),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  category: CATEGORY,
  tags: z.array(z.string()).default([]),
  keyword: z.string(),
  author: AUTHOR,
  cover: z.object({
    from: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    to: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    motif: z.enum(["rings", "grid", "bars", "orbit", "wave", "prism"]),
  }),
  services: z.array(z.string()).optional(),
  industries: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
});

function extractHeadings(markdown: string) {
  const slugger = new GithubSlugger();
  const headings: BlogPost["headings"] = [];
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (line.trim().startsWith("```")) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/\*\*|__|`|\[(.*?)\]\(.*?\)/g, "$1").trim();
    headings.push({ id: slugger.slug(text), text, level: m[1].length as 2 | 3 });
  }
  return headings;
}

function load(file: string): BlogPost {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { frontmatter, strippedSource } = getFrontmatter<Record<string, unknown>>(raw);
  const parsed = Frontmatter.safeParse(frontmatter);
  if (!parsed.success) {
    throw new Error(`Invalid frontmatter in ${file}: ${parsed.error.message}`);
  }
  const content = strippedSource.trim();
  return {
    ...(parsed.data as Omit<BlogPost, "slug" | "content" | "readingMinutes" | "headings">),
    slug: file.replace(/\.md$/, ""),
    content,
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
    headings: extractHeadings(content),
  };
}

export const getAllPosts = cache((): BlogPost[] => {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(load)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
});

export const getPost = cache((slug: string): BlogPost | undefined =>
  getAllPosts().find((p) => p.slug === slug),
);

export function postsByCategory(category: string) {
  return getAllPosts().filter((p) => p.category === category);
}

export function relatedPosts(post: BlogPost, count = 3) {
  const score = (p: BlogPost) =>
    (p.category === post.category ? 3 : 0) +
    p.tags.filter((t) => post.tags.includes(t)).length +
    (p.services ?? []).filter((s) => (post.services ?? []).includes(s)).length;
  return getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}

export function postsForService(service: ServiceSlug, count = 3) {
  return getAllPosts()
    .filter((p) => (p.services ?? []).includes(service))
    .slice(0, count);
}

export function postsForIndustry(industry: IndustrySlug, count = 3) {
  return getAllPosts()
    .filter((p) => (p.industries ?? []).includes(industry))
    .slice(0, count);
}
