import { useEffect, useMemo, useRef, useState } from "react";
import { Button, C, Figure, Label, M, Readout, Segmented, Slider, Svg } from "../lib";
import { i2cFrame, i2cRiseTime, openDrainWave, parseByte, spiFrame, uartFrame, type Frame } from "./_e5-serial";

/**
 * One byte on three buses. Type a byte; see the UART, I²C or SPI lines bit by
 * bit with the framing labelled. Step through the slots (or click one) to read
 * what each bit is for. In I²C mode the rising edges are drawn as the RC charge
 * of the bus capacitance through the pull-up, so a weak pull-up visibly fails.
 */

type Bus = "uart" | "i2c" | "spi";
const W = 680;
const L = 78; // left margin for line names
const R_MARGIN = 14;
const TOP = 40; // room for slot labels
const ROW = 64;
const AMP = 34;
const C_BUS = 200e-12; // assumed I²C bus capacitance, F
// One I²C write, counted as the lesson counts it: 9 clocks for the address, 9 for the data byte, about 1 each for START and STOP.
// (frame.t1 also takes in the idle half-periods drawn at both ends.)
const I2C_WRITE_CLOCKS = 9 + 9 + 2;

export default function SerialWaveforms({ bus: bus0 = "uart", byte: byte0 = 0x4b }: { bus?: Bus; byte?: number }) {
  const [bus, setBus] = useState<Bus>(bus0 === "i2c" || bus0 === "spi" ? bus0 : "uart");
  const [text, setText] = useState(`0x${(byte0 & 255).toString(16).toUpperCase().padStart(2, "0")}`);
  const [byte, setByte] = useState(byte0 & 255);
  const [cursor, setCursor] = useState(1);
  const [baud, setBaud] = useState<9600 | 115200>(9600);
  const [i2cHz, setI2cHz] = useState<100000 | 400000>(100000);
  const [rPull, setRPull] = useState(4700);
  const [spiMHz, setSpiMHz] = useState<1 | 8>(1);

  const frame: Frame = useMemo(() => (bus === "uart" ? uartFrame(byte) : bus === "i2c" ? i2cFrame(byte) : spiFrame(byte)), [bus, byte]);
  const cur = Math.min(Math.max(0, cursor), frame.slots.length - 1);
  const slot = frame.slots[cur]!;

  const bitTime = bus === "uart" ? 1 / baud : bus === "i2c" ? 1 / i2cHz : 1 / (spiMHz * 1e6); // s per unit
  const tauUnits = i2cRiseTime(rPull, C_BUS) / Math.log(0.7 / 0.3) / bitTime; // RC in bit periods
  const tRise = i2cRiseTime(rPull, C_BUS);
  const tRiseMax = i2cHz === 100000 ? 1000e-9 : 300e-9;

  const sx = (t: number) => L + (t / frame.t1) * (W - L - R_MARGIN);
  const H = TOP + frame.lines.length * ROW + 34;
  const yOf = (row: number, v: number) => TOP + row * ROW + 8 + (1 - v) * AMP;

  const waves = useMemo(
    () => (bus === "i2c" ? frame.lines.map((ln) => openDrainWave(ln.segs, tauUnits)) : null),
    [bus, frame, tauUnits],
  );

  // On a phone the drawing is wider than the figure: keep the slot being read in view.
  const scroller = useRef<HTMLDivElement>(null);
  const [x0, x1] = [sx(slot.t0), sx(slot.t1)];
  useEffect(() => {
    const el = scroller.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const px = el.scrollWidth / W;
    if (x0 * px >= el.scrollLeft && x1 * px <= el.scrollLeft + el.clientWidth) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Back at the start, show the names of the lines too.
    const left = x1 * px <= el.clientWidth ? 0 : ((x0 + x1) * px - el.clientWidth) / 2;
    el.scrollTo({ left, behavior: still ? "auto" : "smooth" });
  }, [x0, x1]);

  const onText = (s: string) => {
    setText(s);
    const v = parseByte(s);
    if (v !== null) setByte(v);
  };
  const valid = parseByte(text) !== null;
  const changeBus = (b: Bus) => {
    setBus(b);
    setCursor(1);
  };

  const ch = byte >= 32 && byte < 127 ? ` = '${String.fromCharCode(byte)}'` : "";
  const byteText = `0x${byte.toString(16).toUpperCase().padStart(2, "0")} = 0b${byte.toString(2).padStart(8, "0")} = ${byte}${ch}`;

  const readouts =
    bus === "uart" ? (
      <>
        <Readout label="Bit time 1/baud" value={bitTime * 1e6} unit="µs" sig={3} />
        <Readout label="Bits on the wire per byte" value="10" />
        <Readout label="Best-case throughput" value={baud / 10} unit="bytes/s" sig={4} tone="accent" />
      </>
    ) : bus === "i2c" ? (
      <>
        <Readout label="Rise time 0.85 RC (30→70%)" value={tRise * 1e9} unit="ns" sig={3} tone={tRise <= tRiseMax ? "good" : "bad"} />
        <Readout label="Allowed at this speed" value={tRiseMax * 1e9} unit="ns" sig={4} />
        <Readout label="Time for this write" value={I2C_WRITE_CLOCKS * bitTime * 1e6} unit="µs" sig={3} tone="accent" />
      </>
    ) : (
      <>
        <Readout label="Clock period" value={bitTime * 1e6} unit="µs" sig={3} />
        <Readout label="Time for one byte (8 clocks)" value={8 * bitTime * 1e6} unit="µs" sig={3} tone="accent" />
        <Readout label="Wires" value="4, plus one CS per extra chip" />
      </>
    );

  return (
    <Figure
      title="One byte on the wire"
      caption={
        <>
          Type a byte (hex like 0x4B, decimal, binary like 0b1010, or a single character) and pick a bus. Step through the
          slots, or click one, to see what each bit is for; dots mark the instants the receiver samples. In I²C mode the
          rising edges are the pull-up charging about <M>{"200\\,\\text{pF}"}</M> of bus capacitance: raise the resistor or the
          speed and watch the clock stop looking like a clock. A dot turns red where a 1 has not risen far enough to count.
        </>
      }
      readouts={readouts}
      controls={
        <>
          <Segmented label="Bus" value={bus} onChange={changeBus} options={[{ value: "uart", label: "UART" }, { value: "i2c", label: "I²C" }, { value: "spi", label: "SPI" }]} />
          <label className="w-slider" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="w-slider-label">Byte</span>
            <input
              type="text"
              value={text}
              onChange={(e) => onText(e.target.value)}
              spellCheck={false}
              aria-invalid={!valid}
              style={{
                width: 110, padding: "4px 8px", font: "inherit", fontFamily: "var(--font-mono)",
                color: C.fg, background: C.surface, borderRadius: 6,
                border: `1px solid ${valid ? C.faint : C.bad}`,
              }}
            />
          </label>
          {bus === "uart" && <Segmented label="Baud rate" value={baud} onChange={setBaud} options={[{ value: 9600, label: "9,600" }, { value: 115200, label: "115,200" }]} />}
          {bus === "i2c" && (
            <>
              <Segmented label="Clock" value={i2cHz} onChange={setI2cHz} options={[{ value: 100000, label: "100 kHz" }, { value: 400000, label: "400 kHz" }]} />
              <Slider label="Pull-up resistor" value={rPull} onChange={setRPull} min={1000} max={47000} log step={100} format={(v) => `${(v / 1000).toPrecision(2)} kΩ`} />
            </>
          )}
          {bus === "spi" && <Segmented label="Clock" value={spiMHz} onChange={setSpiMHz} options={[{ value: 1, label: "1 MHz" }, { value: 8, label: "8 MHz" }]} />}
          <div style={{ display: "flex", gap: 8 }}>
            <Button onClick={() => setCursor(Math.max(0, cur - 1))} disabled={cur === 0}>◀ Previous</Button>
            <Button variant="primary" onClick={() => setCursor(Math.min(frame.slots.length - 1, cur + 1))} disabled={cur === frame.slots.length - 1}>Next ▶</Button>
          </div>
        </>
      }
    >
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: C.muted, margin: "0 0 6px" }}>
        {!valid && <span style={{ color: C.bad }}>Not a byte (0 to 255). Still showing </span>}
        {byteText}
      </div>
      <div style={{ minHeight: "3em", lineHeight: 1.5, fontSize: 14, color: C.fg, margin: "0 0 6px" }}>
        <strong>{slot.label || "—"}</strong>
        {slot.who && <span style={{ color: slot.who === "peripheral" ? C.accent2 : C.muted }}> · driven by the {slot.who}</span>}
        {": "}
        {slot.desc}
      </div>
      {/* On a phone the drawing keeps a readable minimum width and scrolls sideways inside the figure. */}
      <div ref={scroller} style={{ overflowX: "auto" }}>
      <div style={{ minWidth: 540 }}>
      <Svg width={W} height={H} label={`${bus.toUpperCase()} waveforms for the byte ${byteText}`}>
        {/* highlighted slot */}
        <rect x={sx(slot.t0)} y={TOP - 30} width={Math.max(2, sx(slot.t1) - sx(slot.t0))} height={frame.lines.length * ROW + 30} fill={C.accent} opacity={0.13} rx={3} />
        {/* slot labels and click targets */}
        {frame.slots.map((s, i) => {
          const xm = (sx(s.t0) + sx(s.t1)) / 2;
          return (
            <g key={`s${i}`} onClick={() => setCursor(i)} style={{ cursor: "pointer" }}>
              <rect x={sx(s.t0)} y={TOP - 30} width={Math.max(1, sx(s.t1) - sx(s.t0))} height={frame.lines.length * ROW + 30} fill="transparent" />
              {s.label && (
                <Label x={xm} y={TOP - 22} size={10} color={s.who === "peripheral" ? C.accent2 : i === cur ? C.accent : C.muted} bold={i === cur}>
                  {s.label}
                </Label>
              )}
              {s.bit !== undefined && (
                <Label x={xm} y={TOP - 9} size={11} mono color={i === cur ? C.accent : C.fg}>
                  {String(s.bit)}
                </Label>
              )}
              <line x1={sx(s.t0)} x2={sx(s.t0)} y1={TOP - 2} y2={TOP + frame.lines.length * ROW - 12} stroke={C.grid} strokeWidth={1} />
            </g>
          );
        })}
        {/* lines */}
        {frame.lines.map((ln, row) => {
          const yH = yOf(row, 1);
          const yL = yOf(row, 0);
          const wave = waves?.[row];
          return (
            <g key={ln.name} pointerEvents="none">
              <Label x={8} y={(yH + yL) / 2} anchor="start" size={12} bold color={C.fg}>{ln.name}</Label>
              <Label x={L - 6} y={yH} anchor="end" size={9} color={C.faint}>1</Label>
              <Label x={L - 6} y={yL} anchor="end" size={9} color={C.faint}>0</Label>
              {wave ? (
                <>
                  <line x1={L} x2={W - R_MARGIN} y1={yOf(row, 0.7)} y2={yOf(row, 0.7)} stroke={C.faint} strokeDasharray="2 4" strokeWidth={0.8} />
                  <line x1={L} x2={W - R_MARGIN} y1={yOf(row, 0.3)} y2={yOf(row, 0.3)} stroke={C.faint} strokeDasharray="2 4" strokeWidth={0.8} />
                  <path
                    d={wave.map(([t, v], j) => `${j ? "L" : "M"}${sx(t).toFixed(1)},${yOf(row, Math.max(0, Math.min(1, v))).toFixed(1)}`).join("")}
                    fill="none" stroke={C.s2} strokeWidth={2} strokeLinejoin="round"
                  />
                </>
              ) : (
                ln.segs.map((sg, k) => {
                  const prev = ln.segs[k - 1];
                  const z = sg.level === 0.5;
                  return (
                    <g key={k}>
                      {prev && <line x1={sx(sg.t0)} x2={sx(sg.t0)} y1={yOf(row, prev.level)} y2={yOf(row, sg.level)} stroke={C.s2} strokeWidth={2} />}
                      <line x1={sx(sg.t0)} x2={sx(sg.t1)} y1={yOf(row, sg.level)} y2={yOf(row, sg.level)} stroke={z ? C.faint : C.s2} strokeWidth={2} strokeDasharray={z ? "5 4" : undefined} />
                      {z && sx(sg.t1) - sx(sg.t0) > 40 && (
                        <Label x={(sx(sg.t0) + sx(sg.t1)) / 2} y={yOf(row, 0.5) - 9} size={9} color={C.faint}>released</Label>
                      )}
                    </g>
                  );
                })
              )}
              {ln.samples?.map((t, k) => {
                const sg = ln.segs.find((s) => t >= s.t0 && t < s.t1);
                if (!sg) return null;
                // On an open-drain line, sample the drawn (slow-rising) voltage: a weak pull-up visibly misses the 1s.
                const dt = wave && wave.length > 1 ? wave[1]![0] - wave[0]![0] : 0;
                const pt = wave && dt > 0 ? wave[Math.min(wave.length - 1, Math.round(t / dt))] : undefined;
                const v = pt ? Math.max(0, Math.min(1, pt[1])) : sg.level;
                return <circle key={`p${k}`} cx={sx(t)} cy={yOf(row, v)} r={3} fill={pt && sg.level === 1 && v < 0.7 ? C.bad : C.accent} />;
              })}
            </g>
          );
        })}
        {/* framing brackets */}
        {frame.groups.map((g, i) => {
          const y = TOP + frame.lines.length * ROW + 2;
          const x0 = sx(g.t0) + 2;
          const x1 = sx(g.t1) - 2;
          return (
            <g key={`g${i}`} pointerEvents="none">
              <path d={`M${x0},${y - 5}V${y}H${x1}V${y - 5}`} fill="none" stroke={C.muted} strokeWidth={1} />
              <Label x={(x0 + x1) / 2} y={y + 13} size={10} color={C.muted}>{g.label}</Label>
            </g>
          );
        })}
      </Svg>
      </div>
      </div>
    </Figure>
  );
}
