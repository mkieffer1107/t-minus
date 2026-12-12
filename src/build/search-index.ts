/**
 * Full-text search index for the command palette, written with Pagefind (Rust compiled to WASM).
 *
 *   public/search/pagefind.js, pagefind-worker.js, wasm.en.pagefind   the engine (loaded lazily)
 *   public/search/pagefind-entry.json, *.pf_meta                     the index manifest
 *   public/search/index/*.pf_index                                    word chunks, fetched by first letters
 *   public/search/fragment/*.pf_fragment                              one per record (text for excerpts)
 *   public/search/vocab.txt                                           word list for the typo layer
 *
 * Vite serves public/ in development and copies it into dist/ on build. Nothing here is in git.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import type { BuildResult } from "./pipeline";
import { textRecords, vocabulary, type TextRecord } from "./search-text";

export const SEARCH_DIR = "public/search";
const STAMP = "stamp.txt";
/** Pagefind ships several UIs; the palette is its own UI and needs only the engine. */
const UNUSED = /^(pagefind-(ui|modular-ui|component-ui|highlight)\.(js|css)|wasm\.unknown\.pagefind)$/;

type Pagefind = typeof import("pagefind");
let engine: Promise<Pagefind> | null = null;
const loadEngine = () => (engine ??= import("pagefind"));

export function recordsFor(result: BuildResult): TextRecord[] {
  return textRecords({ lessons: result.lessons, glossary: result.glossary });
}

function listFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  const walk = (d: string) => {
    for (const e of readdirSync(d)) {
      const p = join(d, e);
      if (statSync(p).isDirectory()) walk(p);
      else out.push(relative(dir, p));
    }
  };
  walk(dir);
  return out;
}

export interface IndexStats {
  records: number;
  files: number;
  bytes: number;
  skipped: boolean;
  ms: number;
}

/**
 * Build the index for `records` into `outDir`. Unchanged files are left alone and files from an
 * older index are removed. When the records are the same as last time nothing is rebuilt.
 */
export async function writeTextIndex(records: TextRecord[], outDir: string): Promise<IndexStats> {
  const t0 = performance.now();
  const pagefind = await loadEngine();
  const stamp = Bun.hash(JSON.stringify(records)).toString(36);
  const stampFile = join(outDir, STAMP);
  if (existsSync(stampFile) && readFileSync(stampFile, "utf8") === stamp && existsSync(join(outDir, "pagefind-entry.json"))) {
    return { records: records.length, files: 0, bytes: 0, skipped: true, ms: performance.now() - t0 };
  }
  const { index, errors } = await pagefind.createIndex({});
  if (!index) throw new Error(`Pagefind could not create an index: ${errors.join("; ")}`);
  try {
    for (const r of records) {
      const res = await index.addCustomRecord({ url: r.url, content: r.content, language: "en", meta: r.meta });
      if (res.errors.length) throw new Error(`Pagefind rejected ${r.url}: ${res.errors.join("; ")}`);
    }
    const out = await index.getFiles();
    if (out.errors.length) throw new Error(`Pagefind could not write the index: ${out.errors.join("; ")}`);
    const keep = new Set<string>([STAMP, "vocab.txt"]);
    let bytes = 0;
    for (const f of out.files) {
      const path = f.path.replace(/^\/+/, "");
      if (UNUSED.test(path)) continue;
      keep.add(path);
      bytes += f.content.length;
      const dest = join(outDir, path);
      mkdirSync(dirname(dest), { recursive: true });
      if (existsSync(dest) && Buffer.from(readFileSync(dest)).equals(Buffer.from(f.content))) continue;
      writeFileSync(dest, f.content);
    }
    const vocab = vocabulary(records);
    bytes += vocab.length;
    writeFileSync(join(outDir, "vocab.txt"), vocab);
    for (const f of listFiles(outDir)) if (!keep.has(f)) rmSync(join(outDir, f));
    writeFileSync(stampFile, stamp);
    return { records: records.length, files: keep.size - 1, bytes, skipped: false, ms: performance.now() - t0 };
  } finally {
    await index.deleteIndex().catch(() => {});
  }
}

/** Build the palette's text index from a content build (no-op if the build failed). */
export async function emitTextIndex(result: BuildResult): Promise<IndexStats | null> {
  if (!result.course) return null;
  return writeTextIndex(recordsFor(result), join(result.root, SEARCH_DIR));
}

/** Stop the Pagefind service so a one-shot script can exit. */
export async function closeTextIndex() {
  if (engine) await (await engine).close();
  engine = null;
}
