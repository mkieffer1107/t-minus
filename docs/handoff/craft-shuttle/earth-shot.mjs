// A screenshot of the Home page with the craft drawing hidden (the Earth, the name, the buttons), to lay a trial
// drawing over in a harness before the craft has an entry in the cast list.
//
//   node --experimental-websocket docs/handoff/craft-shuttle/earth-shot.mjs <width> <height> <out.png> [scale]
//   e.g. … 1440 900 earth-1440x900.png 1      and      … 390 844 earth-390x844.png 2
//
// Needs the dev server already running on :5173 (never start or stop it), Google Chrome in /Applications, and the
// small helper chrome-port.mjs that ships with the capture script named in the brief. It loads Home, waits 9 s for
// the day's satellite picture, hides `.home-craft` and saves the window. Both runs worked on 15 November 2026.
import { chromePort } from "~/.claude/skills/anatomy/scripts/chrome-port.mjs";
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [w, h, out, scale = "1"] = process.argv.slice(2);
const url = "http://localhost:5173/?scratch&craft=iss&treatment=paper#/";
const profile = mkdtempSync(join(tmpdir(), "earth-shot-"));
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "about:blank"]);
const port = await chromePort(chrome, profile);
const finish = (code) => {
  chrome.kill("SIGKILL");
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {}
  process.exit(code);
};
try {
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  socket.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) {
      pending.get(d.id)(d);
      pending.delete(d.id);
    }
  };
  await new Promise((done) => (socket.onopen = done));
  const send = (method, params = {}) =>
    new Promise((done) => {
      const c = ++id;
      pending.set(c, done);
      socket.send(JSON.stringify({ id: c, method, params }));
    });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  await send("Runtime.enable");
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: Number(w), height: Number(h), deviceScaleFactor: Number(scale), mobile: Number(w) < 600 });
  await send("Page.navigate", { url });
  await sleep(9000);
  await send("Runtime.evaluate", { expression: `(()=>{const s=document.createElement('style');s.textContent='.home-craft{display:none!important}';document.head.appendChild(s)})()` });
  await sleep(600);
  const shot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(out, Buffer.from(shot.result.data, "base64"));
  console.log("saved", out);
  socket.close();
  finish(0);
} catch (e) {
  console.error(e);
  finish(1);
}
