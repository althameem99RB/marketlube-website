import { readFile } from "node:fs/promises";
import path from "node:path";
import { DOWNLOADS, FILES_DIR } from "../../_lib/downloads";

export const dynamic = "force-dynamic";

const HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};

/** The deck's three downloads (src/app/proposal/zajel/_lib/downloads.ts); any other name is a 404 */
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const entry = DOWNLOADS.find((d) => d.file === file);
  const body = entry ? await readFile(path.join(FILES_DIR, entry.file)).catch(() => null) : null;
  if (!entry || !body) return new Response("Not found", { status: 404, headers: HEADERS });
  return new Response(new Uint8Array(body), {
    headers: {
      ...HEADERS,
      "Content-Type": entry.type,
      "Content-Length": String(body.byteLength),
      "Content-Disposition": `attachment; filename="${entry.file}"`,
    },
  });
}
