#!/usr/bin/env bun
/**
 * Serve dist/ as plain static files (no API) — exactly what GitHub Pages will do.
 * Progress then lives only in the browser, as it would for a visitor to the public site.
 */
import { existsSync } from "node:fs";
import { join, normalize, resolve } from "node:path";

const dist = resolve(import.meta.dirname, "../dist");
if (!existsSync(dist)) {
  console.error("dist/ does not exist. Run `bun run build` first.");
  process.exit(1);
}
const port = Number(process.env.PORT ?? 4173);
const server = Bun.serve({
  port,
  async fetch(req) {
    const path = normalize(decodeURIComponent(new URL(req.url).pathname)).replace(/^(\.\.[/\\])+/, "");
    if (path.startsWith("/api/")) return new Response("Not found", { status: 404 });
    let file = Bun.file(join(dist, path));
    if (path.endsWith("/") || !(await file.exists())) file = Bun.file(join(dist, "index.html"));
    return new Response(file);
  },
});
console.log(`[t-minus] static preview on http://localhost:${server.port} (no backend — progress stays in the browser)`);
