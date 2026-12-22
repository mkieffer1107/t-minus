# comms-1: the last look (21 December 2026)

The batch is finished: all eight lessons and both glossary files are read to the end.

In every lesson below: every page read in order as a picture (desktop, then phone), every drawing and figure looked at in its larger version, one variant of every problem worked before its solution was read. Numbers recomputed where a number is stated. The first seven lessons and `glossary-comms-1.yaml` were read by one reader up to 18:08; `link-budget`, `glossary-comms-2.yaml` and the last section are by a second one, later the same evening.

## em-waves

Read: all.

Changed:
- "Water vapor **absorbs strongly** near 22 GHz … and oxygen absorbs strongly around 60 GHz" → "Water vapor **has an absorption line** near 22 GHz". The two aren't alike: at sea level the 22 GHz line costs about 0.2 dB/km (under 1 dB straight up), oxygen at 60 GHz about 15 dB/km.
- "[GPS's] navigation message needs only a few tens of bit/s, so it **has no use for a lot of spectrum**" → "so it **doesn't miss the extra spectrum of the higher bands**". The gnss lesson explains that the signal "was made wide on purpose" (2 MHz for 50 bit/s), so the old sentence is contradicted later.
- "Rockets, and … cubesats, use S-band for **commands** because a small antenna with a wide beam still **receives** the ground station" → "for **telemetry and commands** … still **reaches** the ground station". What a rocket mostly does at S-band is send telemetry; the band table and the problem `band-choice` already say "telemetry and command".
- Band table: "weather-tolerant trunks" → "links that must work through heavy rain" (a trunk is never explained); "gateways" and "GNSS" now carry their glossary links ("High-throughput satellites and their gateways").
- `wavelength-from-band`: "a carrier at 32 GHz, in Ka (deep-space downlink) band" → "in Ka-band (deep-space downlink)". The word "band" moved from the two prompts into the case names; numbers unchanged.
- `dish-received-power`: "an aperture efficiency of 0.6" is used before the antennas lesson explains it. Added "(its effective area is 0.6 of its physical area)".
- "$10\log_{10}1000$" → "$10\log_{10}1{,}000$" (RULINGS, thousands).
- Geostationary example: the flux was a tall fraction inside a line of text, and its numerator touched the line above. It is now a displayed formula, and "First in watts" says "First in watts per square meter".
- Recap: "$S = P/(4\pi r^2)$" → "$P_t$", the lesson's symbol for the transmitted power.
- Drawing `em-waves-shells.svg`: $P$ stood under the source, and the small patch said "all of P", so a small patch seemed to catch everything the source sends. $P$ is now only the power through the patch ("power P", then "same P"); title and alt text follow.
- Drawing `em-waves-polarization.svg`: "per cycle" touched the curved arrow; moved 6 units right.

Checked and left: all photon numbers, the band table's wavelengths, $6.2\times10^{-15}$ W/m² and −142.1 dBW/m² both ways, the doubling check in `spreading-loss-db`.

## signals-bandwidth

Read: all.

Changed:
- "(the last section shows how)" → "(the last section **of this lesson** shows how)". Two sections on, "the last section" means the one before; the later forward reference already says "of this lesson".
- Caption of the pulse drawing: "A pulse and its spectrum" → "A pulse and **the magnitude of** its spectrum". The formula just above, $\sin u/u$, goes negative between its first two zeros; the drawing's side lobes are all positive because it shows the magnitude (its alt text already says so).
- `alias-frequency`, solution: "it folds down to there" pointed back over a formula and at the wrong number (the last one named was the Nyquist frequency) → "it folds down to {{fa}} Hz".
- `telemetry-bandwidth`, solution: "$B = N\,n\,B_s$" arrived without saying what the letters are → "for $N$ channels of bandwidth $B_s$ at $n$ bits per sample".
- Drawing `signals-bandwidth-alias.svg`: "1/1200 s" → "1/1,200 s", like its other labels.

Checked and left: both transforms, the raised-cosine widths, 14.1 kHz, the 300 Hz alias (one and a quarter cycles between samples in the drawing), 0.12%.

