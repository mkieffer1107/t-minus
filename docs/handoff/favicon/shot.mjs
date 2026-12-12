#!/usr/bin/env node
// Render a page, or one element of it, to a PNG with headless Chrome. No dependencies:
// needs Node 22+ (built-in WebSocket) and Google Chrome (or CHROME_PATH).
//
//   node shot.mjs <url | file> --out x.png [--w 800] [--h 600] [--scale 1] [--theme light|dark]
//                              [--transparent] [--select <css>] [--pad 0] [--wait 600]
//
// --select clips to that element's box exactly (plus --pad); without it the viewport is captured.
// --transparent keeps the alpha channel. Rendering is in software (--disable-gpu): on the GPU Chrome
// anti-aliases paths with four samples, which gives coarse and slightly lopsided edges at 16 px.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const argv = process.argv.slice(2);
const o = { w: 800, h: 600, scale: 1, wait: 600, pad: 0 };
const rest = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "--out") o.out = argv[++i];
  else if (a === "--w") o.w = Number(argv[++i]);
  else if (a === "--h") o.h = Number(argv[++i]);
  else if (a === "--scale") o.scale = Number(argv[++i]);
  else if (a === "--theme") o.theme = argv[++i];
  else if (a === "--transparent") o.transparent = true;
  else if (a === "--select") o.select = argv[++i];
  else if (a === "--pad") o.pad = Number(argv[++i]);
  else if (a === "--wait") o.wait = Number(argv[++i]);
  else rest.push(a);
}
if (!rest[0]) {
  console.error("usage: node shot.mjs <url | file> --out x.png [--w] [--h] [--scale] [--theme] [--transparent] [--select] [--pad] [--wait]");
  process.exit(1);
}
const url = /^https?:|^file:|^data:/.test(rest[0]) ? rest[0] : pathToFileURL(resolve(rest[0])).href;
const out = resolve(o.out ?? "shot.png");
const binary = [process.env.CHROME_PATH, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium", "/usr/bin/google-chrome", "/usr/bin/chromium"].find((p) => p && existsSync(p));
if (!binary) {
  console.error("No Chrome found. Set CHROME_PATH.");
  process.exit(1);
}
const profile = mkdtempSync(join(tmpdir(), "favicon-shot-"));
const chrome = spawn(binary, [
  "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
  "--hide-scrollbars", "--allow-file-access-from-files", "--disable-gpu", "--disable-gpu-rasterization", "--force-color-profile=srgb", "about:blank",
]);
const finish = (code) => {
  chrome.kill("SIGKILL");
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
  process.exit(code);
};
const port = await new Promise((done, fail) => {
  let text = "";
  const timer = setTimeout(() => fail(new Error("Chrome did not start")), 20000);
  chrome.stderr.on("data", (chunk) => {
    text += chunk;
    const match = text.match(/DevTools listening on ws:\/\/[^:]+:(\d+)\//);
    if (match) { clearTimeout(timer); done(Number(match[1])); }
  });
  chrome.on("error", fail);
}).catch((error) => { console.error(error); finish(1); });

try {
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const problems = [];
  socket.onmessage = (message) => {
    const data = JSON.parse(message.data);
    if (data.id && pending.has(data.id)) { pending.get(data.id)(data); pending.delete(data.id); }
    else if (data.method === "Runtime.exceptionThrown") problems.push(`exception: ${data.params.exceptionDetails.exception?.description ?? data.params.exceptionDetails.text}`.slice(0, 400));
  };
  await new Promise((ready) => (socket.onopen = ready));
  const send = (method, params = {}) => new Promise((done) => { const call = ++id; pending.set(call, done); socket.send(JSON.stringify({ id: call, method, params })); });
  const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;
  await send("Runtime.enable");
  await send("Page.enable");
  if (o.theme) await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: o.theme }] });
  await send("Emulation.setDeviceMetricsOverride", { width: o.w, height: o.h, deviceScaleFactor: o.scale, mobile: false });
  if (o.transparent) await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
  const navigation = await send("Page.navigate", { url });
  if (navigation.error || navigation.result?.errorText) throw new Error(`Navigation failed: ${navigation.error?.message ?? navigation.result.errorText}`);
  await new Promise((r) => setTimeout(r, o.wait));
  let clip = { x: 0, y: 0, width: o.w, height: o.h, scale: 1 };
  if (o.select) {
    const box = await evaluate(`(()=>{const el=document.querySelector(${JSON.stringify(o.select)});if(!el)return null;const r=el.getBoundingClientRect();return {x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height}})()`);
    if (!box) throw new Error(`not found: ${o.select}`);
    clip = { x: box.x - o.pad, y: box.y - o.pad, width: box.w + 2 * o.pad, height: box.h + 2 * o.pad, scale: 1 };
  }
  const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip });
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, Buffer.from(shot.result.data, "base64"));
  console.log(`saved ${out} (${clip.width} x ${clip.height} CSS px at ${o.scale}x)`);
  if (problems.length) console.log(problems.join("\n"));
  socket.close();
  finish(0);
} catch (error) {
  console.error(error);
  finish(1);
}
