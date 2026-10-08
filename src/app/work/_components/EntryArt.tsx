/**
 * A portfolio card's picture (Server Component), whatever the entry is
 * (src/lib/portfolio-art.ts): a project's cover as its tiles draw it
 * (<TileArt>), a still (a case study's cover or its picture of a discipline,
 * a brand book's cover page, the AI films card's poster), a film's first
 * frame, or a case study's word tile. Stills are drawn crop-to-fill from their
 * anchor; the card's box switches them to whole-on-a-mat where its shape would
 * cut what they show (src/lib/fit.ts drawFor). No ground of its own: the box
 * behind is the ink, or the mat.
 */
import Image from "next/image";
import { projects } from "@/content/projects";
import { TileArt } from "@/app/work/_components/TileArt";
import { CaseWordTile } from "@/components/case-studies/CaseWordTile";
import type { ArtRef } from "@/lib/portfolio-art";

export function EntryArt({ art, sizes, priority }: { art: ArtRef; sizes: string; priority?: boolean }) {
  if (art.type === "project") {
    const project = projects.find((p) => p.slug === art.slug);
    return project ? <TileArt project={project} sizes={sizes} priority={priority} /> : null;
  }
  if (art.type === "word") return <CaseWordTile big={art.big} small={art.small} color={art.color} ink={art.ink} />;
  if (art.type === "poster")
    return <Image src={art.src} alt={art.alt} fill sizes={sizes} priority={priority} className="object-cover" />;
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Image
        src={art.src}
        alt={art.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={art.position ? { objectPosition: art.position } : undefined}
      />
    </div>
  );
}
