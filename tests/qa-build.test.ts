/**
 * Regressions for the content pipeline, the progress server and the report CLI: each test is a bug
 * that was found and fixed. Content builds run on small courses written to a temporary folder; the
 * server runs as its own process, on a free port, with a temporary database.
 */
import { Database } from "bun:sqlite";
import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { americanize } from "../scripts/spelling";
import { eventProblem } from "../server/events";
import { sanitizeSvg, svgBadPaths, svgDangers } from "../src/build/markdown";
import { buildContent, type BuildResult } from "../src/build/pipeline";

const repo = resolve(import.meta.dirname, "..");
const scratch = mkdtempSync(join(tmpdir(), "tminus-qa-build-"));
afterAll(() => rmSync(scratch, { recursive: true, force: true }));

let courses = 0;
/** Build a one-part course from the given files (paths under the course root). */
function build(files: Record<string, string>): BuildResult {
  const root = join(scratch, `course-${++courses}`);
  const all: Record<string, string> = { "content/course.yaml": "id: t\ntitle: T\nparts:\n  - {id: p, dir: p, title: P}\n", ...files };
  for (const [rel, text] of Object.entries(all)) {
    mkdirSync(dirname(join(root, rel)), { recursive: true });
    writeFileSync(join(root, rel), text);
  }
  return buildContent(root);
}

const lesson = (id: string, front: string, body = "Intro.") =>
  `---\nid: ${id}\ntitle: ${id}\nsummary: A lesson.\n${front}---\n${body}\n\n## Practice\n\n\`\`\`problem\nid: p1\nprompt: What is {{a}}?\nparams: {a: {int: [1, 5]}}\nanswer: a\nsolution: It is {{a}}.\n\`\`\`\n`;
const errors = (r: BuildResult) => r.diag.errors.map((d) => d.message);
const glossary = (entries: string) => ({ "content/p/glossary.yaml": entries });

describe("content pipeline: frontmatter", () => {
  test("`minutes` that is not a number is an error, not a silent 30", () => {
    const r = build({ "content/p/01-a.md": lesson("a", 'minutes: "45"\n') });
    expect(errors(r).some((m) => m.includes("`minutes` must be a number"))).toBe(true);
  });

  test("`exercises` written as one id instead of a list is an error, not dropped", () => {
    const r = build({ "content/p/01-a.md": lesson("a", ""), "content/p/02-b.md": lesson("b", "exercises: a\n") });
    expect(errors(r).some((m) => m.includes("`exercises` must be a list"))).toBe(true);
  });

  test("a lesson listing itself in `exercises` is an error", () => {
    const r = build({ "content/p/01-a.md": lesson("a", "exercises: [a]\n") });
    expect(errors(r).some((m) => m.includes("cannot list itself"))).toBe(true);
  });
});

describe("content pipeline: a check of one lesson", () => {
  test("reports what the whole check reports about it, without parsing the others", () => {
    const root = join(scratch, "scoped");
    const bad = "A [link](lesson:nowhere), a [[no-such-term]], a [[thrust]] and $\\frac{a$.";
    const files: Record<string, string> = {
      "content/course.yaml": "id: t\ntitle: T\nparts:\n  - {id: p, dir: p, title: P}\n  - {id: q, dir: q, title: Q}\n",
      "content/p/01-a.md": lesson("a", "terms: [thrust]\n", bad),
      "content/p/02-b.md": lesson("b", "prereqs: [a, missing]\nterms: [lost]\n", bad),
      "content/p/glossary.yaml": "- id: thrust\n  term: thrust\n  short: A push, $\\frac{a$.\n",
      "content/q/01-c.md": lesson("c", "prereqs: [b]\n", bad),
    };
    for (const [rel, text] of Object.entries(files)) {
      mkdirSync(dirname(join(root, rel)), { recursive: true });
      writeFileSync(join(root, rel), text);
    }
    const about = (r: BuildResult, name: string) => [...r.diag.errors, ...r.diag.warnings].filter((d) => d.file.includes(name)).map((d) => d.message).sort();
    const whole = buildContent(root);
    for (const id of ["a", "b", "c"]) {
      const quick = buildContent(root, undefined, (_part, l) => l === id);
      expect(about(quick, `-${id}.md`)).toEqual(about(whole, `-${id}.md`));
      expect(about(quick, `-${id}.md`).length).toBeGreaterThan(2);
      expect(quick.lessons.filter((l) => l.sections.length).map((l) => l.id)).toEqual([id]);
    }
    expect(about(buildContent(root, undefined, (part) => part === "p"), "/p/")).toEqual(about(whole, "/p/"));
  });
});

