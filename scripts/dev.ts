#!/usr/bin/env bun
/**
 * Development: content watcher + API server + Vite, in one command.
 *   http://localhost:5173  (frontend, hot reload; /api is proxied to the Bun server)
 */
import { resolve } from "node:path";
import { buildContent, emitContent } from "../src/build/pipeline";

const root = resolve(import.meta.dirname, "..");

// Build content once up front so Vite never starts without src/generated/course.json.
emitContent(buildContent(root));

const run = (cmd: string[], env: Record<string, string> = {}) =>
  Bun.spawn(cmd, { cwd: root, stdio: ["inherit", "inherit", "inherit"], env: { ...process.env, ...env } });

const apiPort = process.env.TMINUS_API_PORT ?? "8787";

const procs = [
  run(["bun", "scripts/content.ts", "watch"]),
  run(["bun", "--watch", "server/index.ts"], { TMINUS_API_PORT: apiPort }),
  run(["bun", "x", "--bun", "vite"], { TMINUS_API_PORT: apiPort }),
];

const stop = () => {
  for (const p of procs) p.kill();
  process.exit(0);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
await Promise.race(procs.map((p) => p.exited));
stop();
