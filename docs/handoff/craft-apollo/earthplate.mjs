// Screenshots the Home page with its spacecraft hidden, to use as a backdrop in harness pages (the dev server must be running on :5173).
//   node --experimental-websocket docs/handoff/craft-apollo/earthplate.mjs 1440 900 <dir>/earth-1440.png 2
//   node --experimental-websocket docs/handoff/craft-apollo/earthplate.mjs 390 844 <dir>/earth-390.png 2
import { chromePort } from "~/.claude/skills/anatomy/scripts/chrome-port.mjs";
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [width, height, out, scaleArg] = process.argv.slice(2);
const scale = Number(scaleArg ?? 1);
const binary = ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium"].find((p) => existsSync(p));
const profile = mkdtempSync(join(tmpdir(), "plate-"));
const chrome = spawn(binary, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "about:blank"]);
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
  socket.onmessage = (message) => {
    const data = JSON.parse(message.data);
    if (data.id && pending.has(data.id)) {
      pending.get(data.id)(data);
      pending.delete(data.id);
    }
  };
  await new Promise((done) => (socket.onopen = done));
  const send = (method, params = {}) =>
    new Promise((done) => {
      const call = ++id;
      pending.set(call, done);
      socket.send(JSON.stringify({ id: call, method, params }));
    });
  const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
  await send("Runtime.enable");
  await send("Page.enable");
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: Number(width), height: Number(height), deviceScaleFactor: scale, mobile: Number(width) < 600 });
  await send("Page.navigate", { url: "http://localhost:5173/?scratch&craft=iss&treatment=paper#/" });
  await sleep(9000);
  await send("Runtime.evaluate", { expression: `document.querySelectorAll('.home-craft').forEach(e=>e.style.visibility='hidden')` });
  await sleep(300);
  const shot = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: Number(width), height: Number(height), scale: 1 } });
  writeFileSync(out, Buffer.from(shot.result.data, "base64"));
  console.log("saved", out);
  socket.close();
  finish(0);
} catch (error) {
  console.error(error);
  finish(1);
}