describe("content pipeline: glossary", () => {
  test("a lesson: link inside a glossary entry must point at a lesson", () => {
    const r = build({
      "content/p/01-a.md": lesson("a", ""),
      ...glossary("- id: thrust\n  term: thrust\n  short: A push. See [nozzles](lesson:no-such-lesson) and [the lesson](lesson:a).\n"),
    });
    expect(errors(r)).toEqual(['term "thrust": link to unknown lesson "lesson:no-such-lesson".']);
  });

  test("`see` and `aka` written as one value are errors, not dropped", () => {
    const r = build({
      "content/p/01-a.md": lesson("a", ""),
      ...glossary("- id: thrust\n  term: thrust\n  short: A push.\n- id: mass\n  term: mass\n  short: Stuff.\n  see: thrust\n  aka: heft\n"),
    });
    expect(errors(r).some((m) => m.includes("`see` must be a list"))).toBe(true);
    expect(errors(r).some((m) => m.includes("`aka` must be a list"))).toBe(true);
  });

  test("every entry's references join its `see`, not only the first entry to use a term", () => {
    const r = build({
      "content/p/01-a.md": lesson("a", ""),
      ...glossary(
        "- id: thrust\n  term: thrust\n  short: A push on [[mass]].\n" +
          "- id: impulse\n  term: impulse\n  short: Thrust over time; see [[thrust]] and [[mass]].\n" +
          "- id: mass\n  term: mass\n  short: What [[thrust]] pushes, and [[mass]] itself.\n",
      ),
    });
    expect(errors(r)).toEqual([]);
    const see = Object.fromEntries(r.glossary.map((g) => [g.id, g.see]));
    expect(see.thrust).toEqual(["mass"]);
    expect(see.impulse).toEqual(["thrust", "mass"]);
    expect(see.mass).toEqual(["thrust"]); // and not itself
  });
});

describe("content pipeline: term references", () => {
  const terms = glossary(
    ["eb-n0", "pseudorange", "thrust"].map((id) => `- id: ${id}\n  term: ${id}\n  short: A term.\n`).join(""),
  );

  test("a reference whose shown text holds math or emphasis becomes a term link", () => {
    const r = build({
      "content/p/01-a.md": lesson("a", "", "The figure is [[eb-n0|$E_b/N_0$]], and these are [[pseudorange|*pseudo*ranges]] or [[thrust|$F$]] here."),
      ...terms,
    });
    expect(errors(r)).toEqual([]);
    const p = r.contents.get("a")!.sections[0]!.blocks[0]!;
    expect(p).toEqual({
      t: "p",
      c: [
        { t: "text", v: "The figure is " },
        { t: "term", id: "eb-n0", c: [{ t: "math", v: "E_b/N_0" }] },
        { t: "text", v: ", and these are " },
        { t: "term", id: "pseudorange", c: [{ t: "em", c: [{ t: "text", v: "pseudo" }] }, { t: "text", v: "ranges" }] },
        { t: "text", v: " or " },
        { t: "term", id: "thrust", c: [{ t: "math", v: "F" }] },
        { t: "text", v: " here." },
      ],
    });
    expect(r.glossary.find((g) => g.id === "eb-n0")!.usedIn).toEqual(["a"]);
  });

  test("a malformed reference is an error instead of literal brackets on the page", () => {
    for (const bad of ["[[Thrust]]", "[[ thrust ]]", "[[thrust_x]]", "[[thrust|unclosed"]) {
      const r = build({ "content/p/01-a.md": lesson("a", "", `Here: ${bad} and more.`), ...terms });
      expect(errors(r).some((m) => m.includes("is not a glossary reference"))).toBe(true);
    }
  });
});

