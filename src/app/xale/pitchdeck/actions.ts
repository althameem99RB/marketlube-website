"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, PATH, passwordOk, tokenOf } from "./gate";

/** The gate's form: a right password sets a 30-day cookie for /xale, a wrong one says so */
export async function unlock(formData: FormData) {
  const input = String(formData.get("password") ?? "");
  if (!passwordOk(input)) redirect(`${PATH}?wrong=1`);
  (await cookies()).set(COOKIE, tokenOf(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/xale",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect(PATH);
}
