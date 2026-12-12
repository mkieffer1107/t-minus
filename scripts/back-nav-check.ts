#!/usr/bin/env bun
/**
 * Checks that Back (and Forward) bring the reader back to the same place: for each case it scrolls a
 * lesson or the glossary, clicks something that leaves the page (a term's "Full entry" or "Taught in",
 * a lesson link, a glossary link), goes Back, and measures the clicked element's distance from the top
 * of the window before leaving and after returning (they must agree within a few pixels, on the same
 * page and with the same sections shown). Drives headless Chrome over the DevTools protocol.
 *
 *   bun scripts/back-nav-check.ts                         # against the dev server (http://localhost:5173/)
 *   bun scripts/back-nav-check.ts --base http://localhost:4319/ --runs 3 --only term
 *   bun scripts/back-nav-check.ts --build                 # builds nothing: serves dist/ on a spare port, checks, stops
 *
 * Every page is opened with ?scratch, so nobody's progress is touched.
 */
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, normalize, resolve } from "node:path";

const argv = process.argv.slice(2);
const arg = (name: string, dflt?: string) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : dflt;
};
const RUNS = Number(arg("runs", "3"));
const ONLY = arg("only");
const SIZES = (arg("sizes", "1280x800,390x844") ?? "").split(",").map((s) => s.split("x").map(Number) as [number, number]);
const TOLERANCE = 4;

// ───────────────────────────── a static server for dist/ ─────────────────────────────

let server: ReturnType<typeof Bun.serve> | null = null;
let BASE = arg("base", "http://localhost:5173/")!;
if (argv.includes("--build")) {
  const dist = resolve(import.meta.dirname, "../dist");
  if (!existsSync(dist)) throw new Error("dist/ does not exist: run `bun run build` first");
  server = Bun.serve({
    port: 0,
    async fetch(req) {
      const path = normalize(decodeURIComponent(new URL(req.url).pathname)).replace(/^(\.\.[/\\])+/, "");
      let file = Bun.file(join(dist, path));
      if (path.endsWith("/") || !(await file.exists())) file = Bun.file(join(dist, "index.html"));
      return new Response(file);
    },
  });
  BASE = `http://localhost:${server.port}/`;
}

// ───────────────────────────── Chrome over CDP ─────────────────────────────

