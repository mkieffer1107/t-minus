import { useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { Button, C, Figure, Label, Readout, Segmented, Svg, useElementSize } from "../lib";

type Mode = "adder" | "latch";

const nor = (a: number, b: number) => (a || b ? 0 : 1);

/** Unit-delay settling of a NOR SR latch: both gates update together each gate delay. */
function settle(s: number, r: number, q: number, qb: number) {
  const trace: [number, number][] = [[q, qb]];
  for (let k = 0; k < 6; k++) {
    const nq = nor(r, qb);
    const nqb = nor(s, q);
    if (nq === q && nqb === qb) return { q, qb, trace, settled: true };
    q = nq;
    qb = nqb;
    trace.push([q, qb]);
  }
  return { q, qb, trace, settled: false };
}

const W = 640;

function wire(points: [number, number][], on: number, key?: string) {
  return (
    <polyline
      key={key}
      points={points.map((p) => p.join(",")).join(" ")}
      fill="none"
      stroke={on ? C.accent : C.faint}
      strokeWidth={on ? 3 : 2}
      strokeLinejoin="round"
    />
  );
}

/** A gate; `null` means its output has no steady value. */
function gate(x: number, y: number, name: string, out: number | null) {
  return (
    <g>
      <rect x={x} y={y} width={90} height={60} rx={8} fill={C.surface2} stroke={C.fg} strokeWidth={1.6} />
      <Label x={x + 45} y={y + 24} bold size={15} color={C.fg}>
        {name}
      </Label>
      <Label x={x + 45} y={y + 44} mono size={12} color={out ? C.accent : out === null ? C.bad : C.muted}>
        {`out = ${out ?? "?"}`}
      </Label>
    </g>
  );
}

/** An output lamp; `null` means the output has no steady value (it is oscillating). */
function lamp(x: number, y: number, name: string, v: number | null) {
  return (
    <g>
      <circle cx={x} cy={y} r={17} fill={v ? C.accent : C.surface} stroke={v === null ? C.bad : C.fg} strokeWidth={1.6} strokeDasharray={v === null ? "4 3" : undefined} />
      <Label x={x} y={y + 1} mono bold size={15} color={v ? C.bg : v === null ? C.bad : C.fg}>
        {v === null ? "?" : String(v)}
      </Label>
      <Label x={x + 26} y={y + 1} anchor="start" bold size={14} color={C.fg}>
        {name}
      </Label>
    </g>
  );
}

function InputBox({ x, y, name, v, onToggle }: { x: number; y: number; name: string; v: number; onToggle: () => void }): ReactNode {
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  };
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Input ${name} is ${v}; click to toggle`}
      style={{ cursor: "pointer" }}
      onClick={onToggle}
      onKeyDown={onKey}
    >
      <rect x={x - 26} y={y - 20} width={52} height={40} rx={8} fill={v ? C.accent : C.surface} stroke={C.fg} strokeWidth={1.8} />
      <Label x={x} y={y + 1} mono bold size={17} color={v ? C.bg : C.fg}>
        {String(v)}
      </Label>
      <Label x={x - 34} y={y + 1} anchor="end" bold size={15} color={C.fg}>
        {name}
      </Label>
    </g>
  );
}

/**
 * A small logic playground: a half adder (XOR + AND) and an SR latch made of two cross-coupled NOR gates.
 * Click an input to toggle it. For the latch, the gate-delay trace shows how the loop settles — or fails to.
 */
export default function LogicPlayground({ mode: mode0 = "adder" }: { mode?: Mode }) {
  const [mode, setMode] = useState<Mode>(mode0 === "latch" ? "latch" : "adder");
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [latch, setLatch] = useState(() => ({ s: 0, r: 0, ...settle(0, 0, 0, 1) }));

  const toggleLatch = (which: "s" | "r") =>
    setLatch((L) => {
      const s = which === "s" ? 1 - L.s : L.s;
      const r = which === "r" ? 1 - L.r : L.r;
      return { s, r, ...settle(s, r, L.q, L.qb) };
    });

  const releaseBoth = () => setLatch((L) => ({ s: 0, r: 0, ...settle(0, 0, L.q, L.qb) }));
  // On a narrow screen the latch's gate-delay trace goes under the circuit instead of beside it.
  const [boxRef, box] = useElementSize();
  const narrow = box.width < 520;

  const sum = a ^ b;
  const carry = a & b;

  let drawing: ReactNode;
  let readouts: ReactNode;
  let note: ReactNode;
  let noteBad = false;
  let svgW = W;
  let svgH = 240;
  if (mode === "adder") {
    drawing = (
      <g transform="translate(0,-50)">
        {wire(
          [
            [110, 110],
            [180, 110],
            [180, 95],
            [300, 95],
          ],
          a,
          "a1",
        )}
        {wire(
          [
            [180, 110],
            [180, 225],
            [300, 225],
          ],
          a,
          "a2",
        )}
        {wire(
          [
            [110, 200],
            [220, 200],
            [220, 125],
            [300, 125],
          ],
          b,
          "b1",
        )}
        {wire(
          [
            [220, 200],
            [220, 255],
            [300, 255],
          ],
          b,
          "b2",
        )}
        {wire(
          [
            [390, 110],
            [500, 110],
          ],
          sum,
          "s",
        )}
        {wire(
          [
            [390, 240],
            [500, 240],
          ],
          carry,
          "c",
        )}
        <circle cx={180} cy={110} r={4} fill={a ? C.accent : C.faint} />
        <circle cx={220} cy={200} r={4} fill={b ? C.accent : C.faint} />
        {gate(300, 80, "XOR", sum)}
        {gate(300, 210, "AND", carry)}
        <InputBox x={84} y={110} name="A" v={a} onToggle={() => setA(1 - a)} />
        <InputBox x={84} y={200} name="B" v={b} onToggle={() => setB(1 - b)} />
        {lamp(517, 110, "Sum", sum)}
        {lamp(517, 240, "Carry", carry)}
      </g>
    );
    note = `A + B = ${a} + ${b} = ${a + b} = binary ${carry}${sum} (carry, sum)`;
    readouts = (
      <>
        <Readout label="Sum" value={sum} sig={1} tone={sum ? "accent" : "default"} />
        <Readout label="Carry" value={carry} sig={1} tone={carry ? "accent" : "default"} />
        <Readout label="A + B" value={a + b} sig={1} />
      </>
    );
  } else {
    const { s, r, q, qb, trace, settled } = latch;
    const invalid = s === 1 && r === 1;
    const osc = !settled;
    // trace table: beside the circuit, or under it on a narrow screen
    const tx0 = narrow ? 40 : 430;
    const ty0 = narrow ? 268 : 0;
    const cell = 26;
    svgW = narrow ? 440 : W;
    svgH = narrow ? 400 : 270;
    drawing = (
      <>
        {wire(
          [
            [90, 70],
            [200, 70],
          ],
          r,
          "r",
        )}
        {wire(
          [
            [90, 230],
            [200, 230],
          ],
          s,
          "s",
        )}
        {/* Q out of top gate, fed down to bottom gate's second input */}
        {wire(
          [
            [290, 85],
            [360, 85],
          ],
          q,
          "q",
        )}
        {wire(
          [
            [320, 85],
            [320, 140],
            [170, 175],
            [170, 200],
            [200, 200],
          ],
          q,
          "qfb",
        )}
        {/* Q̄ out of bottom gate, fed up to top gate's second input */}
        {wire(
          [
            [290, 215],
            [360, 215],
          ],
          qb,
          "qb",
        )}
        {wire(
          [
            [330, 215],
            [330, 160],
            [180, 125],
            [180, 100],
            [200, 100],
          ],
          qb,
          "qbfb",
        )}
        <circle cx={320} cy={85} r={4} fill={q ? C.accent : C.faint} />
        <circle cx={330} cy={215} r={4} fill={qb ? C.accent : C.faint} />
        {gate(200, 55, "NOR", osc ? null : q)}
        {gate(200, 185, "NOR", osc ? null : qb)}
        <InputBox x={64} y={70} name="R" v={r} onToggle={() => toggleLatch("r")} />
        <InputBox x={64} y={230} name="S" v={s} onToggle={() => toggleLatch("s")} />
        {lamp(377, 85, "Q", osc ? null : q)}
        {lamp(377, 215, "Q̄", osc ? null : qb)}
        <Label x={tx0} y={ty0 + 36} anchor="start" size={12} color={C.muted}>
          Since the last click, per gate delay:
        </Label>
        {["Q", "Q̄"].map((nm, row) => (
          <g key={nm}>
            <Label x={tx0 + 6} y={ty0 + 60 + row * 26} anchor="start" bold size={13} color={C.fg}>
              {nm}
            </Label>
            {trace.map((st, k) => (
              <Label key={k} x={tx0 + 40 + k * cell} y={ty0 + 60 + row * 26} mono size={13} color={st[row] ? C.accent : C.muted}>
                {String(st[row])}
              </Label>
            ))}
          </g>
        ))}
        <Label x={tx0} y={ty0 + 124} anchor="start" size={12} color={settled ? C.muted : C.bad}>
          {settled
            ? trace.length === 1
              ? "steady: nothing had to change"
              : `settled after ${trace.length - 1} gate delay${trace.length === 2 ? "" : "s"}`
            : "did not settle: oscillating"}
        </Label>
      </>
    );
    noteBad = invalid || osc;
    note = osc
            ? "Released together, both gates flip at once every delay: the loop never settles."
            : invalid
            ? "S = R = 1 is the “forbidden” input: both outputs are forced to 0. Release both at once and see."
            : s
              ? "S = 1 sets Q to 1."
              : r
                ? "R = 1 resets Q to 0."
                : "S = R = 0: the loop holds whatever it was last told. That is one bit of memory.";
    readouts = (
      <>
        <Readout label="Q" value={osc ? "0 ↔ 1" : q} sig={1} tone={osc ? "bad" : q ? "accent" : "default"} />
        <Readout label="Q̄" value={osc ? "0 ↔ 1" : qb} sig={1} tone={osc ? "bad" : qb ? "accent" : "default"} />
        <Readout
          label="State"
          value={osc ? "oscillating" : invalid ? "forbidden" : s || r ? (s ? "set" : "reset") : "hold"}
          tone={invalid || osc ? "bad" : "default"}
        />
      </>
    );
  }

  return (
    <Figure
      title={mode === "adder" ? "Logic playground: a half adder" : "Logic playground: an SR latch"}
      caption={
        mode === "adder" ? (
          <>
            Click A and B to toggle them. The XOR gate gives the sum bit and the AND gate the carry: together they add two one-bit numbers.
            Lit wires carry a 1.
          </>
        ) : (
          <>
            Two NOR gates, each feeding the other. Pulse S (click it on, then off) and Q stays 1; pulse R and it stays 0. With both at 0 the
            loop remembers. Try S = R = 1, then release them one at a time, or together with the button, and use the trace to see why that
            input is avoided.
          </>
        )
      }
      readouts={readouts}
      controls={
        <>
          <Segmented
            label="Circuit"
            value={mode}
            onChange={setMode}
            options={[
              { value: "adder", label: "Half adder" },
              { value: "latch", label: "SR latch" },
            ]}
          />
          {mode === "latch" && (
            <Button onClick={releaseBoth} disabled={!(latch.s === 1 && latch.r === 1)} title="Set S and R to 0 at the same instant">
              Release S and R together
            </Button>
          )}
        </>
      }
    >
      <div ref={boxRef}>
        <Svg
          width={svgW}
          height={svgH}
          maxWidth={svgW}
          label={mode === "adder" ? "Half adder made of an XOR and an AND gate" : "SR latch made of two cross-coupled NOR gates"}
        >
          {drawing}
        </Svg>
        <div style={{ textAlign: "center", fontSize: 14, lineHeight: 1.5, minHeight: "3em", color: noteBad ? C.bad : C.muted, margin: "4px 0 0" }}>{note}</div>
      </div>
    </Figure>
  );
}
