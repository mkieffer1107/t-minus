/**
 * Frame builders for the serial-waveforms figure: the logic levels of UART,
 * I²C and SPI lines while one byte goes across, plus labelled time slots.
 *
 * Time is measured in bit periods (UART: 1/baud; I²C: one SCL period; SPI:
 * one SCLK period). A line is a list of segments [t0, t1, level] with level
 * 1 (high), 0 (low) or 0.5 (released / high impedance).
 */

export type Level = 0 | 0.5 | 1;
export interface Segment { t0: number; t1: number; level: Level }
export interface Line {
  name: string;
  segs: Segment[];
  /** Times at which the receiver samples this line. */
  samples?: number[];
  /** Open-drain line: rising edges are slow (pull-up charges the bus capacitance). */
  openDrain?: boolean;
}
export interface Slot {
  t0: number;
  t1: number;
  /** Short label drawn above the slot ("b3", "ACK", "S"). */
  label: string;
  /** Bit value shown under the label, if the slot is one bit. */
  bit?: 0 | 1;
  /** One sentence about this slot. */
  desc: string;
  /** Who drives the data line during this slot. */
  who?: "controller" | "peripheral";
}
export interface Group { t0: number; t1: number; label: string }
export interface Frame { lines: Line[]; slots: Slot[]; groups: Group[]; t1: number }

export const bitOf = (byte: number, i: number): 0 | 1 => ((byte >> i) & 1) as 0 | 1;

/** Turn a list of (time, level) changes into segments ending at tEnd. */
export function toSegments(changes: [number, Level][], tEnd: number): Segment[] {
  const out: Segment[] = [];
  for (let k = 0; k < changes.length; k++) {
    const [t0, level] = changes[k]!;
    const t1 = k + 1 < changes.length ? changes[k + 1]![0] : tEnd;
    if (t1 <= t0) continue;
    const last = out[out.length - 1];
    if (last && last.level === level) last.t1 = t1;
    else out.push({ t0, t1, level });
  }
  return out;
}

/** UART, 8N1: idle high, start bit (low), 8 data bits LSB first, stop bit (high). */
export function uartFrame(byte: number): Frame {
  const changes: [number, Level][] = [[0, 1], [1, 0]];
  for (let i = 0; i < 8; i++) changes.push([2 + i, bitOf(byte, i)]);
  changes.push([10, 1]);
  const slots: Slot[] = [
    { t0: 0, t1: 1, label: "idle", desc: "Idle: with nothing to send, the line rests high (logic 1)." },
    { t0: 1, t1: 2, label: "S", bit: 0, desc: "Start bit: the falling edge tells the receiver a byte is coming and starts its bit timer. Most receivers look again half a bit later, to check that the line is still low and the edge wasn't a glitch." },
  ];
  for (let i = 0; i < 8; i++) {
    slots.push({
      t0: 2 + i, t1: 3 + i, label: `D${i}`, bit: bitOf(byte, i),
      desc: `Data bit ${i}${i === 0 ? " (least significant, sent first)" : i === 7 ? " (most significant, sent last)" : ""} = ${bitOf(byte, i)}. The receiver samples it in the middle of the bit, timed from the start edge.`,
    });
  }
  slots.push({ t0: 10, t1: 11, label: "P", bit: 1, desc: "Stop bit: the line goes back high for at least one bit, so the next start edge can be seen." });
  slots.push({ t0: 11, t1: 12, label: "idle", desc: "Idle again. 10 bit periods carried 8 bits of data: 80% efficiency." });
  return {
    lines: [{ name: "TX → RX", segs: toSegments(changes, 12), samples: [1.5, ...Array.from({ length: 8 }, (_, i) => 2.5 + i), 10.5] }],
    slots,
    groups: [
      { t0: 1, t1: 2, label: "start" },
      { t0: 2, t1: 10, label: "data, LSB first" },
      { t0: 10, t1: 11, label: "stop" },
    ],
    t1: 12,
  };
}

/** I²C write of one data byte to a device at a 7-bit address: S, addr+W, ACK, data, ACK, P. */
export function i2cFrame(byte: number, address = 0x68): Frame {
  const bits: { v: 0 | 1; label: string; who: "controller" | "peripheral"; desc: string }[] = [];
  for (let i = 6; i >= 0; i--) {
    bits.push({ v: bitOf(address, i), label: `A${i}`, who: "controller", desc: `Address bit ${i} = ${bitOf(address, i)}. Every device on the bus listens; only the one whose address matches will answer.` });
  }
  bits.push({ v: 0, label: "W", who: "controller", desc: "Read/write bit: 0 means the controller is about to write." });
  bits.push({ v: 0, label: "ACK", who: "peripheral", desc: "Acknowledge: the controller releases SDA and the addressed device pulls it low. No device, no ACK (a NACK)." });
  for (let i = 7; i >= 0; i--) {
    bits.push({ v: bitOf(byte, i), label: `D${i}`, who: "controller", desc: `Data bit ${i} = ${bitOf(byte, i)}${i === 7 ? " (most significant, sent first)" : ""}. It changes while SCL is low and must hold still while SCL is high.` });
  }
  bits.push({ v: 0, label: "ACK", who: "peripheral", desc: "The device acknowledges the data byte by pulling SDA low on the ninth clock." });

  const scl: [number, Level][] = [[0, 1], [1, 0]];
  const sda: [number, Level][] = [[0, 1], [0.5, 0]];
  const slots: Slot[] = [
    { t0: 0, t1: 0.5, label: "", desc: "Idle: nobody pulls either line, so the pull-up resistors hold both high." },
    { t0: 0.5, t1: 1, label: "S", desc: "START: SDA falls while SCL is high. Data never changes while SCL is high, so this pattern is unmistakable." },
  ];
  const samples: number[] = [];
  bits.forEach((b, i) => {
    const a = 1 + i;
    sda.push([a + 0.08, b.v]);
    scl.push([a + 0.5, 1], [a + 1, 0]);
    samples.push(a + 0.75);
    slots.push({ t0: a, t1: a + 1, label: b.label, bit: b.v, desc: b.desc, who: b.who });
  });
  const e = 1 + bits.length; // 19
  sda.push([e + 0.08, 0], [e + 0.75, 1]);
  scl.push([e + 0.5, 1]);
  slots.push({ t0: e, t1: e + 1, label: "P", desc: "STOP: SDA rises while SCL is high. The bus is free again." });
  slots.push({ t0: e + 1, t1: e + 1.5, label: "", desc: "Idle. About 20 clock periods moved one byte of data: 9 clocks for the address, 9 for the data, and about one each for START and STOP." });
  return {
    lines: [
      { name: "SCL", segs: toSegments(scl, e + 1.5), openDrain: true },
      { name: "SDA", segs: toSegments(sda, e + 1.5), samples, openDrain: true },
    ],
    slots,
    groups: [
      { t0: 1, t1: 8, label: `address 0x${address.toString(16).toUpperCase()}` },
      { t0: 8, t1: 9, label: "W" },
      { t0: 9, t1: 10, label: "ACK" },
      { t0: 10, t1: 18, label: "data, MSB first" },
      { t0: 18, t1: 19, label: "ACK" },
    ],
    t1: e + 1.5,
  };
}

