/**
 * Look at the course's pages the way a reader does: open them in a separate, headless Chrome (its own empty
 * profile, never the reader's), photograph every drawing and interactive figure, and list what is visibly wrong.
 *
 * usage (repository root, with a built copy of the site being served):
 *   bun docs/proofread/tools/shots.ts --base http://localhost:4180/ --out <dir> [--width 390] [--jobs 4]
 *       [--no-shots] [--full] [--pages map,glossary] [--dark] [lesson-id …]
 *
 *   --width     window width in pixels (default 1280; under 768 the page is told it is on a phone)
 *   --no-shots  only the list of faults, no pictures
 *   --full      also a picture of each whole page
 *   --pages     other pages of the app by address (map, glossary, figures, practice …) instead of lessons
 *
 *   --slices           also the text of the lesson, cut into legible pieces (page-01.png, page-02.png …), with every
 *                      answer, derivation and solution opened
 *   --only <figure>    just the drawing or interactive figure of that name (give its lesson too)
 *   --sweep            also put every interactive figure through its paces: each slider at both ends, each option, each
 *                      button, and the sliders again under each option. Every state is checked, and photographed as
 *                      <n>-<name>~<state>.png (states under an option only when something looks wrong)
 *   --set "A=3; B=max; Option name; ▶ Play; wait 800"
 *                      set the controls of the --only figure before its picture: a slider or menu by its label and a
 *                      value (or min, max), a button, option or switch by its text. Saved as <n>-<name>~set.png
 *   --eval "<js>"      print what an expression gives in each page, once it has been scrolled through
 *
 * Pictures go to <out>/<lesson>/<n>-<name>.png. The list of faults goes to <out>/faults.json and to the screen:
 *   overflow   something sticks out of the window sideways
 *   katex      a formula that did not parse              broken   a figure that failed, an image that did not load
 *   raw        markup or a placeholder shown as text     console  an error the page logged
 *   outside    a label of a drawing that leaves its frame
 *   overlap    two labels of a drawing on top of each other
 */
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const argv = process.argv.slice(2);
const flag = (name: string) => {
  const i = argv.indexOf(`--${name}`);
  if (i < 0) return false;
  argv.splice(i, 1);
  return true;
};
const opt = (name: string, fallback: string) => {
  const i = argv.indexOf(`--${name}`);
  if (i < 0) return fallback;
  const [, value] = argv.splice(i, 2);
  return value ?? fallback;
};
const base = opt("base", "http://localhost:4180/");
const out = opt("out", "");
const width = Number(opt("width", "1280"));
const jobs = Number(opt("jobs", "4"));
const pages = opt("pages", "");
const only = opt("only", "");
const setup = opt("set", "");
const evaluate = opt("eval", "");
const sweep = flag("sweep");
const slices = flag("slices");
const noShots = flag("no-shots");
const full = flag("full");
const dark = flag("dark");
if (!out) {
  console.error("usage: bun docs/proofread/tools/shots.ts --base <url> --out <dir> [--width N] [--jobs N] [--no-shots] [--full] [--pages a,b] [lesson-id …]");
  process.exit(2);
}

// ───────────────────────────── Chrome over its debugging socket ─────────────────────────────

type Json = Record<string, any>;

/** Browsers of earlier runs that were killed outright: this tool's own (by the folder name), with nobody driving them. */
function stopStrays() {
  for (const line of Bun.spawnSync(["ps", "-Ao", "pid=,ppid=,command="]).stdout.toString().split("\n")) {
    const m = line.match(/^\s*(\d+)\s+1\s.*--user-data-dir=(\S*\/tminus-shots-\w+)/);
    if (!m) continue;
    try { process.kill(Number(m[1])); } catch { /* gone already */ }
    try { rmSync(m[2]!, { recursive: true, force: true }); } catch { /* Chrome may still be letting go of it */ }
  }
}

class Chrome {
  private ws!: WebSocket;
  private next = 0;
  private waiting = new Map<number, { ok: (v: Json) => void; no: (e: Error) => void }>();
  private hear = new Map<string, (method: string, params: Json) => void>();
  private proc!: ReturnType<typeof Bun.spawn>;
  private dir = mkdtempSync(join(tmpdir(), "tminus-shots-"));

