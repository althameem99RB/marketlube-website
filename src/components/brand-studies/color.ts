/** Relative luminance (WCAG) of a #rgb / #rrggbb colour */
export function luminance(hex: string) {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.replace(/./g, (c) => c + c);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const INK = "#0b0d12";

/** Ink (#0b0d12) or white — whichever reads better on the colour */
export function inkOn(hex: string) {
  const l = luminance(hex);
  return (l + 0.05) / (luminance(INK) + 0.05) >= 1.05 / (l + 0.05) ? INK : "#ffffff";
}
