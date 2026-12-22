/** Long formulas on several lines for a narrow screen (src/app/content/formula.ts). */
import { describe, expect, test } from "bun:test";
import katex from "katex";
import { settings } from "../src/app/content/formula";

/** The rows of a setting, without its layout. */
const rows = (tex: string) =>
  tex.replace(/^\\begin\{aligned\}|\\end\{aligned\}$/g, "").split(/ \\\\\[[\d.]+em\] /).map((r) => r.replace(/\s+/g, " ").trim());

describe("a formula set on several lines", () => {
  test("a chain breaks at its relations, which stand under one another", () => {
    const ways = settings(String.raw`\varepsilon = \frac{h^2}{2r^2} - \frac{\mu}{r} = -\frac{\mu}{2a}`);
    expect(rows(ways[0]!)).toEqual([String.raw`\varepsilon &= \frac{h^2}{2r^2} - \frac{\mu}{r}`, String.raw`&= -\frac{\mu}{2a}`]);
    // Failing that, with the left side on a line of its own.
    expect(rows(ways[1]!)).toEqual([String.raw`&\varepsilon`, String.raw`&\quad = \frac{h^2}{2r^2} - \frac{\mu}{r}`, String.raw`&\quad = -\frac{\mu}{2a}`]);
  });

  test("two statements side by side get a line each before either is broken", () => {
    const ways = settings(String.raw`v_E = 7.669\sin 45° = 5.42\,\text{km/s}, \qquad v_N = 7.669\cos 45° = 5.42\,\text{km/s}`);
    expect(rows(ways[0]!)).toHaveLength(2);
    expect(rows(ways[1]!)).toHaveLength(4);
  });

  test("an arrow or a short word opens the line of what follows it", () => {
    expect(rows(settings(String.raw`f(E) = 0 \quad\Longrightarrow\quad E = M`)[0]!)).toEqual(["f(E) &= 0", String.raw`\Longrightarrow\quad E &= M`]);
    expect(rows(settings(String.raw`f(E) = 0 \;\Rightarrow\; E = M`)[0]!)).toEqual(["f(E) &= 0", String.raw`\Rightarrow\quad E &= M`]);
    expect(rows(settings(String.raw`x = 1 \quad\text{and}\quad y = 2`)[0]!)).toEqual(["x &= 1", String.raw`\text{and}\quad y &= 2`]);
  });

  test("a condition stays, on a line of its own", () => {
    expect(rows(settings(String.raw`f(x) = 0 \qquad \text{for } x > 0`)[0]!)[0]).toBe("f(x) &= 0");
  });

  test("a sum that is still too long is cut near its middle, never at the sign of a number", () => {
    const taylor = String.raw`f(x) = f(a) + f'(a)\,(x-a) + \frac{f''(a)}{2!}\,(x-a)^2 + \frac{f'''(a)}{3!}\,(x-a)^3 + \dots`;
    const last = rows(settings(taylor).at(-1)!);
    expect(last).toHaveLength(3);
    expect(last[0]).toBe("&f(x)");
    expect(last[1]).toStartWith(String.raw`&\quad = f(a) + f'(a)\,(x-a)`);
    expect(last[2]).toMatch(/^&\\qquad \+ \\frac/);
    expect(rows(settings(String.raw`x = -5 \times -3`).at(-1)!)).toEqual(["&x", String.raw`&\quad = -5 \times -3`]);
    expect(rows(settings("S = HP^-H + R").at(-1)!)).toEqual(["&S", String.raw`&\quad = HP^-H`, String.raw`&\qquad + R`]);
  });

  test("nothing inside brackets, braces or an environment is cut", () => {
    for (const tex of [String.raw`P(x = 3)`, String.raw`\sum_{k=1}^{n} k`, String.raw`\left[ a = b \right]`, String.raw`\begin{cases} a & x > 0 \\ b & x \le 0 \end{cases}`, "[0, 1) t"])
      expect(settings(tex)).toEqual([]);
    expect(rows(settings(String.raw`y = \left(\sum_{k=1}^{n} k\right) = 3`)[0]!)).toEqual([String.raw`y &= \left(\sum_{k=1}^{n} k\right)`, "&= 3"]);
  });

  test("what is already on several lines, or has unmatched brackets, is left alone", () => {
    expect(settings(String.raw`a = b \\ c = d`)).toEqual([]);
    expect(settings(String.raw`\begin{aligned} a &= b \\ &= c \end{aligned}`)).toEqual([]);
    expect(settings("f(x = b = c")).toEqual([]);
    expect(settings("x) = b = (c")).toEqual([]);
  });

  test("signs made of two stay in one piece", () => {
    expect(rows(settings(String.raw`a \not= b = c`)[0]!)).toEqual([String.raw`a &\not= b`, "&= c"]);
    expect(rows(settings("K := A = B")[0]!)).toEqual(["K &:= A", "&= B"]);
  });

  test("every setting typesets, and none loses a symbol", () => {
    const bare = (s: string) => s.replace(/\\begin\{aligned\}|\\end\{aligned\}|\\\\\[[\d.]+em\]|\\q?quad|&|\\[,;:! ]|\s/g, "");
    for (const tex of [
      String.raw`h \approx 0.023\,\frac{k}{D}\left(\frac{G\,D}{\mu}\right)^{0.8}\text{Pr}^{0.4} = 0.023\,k\,\text{Pr}^{0.4}\,\mu^{-0.8}\;G^{0.8}\,D^{0.8-1}`,
      String.raw`a_1 b_1\,i^2 + a_2 b_2\,j^2 = -(a_1 b_1 + a_2 b_2) = -\mathbf a\cdot\mathbf b`,
      String.raw`\Delta v = 0 \;\Rightarrow\; r = R, \qquad 0 < e < 1`,
      String.raw`\text{CH}_4 + 2\,\text{O}_2 \rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}, \qquad \Delta H < 0`,
    ])
      for (const way of settings(tex)) {
        expect(() => katex.renderToString(way, { displayMode: true, throwOnError: true, strict: false })).not.toThrow();
        expect(bare(way)).toBe(bare(tex));
      }
  });
});
