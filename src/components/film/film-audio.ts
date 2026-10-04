/**
 * One audible film per page. A player that turns its sound on claims the
 * page's one sound slot here: the player that held it is muted (it keeps
 * playing, silent; its own toggle follows its video's `volumechange`), and
 * so is any other <video> on the page that is not muted, whoever owns it.
 * Every other player on the site is muted for good (the showreel, the reels
 * strip, the AI film tiles, the case-study previews: muted in their markup
 * and again on every play), so in practice only FilmPlayer.tsx and the film
 * viewer (FilmViewer.tsx, which also pauses everything behind it:
 * viewer-state.ts) take part; the sweep is the backstop. No React: a
 * module-level slot shared by every player on the page. Nothing here ever
 * unmutes anything.
 */

export type SoundOwner = { video: HTMLVideoElement; mute: () => void };

let holder: SoundOwner | null = null;

/** Take the page's sound: mutes the last holder and every other unmuted video */
export function claimSound(owner: SoundOwner) {
  if (holder && holder !== owner) holder.mute();
  holder = owner;
  if (typeof document === "undefined") return;
  for (const v of Array.from(document.querySelectorAll("video"))) {
    if (v !== owner.video && !v.muted) v.muted = true;
  }
}

/** Give the sound back (the owner muted itself, paused itself or unmounted) */
export function releaseSound(owner: SoundOwner) {
  if (holder === owner) holder = null;
}
