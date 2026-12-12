/**
 * Full-text search: the records the content pipeline cuts from lessons and the glossary, the
 * Pagefind index written from them (searched here with the same WASM engine the app loads), and
 * the typo layer on top.
 */
import { afterAll, describe, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { closeTextIndex, writeTextIndex } from "../src/build/search-index";
import { blocksPlain, textRecords, vocabulary } from "../src/build/search-text";
import { correctQuery, editDistance, Vocabulary } from "../src/core/fuzzy";
import type { Block, GlossaryEntry } from "../src/core/types";

const p = (v: string): Block => ({ t: "p", c: [{ t: "text", v }] });

const lessons = [
  {
    id: "nozzles",
    sections: [
      { id: "intro", title: "The big picture", blocks: [p("A rocket nozzle turns hot gas into directed momentum.")] },
      {
        id: "shape",
        title: "Nozzle shape",
        blocks: [
          p("The converging section accelerates the flow to the speed of sound at the throat."),
          { t: "think", id: "t1", q: [p("Why does the diverging section speed the gas up?")], a: [p("Because supersonic flow accelerates as the area grows.")] },
          { t: "example", title: [{ t: "text", v: "Sizing a throat" }], c: [p("Find the throat area.")], solution: [p("Divide the mass flow by the choked mass flux.")] },
          { t: "callout", kind: "recap", c: [p("Overexpanded nozzles separate the flow.")] },
          { t: "figure", svg: "<svg/>", alt: "bell contour", caption: [{ t: "text", v: "A bell nozzle in section." }] },
          { t: "math", v: "\\dot m = \\rho v A \\quad \\text{mass flow}" },
          { t: "widget", name: "nozzle-lab", props: {} },
        ] as Block[],
      },
    ],
  },
  { id: "impulse", sections: [{ id: "isp", title: "Specific impulse", blocks: [p("Specific impulse measures how well an engine uses its propellant, in seconds.")] }] },
];
const glossary: GlossaryEntry[] = [
  { id: "throat", term: "throat", kind: "term", aka: ["nozzle throat"], short: [p("The narrowest part of a nozzle.")], long: [p("Flow is choked at the throat.")], part: "p", usedIn: [] },
];

describe("search records", () => {
  const records = textRecords({ lessons, glossary });

  test("one record per section and per glossary entry, addressed as the app routes them", () => {
    expect(records.map((r) => r.url)).toEqual(["/lesson/nozzles?s=intro", "/lesson/nozzles?s=shape", "/lesson/impulse?s=isp", "/glossary/throat"]);
    expect(records[0]!.meta.title).toBe("Introduction");
    expect(records[1]!.meta.title).toBe("Nozzle shape");
    expect(records[3]!.meta.title).toBe("throat");
  });

  test("think answers, worked solutions, callouts and captions are text; TeX and widgets are not", () => {
    const text = records[1]!.content;
    for (const s of ["supersonic flow accelerates", "choked mass flux", "Sizing a throat", "Overexpanded", "bell nozzle in section", "bell contour", "mass flow"]) {
      expect(text).toContain(s);
    }
    expect(text).not.toContain("\\dot");
    expect(text).toContain("ρ v A");
    expect(text).not.toContain("nozzle-lab");
    expect(records[3]!.content).toContain("choked at the throat");
  });

  test("blocksPlain reads lists and tables", () => {
    const lines = blocksPlain([
      { t: "list", ordered: false, items: [[p("one")], [p("two")]] },
      { t: "table", align: [null], head: [[{ t: "text", v: "Engine" }]], rows: [[[{ t: "text", v: "Merlin" }]]] },
    ]);
    expect(lines).toEqual(["one", "two", "Engine", "Merlin"]);
  });

  test("the vocabulary lists each word once, most frequent first", () => {
    const words = vocabulary(records).split("\n");
    expect(new Set(words).size).toBe(words.length);
    expect(words.indexOf("nozzle")).toBeLessThan(words.indexOf("propellant"));
    expect(words).toContain("supersonic");
    expect(words.every((w) => w.length >= 3)).toBe(true);
  });
});

describe("search index", () => {
  const dir = mkdtempSync(join(tmpdir(), "tminus-search-"));
  afterAll(async () => {
    await closeTextIndex();
    rmSync(dir, { recursive: true, force: true });
  });

  test("is written with the engine, the index and the vocabulary, and searches", async () => {
    const records = textRecords({ lessons, glossary });
    const first = await writeTextIndex(records, dir);
    expect(first.skipped).toBe(false);
    for (const f of ["pagefind.js", "pagefind-entry.json", "wasm.en.pagefind", "vocab.txt"]) expect(existsSync(join(dir, f))).toBe(true);
    expect(readdirSync(join(dir, "fragment")).length).toBe(records.length);
    // The unused UIs are not shipped.
    expect(existsSync(join(dir, "pagefind-ui.js"))).toBe(false);

    const again = await writeTextIndex(records, dir);
    expect(again.skipped).toBe(true);

    const pf = await import(pathToFileURL(join(dir, "pagefind.js")).href);
    await pf.options({ bundlePath: pathToFileURL(dir + "/").href });
    const urls = async (q: string) => {
      const r = await pf.search(q);
      return (await Promise.all(r.results.map((x: { data: () => Promise<{ url: string }> }) => x.data()))).map((d) => d.url);
    };
    expect(await urls("supersonic")).toEqual(["/lesson/nozzles?s=shape"]); // inside a think answer
    expect(await urls("propel")).toEqual(["/lesson/impulse?s=isp"]); // prefix, as typed
    expect(await urls("accelerating")).toContain("/lesson/nozzles?s=shape"); // stemmed
    expect(await urls('"specific impulse"')).toEqual(["/lesson/impulse?s=isp"]);
    expect(await urls('"impulse specific"')).toEqual([]);
    expect(await urls("choked")).toContain("/glossary/throat");
    const d = await (await pf.search("supersonic")).results[0].data();
    expect(d.excerpt).toContain("<mark>supersonic</mark>");

    // An older index's files are removed when the records change.
    const fewer = await writeTextIndex(records.slice(0, 2), dir);
    expect(fewer.skipped).toBe(false);
    expect(readdirSync(join(dir, "fragment")).length).toBe(2);
    expect(readFileSync(join(dir, "vocab.txt"), "utf8")).not.toContain("propellant");
  }, 30_000);
});

describe("typo layer", () => {
  const vocab = new Vocabulary(["the", "nozzle", "nozzles", "impulse", "specific", "propellant", "thrust", "throat", "throttle", "orbit", "orbital"]);

  test("edit distance counts insertions, deletions, substitutions and swaps", () => {
    expect(editDistance("impulse", "impulse")).toBe(0);
    expect(editDistance("impluse", "impulse")).toBe(1); // swap
    expect(editDistance("nozle", "nozzle")).toBe(1);
    expect(editDistance("propelant", "propellant")).toBe(1);
    expect(editDistance("kitten", "sitting")).toBe(3);
    expect(editDistance("abc", "xyzuvw", 2)).toBe(3); // gives up early
  });

  test("known words, inflections and the word being typed are left alone", () => {
    expect(vocab.knows("nozzle")).toBe(true);
    expect(vocab.knows("thrusting")).toBe(true);
    expect(vocab.knows("prop", true)).toBe(true);
    expect(vocab.knows("prop", false)).toBe(false);
    expect(correctQuery("specific impulse", vocab)).toBeNull();
    expect(correctQuery("specific imp", vocab)).toBeNull();
  });

  test("unknown words become the nearest word of the text", () => {
    expect(vocab.nearest("impluse")[0]).toBe("impulse");
    expect(vocab.nearest("throtle")[0]).toBe("throttle");
    expect(correctQuery("specfic impluse", vocab)).toEqual({ query: "specific impulse", changes: [["specfic", "specific"], ["impluse", "impulse"]], unknown: [] });
    expect(correctQuery("Propelant", vocab)?.query).toBe("propellant");
  });

  test("short words, numbers and quoted phrases are not corrected", () => {
    expect(correctQuery("teh", vocab)).toBeNull();
    expect(correctQuery("300s", vocab)).toBeNull();
    expect(correctQuery('"specfic impluse"', vocab)).toBeNull();
    expect(correctQuery('"specific" impluse', vocab)?.query).toBe('"specific" impulse');
  });

  test("a word with no near neighbour is reported as unknown", () => {
    expect(correctQuery("xyzzyq", vocab)).toEqual({ query: "xyzzyq", changes: [], unknown: ["xyzzyq"] });
    expect(correctQuery("nozzle xyzzyq", vocab)?.unknown).toEqual(["xyzzyq"]);
  });

  test("hyphenated words are checked piece by piece", () => {
    expect(correctQuery("delta-v", new Vocabulary(["delta"]))).toBeNull();
    expect(correctQuery("throtle-thrust", vocab)?.query).toBe("throttle-thrust");
  });
});
