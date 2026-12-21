import { useState } from "react";
import { Button, C, Figure, Label, M, Readout, Svg, useElementSize } from "../lib";

/** Positions 1..7; parity bits sit at the powers of two (1, 2, 4), data at 3, 5, 6, 7. */
const DATA_POS = [3, 5, 6, 7];
const CHECKS = [
  { name: "p₁", bit: 1, covers: [1, 3, 5, 7] },
  { name: "p₂", bit: 2, covers: [2, 3, 6, 7] },
  { name: "p₄", bit: 4, covers: [4, 5, 6, 7] },
];
const NAMES = ["p₁", "p₂", "d₁", "p₄", "d₂", "d₃", "d₄"];

function encode(data: number[]): number[] {
  const w = new Array(8).fill(0); // index 1..7
  DATA_POS.forEach((p, i) => (w[p] = data[i]));
  for (const ch of CHECKS) {
    w[ch.bit] = ch.covers.filter((p) => p !== ch.bit).reduce((s, p) => s ^ w[p], 0);
  }
  return w.slice(1);
}

/**
 * Hamming(7,4) in four rows: message, sent codeword, received word (click to flip bits), and the three
 * parity checks whose results spell out the position of a single error in binary.
 */
export default function HammingSyndrome({ message = "1011" }: { message?: string }) {
  const init = message.padEnd(4, "0").slice(0, 4).split("").map((c) => (c === "1" ? 1 : 0));
  const [data, setData] = useState<number[]>(init);
  const [flips, setFlips] = useState<boolean[]>(new Array(7).fill(false));

  const sent = encode(data);
  const recv = sent.map((b, i) => (flips[i] ? 1 - b : b));
  const checkVals = CHECKS.map((ch) => ch.covers.reduce((s, p) => s ^ recv[p - 1], 0));
  const syndrome = checkVals[0] + 2 * checkVals[1] + 4 * checkVals[2];
  const corrected = recv.slice();
  if (syndrome >= 1 && syndrome <= 7) corrected[syndrome - 1] ^= 1;
  const decoded = DATA_POS.map((p) => corrected[p - 1]);
  const nErr = flips.filter(Boolean).length;
  const ok = decoded.every((b, i) => b === data[i]);
  /** Whether the bit the decoder changed was one the noise had flipped (with four flips it can be, and the word still wrong). */
  const hit = syndrome > 0 && flips[syndrome - 1];

  // Wide: row titles in a left column. Narrow (phones): titles above each row, so the drawing can
  // keep a scale at which its text stays legible.
  const [boxRef, size] = useElementSize<HTMLDivElement>({ width: 640, height: 0 });
  const narrow = size.width < 480;
  const G = narrow
    ? { W: 372, H: 408, x0: 10, cw: 51, bw: 43, pos: 12, msg: 38, sent: 96, names: 144, recv: 172, chk: (k: number) => 236 + k * 40, cor: 350, rep: 396 }
    : { W: 640, H: 330, x0: 120, cw: 62, bw: 50, pos: 16, msg: 35, sent: 87, names: 135, recv: 149, chk: (k: number) => 208 + k * 26, cor: 281, rep: 326 };
  const W = G.W;
  const cell = (i: number) => G.x0 + i * G.cw;
  const mid = (i: number) => cell(i) + G.bw / 2;
  /** Row title: in the left column (wide) or just above the row (narrow). */
  const title = (boxY: number, text: string, color?: string) =>
    narrow ? (
      <Label x={G.x0} y={boxY - 9} anchor="start" size={12} color={color}>{text}</Label>
    ) : (
      <Label x={8} y={boxY + 17} anchor="start" size={12} color={color}>{text}</Label>
    );
  const toggleData = (i: number) => setData((d) => d.map((b, k) => (k === i ? 1 - b : b)));
  const toggleFlip = (i: number) => setFlips((f) => f.map((b, k) => (k === i ? !b : b)));
  const press = (fn: () => void) => ({
    role: "button" as const,
    tabIndex: 0,
    style: { cursor: "pointer" },
    onClick: fn,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fn();
      }
    },
  });

  const box = (x: number, y: number, v: number, fill: string, stroke: string, w = G.bw) => (
    <>
      <rect x={x} y={y} width={w} height={34} rx={6} fill={fill} stroke={stroke} strokeWidth={1.6} />
      <Label x={x + w / 2} y={y + 17} mono bold size={16} color={C.fg}>
        {v}
      </Label>
    </>
  );

  return (
    <Figure
      title="Hamming(7,4): flip a bit, read the syndrome"
      caption={
        <>
          Click a message bit to change the data, then click bits in the <em>received</em> row to flip them. The dots on each check row mark the positions that check adds up; it turns red when their sum is odd. With one flip, the
          three check results spell the flipped position in binary and the decoder repairs it. Flip two and watch the decoder
          confidently repair the <em>wrong</em> bit.
        </>
      }
      readouts={
        <>
          <Readout label="Flipped bits" value={nErr} tone={nErr > 1 ? "warn" : "default"} />
          <Readout label={<>Syndrome <M>{"s_4 s_2 s_1"}</M></>} value={`${checkVals[2]}${checkVals[1]}${checkVals[0]}`} tone="accent" />
          <Readout label="Located at position" value={syndrome === 0 ? "none" : syndrome} />
          <Readout label="Decoded message" value={ok ? "correct" : "wrong"} tone={ok ? "good" : "bad"} />
        </>
      }
      controls={<Button variant="ghost" onClick={() => setFlips(new Array(7).fill(false))} disabled={nErr === 0}>Clear all flips</Button>}
    >
      <div ref={boxRef}>
      <Svg width={W} height={G.H} label="Hamming(7,4) encoder and syndrome decoder">
        {/* position numbers */}
        {NAMES.map((_, i) => (
          <Label key={`pos${i}`} x={mid(i)} y={G.pos} size={11} color={C.faint}>
            {narrow ? `${i + 1}` : `pos ${i + 1}`}
          </Label>
        ))}

        {/* row 1: message */}
        {title(G.msg, "Message (click)")}
        {DATA_POS.map((p, i) => (
          <g key={`m${i}`} {...press(() => toggleData(i))} aria-label={`message bit d${i + 1} is ${data[i]}`}>
            {box(cell(p - 1), G.msg, data[i], C.surface2, C.accent)}
          </g>
        ))}

        {/* row 2: sent */}
        {title(G.sent, "Sent codeword")}
        {sent.map((b, i) => {
          const parity = !DATA_POS.includes(i + 1);
          return (
            <g key={`s${i}`}>
              {box(cell(i), G.sent, b, parity ? C.surface2 : C.surface, parity ? C.warn : C.accent)}
              <Label x={mid(i)} y={G.names} size={12} color={parity ? C.warn : C.accent}>{NAMES[i]}</Label>
            </g>
          );
        })}

        {/* row 3: received */}
        {title(G.recv, narrow ? "Received (click to flip)" : "Received (click)")}
        {recv.map((b, i) => (
          <g key={`r${i}`} {...press(() => toggleFlip(i))} aria-label={`received position ${i + 1} is ${b}${flips[i] ? ", flipped" : ""}`}>
            {box(cell(i), G.recv, b, flips[i] ? C.surface2 : C.surface, flips[i] ? C.bad : C.grid)}
          </g>
        ))}

        {/* row 4: parity checks */}
        {CHECKS.map((ch, k) => (
          <g key={`c${k}`}>
            {narrow ? (
              <Label x={G.x0} y={G.chk(k) - 17} anchor="start" size={12} color={checkVals[k] ? C.bad : C.good}>
                {`check ${ch.name}  →  s${["₁", "₂", "₄"][k]} = ${checkVals[k]}`}
              </Label>
            ) : (
              <>
                <Label x={8} y={G.chk(k)} anchor="start" size={12} color={checkVals[k] ? C.bad : C.good}>
                  {`check ${ch.name}`}
                </Label>
                <Label x={W - 40} y={G.chk(k)} mono bold color={checkVals[k] ? C.bad : C.good}>
                  {`s${["₁", "₂", "₄"][k]} = ${checkVals[k]}`}
                </Label>
              </>
            )}
            {ch.covers.map((p) => (
              <circle key={p} cx={mid(p - 1)} cy={G.chk(k)} r={7} fill={checkVals[k] ? C.bad : C.good} opacity={0.85} />
            ))}
          </g>
        ))}

        {/* row 5: corrected */}
        {title(G.cor, "Corrected")}
        {corrected.map((b, i) => (
          <g key={`k${i}`}>
            {box(cell(i), G.cor, b, C.surface, i + 1 === syndrome ? (hit ? C.good : C.bad) : C.grid)}
          </g>
        ))}
        {syndrome > 0 && (
          <Label x={Math.min(Math.max(mid(syndrome - 1), 40), W - 40)} y={G.rep} size={11} color={hit ? C.good : C.bad}>{hit ? "repaired" : "wrongly flipped"}</Label>
        )}
      </Svg>
      </div>
    </Figure>
  );
}
