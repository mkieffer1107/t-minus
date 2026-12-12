#!/usr/bin/env bun
/**
 * Production build → dist/
 *
 * The output is a fully static site (relative asset paths + hash routing), so it
 * can be dropped on GitHub Pages, any file host, or served by `bun run start`
 * together with the progress API.
 */
import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { buildContent, emitContent } from "../src/build/pipeline";
import { closeTextIndex, emitTextIndex } from "../src/build/search-index";

const root = resolve(import.meta.dirname, "..");

const result = buildContent(root);
if (result.diag.errors.length) {
  console.error(result.diag.format({ warnings: false }));
  console.error(`\n${result.diag.errors.length} content error(s) — fix them (bun run check) before building.`);
  process.exit(1);
}
emitContent(result);
const s = result.stats;
console.log(`content: ${s.ready}/${s.lessons} lessons, ${s.problems} problem templates, ${s.terms} glossary terms, ${s.widgets} widgets`);
// The palette's full-text index (public/search → dist/search). A site without it still works,
// but the build should not quietly ship one.
try {
  const idx = await emitTextIndex(result);
  if (idx) console.log(`text search: ${idx.records} records${idx.skipped ? " (unchanged)" : `, ${idx.files} files, ${Math.round(idx.bytes / 1024)} KB`}`);
} catch (err) {
  console.error(`text search index failed: ${(err as Error).message}`);
  process.exit(1);
} finally {
  await closeTextIndex();
}

const vite = Bun.spawn(["bun", "x", "--bun", "vite", "build"], { cwd: root, stdio: ["inherit", "inherit", "inherit"] });
const code = await vite.exited;
if (code !== 0) process.exit(code);

// GitHub Pages: do not run Jekyll over the output.
writeFileSync(join(root, "dist/.nojekyll"), "");
console.log("\nBuilt dist/ — deploy it as static files, or run `bun run start` to serve it with the progress API.");
