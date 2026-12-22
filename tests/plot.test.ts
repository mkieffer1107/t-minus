import { describe, expect, test } from "bun:test";
import { readAt, type Series } from "../src/widgets/lib/Plot";

const values = (series: Series[], x: number, domain: [number, number], logX = false, logY = false) =>
  readAt(series, x, domain, logX, logY).map((r) => r && r.p.map((v) => Number(v.toPrecision(6))));

describe("the box under the pointer reads what is drawn", () => {
  test("a straight line given by its two ends is read between them", () => {
    expect(values([{ points: [[60, 155], [200, 15]] }], 130, [60, 200])).toEqual([[130, 85]]);
  });

  test("on a log axis a line is straight as drawn, not in the numbers", () => {
    expect(values([{ points: [[0, 1], [2, 100]] }], 1, [0, 2], false, true)).toEqual([[1, 10]]);
    expect(values([{ points: [[1, 0], [100, 2]] }], 10, [1, 100], true, false)).toEqual([[10, 1]]);
  });

  test("a staircase is read on its step", () => {
    const steps: Series = { points: [[0, 1], [1, 1], [1, 3], [2, 3]] };
    expect(values([steps], 0.9, [0, 2])).toEqual([[0.9, 1]]);
    expect(values([steps], 1.1, [0, 2])).toEqual([[1.1, 3]]);
  });

  test("nothing is read off a gap's far side, nor off a curve that has ended", () => {
    const points: [number, number][] = [[0, 0], [1, 1], [1.5, NaN], [2, 5], [3, 5]];
    // In the gap the nearest point stands for the curve; it is not joined across.
    expect(values([{ points }], 1.2, [0, 10])).toEqual([[1, 1]]);
    expect(values([{ points }], 4, [0, 10])).toEqual([null]);
    expect(values([{ points }], 3.05, [0, 10])).toEqual([[3, 5]]);
  });

  test("dots are read at the nearest one, and a line that joins them with them, once", () => {
    const points: [number, number][] = [[0, 9], [1, 3], [2, 1]];
    expect(values([{ points, scatter: true }], 1.2, [0, 2])).toEqual([[1, 3]]);
    expect(values([{ points }, { points, scatter: true }], 1.2, [0, 2])).toEqual([[1, 3], null]);
  });

  test("where a curve turns back, the piece with the nearest end is read", () => {
    const hook: Series = { points: [[0, 0], [1, 1], [2, 2], [1.4, 3], [0.8, 4]] };
    expect(values([hook], 1.05, [0, 2])).toEqual([[1.05, 1.05]]);
  });
});
