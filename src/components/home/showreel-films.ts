/**
 * The home showreel's three films, in tab order: one list for the scene
 * (ShowreelScene, a client component: its stack and its tabs) and for the
 * server (VideoPair: the same films for the film viewer, whole and with
 * their sound), so the film a visitor opens is always the one on show.
 */
import type { MediaKey } from "@/content/media";

export const SHOWREEL: { id: MediaKey; label: string; tag: string }[] = [
  { id: "reelFestival", label: "Festival", tag: "Festival film" },
  { id: "proteinReel", label: "Product", tag: "Proteinuts product film" },
  { id: "reelEvent", label: "Event", tag: "Skymark · Education conclave" },
];
