#!/usr/bin/env bun
/**
 * Type-check the project but only report errors under the given path prefixes.
 * Useful when several people (or agents) are working in different folders.
 *
 *   bun scripts/typecheck-scope.ts src/widgets/orbits content
 */
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const scopes = process.argv.slice(2);
if (!scopes.length) {
  console.error("Usage: bun scripts/typecheck-scope.ts <path-prefix> [...]");
  process.exit(2);
}
const proc = Bun.spawn(["bun", "x", "tsc", "--noEmit", "--pretty", "false"], { cwd: root, stdout: "pipe", stderr: "pipe" });
const out = (await new Response(proc.stdout).text()) + (await new Response(proc.stderr).text());
await proc.exited;
const lines = out.split("\n");
const keep: string[] = [];
let on = false;
for (const line of lines) {
  const m = /^([^\s(]+)\(\d+,\d+\): /.exec(line);
  if (m) on = scopes.some((s) => m[1]!.startsWith(s.replace(/^\.\//, "")));
  if (on && line.trim()) keep.push(line);
}
if (keep.length) {
  console.log(keep.join("\n"));
  console.log(`\n${keep.filter((l) => /\): error/.test(l)).length} type error(s) in ${scopes.join(", ")}`);
  process.exit(1);
}
console.log(`No type errors in ${scopes.join(", ")}`);
