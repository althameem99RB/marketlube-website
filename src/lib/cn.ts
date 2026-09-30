import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must know our custom @theme tokens, otherwise it treats
 * `text-display-l` as a colour and drops it when `text-fg` follows.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["poster", "display-xl", "display-l", "h2", "h3", "h4", "lead", "eyebrow"],
      color: [
        "void", "bg", "bg-2", "surface-1", "surface-2", "surface-3",
        "fg", "fg-2", "fg-3", "fg-4", "prose", "brand",
        "line", "line-2", "line-3", "line-blue",
      ],
      radius: ["xs", "sm", "md", "lg", "xl", "2xl", "pill"],
      shadow: ["highlight", "float", "glow", "glow-soft", "deep"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
