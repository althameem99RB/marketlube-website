import { readFile } from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import { COOKIE, DOWNLOADS, FILES_DIR, tokenValid } from "../../_lib/access";

export const dynamic = "force-dynamic";

const PRIVATE = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};

/** The deck's three downloads, only with the deck's session cookie (src/app/proposal/zajel/_lib/access.ts) */
export async function GET(req: NextRequest, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const entry = DOWNLOADS.find((d) => d.file === file);
  if (!entry || !tokenValid(req.cookies.get(COOKIE)?.value)) {
    return new Response("Not found", { status: 404, headers: PRIVATE });
  }
  const body = await readFile(path.join(FILES_DIR, entry.file)).catch(() => null);
  if (!body) return new Response("Not found", { status: 404, headers: PRIVATE });
  return new Response(new Uint8Array(body), {
    headers: {
      ...PRIVATE,
      "Content-Type": entry.type,
      "Content-Length": String(body.byteLength),
      "Content-Disposition": `attachment; filename="${entry.file}"`,
    },
  });
}