## information-entropy

Read: all.

Changed:
- "may send **only of the order of a hundred** bits per second" → "may send only **a hundred or two** bits per second". Nobody would say the old phrase; Voyager's rate is 160 bit/s.
- `self-information` and `binary-entropy`, solutions: "= 2.000 bits" stood under "Answer: 2 bits" on the page (and p = 0.5 gave "1.000"). Whole results now print whole ({{I:4}} → {{I}}, {{H:4}} → {{H}}); the others are unchanged.

Checked and left: every entropy and code length, the Kraft derivation line by line, the decoding of 0110100, the pair code (0.645 bits per toss), both trees.

## channel-capacity

Read: all.

Changed:
- Drawing `channel-capacity-levels.svg`: the shaded band and the bracket marked "noise ≈ √N" were less than half as tall as the spacing of the levels, so √(S+N) measured nine of them at S/N = 15, where the text and the caption say four. The band and the bracket are now one level's slot tall: two fill the range on the left, four on the right.
- "at a rate **of the order of a hundred** bits per second" → "at **a hundred or two** bits per second" (as in the last lesson).
- "**The think block** showed the trap" → "**The question above about doubling the bandwidth** showed the trap". "Think block" is the authors' word; the page says "Stop and think", and a quick check stands between.
- "lets in **exactly as much extra noise as the extra width could have used**" → "lets in **just enough extra noise to cancel what the extra width would have gained**". I had to read it twice.
- "The only way to raise the ceiling is **more received power**" → "is **to raise $P/N_0$, with more received power or a colder receiver**". The next paragraph but one lists cold receivers among the remedies.
- `capacity-meaning`, solution: "in exact proportion … **about** a tenth of the SNR" → "a tenth". It is exactly a tenth.

Checked and left: the 2B × ½kT count, both worked examples, the Eb/N0 table, the sphere argument, the figure at 60 dB-Hz (69.3%).

## modulation

Read: all.

Changed:
- Example "Closer points, higher cost": "the noise margin per symbol **shrinks by** $20\log_{10}0.447 = -7.0$ dB. **That's** $10\log_{10}\frac{M-1}{3}$ with $M=16$" → "**changes by** … $-7.0$ dB. **The loss is** …". The second formula is +7.0, so the two lines contradicted each other in sign, and a margin that "shrinks by −7.0 dB" grows.
- `:::rule[Rule of thumb]` → `:::rule[Matching the constellation to the link]`. The page printed "RULE OF THUMB  Rule of thumb".
- First stop-and-think: the oscillator's phase error was $\theta$, which two paragraphs earlier is $2\pi f_ct$; now $\delta$ (five places).
- Same place: "A QPSK constellation, which has one dot in each quadrant" → "A constellation with one dot in each quadrant, like the QPSK of the next section". QPSK had not been introduced.
- Caption of the noise clouds: the drawing prints d = 1.41 and d = 0.63 before the text has a $d$ or a scale; added "($d$ is the spacing when the average symbol energy is 1)".

Checked and left: every number of the Shannon table (recomputed from the two error-rate formulas), the grid spacing, the averages over neighbors, the BPSK tail drawing (the boundary is 2 spreads from the point, as drawn). On a phone "16-QAM" breaks at its hyphen in the table's first column; readable.

## error-correction

Read: all.

Changed:
- "Three overlapping circles **cut the page into** seven regions" → "**enclose** seven regions". With the outside they cut the page into eight.
- `hamming-locate`, solution: "is 0, the position of the flipped bit (0 would mean no error)" read wrongly in the variants whose answer is 0 → "is 0. That's the position of the flipped bit, and 0 means that no bit was flipped."
- "**On repetition**, $d_{min}=3$ gives $t=1$" → "**For the repetition code**, …". It read as "when repeated".
- "The room between them is about 11 dB (9.6 + 1.59 = 11.2), a power ratio" → "is $9.6 + 1.59 = 11.2$ dB, a power ratio". On the desktop page the line broke right after the opening parenthesis.
- "the CCSDS space-link standards" → "the CCSDS standards that space agencies share for their links". The abbreviation is explained nowhere in the course.
- Drawing `error-correction-venn.svg`: the ring around position 5 stuck out of the circle of check p₁; radius 23 → 20.

