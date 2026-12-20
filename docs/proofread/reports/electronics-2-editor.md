# electronics-2 editor report

Paused on the coordinator's request. `bun run check --part electronics`: 0 errors, 0 warnings.
Evidence scripts: docs/proofread/reports/e2-ed/ (bjt2.ts, opamp2.ts, beta.ts, sections.py) and the first reader's docs/proofread/reports/e2/.

## SETTLED

### Open items from the first reader
1. **transistors-bjt, power figures** (10-transistors-bjt.md). I ran npn-switch through the sim (S1 closed, green LED + 330 Ω, 5 V). At RB 4.7k: IB 0.912 mA, IC 8.32 mA, VCE 64.7 mV, VBE 714 mV. VCE·IC is 0.54 mW and VBE·IB is 0.65 mW; the hover P is 1.19 mW. At RB 100k: IC 4.31 mA, VCE 1.42 V, hover P 6.16 mW, of which the base is 0.03 mW. The ratio is 5.2. The load-line figure's "Power in Q" is VCE·IC only, and in its active region the base adds at most about 4%.
   - L148: the read-out is now described as P = VCE·IC, the heat the collector current leaves. The base's VBE·IB is a few percent at most in the active region, and the text says we come back to saturation.
   - L214: the dissipation check now counts VCE(sat)·IC plus VBE·IB. With a forced β of 10 the second is 0.07 V × IC, comparable with the first.
   - L227 (example): 0.54 mW between collector and emitter plus 0.65 mW from the base (VBE 0.71 V) = 1.2 mW.
   - L234: "6.1 mW, more than ten times" became "6.2 mW, almost all of it VCE·IC … about five times the 1.2 mW … saturated at 4.7 kΩ".
   - switch-dissipation (L290 prompt, L294 hint, L296/L300 solution): it now asks for the power between collector and emitter, so the answer is unchanged. The solution notes that the base adds about 0.07 V × IC, which narrows the gap (to about 8–18×) but doesn't close it.
   - Left: L156 (13 mW), L159 and L378 (V²/4R). These are VCE·IC figures and the base share there is about 0.1–0.3%.
2. **poll-or-interrupt rubric** (15-microcontrollers.md L310–311). Line 2 now accepts any fix that catches every event in time: an edge interrupt, the sensor's FIFO or DMA for a sample stream, or running the sensor at the loop rate with its filter set to match. Line 3 reads "If there's an ISR, it only records the timestamp, sets a flag or copies data …", so it fits both prompts.
3. **opamps, finite gain** (13-opamps.md). The sim's op-amp has A = 1e5 (parts.ts "Open-loop gain", default in every preset). I fixed three places:
   - L392: "ideal apart from its finite gain, $A = 10^5$, and its output rails".
   - L436 (recap): "models only the rails and a gain of $10^5$".
   - L131: the − input "stays within 50 µV of 0 V … That's $V_\text{out}/A$ again". Simulated: gain 10, 0.5 V in, V− ±50.0 µV.

   I checked the quoted numbers against finite gain: 5.5 V (5.4994 V), 4.50 V and 11.8 mV / 3.68 V all hold.
4. **"round" → "around"**:
   - diodes L342, L392, L394
   - transistors-mosfet L45, L129, L302, L345 (caption and alt), L355, L367
   - lab-transistor-switch L245 (warning title, not a `##` heading) and L369
   - digital-logic L111, L278, L287
   - microcontrollers L277
   - glossary-e3 h-bridge short (L250)

   Kept wherever it means rounding a number, and the noun "the next round" (digital-logic L284).
5. **"widget"**: transistors-bjt L140 now reads "The figure shows". No other reader-facing uses remain; the frontmatter notes are untouched.
6. **BJT junction field**: confirmed, no change. L53 says the field pushes the electron downhill toward the collector (the field points from the n collector to the p base). The carriers and energy drawings agree, and so does the diodes-junction drawing's title.
7. **opamps "gain back up to 11"** (L109): confirmed, no change. The Rf and Rg sliders (E24, log) reach 10k/1k and 12k/3k. At gain 11 the output clips at ±12 V once the input passes 1.09 V, and the slider goes to 2 V.

### Other fixes
- transistors-bjt L92: $I_S$ → $I_s$, to match the diode law quoted just before.
- opamps:
  - L73: "Letting A go to infinity leaves us with two rules" → "Two rules, one from that huge gain and one from the chip itself, …". Rule 2 isn't from the limit, and the text then says so itself.
  - L206: the control names now match the preset, "Close S1 with **Connect the load**, and turn **Load RL** down".
  - L345: "positive feedback, which gives the comparator hysteresis".
- lab-transistor-switch:
  - L169: "A part from the bottom of the datasheet's β range" → "A part with a β of 80". L64 gives a range of 100–300, so the bottom of it is the simulator's own β = 100, which works. Simulated at β 80: VCE 0.40 V, out of saturation.
  - L174: "The LED stays as it is" → "this time the load is a red LED and a 220 Ω resistor". This matches the nmos-led-switch preset and L213.
- transistors-mosfet L367: the dead time is when "both switches on that side are off", not "all the switches".
- digital-logic:
  - L137: "Chip makers build almost everything out of NAND gates" → "You could build a whole chip out of NAND gates and nothing else".
  - L341 (noise-margin solution): added the zero case, which the generator produces (VOH = VIH = 3 V prints "0 V").
- glossary-e4 comparator (L74): "larger than microvolts" → "larger than a few tens of microvolts". With A = 1e5 that's 25 µV for a 0–5 V swing and 120 µV for ±12 V.
- Problem placement: every problem already sits in the section that teaches it, so nothing moved. lab-diagnose and why-cmos-cool are synthesis problems and stay where they are.
- Raw subscripts: none left in objectives, rubrics, step titles or glossary shorts. The ones left are in alt text (the course writes "I_s" there) and frontmatter notes.

## NOT DONE
- **transistors-mosfet, `pwm-average-current` prompt.** It should say the motor is stalled (or held still), because $\bar I = DV/R$ ignores back-EMF. Actuators-power covers back-EMF at L53 and stall current at L68 if a link is wanted. Not edited.
- **Outside the batch (for the owner)**:
  - figures/transistors-bjt-energy.svg: its `<title>` says the electrons "drift across it by diffusion", which mixes up drift and diffusion.
  - opamps frontmatter `summary`: the wording "comparators built that way" is clumsy. It isn't a typo, so the frontmatter rule leaves it alone.
- **Left on purpose**:
  - glossary-e3: italic word subscripts such as $V_{out}$. The BJT lesson writes them the same way, and no §9 rule applies.
  - glossary-e4 pull-up "typically 4.7 to 100 kΩ": this is a different statement from the lesson's range for buttons.
  - opamps L298 "motor's rated thrust": true as written.
  - lab L27 "a few tens of milliamps": consistent with microcontrollers.
