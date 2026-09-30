/**
 * Pulls Q&A pairs out of a post's "FAQ" section for FAQPage JSON-LD
 * (seo-architecture §5.3: optional on posts). Recognises an H2 containing
 * "FAQ"/"Frequently asked", then either H3 questions or bold-only
 * question lines, each answered by the text up to the next question.
 * Returns [] when the post has no such section.
 */
const clean = (s: string) =>
  s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*|__|`/g, "")
    .replace(/(^|\s)[*_]([^*_]+)[*_]/g, "$1$2")
    .replace(/^\s*(?:[-*+]|\d+\.|>)\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();

export function extractFaqs(markdown: string): { question: string; answer: string }[] {
  const out: { question: string; answer: string }[] = [];
  let inFaq = false;
  let inFence = false;
  let question: string | null = null;
  let answer: string[] = [];

  const flush = () => {
    const text = clean(answer.join("\n"));
    if (question && text) out.push({ question, answer: text });
    question = null;
    answer = [];
  };

  for (const line of markdown.split("\n")) {
    if (line.trim().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const h = /^(#{2,4})\s+(.+?)\s*#*$/.exec(line);
    if (h && h[1].length === 2) {
      flush();
      inFaq = /\b(faqs?|frequently asked)\b/i.test(h[2]);
      continue;
    }
    if (!inFaq) continue;

    const boldQ = /^\s*\*\*(.+\?)\*\*\s*$/.exec(line);
    if (h || boldQ) {
      flush();
      question = clean(h ? h[2] : boldQ![1]);
      continue;
    }
    if (question) answer.push(line);
  }
  flush();
  return out;
}