Checked and left: the worked word bit by bit, both groups of drawings against the table, 16 × 8 = 128, the table of space codes, 0.99²⁰⁰⁰, the light times.

## antennas

Read: all.

Changed:
- "a uniformly lit circular dish has **58°**" → "**59°**", and the half-power width in `antennas-beam-pattern.svg` (label and `<title>`) and in its alt text, "**1.02** λ/D" → "**1.03** λ/D". Solving $(2J_1(x)/x)^2 = 1/2$ gives $x = 1.6163$, so the full width is $2x/\pi = 1.029$ λ/D, or 58.96°. The drawing's own ticks already stood at ±0.514.
- Rule box: title "Pointing sets the structure" → "Point to a tenth of a beamwidth". The box never mentions a structure; it applies the tenth-of-a-beamwidth rule to Voyager and to the 70 m dish.
- Example "A Ku-band array, steered": the last clause, "which is why half a wavelength remains the practical choice", is gone. The paragraph just before the example ends with the same conclusion.
- Starlink terminal: "a flat panel **of the order of** half a meter across, carrying a large array (**of the order of** a thousand elements or more)" → "a flat panel **about** half a meter across, carrying a large array (a thousand elements or more)".
- Note: "Two practical catches. First, …" → "One practical catch: …". The second catch (the gain falls as the beam is steered off the normal) had been told, with its $\cos\theta_0$, in the section before.

Checked and left: the first null comes out at λ/D in the text's pairing argument and stands at 1.22 λ/D in the drawing; the text says that the picture gets us "most of the way", and the drawing gives the exact number for a circle. The dish drawing marks a length $F$ that only the alt text names as the focal length. No problem changed; all eight answers recomputed and right.

`bun run check --lesson antennas`: 0 errors, 0 warnings. The changed drawing was rendered and looked at.

## link-budget

Read: all, with its two drawings and the calculator (its picture, and the numbers of its three presets in the source). All eight problems worked and right.

Changed, in the text:
- Voyager's transmitter, 23 W: "That's only roughly right, **because the spacecraft's power supply has been declining for decades**" → "That's the figure usually quoted, so I'll use it, but it's soft: it belongs to the higher of the amplifier's two settings, and for its everyday telemetry the spacecraft runs on the lower one, about 12 W." The reason given was wrong: the fading supply does not dim the amplifier little by little, the low setting is chosen. Sources below.
- Same budget: "because **every input** above **is** uncertain by a decibel or two" → "because **several of the inputs** above **are** uncertain by a decibel or two, **the transmitter's power by nearly three**". The path loss is not uncertain, and 23 W against 12 W is 2.8 dB.
- "What arrives at the receiver is the carrier power," → "… is the carrier power. It's the $P$ of [the capacity lesson], but link engineers write it $C$, so from here on $C$ is a power and no longer a capacity:". Four lessons earlier $C$ was the capacity, and nothing said that it had changed. "Now the noise, from [the capacity lesson]" → "from the same lesson".
- $L_{other}$, "and the modulation" → "and the modulation, since a real modulator and demodulator fall a decibel or two short of ideal ones (that's called implementation loss)". The first example and the television table use "implementation" without explaining it.
- "deep in the power-limited regime, where **only more received power buys more rate**" → "where **received power is the scarce thing**". A colder receiver and a better code buy rate too, as the next section says.
- Television table: "Losses (lines, **rain**, pointing, polarization)" → "(lines, **atmosphere**, …)". The paragraph under it says that the margin is there for the rain, so rain was counted twice.
- "at a slant range of **about 1,700 km**" → "**1,695 km**", the number that the example, the table and the drawing use (500 km up, 10° above the horizon, gives 1,694.6 km).
- The two budgets side by side: headings "Line | Low orbit (dB) | Voyager 1 (dB) | Difference (dB)" → "In dB | Low orbit | Voyager 1 | Difference", last row "$C/N_0$ (dB-Hz)" → "$C/N_0$, in dB-Hz". On a phone the "Difference" column, the point of the table, was off the screen (433 px in a column of 358). Drawn at phone width: 358 px, fits.
- Recap: $20\log$ → $20\log_{10}$ (twice) and $R$ → $R_b$, as in the lesson; "Links from LEO and GEO **close** with margin" → "**work** with margin" (closing a link is never explained).