describe("content pipeline: figures", () => {
  const svg = (body: string, id = "a") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><title>T</title><g id="${id}">${body}</g></svg>`;

  test("a figure path out of the content folder is an error and nothing is copied", () => {
    writeFileSync(join(scratch, "secret.png"), "x");
    const r = build({ "content/p/01-a.md": lesson("a", "", `Intro.\n\n![up](../../../secret.png)`) });
    expect(errors(r).some((m) => m.includes("is outside the content folder"))).toBe(true);
    expect(r.assets.size).toBe(0);
  });

  test("script in a drawing is an error, and stripped from the output whatever its quoting", () => {
    const evil = svg(
      `<image href="x" onerror=alert(2) /><a href=javascript:alert(3)><text>t</text></a><a xlink:href="&#106;avascript:alert(4)">u</a>` +
        `<foreignObject><img src=x onerror=alert(5)></foreignObject><set attributeName="href" to="javascript:alert(6)"/><script>alert(7)</script>`,
    ).replace("<svg ", "<svg onload=alert(1) ");
    const r = build({ "content/p/figures/x.svg": evil, "content/p/01-a.md": lesson("a", "", "Intro.\n\n![alt](figures/x.svg)") });
    const message = errors(r).find((m) => m.includes("must not run anything"));
    expect(message).toBeDefined();
    for (const what of ["onload", "onerror", "<script>", "<foreignObject>", "script link (href", "script link (xlink:href", "script link (to"]) {
      expect(message).toContain(what);
    }
    const out = (r.contents.get("a")!.sections[0]!.blocks[1] as { svg: string }).svg;
    expect(out).not.toMatch(/onload|onerror|javascript|&#106;|foreignObject|<script|<img/i);
    expect(out).toContain("<text>t</text>");
  });

  test("an ordinary drawing passes the safety check and comes out the same but for its title", () => {
    const plain = svg(`<path class="ink" d="M0 0L10 10" marker-end="url(#a-ah)"/><text class="sym">x &gt; y, one = 1</text><a href="#a">in page</a>`);
    expect(svgDangers(plain)).toEqual([]);
    expect(plain).toContain("<title>T</title>");
    expect(sanitizeSvg(plain)).toBe(plain.replace("<title>T</title>", ""));
  });

  test("a drawing's title is left out, because hovering would show it, and nothing else is", () => {
    const body = `<path class="ink" d="M0 0L10 10"/><text>titled</text>`;
    expect(sanitizeSvg(svg(`<title>The stress is F over A.</title>\n  <desc>More\nof it.</desc>${body}`))).toBe(sanitizeSvg(svg(body)));
  });

  test("path data a browser cannot read is an error that shows the text at fault", () => {
    expect(svgBadPaths(svg(`<path d="M430,120 L429.9 118.7 1e-3,-.5h4V2z"/><path d='m0 0 10 10'/><path d=""/><text d="half">d</text>`))).toEqual([]);
    expect(svgBadPaths(svg(`<path d="M0,0 L430.0,120.0\nhalf 358.0,120.0 rad top"/>`))[0]).toContain("half 358.0");
    expect(svgBadPaths(svg(`<path d="L10 10"/>`))).toHaveLength(1);
    const r = build({ "content/p/figures/x.svg": svg(`<path d="M0 0 LNaN 3"/>`), "content/p/01-a.md": lesson("a", "", "Intro.\n\n![alt](figures/x.svg)") });
    expect(errors(r).some((m) => m.includes("cannot read the path data"))).toBe(true);
  });

  test("two drawings that share an id are an error; one drawing used twice is not", () => {
    const twice = build({
      "content/p/figures/x.svg": svg("", "x-arrow"),
      "content/p/01-a.md": lesson("a", "", "Intro.\n\n![one](figures/x.svg)"),
      "content/p/02-b.md": lesson("b", "", "Intro.\n\n![again](figures/x.svg)"),
    });
    expect(errors(twice)).toEqual([]);
    const clash = build({
      "content/p/figures/x.svg": svg("", "arrow"),
      "content/p/figures/y.svg": svg("", "arrow"),
      "content/p/01-a.md": lesson("a", "", "Intro.\n\n![one](figures/x.svg)\n\n![two](figures/y.svg)"),
    });
    expect(errors(clash).some((m) => m.includes('uses the id "arrow", which p/figures/x.svg also uses'))).toBe(true);
  });
});

describe("content pipeline: problems", () => {
  const problem = (params: string, answer: string, extra = "") =>
    `---\nid: a\ntitle: a\nsummary: A lesson.\n---\nIntro.\n\n## Practice\n\n\`\`\`problem\nid: p1\nprompt: Take a = {{a}} and b = {{b}}.\nparams: ${params}\n${extra}answer: ${answer}\nsolution: Divide.\n\`\`\`\n`;

  test("an answer that is not a number at the ends of the ranges is an error (random seeds rarely land there)", () => {
    const r = build({ "content/p/01-a.md": problem("{a: {int: [0, 50]}, b: {int: [0, 50]}}", "1/(a + b)") });
    expect(errors(r)).toEqual([
      'problem "p1": the answer is not a number when a = 0, b = 0, ends of their ranges that practice will sometimes draw (and then fail to show the problem). Rule them out with `require`, or change the ranges.',
    ]);
  });

  test("ends that `require` rules out are fine", () => {
    const r = build({ "content/p/01-a.md": problem("{a: {int: [0, 50]}, b: {int: [0, 50]}}", "1/(a + b)", "require: a + b > 0\n") });
    expect(errors(r)).toEqual([]);
  });
});

