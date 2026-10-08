/**
 * Load the site's TypeScript under Node (run with --experimental-strip-types): "@/..." resolves to src/,
 * siblings import without an extension (the app's bundler resolution), and JSON modules get their
 * `type: "json"` attribute (the bundler needs none). Import this file before the first src module:
 *   import "./lib/ts-hooks.mjs";
 *   const W = await import(pathToFileURL(SRC + "lib/work-slides.ts").href);
 */
import { register } from "node:module";
import path from "node:path";

export const SRC = path.resolve(import.meta.dirname, "../../src") + "/";

register(
  "data:text/javascript," +
    encodeURIComponent(`
      import fs from "node:fs";
      import { pathToFileURL, fileURLToPath } from "node:url";
      const SRC = ${JSON.stringify(SRC)};
      const find = (base) => [base + ".ts", base + ".tsx", base + "/index.ts", base].find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
      export async function resolve(s, c, next) {
        if (s.startsWith("@/")) {
          const hit = find(SRC + s.slice(2));
          if (hit) return { url: pathToFileURL(hit).href, shortCircuit: true };
        }
        if (s.startsWith(".") && !/\\.[cm]?[jt]sx?$/.test(s) && !s.endsWith(".json") && c.parentURL?.startsWith("file:")) {
          const hit = find(fileURLToPath(new URL(s, c.parentURL)));
          if (hit) return { url: pathToFileURL(hit).href, shortCircuit: true };
        }
        return next(s, c);
      }
      export async function load(url, c, next) {
        if (url.endsWith(".json")) return next(url, { ...c, importAttributes: { ...c.importAttributes, type: "json" } });
        return next(url, c);
      }
    `),
);
