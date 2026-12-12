# Review: electronics-3

Six lessons read in full: prose, examples, think blocks, problems, solutions, captions. None of them is in the 12 December writers' corrections list. I sampled every problem (`content.ts sample --n 2` for opamps, `--n 1` for the rest) and checked the answers and worked solutions by hand. I checked the SVG text labels against the lessons. I could not check the widgets' live numbers (the 11.8 mV and 3.68 V in the bridge preset, the 1.0 mA inverter peak, the 0.7° simulator tilt bias), so those are taken from the lesson text as given.

## opamps   verdict: minor
Physics: I rederived the closed-loop gain, the non-inverting, inverting and difference amplifiers, and the bridge's first-order output. I recomputed G = 10.9988 (0.011% error), the figure's 5.4994 V and 0.499945 V and 55 µV, the 12.44 mV against 12.5 mV bridge figures, the loading figure (1 M/10.5 k ≈ 95, 12.44 × 95.2 + 2.5 ≈ 3.68 V, loaded bridge ≈ 11.85 mV), and the gain of 300, 6.1 mV/N, about 3.3 kHz from a 1 MHz GBW, the 0.6 V offset error (a fifth of full scale), and the brown-out resistor. All of these check out. Two claims are a little too strong:
- Line 278: "A 1% mismatch lets some of the 2.5 V common-mode voltage leak into the output, and it doesn't take much of 2.5 V to swamp a 12 mV signal." With 1% resistors and a gain of 100, the worst-case CMRR is about (1+G)/(4t) ≈ 2,500. That is about 1 mV referred to the input, roughly a tenth of the 12 mV signal: serious, but not swamping. It is also mostly a fixed offset that the tare takes out. Suggest: "can let through the equivalent of about a millivolt at the input, nearly a tenth of the signal."
- Lines 84 and 428: rule 2 "holds always" / "holds regardless". That is not quite true. Many op-amps have clamp diodes across or on their inputs, and these conduct when an op-amp is used as a comparator with volts between the inputs, or when an input goes past a rail. A hedge would do: "holds always, as long as the inputs stay within the supply and the part has no input clamp diodes."
Corrections list: not in it.
Prose: It reads well and like a person. The opening (10 mV against a 3 mV ADC step) is a real puzzle, and "Did you catch that 11.8?" is good. Nothing stiff. The paragraph after the first think block re-displays $G$ in a slightly different form. That builds on the think block and doesn't repeat it, so I left it.
Figures: Both SVGs agree with the text (0.5 V, 10 kΩ/1 kΩ, 5.4994 V, 55 µV; the lever's +1 V, −2.2 V, 10k/22k). "What a real op-amp will not do" is about 600 words of the GBW argument with no picture. A log-log sketch of $A(f)$ falling as GBW/f and meeting the flat line $1/\beta$, with the bandwidth marked where they cross, would carry that argument.
Fixed by me: nothing.
For the editor:
1. The common-mode "swamp" overstatement (line 278), above.
2. The "rule 2 holds always" caveat (lines 84, 428).
3. Consistency: the opening says the ADC has "about a thousand steps, so each step is about 3 mV" (10-bit), while `microcontrollers` reads this same thrust-stand amplifier with a 12-bit ADC (0.806 mV). That isn't wrong, since both exist, but a reader going from one lesson to the next may notice. Saying "a 10-bit ADC" in the opening would make it explicit.
4. Optional GBW figure.

## digital-logic   verdict: good
Physics: I recomputed the CMOS states, the $CV^2$ bookkeeping (half stored, half dissipated, independent of resistance, which is correct by energy conservation for any channel), 1.1 mW for 10 pF at 3.3 V and 10 MHz, and the 1.8 V versus 3.3 V ratio (0.30). I checked De Morgan and its derivation, NAND universality, the half adder, 1011 0110 = 182 = 0xB6, the two's-complement 5 + (−1), 0xFC18 = 64,536 → −1000 → −0.488 g (and the 31.5 g sanity check), the counter wrap (4.1 ms), the V_IH = 3.5 V example, and the pull-up table (3.27, 3.0, 1.65 V; 0.33 mA). I checked all six truth-table cases (5, 4, 3, 6, 4, 1) and all seven hex cases in `twos-complement-accel`. All checked out.
Corrections list: not in it.
Prose: Lively and clear. "What I wouldn't have guessed is that the split is exactly half…" is a good turn. Small point: line 150, "32 of them chained together form the adder at the center of a processor", describes a ripple-carry adder. Real processors use faster carry schemes, so "in principle" or "the simplest 32-bit adder" would be more honest.
Figures: Both SVGs match their captions and the text. "Binary, hexadecimal and negative numbers" runs about 600 words with only a worked example. A number circle for 8 bits (0 to 255 round a wheel, with 128 to 255 relabeled −128 to −1) would make the "adder counts modulo 2^N" argument something to look at.
Fixed by me: nothing.
For the editor: (1) the ripple-adder hedge, line 150; (2) optional two's-complement wheel.

## microcontrollers   verdict: minor
Physics: I recomputed the LSB (0.806 mV), the quantization RMS and its derivation ($q^2/12$, and "3 × 4" is right), "a percent is forty steps" (41), the thrust-stand example (6.12 mV/N, 0.132 N per count, code 1519 from 1519.85 unrounded, 0.53 N at 10 bits), the 180 Hz alias at 100 Hz, the widget's 0.41 V at 3 bits and 38 Hz → 2 Hz, the PWM relation and 800 steps, the servo think block (top = 39,999, 2,000 steps), the `micros()`/`millis()` wraps (71.6 min, 49.7 days) and the float 2^24 µs ≈ 16.8 s. I checked the `wrong-dt-drift` model ($\omega t\,(1/(1+\text{late}) - 1)$) and every sampled problem. The T/2 sampling delay attributed to `digital-control` is there (09-digital-control.md:44). All checked out, apart from the board claim I fixed.
Corrections list: not in it.
Prose: Good. The opening ("it can't be late, not even once in a while") and the polling/interrupt passage read as speech. The quantization paragraph and the derivation box are clear.
Figures: Both SVGs match (top = 11, compare = 4, 12 ticks). Fine.
Fixed by me: line 54, "ESP32 and STM32 chips … run at hundreds of megahertz with hundreds of kilobytes of RAM or more, and most of them have hardware floating point." That isn't true of the STM32 family as a whole: an STM32F103 runs at 72 MHz with 20 KB of RAM and no FPU, and F0 parts have no FPU either. Changed to "tens to hundreds of megahertz with tens to hundreds of kilobytes of RAM or more, and many of them have hardware floating point".
For the editor: nothing further.

## serial-buses   verdict: good
Physics: I recomputed the 14-byte MPU-6050 burst, baud/10, the 9.5-bit sample and 5.3% limit (the SVG's "5.3%" agrees), Arduino's 117,647 baud (16 MHz/(8·17), +2.1%), the I²C read of 9 × 17 + 3 = 156 clocks (390 µs, 39% of 1 ms), the RC rise-time derivation (0.357, 1.204, ln 7/3 = 0.847), the pull-up example ($R_{max}$ = 2.36 kΩ, $R_{min}$ = 967 Ω, 597 ns for 4.7 kΩ), and the SPI 15 bytes = 120 clocks = 15 µs at 8 MHz. I checked the I²C spec figures (1000/300 ns, 3 mA at 0.4 V, 400 pF, about 10 pF per pin), RS-232 levels, the MPU-6050 addresses 0x68/0x69, and CAN's 1 Mbit/s with 120 Ω terminators. All checked out.
Corrections list: not in it.
Prose: Reads well. The UART framing is told as a chain of problems and fixes, as §3 asks. Two nits, neither worth a change on its own. (a) Line 33 says the IMU's 14 kB/s is something "the first two can't really carry". For I²C that is a little strong, since the lesson's own problem shows a 400 kHz bus carrying it at 39% load. "can't carry comfortably" would match. (b) Line 322 lists "the most significant bit goes first" as part of mode 0. Bit order isn't part of the SPI mode; it's merely what the widget shows.
Figures: The wiring and UART-frame SVGs agree with the text. The widget is placed where it's used. Fine.
Fixed by me: nothing.
For the editor: (1) line 33 "can't really carry it" for I²C; (2) line 322, bit order is not part of the mode.

## sensors   verdict: minor
Physics: I rederived $\mathbf f = \mathbf a - \mathbf g$ and checked it on all the cases (pad, free fall, 3g climb → 4g, 3g-weight thrust → reads 3g, accelerates 2g, coast negative). I checked the Coriolis direction in the figure (Ω out of page, v to the right → F down), the bias drift and √t random walk, and the gyro think block (60°, 1.2°). Altitude: $h = H\ln(p_0/p)$, 12 Pa/m = ρg, and isothermal against standard atmosphere (0.8% at 1 km, 3% at 3 km, so "within a few percent" holds). I also checked the CoCom limits (18 km, 515 m/s), type K 41 µV/°C, Pt100 0.385 Ω/°C, the quarter-bridge derivation and 2.5 mV, and the datasheet table against the MPU-6050 (16,384, 131, ±50 mg, ±20 °/s, ±3%, 400 µg/√Hz, 0.005 °/s/√Hz). The tilt example gives 4 mg, 0.23° and 3°. The noise-equivalent bandwidth of 1.6 × corner is π/2, correct. The alias derivation is right, and 990 Hz at 1 kHz gives 10 Hz. Scale height 8.4 km agrees with `atmosphere`. All checked out.
Corrections list: not in it.
Prose: Good. The opening (an accelerometer that "goes a little below nothing") is the right puzzle and is answered in the problem. Line 41, "Many a flight computer that fired its parachute at the wrong moment was reading a sensor like that", is a general claim with no source behind it. §3 asks for true stories only. It is plausible, but either hedge it ("It's an easy way to fire a parachute at the wrong moment") or leave it out.
Figures: The MEMS accelerometer and Coriolis SVGs agree with the text and the physics. "Temperature, pressure and strain" plus "Reading a datasheet line" form a long stretch with one table and no picture. A small drawing of the quarter bridge (two dividers, gauge in one lower arm, output across the midpoints) would help the derivation. Lesson `opamps` has the bridge only as a widget.
Fixed by me: (1) line 138, "The expensive navigation-grade gyros work on a different principle" → "Most of the expensive navigation-grade gyros…". Hemispherical resonator gyros are navigation-grade and vibrate, so "all" was wrong. (2) Line 150 said the same thing twice ("…the one that grows as $t$ always wins. In the long run the bias dominates."). Merged into "the one that grows as $t$, the bias, always wins."
For the editor: (1) the unsourced parachute anecdote, line 41; (2) optional quarter-bridge drawing.

## lab-imu   verdict: minor
Physics: I checked the scale factors (32,768/2 = 16,384, 32,768/250 ≈ 131), ±50 mg ≈ ±800 counts, the tilt geometry and atan2, and the sign argument for $g_y = -\dot\theta$ with the figure's axes (x right, z up, y into the page is right-handed, and raising +x is counterclockwise there, about −y). I checked the shake example (0.5 g → 27°), the rotational terms $r\ddot\theta$ and $r\dot\theta^2$, the flip calibration algebra, the noise problem (260 Hz default bandwidth; 6.5 mg, about 106 counts, about 0.37°, consistent with "a few tenths of a degree") and the drift-time problem. In the code, the register addresses (0x3B, 0x6B, 0x75, WHO_AM_I = 0x68), the burst order, the bias averaging and the `thetaG -= rate*dt` sign are all right. All checked out.
Corrections list: not in it.
Prose: Good, and it holds the reader's hand properly through the bench steps. The "two bad answers" table is a good ending.
Figures: The tilt SVG matches the text. Fine.
Fixed by me: nothing.
For the editor: line 66 says the breakout's 3.3 V pull-ups give a level "which a 5 V Arduino does read as a high, though with little margin". On paper it is worse than that. The ATmega328P's two-wire interface pins specify $V_{IH}$ = 0.7 V_CC = 3.5 V (the 0.6 V_CC figure in `digital-logic` is for ordinary I/O pins). So 3.3 V is out of specification, and the bus works only because the AVR's internal pull-ups to 5 V lift the idle level a little, and because real thresholds are lower than guaranteed. Suggest: "which is below what the Uno's I²C pins are guaranteed to read as a high, though in practice it usually works".

## Not checked
The widget simulations themselves (their live read-outs were taken from the text). Problems not shown in my samples were checked from their formulas and parameter ranges.