Changed, in the drawing `link-budget-spread-catch.svg` and its caption:
- Label "dish of area A_e" → "**patch** of area A_e", and "catches P_r = S A_e" → "**dish** catches P_r = S A_e". The orange patch on the sphere is what has the area $A_e$. A dish is larger than its effective aperture, which is what the efficiency $\eta$ is about. Rendered and looked at.
- Caption: "spread over a sphere" → "spread over **part of** a sphere", as the drawing and the alt text have it.

Changed, in a problem:
- `spend-the-db` (d): "cool the ground receiver from 50 K to 25 K" → "cool the ground receiver, which brings $T_{\text{sys}}$ down from 50 K to 25 K", and the same in its solution. $T_{\text{sys}}$ includes the sky and the antenna, so halving the receiver's own temperature would give less than the 3 dB of the answer. Solution, first sentence: "four ways to close it" → "four ways to make that up". Answer, level and rubric unchanged.

The four claims that were still to be verified:
1. "143 dB worse", "about 83 dB of it is won back", "the remaining 60 dB, a factor of a million": right. 318.5 − 175.3 = 143.2 dB; 40.1 + 28.3 + 8.8 + 6.6 − 1.0 = 82.8 dB; 60.4 dB is a factor of 1.1 million.
2. "about 140 to 290 bit/s": right. 144 bit/s with a margin of 3 dB, 288 with none; `09-deep-space-network.md` quotes the first of these correctly.
3. Voyager's received power: −186.5 dBW is $2.2\times10^{-19}$ W, which agrees with "a few times $10^{-19}$ W" in error-correction and "about $2\times10^{-19}$ watts" in deep-space-network.
4. $C/N_0$ was not tied to the capacity lesson's $P/N_0$. It is now (above).

