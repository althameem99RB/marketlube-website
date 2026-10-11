/**
 * The password gate for the private Xale investor deck (/xale/pitchdeck, 11 Oct 2026).
 *
 * Only the SHA-256 of the password is kept here, never the password. To change the password without a code
 * change, set XALE_DECK_PASSWORD_SHA256 (the new password's SHA-256 in hex) in Vercel's environment; set
 * XALE_DECK_SECRET too, so the cookie cannot be worked out from this file.
 */
import { createHash, timingSafeEqual } from "node:crypto";

export const COOKIE = "xale_deck";
export const PATH = "/xale/pitchdeck";

/** SHA-256 of the founder's password (11 Oct 2026) */
const PASS_SHA256 = process.env.XALE_DECK_PASSWORD_SHA256 ?? "d0c3d8d5528065b4a95fed1a377053e77cb513761f4376f36e8e03ec663f8609";

/** The cookie's value once the password is right */
export function tokenOf() {
  return createHash("sha256").update(`${PASS_SHA256}:${process.env.XALE_DECK_SECRET ?? "xale-deck-v1"}`).digest("hex");
}

/** Is this password the deck's? (constant time) */
export function passwordOk(input: string) {
  const given = createHash("sha256").update(input.trim()).digest();
  const want = Buffer.from(PASS_SHA256, "hex");
  return given.length === want.length && timingSafeEqual(given, want);
}
