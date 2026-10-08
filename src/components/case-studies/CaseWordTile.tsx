/**
 * A case study's word tile (Server Component, no JS): its flat colour, its
 * big word and its line, as the Deep dives band drew them on /work. A /work
 * card draws it where the study has no picture of the chosen discipline
 * (src/lib/portfolio-art.ts, D11), rather than a picture of other work
 * captioned as that discipline. Fills its (relative, sized) parent. The tile
 * is aria-hidden like <NameBlock>: the card's heading names the study.
 */
export function CaseWordTile({ big, small, color, ink }: { big: string; small: string; color: string; ink: string }) {
  return (
    <span
      aria-hidden
      className="@container absolute inset-0 flex flex-col justify-end p-4 md:p-6"
      style={{ background: color, color: ink }}
    >
      {/* the big word is sized to the tile (cqi), so a two-word one ("On site") stays on one line in a narrow tile */}
      <span className="block text-[clamp(2.25rem,min(1.4rem+3.6vw,26cqi),5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
        {big}
      </span>
      <span className="mt-2 block max-w-[20ch] text-[0.875rem] leading-snug md:text-[0.9375rem]">{small}</span>
    </span>
  );
}