/** SPI mode 0: CS low, 8 clocks, data MSB first, sampled on rising SCLK edges; MISO released when CS is high. */
export function spiFrame(byte: number, reply = 0x68): Frame {
  const sclk: [number, Level][] = [[0, 0]];
  const mosi: [number, Level][] = [[0, 0]];
  const miso: [number, Level][] = [[0, 0.5]];
  const slots: Slot[] = [
    { t0: 0, t1: 0.5, label: "", desc: "Idle: chip select is high, so this chip ignores the clock and has released its MISO output." },
    { t0: 0.5, t1: 1, label: "CS↓", desc: "Chip select goes low: this chip, and only this one, is now listening. It drives MISO from here on." },
  ];
  const samples: number[] = [];
  miso.push([0.5, bitOf(reply, 7)]);
  for (let k = 0; k < 8; k++) {
    const i = 7 - k;
    const a = 1 + k;
    mosi.push([a, bitOf(byte, i)]);
    if (k > 0) miso.push([a, bitOf(reply, i)]);
    sclk.push([a + 0.5, 1], [a + 1, 0]);
    samples.push(a + 0.5);
    slots.push({
      t0: a, t1: a + 1, label: `D${i}`, bit: bitOf(byte, i),
      desc: `Bit ${i}: MOSI carries ${bitOf(byte, i)} to the chip while MISO brings ${bitOf(reply, i)} back, both sampled on the rising clock edge. Every clock moves one bit each way.`,
    });
  }
  miso.push([9.5, 0.5]);
  slots.push({ t0: 9, t1: 10, label: "CS↑", desc: "Chip select goes high: the transfer is over and the chip lets go of MISO so another chip can use it." });
  return {
    lines: [
      { name: "CS", segs: toSegments([[0, 1], [0.5, 0], [9.5, 1]], 10.5) },
      { name: "SCLK", segs: toSegments(sclk, 10.5) },
      { name: "MOSI", segs: toSegments(mosi, 10.5), samples },
      { name: "MISO", segs: toSegments(miso, 10.5), samples },
    ],
    slots,
    groups: [{ t0: 1, t1: 9, label: "8 clocks, MSB first, one bit each way per clock" }],
    t1: 10.5,
  };
}

/**
 * Voltage (0–1) of an open-drain line: falls fast when pulled low, rises as
 * 1 − e^(−t/τ) when released. τ is in the same time unit as the segments.
 */
export function openDrainWave(segs: Segment[], tau: number, n = 900): [number, number][] {
  const tEnd = segs[segs.length - 1]?.t1 ?? 1;
  const dt = tEnd / n;
  const fall = Math.min(0.004, tau / 50 + 1e-6);
  const pts: [number, number][] = [];
  let v = segs[0]?.level ?? 1;
  let k = 0;
  for (let j = 0; j <= n; j++) {
    const t = j * dt;
    while (k < segs.length - 1 && t >= segs[k]!.t1) k++;
    const target = segs[k]!.level;
    const tc = target < v ? fall : Math.max(tau, 1e-6);
    v = target + (v - target) * Math.exp(-dt / tc);
    pts.push([t, v]);
  }
  return pts;
}

/** I²C rise time between 30 % and 70 % of the supply, for a pull-up R charging a bus capacitance C. */
export const i2cRiseTime = (R: number, Cbus: number) => R * Cbus * Math.log(0.7 / 0.3);

/** Parse "0x4B", "75", "0b01001011" or a single character. Returns null if it is not a byte. */
export function parseByte(s: string): number | null {
  const t = s.trim();
  if (t.length === 1 && !/[0-9]/.test(t)) {
    const c = t.charCodeAt(0);
    return c < 256 ? c : null;
  }
  let v: number;
  if (/^0x[0-9a-f]{1,2}$/i.test(t)) v = parseInt(t.slice(2), 16);
  else if (/^0b[01]{1,8}$/i.test(t)) v = parseInt(t.slice(2), 2);
  else if (/^[0-9]{1,3}$/.test(t)) v = parseInt(t, 10);
  else return null;
  return v >= 0 && v <= 255 ? v : null;
}