describe("content pipeline: tables", () => {
  const tableErrors = (r: BuildResult) => errors(r).filter((m) => m.includes("rows do not have the same number of cells"));

  test("a bar inside a formula in the header, which turns the whole table into a paragraph of bars, is an error", () => {
    const r = build({
      "content/p/01-a.md": lesson("a", "", "Intro.\n\n| Pole | Settling time $4/|\\sigma|$ |\n|---|---|\n| $-1$ | 4 s |"),
    });
    expect(tableErrors(r)).toHaveLength(1);
  });

  test("a bar inside a formula in one row, which splits its cell in two, is an error", () => {
    const r = build({
      "content/p/01-a.md": lesson("a", "", "Intro.\n\n| Pole | Settling time |\n|---|---|\n| $-1$ | $4/|\\sigma|$ = 4 s |"),
    });
    expect(tableErrors(r)).toHaveLength(1);
  });

  test("the same table written with \\lvert and \\rvert builds, with every row as wide as the header", () => {
    const r = build({
      "content/p/01-a.md": lesson(
        "a",
        "",
        "Intro.\n\n| Pole | Settling time $4/\\lvert\\sigma\\rvert$ |\n|---|---|\n| $-1$ | 4 s |\n| $-2$ | 2 s |\n\nA line with a bar in it: $|x|$ is a size.",
      ),
    });
    expect(errors(r)).toEqual([]);
    const table = r.contents.get("a")!.sections[0]!.blocks.find((b) => b.t === "table") as { head: unknown[]; rows: unknown[][] };
    expect(table.head).toHaveLength(2);
    expect(table.rows.map((row) => row.length)).toEqual([2, 2]);
  });
});

describe("content pipeline: formulas in section headings", () => {
  const body = "Intro.\n\n## Choosing $\\zeta$\n\nSome text.\n\n## A plain heading\n\nMore text.";

  test("a heading keeps its formula for the page, while its id comes from the plain words", () => {
    const r = build({ "content/p/01-a.md": lesson("a", "", body) });
    expect(errors(r)).toEqual([]);
    const withMath = r.contents.get("a")!.sections.find((s) => s.title.startsWith("Choosing"))!;
    expect(withMath.titleTex).toBe("Choosing $\\zeta$");
    expect(withMath.title).not.toContain("$");
    expect(withMath.id).toMatch(/^choosing/);
    expect(withMath.id).not.toContain("$");
    // The id must be what it was before headings were typeset: progress is stored against it.
    const plain = build({ "content/p/01-a.md": lesson("a", "", body.replace("$\\zeta$", "ζ")) });
    const before = plain.contents.get("a")!.sections.find((s) => s.title.startsWith("Choosing"))!;
    expect(before.title).toBe(withMath.title.replace("\\zeta", "ζ"));
  });

  test("a heading with no formula carries nothing extra, in the lesson or in the course index", () => {
    const r = build({ "content/p/01-a.md": lesson("a", "", body) });
    const plain = r.contents.get("a")!.sections.find((s) => s.title === "A plain heading")!;
    expect("titleTex" in plain).toBe(false);
    const meta = r.course!.lessons["a"]!.sections;
    expect(meta.find((s) => s.title === "A plain heading")).toEqual({ id: plain.id, title: "A plain heading" });
    expect(meta.find((s) => s.title.startsWith("Choosing"))!.titleTex).toBe("Choosing $\\zeta$");
  });
});

describe("content pipeline: prerequisite cycles", () => {
  test("only the lessons on the cycle are named, with the cycle spelled out", () => {
    const r = build({
      "content/p/01-a.md": lesson("a", "prereqs: [b]\n"),
      "content/p/02-b.md": lesson("b", "prereqs: [a]\n"),
      "content/p/03-c.md": lesson("c", "prereqs: [a]\n"),
    });
    expect(r.course).toBeNull();
    const cycle = r.diag.errors.filter((d) => d.message.includes("prerequisite cycle"));
    expect(cycle.map((d) => d.file.split("/").pop()).sort()).toEqual(["01-a.md", "02-b.md"]);
    expect(cycle[0]!.message).toContain('"a" → "b" → "a"');
  });
});