function chromePath() {
  const list = [process.env.CHROME_PATH, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"];
  const p = list.find((x) => x && existsSync(x));
  if (!p) throw new Error("No Chrome found; set CHROME_PATH");
  return p;
}

const profile = mkdtempSync(join(tmpdir(), "tminus-backnav-"));
const chrome = Bun.spawn([chromePath(), "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "about:blank"], {
  stderr: "pipe",
  stdout: "ignore",
});

async function devtoolsUrl(): Promise<string> {
  const reader = chrome.stderr.getReader();
  let text = "";
  const dec = new TextDecoder();
  const deadline = Date.now() + 20000;
  while (Date.now() < deadline) {
    const { value, done } = await reader.read();
    if (done) break;
    text += dec.decode(value);
    const m = text.match(/DevTools listening on (ws:\/\/\S+)/);
    if (m) {
      reader.releaseLock();
      return m[1]!;
    }
  }
  throw new Error("Chrome did not start");
}

class Cdp {
  private ws: WebSocket;
  private id = 0;
  private pending = new Map<number, { ok: (v: any) => void; fail: (e: Error) => void }>();
  private handlers = new Set<(m: any) => void>();
  constructor(ws: WebSocket) {
    this.ws = ws;
    ws.onmessage = (e) => {
      const m = JSON.parse(String(e.data));
      if (m.id && this.pending.has(m.id)) {
        const p = this.pending.get(m.id)!;
        this.pending.delete(m.id);
        if (m.error) p.fail(new Error(`${m.error.message}`));
        else p.ok(m.result);
      } else for (const h of this.handlers) h(m);
    };
  }
  static async open(url: string) {
    const ws = new WebSocket(url);
    await new Promise((ok, fail) => {
      ws.onopen = ok;
      ws.onerror = fail;
    });
    return new Cdp(ws);
  }
  send(method: string, params: object = {}, sessionId?: string): Promise<any> {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    return new Promise((ok, fail) => this.pending.set(id, { ok, fail }));
  }
  on(h: (m: any) => void) {
    this.handlers.add(h);
    return () => this.handlers.delete(h);
  }
  close() {
    this.ws.close();
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

class Tab {
  errors: string[] = [];
  constructor(private cdp: Cdp, private session: string, private phone: boolean) {
    cdp.on((m) => {
      if (m.sessionId !== session) return;
      if (m.method === "Runtime.exceptionThrown") this.errors.push(m.params.exceptionDetails?.exception?.description ?? m.params.exceptionDetails?.text);
      if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") this.errors.push(m.params.args.map((a: any) => a.value ?? a.description).join(" "));
    });
  }
  static async open(cdp: Cdp, [w, h]: [number, number]) {
    const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
    const phone = w < 600;
    const tab = new Tab(cdp, sessionId, phone);
    await tab.send("Page.enable");
    await tab.send("Runtime.enable");
    await tab.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: phone ? 3 : 1, mobile: phone });
    if (phone) await tab.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    return Object.assign(tab, { targetId });
  }
  send(method: string, params: object = {}) {
    return this.cdp.send(method, params, this.session);
  }
  async eval<T = any>(expr: string): Promise<T> {
    const r = await this.send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(`eval failed: ${r.exceptionDetails.exception?.description ?? r.exceptionDetails.text}\n${expr.slice(0, 200)}`);
    return r.result.value as T;
  }
  async waitFor(expr: string, ms = 15000) {
    const end = Date.now() + ms;
    while (Date.now() < end) {
      if (await this.eval<boolean>(`!!(${expr})`).catch(() => false)) return;
      await sleep(80);
    }
    throw new Error(`timed out waiting for ${expr}`);
  }
  async goto(url: string) {
    await this.send("Page.navigate", { url });
    await this.waitFor(`document.readyState === "complete"`);
  }
  /** A real click (mouse) or tap (phone) at the centre of the element the expression returns. */
  async click(elExpr: string, reveal = false) {
    if (reveal) {
      await this.eval(`(() => { const el = ${elExpr}; const r = el?.getBoundingClientRect(); if (r && (r.top < 60 || r.bottom > innerHeight - 20)) el.scrollIntoView({ block: "center", behavior: "instant" }); })()`);
      await sleep(250);
    }
    const p = await this.eval<{ x: number; y: number } | null>(`(() => { const el = ${elExpr}; if (!el) return null; const r = el.getClientRects()[0] ?? el.getBoundingClientRect(); return { x: r.left + Math.min(r.width / 2, 12), y: r.top + r.height / 2 }; })()`);
    if (!p) throw new Error(`nothing to click: ${elExpr}`);
    if (this.phone) {
      await this.send("Input.synthesizeTapGesture", { x: p.x, y: p.y, gestureSourceType: "touch" });
    } else {
      await this.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: p.x, y: p.y });
      await sleep(60);
      await this.send("Input.dispatchMouseEvent", { type: "mousePressed", x: p.x, y: p.y, button: "left", clickCount: 1 });
      await this.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: p.x, y: p.y, button: "left", clickCount: 1 });
    }
  }
  async wheel(dy: number) {
    // The reader scrolling: a real wheel on desktop, a script scroll on the phone (a touch drag is slow to synthesise).
    if (this.phone) await this.eval(`window.scrollBy({ top: ${dy}, behavior: "instant" })`);
    else await this.send("Input.dispatchMouseEvent", { type: "mouseWheel", x: 600, y: 400, deltaX: 0, deltaY: dy });
  }
  async close(cdp: Cdp, targetId: string) {
    await cdp.send("Target.closeTarget", { targetId });
  }
}

// ───────────────────────────── the cases ─────────────────────────────

/** Finds the case's element in the page: the `nth` (or last) element matching `sel` inside `scope` whose text matches. */
interface Locator { scope: string; sel: string; text?: string; nth?: number | "last" }
const find = (l: Locator) =>
  `(() => { const s = document.querySelector(${JSON.stringify(l.scope)}); if (!s) return null; let list = [...s.querySelectorAll(${JSON.stringify(l.sel)})]; ${
    l.text ? `list = list.filter((e) => e.textContent.replace(/\\s+/g, " ").includes(${JSON.stringify(l.text)}));` : ""
  } return ${l.nth === "last" ? "list[list.length - 1]" : `list[${l.nth ?? 0}]`} ?? null; })()`;

