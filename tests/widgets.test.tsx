/**
 * Smoke test: every widget must render with its default props without throwing.
 * This catches most figure bugs without a browser.
 */
import { describe, expect, test } from "bun:test";
import { readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const dir = resolve(import.meta.dirname, "../src/widgets");
const only = process.env.WIDGETS?.split(",").filter(Boolean);
const files: { name: string; folder: string; path: string }[] = [];
for (const folder of readdirSync(dir)) {
  const p = join(dir, folder);
  if (folder === "lib" || !statSync(p).isDirectory()) continue;
  if (only && !only.includes(folder)) continue;
  for (const f of readdirSync(p)) {
    if (f.endsWith(".tsx") && !f.startsWith("_") && !f.endsWith(".test.tsx")) files.push({ name: f.slice(0, -4), folder, path: join(p, f) });
  }
}

describe("widgets", () => {
  test("names are unique and kebab-case", () => {
    const seen = new Map<string, string>();
    for (const f of files) {
      expect(f.name).toMatch(/^[a-z0-9][a-z0-9-]*$/);
      if (seen.has(f.name)) throw new Error(`widget "${f.name}" exists in both ${seen.get(f.name)}/ and ${f.folder}/`);
      seen.set(f.name, f.folder);
    }
  });

  for (const f of files) {
    test(`${f.folder}/${f.name} renders`, async () => {
      const mod = await import(f.path);
      expect(typeof mod.default).toBe("function");
      const html = renderToString(createElement(mod.default, {}));
      expect(html.length).toBeGreaterThan(50);
      expect(html).not.toContain("NaN");
      expect(html).not.toContain("undefined");
    });
  }
});
