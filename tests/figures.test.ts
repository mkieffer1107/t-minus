/**
 * Figures in reading order and their numbers (src/core/figures.ts), and the figure index the
 * Figures page is built from (src/build/figure-index.ts).
 */
import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";
import { buildFigureIndex, flattenLinks } from "../src/build/figure-index";
import { buildContent } from "../src/build/pipeline";
import { lessonFigures, svgAspect, widgetLabel, widgetTitle } from "../src/core/figures";
import type { Block } from "../src/core/types";

const svg = (w: number, h: number) => `<svg viewBox="0 0 ${w} ${h}"><path class="ink" d="M0 0"/></svg>`;
const fig = (name: string): Block => ({ t: "figure", name, svg: svg(680, 340), caption: [{ t: "text", v: `The ${name}.` }] });
const widget = (name: string, label?: string): Block => ({ t: "widget", name, props: {}, ...(label ? { label } : {}) });

const sections: { id: string; title: string; blocks: Block[] }[] = [
  { id: "intro", title: "", blocks: [{ t: "p", c: [{ t: "text", v: "Hello." }] }, fig("a")] },
  {
    id: "two",
    title: "Two",
    blocks: [
      widget("plot"),
      widget("bench", "Lab"),
      { t: "think", id: "think-1", q: [{ t: "p", c: [] }], a: [fig("b")] },
      { t: "example", c: [fig("a")], solution: [widget("plot")] },
    ],
  },
];

describe("figures of a lesson", () => {
  const uses = lessonFigures(sections);

  test("are listed in reading order, inside thinks and examples too", () => {
    expect(uses.map((u) => (u.block.t === "figure" ? u.block.name : u.block.name))).toEqual(["a", "plot", "bench", "b", "a", "plot"]);
    expect(uses.map((u) => u.ord)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(uses.map((u) => u.section)).toEqual(["intro", "two", "two", "two", "two", "two"]);
  });

  test("a figure with its own label takes no number, and the numbers after it do not skip", () => {
    expect(uses.map((u) => u.n)).toEqual([1, 2, null, 3, 4, 5]);
  });

  test("count repeats of a name within a section, to find the right one on the page", () => {
    expect(uses.map((u) => u.occurrence)).toEqual([0, 0, 0, 0, 0, 1]);
  });
});

describe("reading a widget's source", () => {
  test("its own label is a kicker other than Interactive", () => {
    expect(widgetLabel(`<Figure kicker="Lab" title="Tune it">`)).toBe("Lab");
    expect(widgetLabel(`<Figure kicker="Interactive" title="x">`)).toBeUndefined();
    expect(widgetLabel(`<Figure title="x">`)).toBeUndefined();
  });
  test("its title, where it is written plainly", () => {
    expect(widgetTitle(`return <Figure\n  title="The rocket equation"\n caption={…}>`)).toBe("The rocket equation");
    expect(widgetTitle(`<Figure title={<>Thrust and <M>{"I_{sp}"}</M></>}>`)).toBe("Thrust and I_{sp}");
    expect(widgetTitle(`<Figure title={title}>`)).toBeUndefined();
  });
});

test("a drawing's shape comes from its viewBox", () => {
  expect(svgAspect(svg(680, 340))).toBe(2);
  expect(svgAspect(`<svg width="10" height="10">`)).toBeUndefined();
});

test("links in a caption become plain text", () => {
  expect(flattenLinks([{ t: "text", v: "See " }, { t: "lesson", id: "x", c: [{ t: "em", c: [{ t: "text", v: "staging" }] }] }])).toEqual([
    { t: "text", v: "See " },
    { t: "em", c: [{ t: "text", v: "staging" }] },
  ]);
});

describe("the figure index", () => {
  const { index, drawings } = buildFigureIndex(
    [{ id: "l1", partId: "p1", title: "L1", sections }, { id: "l2", partId: "p2", title: "L2", sections: [{ id: "s", title: "S", blocks: [widget("plot")] }] }],
    new Map([["plot", { title: "A plot" }]]),
    "v1",
  );

  test("lists every figure with its lesson, section, place and number", () => {
    expect(index.figures).toHaveLength(7);
    expect(index.figures[0]).toMatchObject({ lesson: "l1", section: "intro", ord: 1, n: 1, kind: "drawing", key: "a", ar: 2 });
    expect(index.figures[2]).toMatchObject({ kind: "interactive", name: "bench", n: null, label: "Lab" });
    expect(index.figures[1]).toMatchObject({ kind: "interactive", name: "plot", title: "A plot", n: 2 });
  });

  test("keeps drawings out of the index, one copy each in their part's file", () => {
    expect(JSON.stringify(index)).not.toContain("<svg");
    expect(Object.keys(drawings.get("p1")!.svg)).toEqual(["a", "b"]);
    expect(drawings.has("p2")).toBe(false); // a part with no drawings has no file
  });
});

test("the book's index agrees with the lessons and stays small", () => {
  const r = buildContent(resolve(import.meta.dir, ".."));
  const idx = r.figures!.index;
  const drawings = idx.figures.filter((f) => f.kind === "drawing");
  expect(drawings.length).toBeGreaterThan(250);
  expect(drawings.every((f) => f.key && f.ar && r.figures!.drawings.get(r.course!.lessons[f.lesson]!.part)!.svg[f.key])).toBe(true);
  expect(JSON.stringify(idx).length).toBeLessThan(300_000);
  // Every lab bench and simulator in the lessons carries its label, so it takes no number.
  const labs = idx.figures.filter((f) => f.name === "circuit-lab" || f.name === "pid-lab");
  expect(labs.length).toBeGreaterThan(0);
  expect(labs.every((f) => f.label && f.n === null)).toBe(true);
}, 60_000);
