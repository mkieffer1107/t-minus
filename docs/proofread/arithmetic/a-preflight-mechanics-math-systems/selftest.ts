// quick self-test of chain.ts pieces: load the file's functions by evaluating a trimmed copy
const src = await Bun.file(import.meta.dir + "/chain.ts").text();
// cut the driver part off (everything from the "walk templates" banner) and the argv handling
const head = src.split("// ───────────────────────── walk templates")[0]!
  .replace(/const \[lessonId, \.\.\.only\] = argv;\nconst lesson = .*\n/, "");
await Bun.write(import.meta.dir + "/_chainlib.ts", head + "\nexport { sidesOf, checkString };\n");
const { sidesOf, checkString } = await import(import.meta.dir + "/_chainlib.ts");
const tests: [string, boolean, number][] = [
  [String.raw`\frac{ 3250 }{ 2453 } = 1.33`, false, 1],
  [String.raw`160 \times 9.81 = 1569`, false, 1],
  [String.raw`160 \times 9.80665 = 1569`, false, 0],
  [String.raw`T = 2\pi\sqrt{\frac{ 2.5 }{ 9.81 }} = 3.17\,\text{s}`, false, 0],
  [String.raw`\Delta v = 3000 \ln(4.5) = 4512\,\text{m/s}`, false, 0],
  [String.raw`v = \sqrt{2 \times 9.81 \times 5} = 9.90\ \text{m/s}`, false, 0],
  [String.raw`1 - \frac{ 250 }{ 600 } = 58.3\%`, false, 0],
  [String.raw`20 \times \frac{ 200 }{ 300 } = 13.3\,\text{rpm}`, false, 0],
  [String.raw`F = 5\,\text{kg} \times 9.81\,\text{m/s}^2 = 49.05\,\text{N}`, false, 0],
  [String.raw`\frac{9}{5600} = 1.61\,\text{mA}`, false, 1],
  [String.raw`\frac{ 370 \times 1000}{ 1758 } = 211`, false, 1],
  [String.raw`1.3 \times 10^{11} \times 1\times10^{-9} = 128`, false, 1],
  [String.raw`e^{-0.5 \times 3} = 0.2231`, false, 0],
  [String.raw`\sin 30^\circ = 0.5`, false, 0],
  [String.raw`\tan^{-1}\left(\frac{1}{1}\right) = 45^\circ`, false, 0],
  [String.raw`10\log_{10}(100) = 20\,\text{dB}`, false, 0],
  [String.raw`\tfrac12 (1.2)(340)^2 = 69{,}360`, false, 0],
  [String.raw`\begin{aligned} F &= 5 \times 2 \\ &= 11 \end{aligned}`, false, 1],
  [String.raw`a = 3 \text{ and } b = 3 \times 2 = 6`, false, 0],
  [String.raw`2 \times 10.6 = 21.3`, false, 1],
  [String.raw`5\,\text{kg}/\text{s} \times 2\,\text{s} = 10\,\text{kg}`, false, 0],
  [String.raw`\frac{4.0\times10^{14}\,\text{m}^3/\text{s}^2}{(7.0\times10^{6}\,\text{m})^2} = 8.16\,\text{m/s}^2`, false, 0],
  ["The product is 5 × 3 = 16 m/s, and 1,000 − 250 = 750.", true, 1],
  [String.raw`0.3^2 + 0.4^2 = 0.25`, false, 0],
  [String.raw`\sqrt{0.3^2 + 0.4^2} = 0.5`, false, 0],
  [String.raw`2^{10} = 1024`, false, 0],
  [String.raw`(1 - 0.02)^{30} = 0.5455`, false, 0],
  [String.raw`3 < 2`, false, 1],
  [String.raw`\frac12 \times 4 = 2`, false, 0],
  [String.raw`\ln\frac{ 10 }{ 4 } = 0.9163`, false, 0],
  [String.raw`\cos^2 60^\circ = 0.25`, false, 0],
  [String.raw`1500\,\text{W} \div 0.3 = 5000\,\text{W}`, false, 0],
  [String.raw`-3 - 4 = -7`, false, 0],
  [String.raw`5\% \times 200 = 10`, false, 0],
  [String.raw`30\% \text{ of } 500 = 150`, false, 0],
  [String.raw`\frac{1}{2\pi}\sqrt{\frac{ 4000 }{ 2.5 }} = 6.366\,\text{Hz}`, false, 0],
  [String.raw`350 - 2(40) = 270`, false, 0],
  [String.raw`4\pi (0.5)^2 = 3.142\,\text{m}^2`, false, 0],
  [String.raw`25^\circ\text{C} + 273.15 = 298.15\,\text{K}`, false, 0],
];
let fails = 0;
for (const [s, isText, n] of tests) {
  const f = checkString(s, isText, new Set());
  const ok = f.length === n;
  if (!ok) fails++;
  console.log(ok ? "ok  " : "FAIL", s, "→", JSON.stringify(f.map((x: any) => `${x.cat}: ${x.lhs} ${x.rel} ${x.rhs} [${x.computed}]`)));
  if (!ok) console.log("     sides:", JSON.stringify(sidesOf(s, isText)));
}
console.log(fails ? `${fails} FAILED` : "all ok");
