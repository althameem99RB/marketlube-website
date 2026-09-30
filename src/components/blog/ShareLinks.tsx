"use client";

/**
 * Share row — LinkedIn and WhatsApp (how Kerala and Gulf teams actually
 * pass links around) as plain share URLs, plus copy-link with a brief
 * "Copied" state. 44px round targets.
 */
import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/cn";

export function ShareLinks({ url, title, className }: { url: string; title: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const btn =
    "grid size-11 place-items-center rounded-full border border-line-2 text-fg-2 transition-[border-color,color] duration-hover ease-hover hover:border-line-3 hover:text-fg";

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked — the address bar still works */
    }
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className={btn}
      >
        <SocialIcon name="linkedin" className="size-4" />
      </a>
      <a
        href={`https://wa.me/?text=${enc(`${title} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on WhatsApp"
        className={btn}
      >
        <SocialIcon name="whatsapp" className="size-4" />
      </a>
      <button type="button" onClick={copy} aria-label={copied ? "Link copied" : "Copy link"} className={btn}>
        {copied ? <Check className="size-4 text-fg" strokeWidth={2} /> : <Link2 className="size-4" strokeWidth={1.75} />}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