describe("spelling check (made faster: the same words found)", () => {
  test("whole words, hyphenated and spaced forms, and their boundaries", () => {
    expect(americanize("Towards the centre, whilst the colour of aluminium greys.")).toBe("Toward the center, while the color of aluminum grays.");
    expect(americanize("per cent, PER CENT, re-entry, fly-bys")).toBe("percent, PERCENT, reentry, flybys");
    // Not inside a longer word or after a hyphen, digit or underscore.
    expect(americanize("x-towards _towards towards_ 3towards towardsx")).toBe("x-towards _towards towards_ 3towards towardsx");
    expect(americanize("realise, unrealised, re-organisation, rise, precise, emphasis")).toBe("realize, unrealized, re-organization, rise, precise, emphasis");
    expect(americanize("Endeavour, Centre National, centreline")).toBe("Endeavour, Centre National, centerline");
  });
});

describe("event checks (server/events.ts)", () => {
  test("the events the app writes pass", () => {
    const base = { id: "e1", t: 1_700_000_000_000 };
    for (const e of [
      { type: "section_read", lesson: "a", section: "intro" },
      { type: "attempt", lesson: "a", problem: "p1", seed: 3, ctx: "quick", credit: 0.5, tries: 2, ms: 900, given: "4" },
      { type: "attempt", lesson: "a", problem: "p1", seed: 3, ctx: "mix", credit: 1, tries: 1, ms: null },
      { type: "practice_done", lesson: "a", session: "s", score: 0.8, passed: true, n: 5, mode: "practice" },
      { type: "review_done", lesson: "a", session: "s", score: 1 },
      { type: "recall", lesson: "a", term: "thrust", correct: true, ms: 1200 },
      { type: "frr_done", part: "p", session: "s", score: 0.9, passed: true, missed: [] },
      { type: "time", scope: "read", lesson: "a", ms: 60_000 },
      { type: "note", lesson: "a", kind: "question", text: "", ref: "n1", resolved: true },
      { type: "setting", key: "goalDate", value: "2027-01-01" },
      { type: "reset" },
      { type: "some_future_event", anything: 1 },
    ]) {
      expect(eventProblem({ ...base, ...e })).toBeNull();
    }
  });

  test("events the engine could not read are refused, with the reason", () => {
    expect(eventProblem({ id: "x", t: 1, type: "frr_done", part: "p", score: 1 })).toContain("`missed`");
    expect(eventProblem({ id: "x", t: 1, type: "note", lesson: "a", kind: "note" })).toContain("`text`");
    expect(eventProblem({ id: "x", t: 1, type: "attempt", lesson: "a", problem: "p", credit: "1" })).toContain("`credit`");
    expect(eventProblem({ id: "", t: 1, type: "reset" })).toContain("`id`");
    expect(eventProblem({ id: "x", type: "reset" })).toContain("`t`");
    expect(eventProblem([1])).not.toBeNull();
  });
});

