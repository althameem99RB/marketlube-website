"use client";

/**
 * Several sites we built in one frame, one after another
 * (docs/progress/site-scroll-api.md 3.4): after a site's bottom hold the
 * next one slides in already at its top (the relay's 900 ms slide), holds
 * and scrolls; its chip moves with it. Only the running capture and the
 * next are ever loaded (the next from 70% of the current pass).
 *
 * SiteScrollMirror: the same sequence on the other device in another cell
 * (the home process "Launch" frame: desktop in the big cell, the same page
 * on a phone beside it). Put both in a <SiteScrollGroup mode="sync">: they
 * change site, hold and scroll together, and count as one mover.
 */
import { SiteFrame, type SiteFrameProps } from "./SiteScroll";

export function SiteScrollSequence({ chip = true, maxScreens = 4, ...rest }: SiteFrameProps & { id?: string }) {
  return <SiteFrame chip={chip} maxScreens={maxScreens} {...rest} />;
}

/** `sites`: the same sites as the sequence it mirrors, in the same order, for the other device */
export function SiteScrollMirror({ chip = false, maxScreens = 4, ...rest }: SiteFrameProps & { of?: string }) {
  return <SiteFrame chip={chip} maxScreens={maxScreens} {...rest} />;
}
