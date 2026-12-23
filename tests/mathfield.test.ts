/** The equation field: what typing does, and that what it writes means what was typed. */
import { describe, expect, test } from "bun:test";
import { buildContent } from "../src/build/pipeline";
import { check, instantiate } from "../src/core/problem";
import { EMPTY, fromText, move, serialize, typeChar, typeFunction, typeSymbol, type Field } from "../src/core/mathfield";
import { evaluate, parse, type Node } from "../src/core/expr";

const type = (s: string, names: string[] = [], f: Field = EMPTY) => [...s].reduce((g, c) => typeChar(g, c, names), f);
const text = (s: string, names: string[] = []) => serialize(type(s, names).row).text;
const val = (s: string, scope: Record<string, number>) => evaluate(parse(s, { implicit: true }), scope);
/** The keys someone used to typing formulas on one line would press. */
const keysOf = (n: Node): string => {
  if (n.k === "num") return n.raw;
  if (n.k === "var") return n.name;
  if (n.k === "un") return `(${n.op}${keysOf(n.a)})`;
  if (n.k === "call") return `${n.fn}(${n.args.map(keysOf).join(",")})`;
  if (n.k !== "bin") throw new Error(n.k);
  if (n.op === "/") return `(${keysOf(n.a)})/(${keysOf(n.b)})`;
  if (n.op === "^") return `(${keysOf(n.a)})^(${keysOf(n.b)})`;
  return `(${keysOf(n.a)}${n.op}${keysOf(n.b)})`;
};
const ROCKET = ["ve", "m0", "mf", "dv", "dme", "m"];

describe("typing", () => {
  test("a caret makes an exponent and a slash a fraction, as on paper", () => {
    expect(text("m0e^-dv/ve", ROCKET)).toBe("m0*e^(-((dv)/(ve)))");
    expect(text("ve*ln m0/mf", ROCKET)).toBe("ve*ln(((m0)/(mf)))");
    expect(text("x^2 +1", ["x"])).toBe("x^(2)+1");
  });
  test("brackets typed out of habit close what they opened", () => {
    expect(val(text("m0*exp(-dv/ve)*m", ROCKET), { m0: 7, dv: 3, ve: 2, m: 5 })).toBeCloseTo(35 * Math.exp(-1.5), 9);
    expect(val(text("m/(m0*mf)*dv", ROCKET), { m: 3, m0: 2, mf: 5, dv: 4 })).toBeCloseTo(1.2, 9);
    expect(val(text("ve*ln(m0/mf)-m*3", ROCKET), { ve: 2, m0: 6, mf: 2, m: 1 })).toBeCloseTo(2 * Math.log(3) - 3, 9);
    expect(val(text("(m0+mf)/(m-1)", ROCKET), { m0: 2, mf: 4, m: 4 })).toBeCloseTo(2, 9);
  });
  test("the longest symbol wins, underscores are optional, and neighbors multiply", () => {
    expect(text("vedme", ROCKET)).toBe("ve*dme");
    expect(text("v_em_0", ROCKET)).toBe("ve*m0");
    expect(text("2m3", ROCKET)).toBe("2*m*3");
    expect(text("acosx", ["a", "x"])).toBe("a*cos(x)");
    expect(text("acosx", ["x"])).toBe("acos(x)");
    expect(text("sinhx", ["x"])).toBe("sinh(x)");
    expect(text("2pi")).toBe("2*pi");
  });
  test("numbers stay numbers", () => {
    for (const s of ["4713", "3.2e6", "3.2e-6", "-0.5", "1,200"]) expect(text(s)).toBe(s);
  });
  test("an unfilled box is noticed", () => {
    expect(serialize(type("3/").row).gap).toBe(true);
    expect(serialize(typeFunction(EMPTY, "sqrt").row).gap).toBe(true);
    expect(serialize(type("^2").row).gap).toBe(true);
    expect(serialize(type("3/4").row).gap).toBe(false);
  });
});

