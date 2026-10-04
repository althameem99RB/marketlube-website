/**
 * Our own films and team pictures, self-hosted under /public: the brand
 * film on the home page (<BrandFilm>) and the Onam 2026 reel and photos in
 * "Meet the team" (<MeetTheTeam>, on /about and /careers). Content as code:
 * the paths, each file's real size (so every frame reserves its space and
 * nothing shifts), the real running times and the words a visitor or a
 * screen reader gets. The players take slim props built from these.
 *
 * Honesty rules:
 * - The brand film is labelled as made in-house with an AI voice-over (the
 *   site labels AI-made media as AI-made).
 * - The Onam captions say only what the pictures show: the photos are dated
 *   21 Aug 2026 by their EXIF, the venue is a decorated wooden house (never
 *   "our office"); no names, head counts or quotes.
 * - Children's faces are always blurred. These have none (every frame of
 *   both films and both photos checked, 3 Oct 2026); check a new file the
 *   same way before it goes in.
 */

/** One encode of a film: the file, its pixel size and its poster (same size) */
export type FilmCut = { src: string; width: number; height: number; poster: string };

export interface Film {
  id: string;
  /** The video's accessible name */
  title: string;
  /** Real running time, seconds */
  seconds: number;
  /** md and up (and phones when there is no `narrow`): the full-size encode */
  wide: FilmCut;
  /** A lighter encode of `wide` (the player's pick: FilmPlayer.tsx) */
  wideLite?: string;
  /** Phones (< 768 px): a cut framed for a tall screen */
  narrow?: FilmCut;
  /** WebVTT captions (the spoken words) */
  captions?: string;
}

/**
 * "Get it sorted" (Marketlube v1, 2 Oct 2026): motion designed in code,
 * voice-over by AI. Posters are the settled "Get it sorted." frame (13.6 s).
 */
export const brandFilm: Film = {
  id: "get-it-sorted",
  title: "Get it sorted: Marketlube's brand film, 32 seconds",
  seconds: 32,
  wide: { src: "/film/get-it-sorted-16x9.mp4", width: 1920, height: 1080, poster: "/film/get-it-sorted-16x9.jpg" },
  wideLite: "/film/get-it-sorted-16x9-720.mp4",
  narrow: { src: "/film/get-it-sorted-4x5.mp4", width: 864, height: 1080, poster: "/film/get-it-sorted-4x5.jpg" },
  captions: "/film/get-it-sorted.en.vtt",
};

/** The team's Onam 2026 reel (vertical, with its own music) */
export const onamReel: Film = {
  id: "onam-2026",
  title: "Onam 2026 with the Marketlube team: Maveli, the sadya, the dancing and the games",
  seconds: 57,
  wide: { src: "/team/onam-2026/onam-reel.mp4", width: 720, height: 1280, poster: "/team/onam-2026/onam-reel.jpg" },
};

export type TeamPhoto = { src: string; width: number; height: number; alt: string; caption: string; pos?: string };

/** Two of the Onam 2026 photos (21 Aug 2026), web copies of the originals */
export const onamPhotos: { pookalam: TeamPhoto; maveli: TeamPhoto } = {
  pookalam: {
    src: "/team/onam-2026/team-pookalam.jpg",
    width: 2400,
    height: 1603,
    alt: "The Marketlube team, many in mundu and kasavu saris, gathered on the stairs and floor of a wooden house hung with marigold garlands, around a flower pookalam with Maveli seated at the centre",
    caption: "The team around the pookalam, Onam 2026",
    pos: "50% 60%",
  },
  maveli: {
    src: "/team/onam-2026/maveli-arrives.jpg",
    width: 2400,
    // re-cropped to 3:2 (the cable corner out): 2400 x 1600
    height: 1600,
    alt: "Maveli, crown in his hands, crouches by the flower pookalam under a palm-leaf umbrella while the team crowds round",
    caption: "Maveli at the pookalam, umbrella and all",
    pos: "50% 55%",
  },
};
