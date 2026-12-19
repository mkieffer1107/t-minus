#!/usr/bin/env bun
/**
 * T-Minus backend (optional).
 *
 * The site works as plain static files; this server adds a durable home for
 * progress (SQLite at data/tminus.db) that the browser syncs with, plus
 * endpoints an agent can read to see how the learner is doing.
 *
 *   bun run start         serve dist/ + API on http://localhost:8787
 *   bun run dev           API only here; Vite serves the frontend and proxies /api
 *
 *   GET    /api/health         → { ok, app, events }
 *   GET    /api/events         → { events: [...], erasedAt }
 *   POST   /api/events         → { added, rejected? } body: { events: [...] }, sent as application/json;
 *                                 `rejected` lists events the engine could not read (server/events.ts), with why
 *   DELETE /api/events         → { ok, erasedAt }     erase all progress (optionally ?before=<ms>)
 *   GET    /api/export         → progress export file (same format as the in-app export)
 *   GET    /api/report         → Markdown progress report (for humans and agents)
 *   GET    /api/report.json    → the same report as JSON
 */
import { existsSync } from "node:fs";
import { join, normalize, resolve } from "node:path";
import { buildReport, renderReport } from "../src/core/report";
import type { Course, ProgressEvent, ProgressExport } from "../src/core/types";
import { openDb } from "./db";
import { eventProblem } from "./events";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
// TMINUS_API_PORT wins so that tools which set PORT for the web server (dev previews) do not move the API.
const port = Number(process.env.TMINUS_API_PORT ?? process.env.PORT ?? 8787);
const db = openDb();

async function loadCourse(): Promise<Course | null> {
  const file = Bun.file(join(root, "src/generated/course.json"));
  return (await file.exists()) ? ((await file.json()) as Course) : null;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

async function api(req: Request, path: string): Promise<Response> {
  if (path === "/api/health") return json({ ok: true, app: "t-minus", events: db.count(), erasedAt: db.erasedAt() });

  if (path === "/api/events") {
    if (req.method === "GET") return json({ events: db.all(), erasedAt: db.erasedAt() });
    if (req.method === "POST") {
      // Only a JSON body. Any web page can send a text/plain or form POST here without asking the
      // browser first; a JSON one from another site needs a preflight, which this server never grants.
      if (!/^application\/json\b/i.test(req.headers.get("content-type") ?? "")) {
        return json({ error: "Send the events as JSON, with the header content-type: application/json." }, 415);
      }
      const body = (await req.json().catch(() => null)) as { events?: ProgressEvent[] } | null;
      if (!body || !Array.isArray(body.events)) return json({ error: "Expected { events: [...] }" }, 400);
      const rejected = body.events.flatMap((e) => {
        const error = eventProblem(e);
        return error ? [{ id: (e as { id?: unknown } | null)?.id ?? null, error }] : [];
      });
      return json({ added: db.add(body.events), ...(rejected.length ? { rejected } : {}) });
    }
    if (req.method === "DELETE") {
      // `?before=<ms>` erases up to that moment (an erase made while offline); the default is now.
      const before = Number(new URL(req.url).searchParams.get("before"));
      db.clear(Number.isFinite(before) && before > 0 ? Math.min(before, Date.now()) : Date.now());
      return json({ ok: true, erasedAt: db.erasedAt() });
    }
    return json({ error: "Method not allowed" }, 405);
  }

  if (path === "/api/export") {
    const course = await loadCourse();
    const out: ProgressExport = {
      format: "tminus-progress", version: 1, exportedAt: Date.now(),
      course: { id: course?.id ?? "t-minus", version: course?.version ?? "" }, events: db.all(),
    };
    return new Response(JSON.stringify(out, null, 1), {
      headers: { "content-type": "application/json", "content-disposition": `attachment; filename="tminus-progress.json"` },
    });
  }

  if (path === "/api/report" || path === "/api/report.json") {
    const course = await loadCourse();
    if (!course) return json({ error: "Course not built yet. Run `bun run content`." }, 503);
    // An unreadable event (stored before the server checked them) is left out rather than failing the whole report.
    const report = buildReport(course, db.all().filter((e) => !eventProblem(e)), Date.now());
    if (path.endsWith(".json")) return json(report);
    return new Response(renderReport(report), { headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "no-store" } });
  }

  return json({ error: "Not found" }, 404);
}

async function serveStatic(pathname: string): Promise<Response> {
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return new Response("Bad request: the address is not valid.\n", { status: 400 });
  }
  if (!existsSync(dist)) {
    return new Response("The frontend has not been built. Run `bun run build`, or use `bun run dev`.\n", { status: 503 });
  }
  const rel = normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  let file = Bun.file(join(dist, rel));
  if (rel.endsWith("/") || !(await file.exists())) file = Bun.file(join(dist, "index.html"));
  const immutable = /\/assets\//.test(pathname);
  return new Response(file, { headers: { "cache-control": immutable ? "public, max-age=31536000, immutable" : "no-cache" } });
}

const server = Bun.serve({
  port,
  async fetch(req) {
    const url = new URL(req.url);
    try {
      if (url.pathname.startsWith("/api/")) return await api(req, url.pathname);
      return await serveStatic(url.pathname);
    } catch (err) {
      console.error(err);
      return json({ error: String(err) }, 500);
    }
  },
});

console.log(`[t-minus] server on http://localhost:${server.port}  ·  progress db: ${db.path}`);