describe("moving and deleting", () => {
  test("left from the end and right from the start visit the same number of places", () => {
    const f = type("ve*ln(m0/mf)+e^(m/2)", ROCKET);
    const walk = (g: Field, m: "left" | "right") => {
      const seen: string[] = [];
      for (let i = 0; i < 100; i++) {
        seen.push(JSON.stringify([g.path, g.at]));
        const h = move(g, m);
        if (JSON.stringify([h.path, h.at]) === seen[seen.length - 1]) return seen;
        g = h;
      }
      throw new Error("the cursor goes round in circles");
    };
    expect(walk(move(f, "end"), "left").reverse()).toEqual(walk(move(f, "home"), "right"));
  });
  test("backspace empties any formula, and every state on the way can be drawn and read", () => {
    let f = type("(m0+sqrt(m))/(ve^2 *3)-ln(dv)", ROCKET);
    let n = 0;
    for (; f.row.length && n < 80; n++) {
      f = move(move(f, "end"), "backspace");
      for (let i = 0; i < 9 && f.path.length; i++) f = move(f, "backspace");
      serialize(f.row);
    }
    expect(f.row).toEqual([]);
    expect(n).toBeLessThan(80);
  });
  test("taking a fraction away keeps what was in it; up and down cross its bar", () => {
    const f = type("m0/mf", ROCKET);
    expect(serialize(move(move(f, "up"), "down").row).text).toBe("((m0)/(mf))");
    const atStart = move(f, "left");
    expect(serialize(move(atStart, "backspace").row).text).toBe("m0*mf");
  });
  test("random keys never break it", () => {
    const keys = [..."m0vedf23.+-*/^() ="];
    const moves = ["left", "right", "up", "down", "home", "end", "backspace", "delete"] as const;
    let seed = 7;
    const rnd = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
    for (let run = 0; run < 400; run++) {
      let f = EMPTY;
      for (let i = 0; i < 40; i++) {
        const r = rnd(10);
        f = r < 6 ? typeChar(f, keys[rnd(keys.length)]!, ROCKET) : r < 9 ? move(f, moves[rnd(moves.length)]!) : typeSymbol(f, "ve");
        expect(f.at).toBeGreaterThanOrEqual(0);
        serialize(f.row);
      }
    }
  });
});

describe("every formula answer in the course", () => {
  const { lessons } = buildContent(process.cwd());
  const all = lessons.flatMap((l) => l.problems.flatMap((p) => {
    const i = instantiate(p, l.id, 1);
    return (i.steps ?? [i]).filter((x) => x.type === "expression").map((x) => ({ at: `${l.id}/${x.id}`, x }));
  }));
  test("can be pasted into the field, and typed", () => {
    expect(all.length).toBeGreaterThan(100);
    const bad: string[] = [];
    for (const { at, x } of all) {
      const names = Object.keys(x.exprVars!);
      const f = fromText(x.expr!);
      if (!f || !check(serialize(f.row).text, x).ok) bad.push(`${at} pasted: ${f && serialize(f.row).text}`);
      const typed = serialize([...keysOf(parse(x.expr!))].reduce((g, c) => typeChar(g, c, names), EMPTY).row).text;
      if (!check(typed, x).ok) bad.push(`${at} typed: ${x.expr} → ${typed}`);
      for (const n of names) {
        const s = type(n, names).row;
        if (s.length !== 1 || s[0]!.k !== "sym" || s[0]!.v !== n) bad.push(`${at}: typing ${n} gives ${JSON.stringify(s)}`);
      }
    }
    expect(bad).toEqual([]);
  });
});

describe("problems in steps and derivations in the text", () => {
  const { lessons, diag } = buildContent(process.cwd(), new Set(["rocket-equation"]));
  const rocket = lessons[0]!;
  test("the parts share one set of numbers, and foreseen mistakes get a word of their own", () => {
    expect(diag.items.filter((d) => d.file === rocket.file)).toEqual([]);
    const p = rocket.problems.find((x) => x.id === "climb-against-gravity")!;
    for (let seed = 1; seed < 200; seed++) {
      const i = instantiate(p, rocket.id, seed);
      const s = i.scope as Record<string, number>;
      const tb = (1000 * (s.m0! - s.mf!)) / s.mdot!;
      expect(i.steps!.map((x) => x.type)).toEqual(["expression", "expression", "numeric", "numeric"]);
      expect(JSON.stringify(i)).not.toContain("{{");
      expect(check(String(s.ve! * Math.log(s.m0! / s.mf!) - 9.81 * tb), i.steps![2]!).ok).toBe(true);
      expect(check(String((9.81 * tb) / 3), i.steps![3]!).ok).toBe(true);
      expect(i.steps![2]!.value!).toBeGreaterThan(1000);
    }
    const first = instantiate(p, rocket.id, 1).steps![0]!;
    expect(check("ve*mdot/m + g", first).feedback).toMatch(/pull/);
    expect(check("(ve*mdot - m*g)/m", first).ok).toBe(true);
    expect(first.answerTex).toBe("\\frac{v_e\\,\\dot m}{m} - g");
  });
  test("the lesson asks for the four results of the derivation", () => {
    const asks = JSON.stringify(rocket.sections).match(/"ask":\{"answer":"[^"]+"/g)!;
    expect(asks.map((a) => a.slice(17, -1))).toEqual(["ve * dme / m", "ve * ln(m0 / mf)", "m0 * exp(-dv / ve)", "1 - exp(-dv / ve)"]);
  });
});
