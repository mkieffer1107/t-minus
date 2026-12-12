/**
 * The formula a glossary entry shows on hover: an explicit `formula:`, the display
 * equation `long` opens with (when `short` has no math), or none.
 */
import { describe, expect, test } from "bun:test";
import { Diagnostics } from "../src/build/diagnostics";
import { fragmentBlocks, newContext } from "../src/build/markdown";
import { glossaryFormula } from "../src/build/pipeline";

const ctx = newContext({ file: "test.yaml", diag: new Diagnostics("."), mode: "fragment" });
const md = (s: string) => fragmentBlocks(s, ctx, 1);

describe("glossary formula", () => {
  const plainShort = md("The thrust an engine makes.");
  const longWithEq = md("$$F = \\dot m\\,v_e$$\n\nWhere $\\dot m$ is the mass flow.");

  test("an explicit formula is used as written, with $$ delimiters stripped", () => {
    expect(glossaryFormula("F = ma", plainShort, longWithEq)).toEqual({ formula: "F = ma", source: "explicit" });
    expect(glossaryFormula("$$F = ma$$", plainShort, undefined)).toEqual({ formula: "F = ma", source: "explicit" });
  });

  test("without one, the display equation that opens `long` is used", () => {
    expect(glossaryFormula(undefined, plainShort, longWithEq)).toEqual({ formula: "F = \\dot m\\,v_e", source: "fallback" });
  });

  test("the fallback needs `long` to start with the equation", () => {
    const later = md("For a rocket,\n\n$$F = \\dot m\\,v_e$$");
    expect(glossaryFormula(undefined, plainShort, later)).toEqual({ source: "missing" });
    expect(glossaryFormula(undefined, plainShort, undefined)).toEqual({ source: "missing" });
  });

  test("math already in `short` means no fallback", () => {
    const mathShort = md("Thrust, $F = \\dot m v_e$.");
    expect(glossaryFormula(undefined, mathShort, longWithEq)).toEqual({ source: "short" });
  });

  test("`formula: none` shows nothing and is not reported as missing", () => {
    expect(glossaryFormula("none", plainShort, longWithEq)).toEqual({ source: "none" });
  });
});
