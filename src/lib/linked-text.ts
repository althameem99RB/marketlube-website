/**
 * Content strings with links in them (push 23, spec §4.6): the pure part of
 * <MultiLinkedText> (src/components/ui/LinkedText.tsx), so the rules hold
 * the same in the page and in the unit tests (scripts/segments.test.mjs).
 * Content keeps plain strings; each link names the words it sits on.
 *
 * - linkRuns: one string cut into plain and linked runs. Each link takes the
 *   first occurrence of its `text`; a `text` that isn't in the string, or
 *   two links on overlapping words, throws, so a copy edit that drops the
 *   linked words fails the build instead of quietly losing the link.
 * - linksByParagraph: a section's links shared out over its paragraphs, each
 *   to the first paragraph that holds its `text` (one link per anchor); a
 *   `text` in none of them throws.
 */
import type { InlineLink } from "@/content/types";

/** A piece of a linked string: plain text, or the words of one link with its href */
export interface TextRun {
  text: string;
  href?: string;
}

const snippet = (s: string) => (s.length > 60 ? `${s.slice(0, 60)}…` : s);

export function linkRuns(text: string, links: readonly InlineLink[]): TextRun[] {
  const spots = links
    .map((l) => {
      const at = text.indexOf(l.text);
      if (!l.text || at < 0) throw new Error(`LinkedText: "${l.text}" (the link to ${l.href}) is not in "${snippet(text)}"`);
      return { at, end: at + l.text.length, link: l };
    })
    .sort((a, b) => a.at - b.at);
  for (let i = 1; i < spots.length; i++)
    if (spots[i].at < spots[i - 1].end)
      throw new Error(`LinkedText: the links "${spots[i - 1].link.text}" and "${spots[i].link.text}" overlap in "${snippet(text)}"`);
  const runs: TextRun[] = [];
  let pos = 0;
  for (const { at, end, link } of spots) {
    if (at > pos) runs.push({ text: text.slice(pos, at) });
    runs.push({ text: link.text, href: link.href });
    pos = end;
  }
  if (pos < text.length) runs.push({ text: text.slice(pos) });
  return runs;
}

export function linksByParagraph(paragraphs: readonly string[], links: readonly InlineLink[] = []): InlineLink[][] {
  const out = paragraphs.map((): InlineLink[] => []);
  for (const l of links) {
    const i = paragraphs.findIndex((p) => l.text !== "" && p.includes(l.text));
    if (i < 0) throw new Error(`LinkedText: "${l.text}" (the link to ${l.href}) is in none of the paragraphs ("${snippet(paragraphs[0] ?? "")}")`);
    out[i].push(l);
  }
  return out;
}