type Action = "full-entry" | "taught-in" | "link" | "reload";
interface Case {
  name: string;
  hash: string;
  /** Reveal sections with Continue this many times before looking for the target (normal reading mode). */
  continues?: number;
  target: Locator;
  action: Action;
  /** Back, Forward, Back. */
  forward?: boolean;
  /** Clicked first (an entry to open, say). */
  expand?: Locator;
  /** Where the target should sit, as a fraction of the window height, before leaving. */
  at?: number;
}

const WE_THEOREM = "section#s-work-kinetic-energy-and-the-theorem-that-links-t";
const CASES: Case[] = [
  { name: "term → Full entry → Back", hash: "#/lesson/work-energy?all=1", target: { scope: "article", sel: ".term", text: "Newton's second law" }, action: "full-entry" },
  { name: "term → Taught in → Back", hash: "#/lesson/work-energy?all=1", target: { scope: "article", sel: ".term", text: "Newton's second law" }, action: "taught-in" },
  { name: "lesson link far down → Back", hash: "#/lesson/work-energy?all=1", target: { scope: "article", sel: "a.lesson-link", text: "rocket equation", nth: "last" }, action: "link" },
  { name: "gravitation link → Back, Fwd, Back", hash: "#/lesson/work-energy?all=1", target: { scope: "article", sel: "a.lesson-link", text: "gravitation" }, action: "link", forward: true },
  { name: "term below figures (gravitation)", hash: "#/lesson/gravitation?all=1", target: { scope: "article", sel: ".term", nth: "last" }, action: "full-entry", at: 0.6 },
  { name: "term below figures (oscillations)", hash: "#/lesson/oscillations?all=1", target: { scope: "article", sel: ".term", nth: "last" }, action: "full-entry", at: 0.35 },
  { name: "normal mode, section 2 term", hash: "#/lesson/work-energy", continues: 1, target: { scope: WE_THEOREM, sel: ".term", text: "Newton's second law" }, action: "full-entry", forward: true },
  { name: "normal mode, section 3 link", hash: "#/lesson/work-energy", continues: 2, target: { scope: "article", sel: "a.lesson-link", text: "gravitation" }, action: "link" },
  { name: "glossary: open entry, its lesson → Back", hash: "#/glossary", expand: { scope: ".glossary", sel: ".entry[data-more] .entry-head", nth: 300 }, target: { scope: ".glossary", sel: ".entry-lessons a" }, action: "link", forward: true },
  { name: "reload keeps the place", hash: "#/lesson/oscillations?all=1", target: { scope: "article", sel: "p", nth: 30 }, action: "reload", at: 0.3 },
];

const state = `({ hash: location.hash, sections: document.querySelectorAll("section.lesson-section").length })`;
const topOf = (l: Locator) => `(() => { const el = ${find(l)}; return el ? Math.round(el.getBoundingClientRect().top * 10) / 10 : null; })()`;

interface Result { case: string; size: string; run: number; before: number | null; after: number | null; after2?: number | null; ok: boolean; note: string }