Sources for Voyager's transmitter: JPL's *Deep Space Communications*, chapter 3 (https://voyager.gsfc.nasa.gov/Library/DeepCommo_Chapter3--141029.pdf), gives 12 W and 18 W at the antenna for the two settings and says that both spacecraft normally run on the low one; the flight schedule for 16 October to 3 November 2025 (https://spdf.gsfc.nasa.gov/pub/data/voyager/documents/jpl_docs/pdf/sfos2025pdf/25_10_16-25_11_03.sfos.pdf) lists the X-band amplifier as low in all 38 entries; https://comsoc.org/publications/ctn/voyager-space-exploration-mission-no-other gives 12 W and 21.3 W. The devices swapped in September 2026 to save power are ones that keep the spacecraft warm (https://science.nasa.gov/blogs/voyager/2026/10/29/nasas-voyager-1-conserves-power-resolves-brief-communications-pause/); that article names neither the devices nor the transmitter now in use, and I found nothing that says the transmitter's setting has changed since. The brief says no downloads: the fetch tool saved the two PDFs by itself in its own results folder, outside the repository.

Checked and left: both budgets and the television one line by line (175.3, 205.6 and 318.5 dB; 46.0, 35.7, 48.1 and 74.3 dBi; $C/N_0$ of 89.5, 85.5 and 29.1 dB-Hz; margins of 5.5 and 6.5 dB), the constant 92.45, the staircase drawing against the table, the calculator against all three. "+2 to +3 dB" for an array agrees with deep-space-network (2.3 dB for a 70 m and three 34 m dishes). The other comms lessons go on saying 23 W; see the last section.

Phone: the pictures were taken at 22:17 from a build older than these changes, so the new sentences have not been seen on a phone, apart from the table above. The site breaks the wide $C/N_0$ formula at its equals sign and it fits; both drawings say that they can be swiped sideways. One number is parted from its unit, see `typeset.tsx` below.

`bun run check --lesson link-budget`: 0 errors, 0 warnings. `arith.ts link-budget`: all eight problems right.

## glossary-comms-1.yaml

Read: all.

Changed:
- `noise-temperature`: "$T = 290(F-1)$ for noise figure $F$" → "for a noise figure $F$ written as a plain ratio, not in decibels". Noise figures are nearly always quoted in decibels, and with the number in decibels the formula gives the wrong temperature.

## glossary-comms-2.yaml

Read: all 35 entries. 17 small changes in 16 of them, no number changed.

- `reed-solomon-code`: "RS(255,223) … **It is** widely used as an outer code …, and in CDs, QR codes" → "**Reed–Solomon codes are** widely used as outer codes …". CDs and QR codes use other codes of the family, not RS(255,223).
- `code-rate`: "Each coded bit carries only $r$ times the energy of a message bit" → "The energy $E_s$ of a coded bit is only $r$ times the energy $E_b$ of a message bit"; the formula after it uses both symbols.
- `convolutional-code`: constraint length 7 is explained (each output bit depends on 7 input bits, the newest and the six before it); `coding-gain` links to it.
- `link-margin`: "How many dB the received $E_b/N_0$ exceeds what the modem and code require" → "By how many dB … the modulation and code require".
- `link-budget`: $L_{other}$ set as in the lesson; $L_{fs}$, $L_{other}$ and $R_b$ defined.
- `doppler-tracking`: "the frequency shift of a transponded carrier: … for two-way tracking" → "the shift $\Delta f$ of a carrier sent up at frequency $f$ and returned by the spacecraft: $v = c\,\Delta f/(2f)$".
- Symbols used in a formula and not explained, now explained in a few words: `antenna-gain`, `beamwidth` (short and long), `parabolic-dish`, `pointing-loss`, `grating-lobe`, `friis-equation`, `free-space-path-loss`, `carrier-to-noise-density`, `two-way-ranging`.

`bun run check --part comms`: 0 errors, 0 warnings.

## Changes needed in files that are not mine

- `content/09-control/08-lqr.md`, line 156 ("the think block" → "the question"): done in the meantime by its own reader.
- `src/app/content/typeset.tsx`, `NUMBER_UNIT`: `dB|dBW|dBm|dBi` → `dB|dBW|dBm|dBi|dBK`. On a phone "21.1 dBK" in link-budget is split between the number and the unit.

For a decision:
- "X-band", "Ku-band" and "dB-Hz" break at their hyphen at the end of a line (in link-budget, on a computer, "X-/band" twice and "dB-/Hz" once). 43 lines of the lessons have a band's name and 29 have dB-Hz. Page titles already use a hyphen that does not break (`keepTogether` in `src/app/pages/Lesson.tsx`); running text could have the same in `typeset.tsx`.

In this batch, but in lessons that were already finished and so not on my list:
- Voyager's 23 W, for a decision. Three lessons state it as what the transmitter puts out now, and link-budget says since today that its everyday telemetry goes out at about 12 W. The smallest change that makes all four agree: `content/12-comms/01-em-waves.md`, line 26, "The radio transmitter on Voyager 1 **puts out** about 23 W" → "**can put out** about 23 W"; `content/12-comms/04-channel-capacity.md`, line 31, "Its transmitter **puts out roughly 23 W**" → "**puts out 23 W at most**"; `content/12-comms/07-antennas.md`, line 32, "The transmitter on Voyager 1 **puts out** about 23 watts" → "**can put out** about 23 watts". No number changes. `09-deep-space-network.md`, line 187, needs nothing: it quotes link-budget's calculation.
- `content/12-comms/figures/antennas-beam-pattern.svg`, lines 8 to 11, 16, 18 and 20: the seven negative numbers on the axes are typed with a hyphen (`>-10<`), the only such drawing in the course; the others have a true minus (`>−10<`). Hardly visible.
- `content/12-comms/06-error-correction.md`, line 280: the table says "constraint length 7", which the lesson never explains. The glossary entry now does. If wanted, in line 333, "that depend on the last few inputs as well" → "that depend on the last few inputs as well (seven in all for the code in the table: that's its constraint length)".
