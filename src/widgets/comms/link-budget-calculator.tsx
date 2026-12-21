import { useState } from "react";
import { AU, C, Figure, Label, M, Readout, Segmented, Slider, Svg, formatNumber, useElementSize } from "../lib";
import { PRESETS, budget, fmtDb, fmtRate, fmtTime, type LinkInputs, type PresetId } from "./_comms2-link";

interface Step {
  label: string;
  delta: number;
  total?: boolean;
}

/**
 * A full link budget in decibels with a waterfall chart: transmit power, gains and losses, path loss,
 * noise floor, data rate, and the margin left at the end. Pick a preset, then change one number at a time.
 */
export default function LinkBudgetCalculator({ preset = "voyager" }: { preset?: PresetId }) {
  const start: PresetId = preset in PRESETS ? preset : "voyager";
  const [id, setId] = useState<PresetId>(start);
  const [l, setL] = useState<LinkInputs>({ ...PRESETS[start].link });
  const set = <K extends keyof LinkInputs>(k: K, v: LinkInputs[K]) => setL((p) => ({ ...p, [k]: v }));
  const pick = (p: PresetId) => {
    setId(p);
    setL({ ...PRESETS[p].link });
  };

  const r = budget(l);

  // Waterfall: running total in dB(W) → dB(W/Hz-ish) → margin.
  const steps: Step[] = [
    { label: "Tx power", delta: r.ptdb },
    { label: "Tx gain", delta: l.gt },
    { label: "Losses", delta: -l.loss },
    { label: "Path loss", delta: -r.fspl },
    { label: "Rx gain", delta: l.gr },
    { label: "C (dBW)", delta: 0, total: true },
    { label: "÷ N₀", delta: -r.n0 },
    { label: "C/N₀ (dB-Hz)", delta: 0, total: true },
    { label: "÷ bit rate", delta: -10 * Math.log10(l.rb) },
    { label: "Eb/N₀ (dB)", delta: 0, total: true },
    { label: "Required", delta: -l.req },
    { label: "Margin (dB)", delta: 0, total: true },
  ];
  const bars: { label: string; from: number; to: number; total: boolean }[] = [];
  let run = 0;
  for (const s of steps) {
    if (s.total) bars.push({ label: s.label, from: 0, to: run, total: true });
    else {
      bars.push({ label: s.label, from: run, to: run + s.delta, total: false });
      run += s.delta;
    }
  }
  const lo = Math.min(0, ...bars.map((b) => Math.min(b.from, b.to)));
  const hi = Math.max(0, ...bars.map((b) => Math.max(b.from, b.to)));
  const W = 700;
  const H = 330;
  const top = 24;
  const bot = 64;
  const sy = (v: number) => top + ((hi - v) / Math.max(hi - lo, 1)) * (H - top - bot);
  const bw = W / bars.length;
  // Judge the margin as it's printed, so "3.0" is never amber nor "0.0" red.
  const margin = Math.round(r.margin * 10) / 10;
  const tone = margin >= 3 ? "good" : margin >= 0 ? "warn" : "bad";

  // On a phone the 12-column waterfall would shrink its text to unreadable size, so lay it out
  // sideways instead (one row per budget line), drawn at the container's real pixel width.
  const [boxRef, box] = useElementSize<HTMLDivElement>({ width: 700, height: 0 });
  const narrow = box.width < 520;
  const NW = Math.max(280, Math.round(box.width));
  const rowH = 24;
  const NH = bars.length * rowH + 8;
  const labelW = 78;
  const valW = 52;
  const sx = (v: number) => labelW + ((v - lo) / Math.max(hi - lo, 1)) * (NW - labelW - valW);
  const barColour = (b: { label: string; from: number; to: number; total: boolean }) =>
    b.label.startsWith("Margin") ? C[tone] : b.total ? C.s2 : b.to > b.from ? C.good : b.to < b.from ? C.bad : C.muted;
  const valText = (b: { from: number; to: number; total: boolean }) => fmtDb(b.total ? b.to : b.to - b.from, !b.total);

  return (
    <Figure
      title="A link budget, line by line"
      caption={
        <>
          Every bar is one line of the budget, in dB. Gains (green) add, losses (red) subtract, and the running totals (blue) start from zero. Pick a
          preset, then change one slider and follow the change down the waterfall to the margin at the end, which is green at
          3&nbsp;dB or more, amber below that, and red when it&rsquo;s negative and the link fails. Of the losses, the path loss is
          always by far the largest, which is why distance dominates.
        </>
      }
      readouts={
        <>
          <Readout label="EIRP before line loss" value={fmtDb(r.eirp)} unit="dBW" />
          <Readout label="Path loss" value={fmtDb(r.fspl)} unit="dB" />
          <Readout label={<><M>{"G/T"}</M></>} value={fmtDb(r.gOverT)} unit="dB/K" />
          <Readout label={<><M>{"C/N_0"}</M></>} value={fmtDb(r.cn0)} unit="dB-Hz" />
          <Readout label="Margin" value={fmtDb(r.margin)} unit="dB" tone={tone} />
          <Readout label="Rate at 0 dB margin" value={fmtRate(r.rmax)} tone="accent" />
          <Readout label="Light time, one way" value={fmtTime(r.lightTime)} />
        </>
      }
      controls={
        <>
          <Segmented
            label="Preset"
            value={id}
            onChange={pick}
            options={(Object.keys(PRESETS) as PresetId[]).map((k) => ({ value: k, label: PRESETS[k].name }))}
          />
          <Slider label="Distance" value={l.d} onChange={(v) => set("d", v)} min={300} max={4e10} log format={(v) => (v >= 1e7 ? `${((v * 1e3) / AU).toPrecision(3)} AU` : `${Math.round(v).toLocaleString("en-US")} km`)} />
          <Slider label="Frequency" value={l.f} onChange={(v) => set("f", v)} min={1} max={40} log unit="GHz" format={(v) => v.toPrecision(3)} />
          <Slider label="Transmitter power" value={l.pt} onChange={(v) => set("pt", v)} min={0.1} max={1000} log unit="W" format={(v) => formatNumber(v, "3")} />
          <Slider label="Transmit antenna gain" value={l.gt} onChange={(v) => set("gt", v)} min={0} max={60} step={0.5} unit="dBi" />
          <Slider label="Receive antenna gain" value={l.gr} onChange={(v) => set("gr", v)} min={10} max={85} step={0.5} unit="dBi" />
          <Slider label={<>System noise temperature <M>{"T_{\\text{sys}}"}</M></>} value={l.ts} onChange={(v) => set("ts", v)} min={15} max={600} log unit="K" format={(v) => v.toPrecision(3)} />
          <Slider label="Other losses" value={l.loss} onChange={(v) => set("loss", v)} min={0} max={12} step={0.5} unit="dB" />
          <Slider label="Data rate" value={l.rb} onChange={(v) => set("rb", v)} min={10} max={1e9} log format={fmtRate} />
          <Slider label={<>Required <M>{"E_b/N_0"}</M></>} value={l.req} onChange={(v) => set("req", v)} min={0} max={14} step={0.1} unit="dB" />
        </>
      }
    >
      <div ref={boxRef}>
        {narrow ? (
          <Svg width={NW} height={NH} label="Waterfall chart of the link budget in decibels, one row per line">
            <line x1={sx(0)} x2={sx(0)} y1={0} y2={NH} stroke={C.grid} strokeWidth={1.5} />
            {bars.map((b, i) => {
              const y = 4 + i * rowH;
              const x0 = sx(Math.min(b.from, b.to));
              const x1 = sx(Math.max(b.from, b.to));
              return (
                <g key={b.label}>
                  <Label x={labelW - 8} y={y + rowH / 2 - 2} anchor="end" size={11} color={b.total ? C.fg : C.muted}>{b.label.split(" (")[0]}</Label>
                  <rect x={x0} y={y + 3} width={Math.max(x1 - x0, 1.5)} height={rowH - 10} rx={2} fill={barColour(b)} opacity={b.total ? 0.95 : 0.75} />
                  <Label x={NW - 4} y={y + rowH / 2 - 2} anchor="end" size={11} mono bold color={C.fg}>{valText(b)}</Label>
                </g>
              );
            })}
          </Svg>
        ) : (
          <Svg width={W} height={H} label="Waterfall chart of the link budget in decibels">
          <line x1={0} x2={W} y1={sy(0)} y2={sy(0)} stroke={C.grid} strokeWidth={1.5} />
          {bars.map((b, i) => {
            const y1 = sy(Math.max(b.from, b.to));
            const y2 = sy(Math.min(b.from, b.to));
            const gain = b.to >= b.from;
            return (
              <g key={b.label}>
                <rect x={i * bw + 5} y={y1} width={bw - 10} height={Math.max(y2 - y1, 1.5)} rx={3} fill={barColour(b)} opacity={b.total ? 0.95 : 0.75} />
                {/* The zero line passes behind some of these numbers: a rim of paper keeps it off the digits. */}
                <g stroke={C.bg} strokeWidth={4} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>
                  <Label x={i * bw + bw / 2} y={gain || b.total ? y1 - 9 : y2 + 11} size={11} mono bold color={C.fg}>
                    {valText(b)}
                  </Label>
                </g>
                <Label x={i * bw + bw / 2} y={H - 38} size={10} color={C.muted}>{b.label.split(" (")[0]}</Label>
                {b.label.includes("(") && (
                  <Label x={i * bw + bw / 2} y={H - 24} size={9.5} color={C.faint}>{"(" + b.label.split(" (")[1]}</Label>
                )}
              </g>
            );
          })}
        </Svg>
        )}
      </div>
    </Figure>
  );
}