describe("progress server", () => {
  const dbPath = join(scratch, "server.db");
  let proc: ReturnType<typeof Bun.spawn>;
  let base = "";
  const post = (body: unknown, type = "application/json") =>
    fetch(`${base}/api/events`, { method: "POST", headers: { "content-type": type }, body: JSON.stringify(body) });

  beforeAll(async () => {
    // An event stored before the server checked shapes: the report must survive it.
    const db = new Database(dbPath, { create: true });
    db.exec("CREATE TABLE events (id TEXT PRIMARY KEY, t INTEGER NOT NULL, type TEXT NOT NULL, json TEXT NOT NULL);");
    db.prepare("INSERT INTO events VALUES (?, ?, ?, ?)").run("old", 1000, "frr_done", JSON.stringify({ id: "old", t: 1000, type: "frr_done", part: "p", score: 1 }));
    db.close();
    proc = Bun.spawn(["bun", "server/index.ts"], { cwd: repo, env: { ...process.env, TMINUS_API_PORT: "0", TMINUS_DB: dbPath }, stdout: "pipe", stderr: "inherit" });
    const reader = (proc.stdout as ReadableStream<Uint8Array>).getReader();
    let seen = "";
    while (!/localhost:(\d+)/.test(seen)) {
      const { value, done } = await reader.read();
      if (done) throw new Error(`server did not start: ${seen}`);
      seen += new TextDecoder().decode(value);
    }
    base = `http://localhost:${/localhost:(\d+)/.exec(seen)![1]}`;
  });
  afterAll(() => proc?.kill());

  test("a POST that is not JSON (what any web page can send without asking) is refused", async () => {
    const res = await post({ events: [{ id: "csrf", t: 2000, type: "setting", key: "goalDate", value: "2030-01-01" }] }, "text/plain");
    expect(res.status).toBe(415);
    const all = (await (await fetch(`${base}/api/events`)).json()) as { events: { id: string }[] };
    expect(all.events.map((e) => e.id)).not.toContain("csrf");
  });

  test("malformed events are refused and named; good ones go in once", async () => {
    const good = { id: "g1", t: 3000, type: "section_read", lesson: "rocket-equation", section: "intro" };
    const res = await post({ events: [good, { id: "b1", t: 3001, type: "frr_done", part: "p", score: 1 }, "junk"] });
    expect(res.status).toBe(200);
    const body = (await res.json()) as { added: number; rejected: { id: unknown; error: string }[] };
    expect(body.added).toBe(1);
    expect(body.rejected.map((r) => r.id)).toEqual(["b1", null]);
    expect(((await (await post({ events: [good] })).json()) as { added: number }).added).toBe(0);
  });

  test("concurrent posts of overlapping events store each event once", async () => {
    const events = Array.from({ length: 40 }, (_, i) => ({ id: `c${i}`, t: 4000 + i, type: "section_read", lesson: "rocket-equation", section: "intro" }));
    const results = await Promise.all(Array.from({ length: 10 }, (_, k) => post({ events: events.slice(k * 3, k * 3 + 12) })));
    const added = (await Promise.all(results.map((r) => r.json() as Promise<{ added: number }>))).reduce((n, b) => n + b.added, 0);
    expect(added).toBe(39);
  });

  test("the report survives an unreadable event already in the database", async () => {
    expect((await fetch(`${base}/api/report`)).status).toBe(200);
    expect((await fetch(`${base}/api/report.json`)).status).toBe(200);
  });

  test("bad JSON and a malformed address get 400s, not crashes", async () => {
    const res = await fetch(`${base}/api/events`, { method: "POST", headers: { "content-type": "application/json" }, body: "{bad" });
    expect(res.status).toBe(400);
    expect((await fetch(`${base}/%E0%A4%A`)).status).toBe(400);
  });

  test("an erase refuses events from before it", async () => {
    expect((await fetch(`${base}/api/events?before=5000`, { method: "DELETE" })).status).toBe(200);
    const body = (await (await post({ events: [{ id: "late", t: 4999, type: "lab_done", lesson: "x" }] })).json()) as { added: number };
    expect(body.added).toBe(0);
  });
});

describe("report CLI", () => {
  const run = (...args: string[]) => {
    const p = Bun.spawnSync(["bun", "scripts/report.ts", ...args], { cwd: repo, env: { ...process.env, TMINUS_DB: join(scratch, "none.db") } });
    return { code: p.exitCode, out: p.stdout.toString(), err: p.stderr.toString() };
  };

  test("an export holding an unreadable event still gives a report, and names the event", () => {
    const file = join(scratch, "export.json");
    writeFileSync(file, JSON.stringify({
      format: "tminus-progress", version: 1,
      events: [{ id: "bad", t: 1, type: "frr_done", part: "p", score: 1 }, { id: "ok", t: 2, type: "setting", key: "goalDate", value: "2030-01-01" }],
    }));
    const r = run("--file", file);
    expect(r.code).toBe(0);
    expect(r.out).toContain("learner progress report");
    expect(r.err).toContain("bad: `missed` must be a list of ids");
  });

  test("a missing or broken file, or --file with no path, is a plain message", () => {
    const missing = run("--file", join(scratch, "nope.json"));
    expect([missing.code, missing.err.trim()]).toEqual([1, `No such file: ${join(scratch, "nope.json")}`]);
    writeFileSync(join(scratch, "broken.json"), "{bad");
    expect(run("--file", join(scratch, "broken.json")).err).toContain("is not a T-Minus progress export");
    const bare = run("--file");
    expect([bare.code, bare.err.trim()]).toEqual([2, "--file needs a path after it."]);
  });
});
