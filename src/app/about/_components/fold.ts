/**
 * Phone fold-outs on /about (mobile plan §6 "/about"). A fold that is
 * `openFrom="sm"` shows its content from 640 px up; this also hides its
 * summary row there — but only where ::details-content is supported, so a
 * browser without it keeps a working fold-out instead of hiding content.
 */
export const HIDE_ROW_FROM_SM = "supports-[selector(::details-content)]:sm:hidden";
