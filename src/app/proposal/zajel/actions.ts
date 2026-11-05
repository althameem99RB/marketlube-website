"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, COOKIE_MAX_AGE, COOKIE_PATH, passwordMatches, sessionToken } from "./_lib/access";

export type UnlockState = { error: string | null };

export async function unlock(_prev: UnlockState, form: FormData): Promise<UnlockState> {
  const input = String(form.get("password") ?? "");
  if (!passwordMatches(input)) {
    // A short pause on every miss, so guessing is slow
    await new Promise((r) => setTimeout(r, 700));
    return { error: "That password doesn't match. Check the message we sent you, or email hello@marketlube.in." };
  }
  (await cookies()).set(COOKIE, sessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: COOKIE_PATH,
    maxAge: COOKIE_MAX_AGE,
  });
  redirect(COOKIE_PATH);
}
