// A plain static file server for a built copy of the site: bun serve.ts <dir> <port>
import { join, normalize } from "node:path";
const [dir, port] = [process.argv[2]!, Number(process.argv[3])];
Bun.serve({ hostname: "127.0.0.1", port, async fetch(req) {
  let p = normalize(decodeURIComponent(new URL(req.url).pathname));
  if (p.includes("..")) return new Response("no", { status: 400 });
  if (p.endsWith("/")) p += "index.html";
  const f = Bun.file(join(dir, p));
  return (await f.exists()) ? new Response(f) : new Response("not found", { status: 404 });
} });
console.log(`serving ${dir} on ${port}`);
