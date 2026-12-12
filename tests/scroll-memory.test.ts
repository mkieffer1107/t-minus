import { describe, expect, test } from "bun:test";
import { pickCandidate, pickTopmost, readSaved, restoreDone, snippet, writeSaved } from "../src/app/scrollMemory";
import { circleRadius } from "../src/app/ui/themeSwitch";

describe("history-entry record", () => {
  test("reads only a valid record", () => {
    expect(readSaved(null)).toBeNull();
    expect(readSaved({ other: 1 })).toBeNull();
    expect(readSaved({ tminus: { v: 2, y: 10 } })).toBeNull();
    expect(readSaved({ tminus: { v: 1, y: Number.NaN } })).toBeNull();
    expect(readSaved({ tminus: { v: 1, y: -5 } })).toEqual({ v: 1, y: 0, anchor: undefined, page: undefined });
    const a = { scope: "s-x", sel: ".term", n: 2, text: "thrust", top: 300, clicked: true };
    expect(readSaved({ tminus: { v: 1, y: 900, anchor: a, page: { shown: 3 } } })).toEqual({ v: 1, y: 900, anchor: a, page: { shown: 3 } });
    expect(readSaved({ tminus: { v: 1, y: 5, anchor: { sel: 1 } } })?.anchor).toBeUndefined();
  });

  test("writes merge with what is there and keep foreign keys", () => {
    const s1 = writeSaved({ foreign: true }, { y: 120 });
    expect(s1.foreign).toBe(true);
    const s2 = writeSaved(s1, { page: { shown: 2 } });
    expect(readSaved(s2)).toMatchObject({ y: 120, page: { shown: 2 } });
    const a = { scope: "", sel: "p", n: 0, text: "", top: 0 };
    const s3 = writeSaved(writeSaved(s2, { anchor: a }), { y: 5, anchor: undefined });
    expect(readSaved(s3)).toMatchObject({ y: 5, page: { shown: 2 } });
    expect(readSaved(s3)?.anchor).toBeUndefined();
  });
});

describe("finding the anchor again", () => {
  test("same index and text", () => expect(pickCandidate(["a", "b", "c"], 1, "b")).toBe(1));
  test("content moved: nearest matching text wins", () => {
    expect(pickCandidate(["x", "b", "a", "b"], 2, "b")).toBe(1);
    expect(pickCandidate(["x", "y", "b", "z", "z", "b"], 4, "b")).toBe(5);
  });
  test("text changed: fall back to the index, or nothing", () => {
    expect(pickCandidate(["a", "q", "c"], 1, "b")).toBe(1);
    expect(pickCandidate(["a"], 3, "b")).toBe(-1);
    expect(pickCandidate([], 0, "b")).toBe(-1);
  });
  test("snippet normalises whitespace and is short", () => {
    expect(snippet("  Newton's\n second   law ")).toBe("Newton's second law");
    expect(snippet("x".repeat(100)).length).toBe(48);
    expect(snippet(null)).toBe("");
  });
  test("topmost block below the reading top", () => {
    const boxes = [{ top: -400, bottom: -100 }, { top: -100, bottom: 30 }, { top: 40, bottom: 80 }];
    expect(pickTopmost(boxes, 0)).toBe(1);
    expect(pickTopmost(boxes, 48)).toBe(2);
    expect(pickTopmost([{ top: 10, bottom: 10 }], 0)).toBe(-1);
  });
});

describe("when a restore is finished", () => {
  test("found: waits to be aligned and for the page to stay still", () => {
    expect(restoreDone({ elapsed: 200, quiet: 600, found: true, aligned: true })).toBe(false);
    expect(restoreDone({ elapsed: 900, quiet: 300, found: true, aligned: true })).toBe(false);
    expect(restoreDone({ elapsed: 900, quiet: 600, found: true, aligned: false })).toBe(false);
    expect(restoreDone({ elapsed: 900, quiet: 600, found: true, aligned: true })).toBe(true);
  });
  test("not found: gives the page longer, then settles for the offset", () => {
    expect(restoreDone({ elapsed: 1000, quiet: 1000, found: false, aligned: false })).toBe(false);
    expect(restoreDone({ elapsed: 2000, quiet: 1600, found: false, aligned: false })).toBe(true);
  });
  test("always gives up eventually", () => expect(restoreDone({ elapsed: 8001, quiet: 0, found: true, aligned: false })).toBe(true));
});

describe("theme circle", () => {
  test("reaches the farthest corner", () => {
    expect(circleRadius(0, 0, 300, 400)).toBe(500);
    expect(circleRadius(300, 400, 300, 400)).toBe(500);
    expect(circleRadius(100, 100, 300, 400)).toBeCloseTo(Math.hypot(200, 300));
  });
});