async function runCase(cdp: Cdp, c: Case, size: [number, number], run: number): Promise<Result> {
  const tab = await Tab.open(cdp, size);
  const r: Result = { case: c.name, size: size.join("x"), run, before: null, after: null, ok: false, note: "" };
  try {
    await tab.goto(`${BASE}?scratch${c.hash}`);
    await tab.waitFor(`document.querySelector(".lesson-article, .glossary .entry")`);
    await sleep(400);
    for (let i = 0; i < (c.continues ?? 0); i++) {
      await tab.waitFor(`document.querySelector(".continue-btn")`);
      await tab.click(`[...document.querySelectorAll(".continue-btn")].pop()`, true);
      await sleep(700);
    }
    if (c.expand) {
      await tab.waitFor(find(c.expand));
      await tab.click(find(c.expand), true);
      await sleep(400);
    }
    await tab.waitFor(find(c.target));
    // Read down to it the way a reader would, so the figures on the way load and change height.
    const at = c.at ?? 0.45;
    for (let i = 0; i < 80; i++) {
      const top = await tab.eval<number>(topOf(c.target));
      if (top < size[1] * (at + 0.25)) break;
      await tab.wheel(Math.min(size[1] * 0.8, top - size[1] * at));
      await sleep(110);
    }
    await sleep(500);
    await tab.eval(`window.scrollBy({ top: ${topOf(c.target)} - innerHeight * ${at}, behavior: "instant" })`);
    await sleep(700); // let the page notice the scroll has ended
    r.before = await tab.eval<number>(topOf(c.target));
    const s0 = await tab.eval<{ hash: string; sections: number }>(state);

    if (c.action === "reload") {
      await tab.send("Page.reload");
      await sleep(300);
      await tab.waitFor(`document.readyState === "complete"`);
    } else {
      if (c.action === "link") await tab.click(find(c.target));
      else {
        await tab.click(find(c.target));
        await tab.waitFor(`document.querySelector(".term-pop")?.style.visibility === "visible"`, 4000);
        await sleep(150);
        await tab.click(`document.querySelector(${JSON.stringify(c.action === "full-entry" ? ".term-pop-more" : ".term-pop-intro")})`);
      }
      await tab.waitFor(`location.hash !== ${JSON.stringify(s0.hash)}`, 4000);
      await sleep(900);
      await tab.wheel(250); // read a little on the other page
      await sleep(400);
      await tab.eval(`history.back()`);
    }
    await sleep(2600);
    r.after = await tab.eval<number | null>(topOf(c.target));
    let s1 = await tab.eval<{ hash: string; sections: number }>(state);
    const same = (s: typeof s1) => s.hash === s0.hash && s.sections === s0.sections;
    const notes: string[] = [];
    if (!same(s1)) notes.push(`page ${s1.hash} sections ${s1.sections} (was ${s0.hash} ${s0.sections})`);
    let ok = same(s1) && r.after !== null && Math.abs(r.after - r.before!) <= TOLERANCE;
    if (c.forward) {
      await tab.eval(`history.forward()`);
      await sleep(1500);
      const sf = await tab.eval<{ hash: string }>(state);
      if (sf.hash === s0.hash) notes.push("forward did nothing");
      await tab.eval(`history.back()`);
      await sleep(2600);
      r.after2 = await tab.eval<number | null>(topOf(c.target));
      s1 = await tab.eval(state);
      if (!same(s1)) notes.push(`after fwd/back: page ${s1.hash} sections ${s1.sections}`);
      ok = ok && same(s1) && r.after2 !== null && Math.abs(r.after2 - r.before!) <= TOLERANCE;
    }
    if (tab.errors.length) notes.push(`console: ${tab.errors[0]!.slice(0, 120)}`);
    r.ok = ok;
    r.note = notes.join("; ");
  } catch (e) {
    r.note = e instanceof Error ? e.message.split("\n")[0]! : String(e);
  } finally {
    await tab.close(cdp, (tab as any).targetId).catch(() => {});
  }
  return r;
}

// ───────────────────────────── run ─────────────────────────────

const cdp = await Cdp.open(await devtoolsUrl());
const results: Result[] = [];
try {
  console.log(`Back/Forward check against ${BASE} (${RUNS} run${RUNS === 1 ? "" : "s"} per case and size)\n`);
  for (const c of CASES.filter((c) => !ONLY || c.name.includes(ONLY))) {
    for (const size of SIZES) {
      for (let run = 1; run <= RUNS; run++) {
        const r = await runCase(cdp, c, size, run);
        results.push(r);
        const f = (n: number | null | undefined) => (n == null ? "—" : n.toFixed(1)).padStart(7);
        console.log(`${r.ok ? "ok  " : "FAIL"} ${c.name.padEnd(38)} ${r.size.padEnd(8)} #${run} before ${f(r.before)} after ${f(r.after)}${r.after2 !== undefined ? ` fwd/back ${f(r.after2)}` : ""}${r.note ? `  ${r.note}` : ""}`);
      }
    }
  }
} finally {
  cdp.close();
  chrome.kill();
  server?.stop(true);
  await sleep(200);
  rmSync(profile, { recursive: true, force: true });
}
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