  async start() {
    stopStrays();
    // A run cut short must not leave its browser open.
    for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const) process.on(signal, () => { this.stop(); process.exit(1); });
    process.on("exit", () => this.proc?.kill());
    this.proc = Bun.spawn(
      [CHROME, "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${this.dir}`, "--no-first-run",
        "--no-default-browser-check", "--disable-background-timer-throttling", "--disable-backgrounding-occluded-windows", "--disable-renderer-backgrounding", "--disable-background-networking", "--disable-sync", "--hide-scrollbars", "--mute-audio", "about:blank"],
      { stdout: "ignore", stderr: "ignore" },
    );
    let address = "";
    for (let i = 0; i < 200 && !address; i++) {
      await Bun.sleep(100);
      try {
        const [port, path] = readFileSync(join(this.dir, "DevToolsActivePort"), "utf8").trim().split("\n");
        address = `ws://127.0.0.1:${port}${path}`;
      } catch { /* not up yet */ }
    }
    if (!address) throw new Error("Chrome did not start");
    this.ws = new WebSocket(address);
    await new Promise<void>((ok, no) => {
      this.ws.onopen = () => ok();
      this.ws.onerror = () => no(new Error("no connection to Chrome"));
    });
    this.ws.onmessage = (e) => {
      const m = JSON.parse(String(e.data)) as Json;
      if (m.id) {
        const w = this.waiting.get(m.id);
        this.waiting.delete(m.id);
        if (m.error) w?.no(new Error(m.error.message));
        else w?.ok(m.result);
      } else if (m.sessionId) this.hear.get(m.sessionId)?.(m.method, m.params);
    };
  }
  send(method: string, params: Json = {}, sessionId?: string, ms = 60_000): Promise<Json> {
    const id = ++this.next;
    return new Promise((ok, no) => {
      const timer = setTimeout(() => { this.waiting.delete(id); no(new Error(`${method}: no answer in ${ms / 1000} s`)); }, ms);
      this.waiting.set(id, { ok: (v) => { clearTimeout(timer); ok(v); }, no: (e) => { clearTimeout(timer); no(e); } });
      this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  }
  async page(onEvent: (method: string, params: Json) => void) {
    const { targetId } = await this.send("Target.createTarget", { url: "about:blank", newWindow: true });
    const { sessionId } = await this.send("Target.attachToTarget", { targetId, flatten: true });
    this.hear.set(sessionId, onEvent);
    const call = (method: string, params: Json = {}, ms?: number) => this.send(method, params, sessionId, ms);
    await Promise.all([call("Page.enable"), call("Runtime.enable"), call("Log.enable"), call("Network.enable"), call("Emulation.setFocusEmulationEnabled", { enabled: true })]);
    return { call, close: () => this.send("Target.closeTarget", { targetId }) };
  }
  stop() {
    try { this.ws?.close(); } catch { /* already closed */ }
    this.proc?.kill();
    try { rmSync(this.dir, { recursive: true, force: true }); } catch { /* Chrome may still be letting go of it */ }
  }
}

// ───────────────────────────── what runs inside the page ─────────────────────────────

/** Open every section, answer and derivation, scroll to the bottom so every figure is drawn, then come back up. */
const WALK = `(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  await document.fonts.ready;
  // A lesson opens one section at a time.
  [...document.querySelectorAll("button, a")].find((b) => /Show the whole lesson|Show all sections/.test(b.textContent))?.click();
  await wait(300);
  for (let i = 0; i < 80; i++) {
    const b = [...document.querySelectorAll(".lesson .think-btn, .lesson .link-btn")].find((x) => !x.disabled && /^(reveal the answer|show the worked solution)/i.test(x.textContent.trim()));
    if (!b) break;
    b.click();
    await wait(20);
  }
  for (const d of document.querySelectorAll(".lesson details:not([open])")) d.open = true;
  await wait(200);
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.7) { scrollTo(0, y); await wait(60); }
    const until = Date.now() + 15000;
    while (document.querySelector(".widget-skeleton") && Date.now() < until) await wait(150);
  }
  scrollTo(0, 0);
  await wait(400);
  return document.documentElement.scrollHeight;
})()`;

/** The faults visible in the page, or, given a figure, in that figure. */
const OPEN = `(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const press = async (sel, words) => {
    for (let i = 0; i < 60; i++) {
      const b = [...document.querySelectorAll(sel)].find((x) => !x.disabled && words.test(x.textContent));
      if (!b) return;
      b.click();
      await wait(25);
    }
  };
  const main = ".lesson ";
  await press(main + ".think-btn", /reveal|compare/i);
  await press(main + ".link-btn", /derivation|details|show the (steps|working|proof)|^show\\b(?!.*(sections|whole))/i);
  await press(main + ".link-btn", /hint/i);
  await press(main + ".link-btn, " + main + ".btn", /show me|give up|show (the )?(solution|answer)/i);
  await wait(400);
  const root = document.querySelector(".lesson");
  const box = root.getBoundingClientRect();
  const top = box.top + scrollY, bottom = box.bottom + scrollY;
  // Cut between blocks, never through a line of text or a figure.
  const cuts = [...root.querySelectorAll("p, h1, h2, h3, li, figure, table, .widget-host, .katex-display, section, header, button")]
    .filter((e) => !e.parentElement.closest("figure, table, .widget-host, .katex-display"))
    .map((e) => e.getBoundingClientRect()).filter((r) => r.height > 0).flatMap((r) => [r.top + scrollY - 4, r.bottom + scrollY + 4]).sort((a, b) => a - b);
  const rects = [...root.querySelectorAll("p, li, figure, table, .widget-host, .katex-display")].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0);
  const solid = rects.map((r) => [r.top + scrollY, r.bottom + scrollY]);
  // The column of text, without the empty margin beside it.
  const left = Math.max(0, Math.min(...rects.map((r) => r.left)) - 24), right = Math.min(innerWidth, Math.max(...[...root.querySelectorAll("p")].map((e) => e.getBoundingClientRect().right), ...rects.filter((r) => r.width < 900).map((r) => r.right)) + 24);
  const clean = cuts.filter((y) => !solid.some(([a, b]) => y > a + 1 && y < b - 1));
  const out = [];
  for (let y = top; y < bottom - 4; ) {
    const end = clean.filter((c) => c > y + 200 && c <= y + 1500).pop() ?? clean.find((c) => c > y + 200) ?? bottom;
    out.push({ x: left, y, width: right - left, height: Math.min(end, bottom) - y });
    y = end;
  }
  return out;
})()`;

const PROBE = `((root) => {
  const faults = [];
  const add = (kind, where, what) => faults.push({ kind, where, what: String(what).replace(/\\s+/g, " ").trim().slice(0, 160) });
  const place = (el) => {
    const f = el.closest("[data-figure],[data-widget]");
    if (f) return f.dataset.figure ?? f.dataset.widget;
    const p = el.closest("[data-problem]");
    if (p) return "problem " + p.dataset.problem;
    let n = el;
    while (n && n !== document.body) {
      let s = n;
      while (s) { if (/^H[1-3]$/.test(s.tagName)) return s.textContent.trim().slice(0, 60); s = s.previousElementSibling; }
      n = n.parentElement;
    }
    return "page";
  };
  const W = document.documentElement.clientWidth;
  // A box inside something that scrolls sideways (a wide table, a long formula) is meant to stick out.
  const scrolls = (el) => { for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) { const o = getComputedStyle(n).overflowX; if (o === "auto" || o === "scroll" || o === "hidden" || o === "clip") return true; } return false; };
  if (!root && document.documentElement.scrollWidth > W + 1) add("overflow", "page", "the page is " + document.documentElement.scrollWidth + " px wide in a " + W + " px window");
  let n = 0;
  for (const el of (root ? root.querySelectorAll("*") : document.querySelectorAll("main *, .lesson *"))) {
    if (n > 8) break;
    if (el.closest("svg") && el.tagName.toLowerCase() !== "svg") continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.right > W + 2 && el.checkVisibility() && getComputedStyle(el).position !== "fixed" && !scrolls(el)) { add("overflow", place(el), "<" + el.tagName.toLowerCase() + " class=" + (el.className?.baseVal ?? el.className) + "> ends " + Math.round(r.right - W) + " px past the edge: " + el.textContent.slice(0, 60)); n++; }
  }
  const all = (sel) => (root ?? document).querySelectorAll(sel);
  for (const el of all(".katex-error")) add("katex", place(el), el.getAttribute("title") ?? el.textContent);
  for (const el of all(".widget-error")) add("broken", place(el), el.textContent);
  for (const el of all("img")) { if (el.complete && !el.naturalWidth) add("broken", place(el), "image " + el.src); if (!el.hasAttribute("alt")) add("broken", place(el), "image without alt text " + el.src); }
  const walker = document.createTreeWalker(root ?? document.querySelector("main") ?? document.body, NodeFilter.SHOW_TEXT);
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    const p = t.parentElement;
    if (!p || p.closest("script,style,annotation,code,pre,textarea,.cm-editor,.katex-mathml")) continue;
    const m = /\\{\\{|\\}\\}|\\[\\[|\\]\\]|\\$\\$|\\bNaN\\b|\\bundefined\\b|\\bInfinity\\b|[−-]0(?![.\\d\\w])|\\de[+-]?\\d|\\*\\*|:::|\\]\\((?:lesson|term|fig):/.exec(t.data);
    if (m) add("raw", place(p), t.data.slice(Math.max(0, m.index - 50), m.index + 60));
  }
  for (const svg of root ? root.querySelectorAll("svg") : document.querySelectorAll(".figure-svg svg, .widget-host svg")) {
    const frame = svg.getBoundingClientRect();
    if (frame.width < 60) continue;
    const labels = [];
    for (const t of svg.querySelectorAll("text")) {
      const s = getComputedStyle(t);
      if (s.visibility === "hidden" || s.display === "none" || Number(s.opacity) < 0.05 || !t.textContent.trim()) continue;
      const r = t.getBoundingClientRect();
      if (r.width < 1) continue;
      labels.push({ r, text: t.textContent.trim(), m: t.getCTM() });
      const past = Math.max(frame.left - r.left, r.right - frame.right, frame.top - r.top, r.bottom - frame.bottom);
      if (past > 2) add("outside", place(svg), "“" + t.textContent.trim() + "” leaves the frame by " + Math.round(past) + " px");
    }
    for (let i = 0; i < labels.length; i++) for (let j = i + 1; j < labels.length; j++) {
      const a = labels[i], b = labels[j];
      // Turned labels have boxes much larger than their letters.
      if ((a.m && Math.abs(a.m.b) > 0.05) || (b.m && Math.abs(b.m.b) > 0.05)) continue;
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
      const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      const small = Math.min(a.r.width * a.r.height, b.r.width * b.r.height);
      if (w > 3 && h > 0.35 * Math.min(a.r.height, b.r.height) && w * h > 0.12 * small && a.text !== b.text) add("overlap", place(svg), "“" + a.text + "” and “" + b.text + "”");
    }
  }
  return faults;
})`;

const BOXES = `(() => [...document.querySelectorAll("figure.figure[data-figure], .widget-host[data-widget]")].map((el, i) => {
  const r = el.getBoundingClientRect();
  return { i, name: el.dataset.figure ?? el.dataset.widget, x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height };
}))()`;

/**
 * A figure's controls, moved the way a hand would move them. `ctl.list(root)` names them; `ctl.apply(root, id, to)`
 * moves one and answers with what to give back to undo it.
 */
const CONTROLS = `window.ctl = (() => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const words = (n) => { if (!n) return ""; const c = n.cloneNode(true); c.querySelectorAll(".katex-html, annotation").forEach((x) => x.remove()); return c.textContent.replace(/\\s+/g, " ").trim(); };
  const shown = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !el.disabled && getComputedStyle(el).visibility !== "hidden"; };
  const type = (el) => el.tagName === "SELECT" ? "menu" : el.type === "range" ? "slider" : el.type === "checkbox" ? "switch" : el.getAttribute("role") === "radio" || el.getAttribute("role") === "tab" ? "option" : "button";
  const name = (el) => type(el) === "option" || type(el) === "button" ? (words(el) || el.getAttribute("aria-label") || el.title) : words(el.labels?.[0]) || el.getAttribute("aria-label") || el.title;
  const els = (root) => [...root.querySelectorAll("input[type=range], input[type=checkbox], select, button")].filter((e) => type(e) === "switch" ? !e.disabled : shown(e));
  const put = (el, v) => {
    const proto = el.tagName === "SELECT" ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value").set.call(el, v);
    el.dispatchEvent(new Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
  };
  const find = (root, id) => { const same = els(root).filter((e) => type(e) + ":" + name(e) === id.key); return same[id.nth]; };
  const list = (root) => {
    const seen = {};
    return els(root).map((el) => {
      const key = type(el) + ":" + name(el);
      const nth = seen[key] = (seen[key] ?? -1) + 1;
      return { key, nth, type: type(el), name: name(el), on: el.getAttribute("aria-checked") === "true" || el.getAttribute("aria-selected") === "true", options: el.tagName === "SELECT" ? [...el.options].map((o) => o.value) : undefined };
    });
  };
  const apply = async (root, id, to, ms = 160) => {
    const el = find(root, id);
    if (!el) return null;
    let back = null;
    if (id.type === "slider") { back = el.value; put(el, to === "min" ? el.min : to === "max" ? el.max : to); }
    else if (id.type === "menu") { back = el.value; put(el, to); }
    else { back = "click"; el.click(); }
    await wait(ms);
    return back;
  };
  const byText = async (root, text) => {
    for (const step of text.split(";").map((t) => t.trim()).filter(Boolean)) {
      const pause = /^wait (\\d+)$/.exec(step);
      if (pause) { await wait(Number(pause[1])); continue; }
      const eq = step.lastIndexOf("=");
      const label = (eq > 0 ? step.slice(0, eq) : step).trim().toLowerCase(), value = eq > 0 ? step.slice(eq + 1).trim() : "";
      const rows = list(root).filter((r) => (eq > 0 ? r.type === "slider" || r.type === "menu" : r.type !== "slider" && r.type !== "menu"));
      const hit = rows.find((r) => r.name.toLowerCase() === label) ?? rows.find((r) => r.name.toLowerCase().includes(label));
      if (!hit) return "no control called “" + step + "”. This figure has: " + list(root).map((r) => r.type + " “" + r.name + "”").join(", ");
      const el = find(root, hit);
      let v = value;
      // A slider on a log scale counts 0 to 1000 inside; find the position that shows the value asked for.
      if (hit.type === "slider" && value !== "min" && value !== "max" && el.min === "0" && el.max === "1000") {
        const num = (t) => Number(t.replace(/[^0-9.eE−-]/g, "").replace("−", "-"));
        let a = 0, b = 1000;
        for (let i = 0; i < 12; i++) { const m = Math.round((a + b) / 2); await apply(root, hit, String(m), 25); if (num(find(root, hit).getAttribute("aria-valuetext") ?? "") < Number(value)) a = m; else b = m; }
        v = String(b);
      }
      if (hit.type === "menu") v = [...el.options].find((o) => o.value === value || o.textContent.trim().toLowerCase() === value.toLowerCase())?.value ?? value;
      await apply(root, hit, v);
    }
    return "";
  };
  return { list, apply, byText };
})()`;

// ───────────────────────────── the visit ─────────────────────────────

type Fault = { page: string; kind: string; where: string; what: string };

let states = 0;

/**
 * Animations at about a dozen frames a second. A still picture looks the same, and thirty pages running at
 * sixty frames take the whole machine away from everybody else's checks.
 */
const CALM = `(() => {
  const raf = window.requestAnimationFrame.bind(window), cancel = window.cancelAnimationFrame.bind(window);
  const waiting = new Map();
  let last = 0;
  window.requestAnimationFrame = (f) => {
    const id = ++last;
    waiting.set(id, { t: setTimeout(() => { waiting.set(id, { r: raf((now) => { waiting.delete(id); f(now); }) }); }, 70) });
    return id;
  };
  window.cancelAnimationFrame = (id) => {
    const w = waiting.get(id);
    if (!w) return;
    waiting.delete(id);
    if (w.r !== undefined) cancel(w.r); else clearTimeout(w.t);
  };
})()`;

async function visit(chrome: Chrome, id: string, isLesson: boolean): Promise<Fault[]> {
  const faults: Fault[] = [];
  const seen = new Set<string>();
  const add = (kind: string, where: string, what: string) => {
    const key = `${kind}|${where}|${what}`;
    if (!seen.has(key)) { seen.add(key); faults.push({ page: id, kind, where, what }); }
  };
  const page = await chrome.page((method, p) => {
    if (method === "Runtime.exceptionThrown") add("console", "page", p.exceptionDetails?.exception?.description?.split("\n")[0] ?? p.exceptionDetails?.text ?? "exception");
    else if (method === "Runtime.consoleAPICalled" && p.type === "error") add("console", "page", (p.args ?? []).map((a: Json) => a.value ?? a.description ?? "").join(" ").slice(0, 200));
    else if (method === "Log.entryAdded" && p.entry?.level === "error" && !/favicon/.test(p.entry.url ?? "")) add("console", "page", `${p.entry.text} ${p.entry.url ?? ""}`);
  });
  try {
    const phone = width < 768;
    await page.call("Page.addScriptToEvaluateOnNewDocument", { source: CALM });
    await page.call("Emulation.setDeviceMetricsOverride", { width, height: phone ? 844 : 900, deviceScaleFactor: phone ? 2 : 1.5, mobile: phone });
    if (phone) await page.call("Emulation.setTouchEmulationEnabled", { enabled: true });
    await page.call("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: dark ? "dark" : "light" }] });
    const run = async (expression: string, ms = 60_000) => {
      const r = await page.call("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, ms);
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    };
    await page.call("Page.navigate", { url: `${base}?scratch#/${isLesson ? `lesson/${id}` : id}` });
    const ready = isLesson ? `!!document.querySelector(".lesson .lesson-title")` : `!!document.querySelector("main")?.textContent?.trim()`;
    let up = false;
    for (let i = 0; i < 300 && !(up = await run(ready).catch(() => false)); i++) await Bun.sleep(100);
    if (!up) { add("broken", "page", "did not open"); return faults; }
    // The app keeps to the light theme until the reader chooses the dark one, whatever the system says.
    if (dark) await run(`document.documentElement.dataset.theme = "night"`);
    await run(WALK, 120_000);
    if (!only) for (const f of (await run(`${PROBE}()`)) as { kind: string; where: string; what: string }[]) add(f.kind, f.where, f.what);
    if (evaluate) console.log(`${id}: ${JSON.stringify(await run(evaluate), null, 1)}`);
    await run(CONTROLS);
    if (!noShots || sweep) {
      const dir = join(out, id.replace(/[/?=&]/g, "_"));
      mkdirSync(dir, { recursive: true });
      const shoot = async (file: string, clip: { x: number; y: number; width: number; height: number }) => {
        const { data } = await page.call("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { ...clip, scale: 1 } }, 90_000);
        writeFileSync(join(dir, file), Buffer.from(data, "base64"));
      };
      for (const b of (await run(BOXES)) as { i: number; name: string; x: number; y: number; w: number; h: number }[]) {
        if (b.w < 2 || b.h < 2 || (only && b.name !== only)) continue;
        const stem = `${String(b.i + 1).padStart(2, "0")}-${b.name}`;
        const el = `document.querySelectorAll("figure.figure[data-figure], .widget-host[data-widget]")[${b.i}]`;
        // The figure may have grown or shrunk since the page was measured.
        const picture = async (file: string) => {
          const r = await run(`(() => { const r = ${el}.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; })()`);
          await shoot(file, { x: Math.max(0, r.x - 8), y: Math.max(0, r.y - 8), width: r.w + 16, height: r.h + 16 });
        };
        // Figures only run while they are on screen, and the page's own bar must not lie over them.
        await run(`document.querySelector(".topbar")?.style.setProperty("position", "static")`);
        const show = () => run(`${el}.scrollIntoView({ block: "center" })`);
        await show();
        if (!noShots) await picture(`${stem}.png`);
        // Without --only the whole page has been checked already.
        if (only) for (const f of (await run(`${PROBE}(${el})`)) as { kind: string; what: string }[]) add(f.kind, b.name, f.what);
        if (setup) {
          await show(); // the picture before this one leaves the page scrolled away
          const problem = await run(`ctl.byText(${el}, ${JSON.stringify(setup)})`);
          if (problem) console.log(`${id}/${b.name}: ${problem}`);
          await Bun.sleep(150);
          for (const f of await run(`${PROBE}(${el})`)) add(f.kind, `${b.name} [${setup}]`, f.what);
          await picture(`${stem}~set.png`);
        }
        if (!sweep || !(await run(`!!${el}.dataset.widget`))) continue;
        const known = new Set(((await run(`${PROBE}(${el})`)) as Json[]).map((f) => `${f.kind}|${f.what}`));
        const check = async (state: string, always: boolean) => {
          let fresh = 0;
          for (const f of (await run(`${PROBE}(${el})`)) as { kind: string; what: string }[]) {
            if (known.has(`${f.kind}|${f.what}`)) continue;
            fresh++;
            add(f.kind, `${b.name} [${state}]`, f.what);
          }
          if (!noShots && (always || fresh)) await picture(`${stem}~${state.replace(/[^\w.+=−-]+/g, "_").slice(0, 70)}.png`);
          states++;
        };
        type Control = { key: string; nth: number; type: string; name: string; on: boolean; options?: string[] };
        const list = async () => ((await run(`ctl.list(${el})`)) as Control[]).filter((c) => !/reset|erase|clear|restart|download|copy/i.test(c.name));
        const move = async (c: Control, to: string, ms = 160) => {
          await show();
          return (await run(`ctl.apply(${el}, ${JSON.stringify(c)}, ${JSON.stringify(to)}, ${ms})`)) as string | null;
        };
        const sliders = async (under: string) => {
          for (const c of (await list()).filter((c) => c.type === "slider")) {
            const was = await move(c, "min");
            if (was === null) continue;
            await check(`${under}${c.name}=min`, !under);
            await move(c, "max");
            await check(`${under}${c.name}=max`, !under);
            await move(c, was);
          }
        };
        await sliders("");
        const first = await list();
        for (const c of first.filter((c) => c.type === "menu")) for (const o of c.options ?? []) {
          const was = await move(c, o);
          await check(`${c.name}=${o}`, true);
          await sliders(`${c.name}=${o}, `);
          if (was !== null) await move(c, was);
        }
        const options = first.filter((c) => c.type === "option");
        for (const c of options.filter((c) => !c.on)) {
          if ((await move(c, "")) === null) continue;
          await check(c.name, true);
          await sliders(`${c.name}, `);
        }
        for (const c of options.filter((c) => c.on)) await move(c, "");
        for (const c of first.filter((c) => c.type === "switch")) { await move(c, ""); await check(`${c.name} toggled`, true); await move(c, ""); }
        for (const c of first.filter((c) => c.type === "button")) { if ((await move(c, "", 700)) !== null) await check(`pressed ${c.name}`, true); }
      }
      if (slices) {
        // The bar that stays at the top of a phone's screen would lie across the picture.
        await run(`document.querySelector(".topbar")?.style.setProperty("position", "static")`);
        const cuts = (await run(OPEN)) as { x: number; y: number; width: number; height: number }[];
        await page.call("Emulation.setDeviceMetricsOverride", { width, height: width < 768 ? 844 : 900, deviceScaleFactor: 1, mobile: width < 768 });
        for (const [i, c] of cuts.entries()) await shoot(`page-${String(i + 1).padStart(2, "0")}.png`, c);
      }
      if (full) {
        const height = await run("document.documentElement.scrollHeight");
        await shoot("page.png", { x: 0, y: 0, width, height: Math.min(height, 16_000) });
      }
    }
  } catch (err) {
    add("broken", "page", `the visit failed: ${(err as Error).message}`);
  } finally {
    await page.close().catch(() => {});
  }
  return faults;
}

const course = JSON.parse(readFileSync("src/generated/course.json", "utf8")) as { lessons: Record<string, { id: string }> };
const known = new Set(Object.values(course.lessons).map((l) => l.id));
const isLesson = !pages;
const todo = pages ? pages.split(",") : argv.length ? argv : [...known];
for (const id of todo) if (isLesson && !known.has(id)) { console.error(`no lesson called ${id}`); process.exit(2); }

mkdirSync(out, { recursive: true });
const chrome = new Chrome();
await chrome.start();
const all: Fault[] = [];
let done = 0;
const queue = [...todo];
const started = Date.now();
await Promise.all(Array.from({ length: Math.min(jobs, queue.length) }, async () => {
  for (let id = queue.shift(); id !== undefined; id = queue.shift()) {
    const faults = await visit(chrome, id, isLesson);
    all.push(...faults);
    done++;
    if (done % 20 === 0) console.error(`${done}/${todo.length} pages, ${Math.round((Date.now() - started) / 1000)} s`);
  }
}));
chrome.stop();
all.sort((a, b) => todo.indexOf(a.page) - todo.indexOf(b.page) || a.kind.localeCompare(b.kind));
writeFileSync(join(out, "faults.json"), JSON.stringify(all, null, 1));
const count: Record<string, number> = {};
for (const f of all) count[f.kind] = (count[f.kind] ?? 0) + 1;
console.log(`${done} pages${states ? `, ${states} states of figures,` : ""} at ${width} px in ${Math.round((Date.now() - started) / 1000)} s · ${all.length} possible faults ${JSON.stringify(count)} · ${join(out, "faults.json")}`);
for (const f of all.filter((f) => f.kind !== "outside" && f.kind !== "overlap").slice(0, 40)) console.log(`${f.page} · ${f.kind} · ${f.where} · ${f.what}`);
process.exit(0);
