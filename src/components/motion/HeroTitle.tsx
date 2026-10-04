/**
 * LCP-safe display headline — a Server Component. Each word rises from a
 * clip mask via CSS keyframes that start at first paint (no hydration
 * wait). Real spaces between words and between lines (the lines are blocks,
 * so it never shows), so the text reads as a sentence and stays crawlable.
 *
 * Pass `lines` to force line breaks: each string is one visual line.
 * Words wrapped in *asterisks* get the silver→blue gradient treatment.
 */
import { Fragment, type CSSProperties, type ElementType } from "react";
import { cn } from "@/lib/cn";

export function HeroTitle({
  lines,
  as: Tag = "h1",
  className,
  lineClassName,
  startIndex = 0,
}: {
  lines: string[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  /** offset the stagger when several titles share a hero */
  startIndex?: number;
}) {
  let i = startIndex;
  const label = lines.join(" ").replace(/\*/g, "");
  return (
    <Tag aria-label={label} className={className}>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && " "}
          <span aria-hidden className={cn("block", lineClassName)}>
            {line.split(" ").map((word, wi, arr) => {
              const accent = /^\*.*\*[.,!?]?$/.test(word);
              const clean = word.replace(/\*/g, "");
              const idx = i++;
              return (
                <Fragment key={wi}>
                  <span className="line-mask inline-block align-bottom">
                    <span
                      className={cn("hero-word inline-block", accent && "text-gradient-blue")}
                      style={{ "--i": idx } as CSSProperties}
                    >
                      {clean}
                    </span>
                  </span>
                  {wi < arr.length - 1 ? " " : null}
                </Fragment>
              );
            })}
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
