// Handoff tool (not part of the app; see docs/handoff/craft-iss.md): compare two PNG screenshots of the same size. Prints how many pixels differ and where; writes a
// picture of the differences (white where they differ by more than the threshold).
//   bun pngdiff.ts a.png b.png out.png [threshold 0-255]
import { readFileSync, writeFileSync } from "node:fs";
import { deflateSync, inflateSync } from "node:zlib";

function read(path: string): { w: number; h: number; px: Uint8Array } {
  const b = readFileSync(path);
  let o = 8;
  let w = 0, h = 0, depth = 0, type = 0;
  const idat: Buffer[] = [];
  while (o < b.length) {
    const len = b.readUInt32BE(o);
    const tag = b.toString("ascii", o + 4, o + 8);
    const data = b.subarray(o + 8, o + 8 + len);
    if (tag === "IHDR") { w = data.readUInt32BE(0); h = data.readUInt32BE(4); depth = data[8]!; type = data[9]!; }
    else if (tag === "IDAT") idat.push(data);
    o += 12 + len;
  }
  if (depth !== 8 || (type !== 6 && type !== 2)) throw new Error(`unsupported png ${depth}/${type}`);
  const bpp = type === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = w * bpp;
  const out = new Uint8Array(w * h * 4);
  const prev = new Uint8Array(stride);
  const cur = new Uint8Array(stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)]!;
    for (let i = 0; i < stride; i++) {
      const x = raw[y * (stride + 1) + 1 + i]!;
      const a = i >= bpp ? cur[i - bpp]! : 0;
      const up = prev[i]!;
      const c = i >= bpp ? prev[i - bpp]! : 0;
      let v = x;
      if (f === 1) v = x + a;
      else if (f === 2) v = x + up;
      else if (f === 3) v = x + ((a + up) >> 1);
      else if (f === 4) { const p = a + up - c; const pa = Math.abs(p - a), pb = Math.abs(p - up), pc = Math.abs(p - c); v = x + (pa <= pb && pa <= pc ? a : pb <= pc ? up : c); }
      cur[i] = v & 255;
    }
    for (let x = 0; x < w; x++) {
      out[(y * w + x) * 4] = cur[x * bpp]!;
      out[(y * w + x) * 4 + 1] = cur[x * bpp + 1]!;
      out[(y * w + x) * 4 + 2] = cur[x * bpp + 2]!;
      out[(y * w + x) * 4 + 3] = bpp === 4 ? cur[x * bpp + 3]! : 255;
    }
    prev.set(cur);
  }
  return { w, h, px: out };
}
function crc(buf: Uint8Array): number {
  let c = ~0;
  for (const x of buf) { c ^= x; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); }
  return ~c >>> 0;
}
function write(path: string, w: number, h: number, grey: Uint8Array) {
  const raw = Buffer.alloc((w + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w + 1)] = 0; raw.set(grey.subarray(y * w, (y + 1) * w), y * (w + 1) + 1); }
  const chunk = (tag: string, data: Buffer) => { const head = Buffer.alloc(8); head.writeUInt32BE(data.length, 0); head.write(tag, 4, "ascii"); const tail = Buffer.alloc(4); tail.writeUInt32BE(crc(Buffer.concat([head.subarray(4), data])), 0); return Buffer.concat([head, data, tail]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 0;
  writeFileSync(path, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]));
}
const [pa, pb, out, th] = process.argv.slice(2);
const A = read(pa!), B = read(pb!);
if (A.w !== B.w || A.h !== B.h) { console.log(`sizes differ: ${A.w}x${A.h} vs ${B.w}x${B.h}`); process.exit(1); }
const T = Number(th ?? 40);
const grey = new Uint8Array(A.w * A.h);
let n = 0, max = 0;
const cells = new Map<string, number>();
for (let i = 0; i < A.w * A.h; i++) {
  const d = Math.max(Math.abs(A.px[i * 4]! - B.px[i * 4]!), Math.abs(A.px[i * 4 + 1]! - B.px[i * 4 + 1]!), Math.abs(A.px[i * 4 + 2]! - B.px[i * 4 + 2]!));
  if (d > max) max = d;
  if (d > T) { n++; grey[i] = 255; const key = `${Math.floor((i % A.w) / 100) * 100},${Math.floor(i / A.w / 100) * 100}`; cells.set(key, (cells.get(key) ?? 0) + 1); }
  else grey[i] = Math.min(90, d * 2);
}
console.log(`${A.w}x${A.h}: ${n} pixels differ by more than ${T} (largest difference ${max})`);
console.log([...cells].sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, v]) => `${k}: ${v}`).join("  |  "));
if (out) write(out, A.w, A.h, grey);
