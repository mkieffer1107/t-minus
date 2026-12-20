# comms-1 proofread report

## em-waves
Read: all (frontmatter, prose, both figures' captions and alt text, think blocks, example, all 7 problems sampled; recomputed the photon energies 5.6e-24 J / 1.28e-19 J / 0.80 eV, 193.4 THz and the 2.3e4 ratio, the band table's wavelengths, 1.55 µm/4 cm ≈ 39 µrad, the GEO example 6.21e-15 W/m² = 20 - 10.99 - 151.07 = -142.1 dBW/m², and the spreading-loss "between n1 and n2 doublings" check for every r1, r2 on the grid)
Fixed:
- Moved problem `band-choice` (self, "why L/S-band vs Ku/Ka-band") unchanged from the end of "The decibel" (after `spreading-loss-db`) to the end of "The bands and their uses" (after `wavelength-from-band`), the section that teaches band choice.
- L110 (`wavelength-from-band`, second prompt): "of a ${{f}} GHz carrier ({{band}} band)" printed "of a 8.4 GHz carrier (X (deep-space downlink) band)"; now "of a carrier at ${{f}} GHz, in {{band}} band" (fixes a/an and the nested parentheses).
Left for the editor: nothing

## signals-bandwidth
Read: all (prose, both figures and the pulse widget's source for its "carrier mode", the sinc and inverse-sinc integrals, the sinc interpolation formula, 8.395 to 8.405 GHz, 13.5 MHz, 30 kHz at 44.1 kHz -> 14.1 kHz, the 1,500/1,200 Hz example and caption, 10/8,400 = 0.12%; all 7 problems sampled)
Fixed:
- L185 (`bandwidth-explain` solution, shared by two prompts): it leaned on the colleague's "100 MHz" claim that only the first prompt gives. Now the 100 MHz passband is introduced "for example", the step "a faster signal is made of shorter pulses" (which the second prompt asks for) is said, and the last sentence reads 'The everyday shorthand "100 MHz means 100 Mbit/s" mixes up a width with a rate.'
- L316 (`fractional-bandwidth` prompt, not quick, so seen only in practice): "(double-sideband, as in the identity above)" pointed at nothing; now "(double-sideband, as in the product-to-sum identity)". In the same sentence "multiplied by a ${{fc}} GHz carrier" printed "a 8.4 GHz carrier"; now "multiplied by a carrier at ${{fc}} GHz".
Left for the editor: nothing

## information-entropy
Read: all (prose, both figures' captions, alt text and drawn labels, the aside, the Kraft/Jensen derivation step by step, every number: 2^20, 4.32/0.074 bits, 1/ln2, 0.469, 1.75, the 0110100 parse, 2.74 bits, H = 1.319, L = 1.45, 27.5%, 0.13, the surprise table, 1 - 1.75/2, the IMU example 38,400 bit/s, H = 0.64 split 0.14/0.37/0.13, 25:1; all 9 problems sampled; checked that lengths 1,2,3,3 are Huffman-optimal for every case of `code-average-length` and for every p in 0.7..0.95 of `block-coding`)
Fixed:
- Moved `block-coding` (pairs of a biased binary source, Huffman code per pair) unchanged from the end of "What a telemetry stream costs" to the end of "Closing the gap", the section that teaches coding in pairs.
- Moved `entropy-explain` (self: why random bits don't compress; why compress before the error-correcting code) unchanged from the end of "What a telemetry stream costs" to the end of "Closing the gap", the section that teaches redundancy and "first compress, then add back".
- Moved `code-average-length` (average codeword length of a given prefix-free code, against H) unchanged from "Closing the gap" to the end of "The source-coding limit" (after the derivation), the section that defines prefix-free codes and computes L = sum p_i l_i against H.
- L286 ("Closing the gap"): "(one of the problems works out how far under)" pointed at `block-coding`, which is not quick and is never shown in the reading; now "(a problem in this lesson's practice works out how far under)".
Left for the editor:
- `entropy-explain` has two prompts on different questions (random bits vs text; compress before coding) and one two-paragraph solution and three-line rubric covering both, so whichever prompt is drawn the learner also reads the other question's answer and one rubric line that does not apply. Each paragraph names its own case, so nothing is wrong; left as other readers left the same pattern.
- Spelling of one term: the prose says "codeword" 25 times; the two figure captions and alt texts (L117, L243 before the moves) and the Huffman SVG's own label say "code word". Not changed, since the drawing (which I may not edit) would then disagree with its caption.

## channel-capacity
Read: all (prose, both figures' captions and alt text, the capacity widget's source (default P/N0 = 60 dB-Hz, B = 1 MHz, "Share of the ceiling" readout, so the 69% sentence is right), the sphere-packing derivation; recomputed hf/k = 0.40 K, -228.6 dBW/K/Hz, the 1 dB noise figure -> 75 K, the 50 K / 1 MHz example (-211.6, -151.6 dBW, 6.9e-16 W, -144.0 dBW, -114 dBm), the S/N 3 -> 15 caption, the think block (1.00, 1.58, 1.17 Mbit/s), 1/ln2 = 1.443 and 69%, the regime example (61.6 dB-Hz, S/N 1.45, 1.29 Mbit/s, 2.09, 62%, 1.95 Mbit/s), the whole (2^eta - 1)/eta table and -1.59 dB; all 9 problems sampled)
Fixed:
- L16 (objective): "Use E_b/N_0 and state the Shannon limit" printed its underscores; now "Use $E_b/N_0$ and ...".
- Moved `capacity-meaning` (self: why ten times the bandwidth does not help a power-limited link) unchanged from the end of "Energy per bit and the Shannon limit" to the end of "Two regimes", the section that derives C -> 1.443 P/N0 and says more bandwidth stops helping.
- Moved `ultimate-ceiling` (P and T_sys -> N0 -> P/N0 -> 1.443 P/N0) unchanged from the end of "Energy per bit and the Shannon limit" to the end of "Two regimes", whose worked example does exactly these steps.
- L302 (`capacity-meaning` solution, shared by two prompts): "Start from the regime the link is in ... Widening the downlink gains very little." leaned on the link and downlink that only the first prompt has; the second prompt asks what the power-limited regime is, and the solution never named it. Now "Start from the regime. A link is power-limited when $S/N \ll 1$ in its band, as a deep-space downlink is, and then the approximation ..." and "Widening the band gains very little."
Left for the editor: nothing

## modulation
Read: all (prose, both figures and their drawn labels, the constellation widget's source (four constellations, an E_b/N0 slider, as the text says), think blocks, example; checked the I/Q product and demodulation algebra, the Gray labels, the odd-squares sum and d = sqrt(6Es/(M-1)), the 0.632/1.414 = 0.447 -> 7.0 dB -> 4.0 dB example, the 4(1 - 1/sqrt M) neighbor average, Q(4.27) ~ 1e-5 and Q(3.09) = 1e-3, the inverse-Q values of `ber-to-ebn0`, and the whole "How far from Shannon?" table by solving the square-QAM BER formula for 1e-5 (9.59, 13.43, 17.78, 22.50 dB; Shannon 0, 1.76, 5.74, 10.21, 15.03 dB); all 9 problems sampled)
Fixed:
- L16 (objective): "required E_b/N_0" printed its underscores; now "required $E_b/N_0$".
- L127 (`bit-rate`, first prompt): "using a ${{M}}-point constellation" printed "using a 8-point constellation" when M = 8; now "using a constellation of ${{M}} points".
- L329-331 (`shannon-gap` solution): the arithmetic printed as "22.5 - 15.0 = 7.47 dB" (and "9.59 - 1.76 = 7.83" for QPSK only by luck of rounding), because the Shannon minimum was shown to 3 significant figures; now all three numbers are shown to two decimals, "22.50 - 15.03 = 7.47 dB", which adds up for every case.
Left for the editor:
- `acm-explain` has two prompts on different questions (64-QAM in a thunderstorm; Neptune probe vs broadband terminal) sharing one two-paragraph solution and a three-line rubric, so under either prompt the learner reads one paragraph and one rubric line for the question not asked. Each paragraph names its own case; same pattern as information-entropy `entropy-explain`.
- Minor symbol reuse: theta is the carrier angle 2 pi f_c t in "A symbol is a complex number" and, in the think block that follows, the receiver's phase error. The think block defines it, so it reads; noted only.

## error-correction
Read: all (prose, both figures and their drawn labels, the Hamming widget's source (click to flip any number of received bits, so "Try both cases below" works), think blocks, example; checked t = floor((dmin-1)/2) and the detection argument, the three parity equations against the position table, the worked encode/flip/decode of 1011 bit by bit, 1000 -> 1110000, 16 x 8 = 128, E_s = r E_b, 4.26^2/2 = 9.07 -> 9.6 dB, 9.6 + 1.59 = 11.2 dB -> x13, the code table against standard curves (K=7 r=1/2 soft 4.4 dB, +RS(255,223) 2.5 dB, turbo 0.7 dB), RS(255,223) 16-byte correction, Mars 3-22 light-min -> 9-66 min, 0.99^2000 = 1.9e-9, Voyager 1 received power (my estimate: 13.6 dBW + 48 dBi - 319 dB + 68..74 dBi = 1e-19 to 5e-19 W, so "a few times 1e-19 W" holds); all 9 problems sampled)
Fixed:
- L389-391 (`arq-or-fec` solution, shared by two prompts): the first paragraph answered "(a) FEC ... (b) ARQ ... (c) Both", labels that mean nothing under the second prompt (a designer's Mars relay plan), and the second began "The plan to ...", a plan only the second prompt has. Now "(a) The Mars orbiter: FEC ...", "(b) The fiber backbone: ARQ ...", "(c) The phone and the LEO satellite: both ...", and "A plan to "just ask again" on a Mars relay fails ...", so each paragraph names its own case under either prompt.
Left for the editor: nothing

## antennas
Read: all (prose, all three figures and their drawn labels, the array-factor widget's controls and readouts, the derivations of G = 4 pi A_e / lambda^2, the Gaussian pointing-loss constant 4.34 x 2.77 = 12.0, the array-factor sum and |AF| = |sin(N psi/2)/sin(psi/2)|, the grating-lobe condition; recomputed the 70 m and 34 m gains (74.2, 68.0 dBi, 6.3 dB area ratio), 48,000 eta and 29,000 deg^2, 41,253 deg^2, 0.036 deg, Voyager 0.7 deg, uniform-circle side lobes -17.6/-24 dB and nulls 1.22 lambda/D, the linear-array 51 deg lambda/(Nd), the Ku example (beta = 90 deg, 0.667 -> 1.67 cm, 0.536 lambda), Starlink 70 x 0.025/0.5 = 3.5 deg; all 8 problems sampled)
Fixed:
- Moved `phase-step` (phase step beta that steers a linear array to theta_0) unchanged from "Grating lobes and real arrays" to the end of "Steering a beam with no moving parts", the section whose key block derives beta = (2 pi d/lambda) sin theta_0.
- L426 (`gain-beam-trade` rubric): "(Second prompt) An array steers ..." named a numbering the learner never sees (one prompt is drawn at random); now "(For the array and the 70 m dish) An array steers ...".
Left for the editor:
- `gain-beam-trade` (self) sits in "Grating lobes and real arrays", which teaches none of it: its first prompt (double the dish diameter: gain, beamwidth, pointing, no power created) is "Beamwidth" plus "The cost of pointing", its second (array vs 70 m dish) is "Steering a beam" plus pointing. Not clear enough to move. Its two prompts also share one two-paragraph solution and a four-line rubric, so the learner always reads the answer to the other question too (each paragraph names its own case).
- `array-gain` (level 3: G = 4 pi eta A / lambda^2 on a half-wavelength grid, times cos theta_0) also draws on "Gain comes from focusing" and the scan-loss sentence of "Steering a beam"; left where it is, since the half-wavelength grid and the scan note belong to its present section.

## link-budget
Read: all (prose, both figures with their drawn labels and alt text, the calculator's presets, all 8 problems sampled; recomputed 14 million times and 2 x 10^14, lambda = 3.66 cm, 1.7 x 10^-9 and 3 x 10^-18, the 92.45 constant, the 1,695 km slant range (500 km orbit at 10 deg), 46.0 dBi, 175.3 dB, the LEO table, 360 / 180 Mbit/s and 9 x 10^8 Hz, the GEO dish 35.7 dBi, 205.6 dB and -207.5 dBW/Hz, Voyager's 48.1 and 74.3 dBi, 318.5 dB, -186.5 dBW = 2.2 x 10^-19 W, 29.1 dB-Hz, 290 / 144 bit/s, 810 Hz, 26% per dB, 3.6 AU a year, the side-by-side table and its 83 dB; the think block's "+2 to +3 dB" from arraying agrees with the DSN lesson's 70 m plus three 34 m example, +2.3 dB)
Fixed:
- Moved `freq-choice` (received power when the carrier moves up with dishes of fixed size: C goes as f^2) and `friis-expression` (write the Friis equation) unchanged from "Which decibel is cheapest?" to the end of "Friis: spreading, then catching", which derives the equation and the f^2 argument; the cheapest-decibel section says nothing about frequency.
- Moved `max-rate` unchanged from "Broadcast and deep space" to the end of "The ledger: from EIRP to margin", which derives R_b = 10^{[C/N0 - (Eb/N0)req - M]/10}; the problem's solution repeats that derivation sentence for sentence.
- L15 objective: "Build a link budget from EIRP to E_b/N_0" (printed with its underscores) -> "... to $E_b/N_0$".
- L347 caption: "blue steps are gains, red steps losses" -> "orange steps losses". The loss steps are series colour 1 (f1/c1: #d4480c, #ff8a4c in the dark theme), which DESIGN.md names vermilion-orange so that lesson text naming it stays true in both themes, and which the injector lesson calls orange.
- L448: "Each change in the table buys the same +3 dB:" -> "Each change in the table but the last buys the same +3 dB:" (the last row, a better code, gives "up to several dB").
- `spend-the-db` solution, first paragraph: it began "Take the options one at a time. (a) Doubling the power ... (b) ... 1.5 times the diameter ... (d) Halving T_s", leaning on the four options and the -3 dB margin that only the first of its two prompts gives. Now it sets them out itself: "Take a relay link that's 3 dB short and four ways to close it. (a) Doubling the transmitter power ... (b) ... a ground antenna with 1.5 times the diameter ... (c) Halving the data rate ... (d) Cooling the ground receiver from 50 K to 25 K halves T_s, which gives +3.0 dB." Numbers unchanged.
Left for the editor:
- `spend-the-db` rubric: its first line (the dB of the four options) and third line ("whether the lower data rate is acceptable") grade only the first prompt, but a learner given the second prompt (why a bigger dish is cheaper on the ground than on the spacecraft) self-grades against them too.
- GEO table (L353-366): the lines as printed give C - N0 = -121.9 + 207.5 = 85.6 dB-Hz, where the table says 85.5 (then 9.5 and +6.5). 85.5 is the unrounded value (85.51) and what the calculator's GEO preset shows, so I left it; making the column add would mean 85.6, 9.6 and +6.6.

## glossary-comms-1.yaml
Read: all 36 entries (term, aka, kind, short, long, see). Checked every number and formula: kTB at 290 K in 1 MHz = -144 dBW, 10 log k = -228.6, C_inf = 1.443 P/N0, (2^eta - 1)/eta = 0 / 1.76 / 5.74 dB and ln 2 = -1.59 dB, Eb/N0 = (S/N)/eta, square-QAM d_min = sqrt(6/(M-1)) and 16-QAM vs QPSK 7 dB / 4 dB, the alias formula, the band edges and the 1-10 GHz window against em-waves. Aliases with underscores (T_sys, E_b/N_0) are typeset by Aliases() in src/app/content/Tex.tsx, so they show correctly.
Fixed:
- `constellation-diagram`: "kind: device" -> "kind: term". The kind shows as a tag on the glossary page and in the hover card ("Device"); everywhere else `device` is hardware (star tracker, LNA, phased array), and the other plots are term or method (block diagram, phase portrait; Bode plot).
- `symbol-rate` short: "It sets the bandwidth, about $R_s(1+\alpha)$; ..." used alpha without saying what it is, and that width is the one on a carrier (in baseband it's half). Now "... about $R_s(1+\alpha)$ on a carrier for pulses with roll-off $\alpha$; ...", as in the signals-bandwidth recap.
- `spectral-efficiency` short: "It is raised by higher-order modulation and good coding, at the cost of needing more $E_b/N_0$." -> "It is raised by higher-order modulation, at the cost of needing more $E_b/N_0$." Coding does the opposite trade: error-correction L256 says a rate-r code takes 1/r times the bandwidth (lowers the spectral efficiency) and its point is to need less Eb/N0, not more.
Left for the editor:
- Two symbols for one quantity: system noise temperature is $T_{\text{sys}}$ in channel-capacity (L61, 64, 248, 419) and in this file's `noise-temperature`, but $T_s$ in link-budget, deep-space-network, optical-comms and glossary-comms-2 (`g-over-t`, `deep-space-network`). AUTHORING §9 doesn't fix one. A learner meets T_sys in lesson 4 and T_s, introduced afresh, in lesson 8.
- `frequency-band` says the edges follow "the IEEE letter convention", and em-waves L75 says the same, but both give Ka as 26.5-40 GHz; IEEE Std 521 has K at 18-27 and Ka at 27-40 GHz (26.5-40 is the WR-28 waveguide band). Low priority; the two files agree with each other.

## glossary-comms-2.yaml
Read: all 35 entries. Checked against the lessons: coding gains 5 / 7 / 9+ dB (error-correction recap), RS(255,223) corrects 16 bytes, the d_min rules, "three one-way light times" (error-correction L345), Gtheta^2 ~ 30,000 (antennas: 48,000 eta), 70 deg lambda/D, 12(e/theta)^2, side lobes 13 and 17.6 dB, the grating-lobe limits, the ledger and 92.45, G/T 61 and 15 dB/K, 21 mm/s per Hz at 7.2 GHz, 1 ns = 15 cm, 499 s per AU, Mars 3-22 and Jupiter 35-52 min, Voyager over 22 h (deep-space-network lesson), 10 log N for arraying.
Fixed:
- `hamming-code` long: "Parity bit $p_i$ checks the positions whose binary address has bit $i$ set." The lesson (error-correction L115-117) names the parity bits by position, p_1, p_2, p_4, so "bit 4" read as a bit number does not exist. Now "... has a 1 in the place worth $i$.", which is what the lesson's list says (p_4 checks 4, 5, 6, 7).
Left for the editor: nothing
