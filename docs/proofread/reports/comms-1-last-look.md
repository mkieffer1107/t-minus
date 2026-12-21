# comms-1: the last look (21 December 2026)

## Where I stopped

Paused at 18:08 on 21 December 2026, on request, with one lesson and one glossary file of the batch unread. Nothing is half made: every file I changed is whole and passes its check.

- **Read to the end** (desktop pages, larger pictures, phone pages, one variant of every problem): em-waves, signals-bandwidth, information-entropy, channel-capacity, modulation, error-correction, antennas. `glossary-comms-1.yaml` is read to the end too.
- **Not read:** `content/12-comms/08-link-budget.md`, from its first line (no section read, nothing changed, its two drawings and its calculator not looked at), and `content/12-comms/glossary-comms-2.yaml` (not opened, nothing changed).
- **Next step:** link-budget, page 1: `<scratch>/pages/link-budget/page-01.png` (14 pages and 3 larger pictures there; phone pages under `pages-phone/link-budget/`), beside `content/12-comms/08-link-budget.md` from line 1. Then `bun scripts/content.ts sample link-budget --n 1`, and `bun run check --lesson link-budget` after any change.
- **To verify in link-budget**, noticed from the other lessons, none of it checked yet:
  - line 403: Voyager's path loss "143 dB worse", "about 83 dB of it is won back" (40 and 28 dB from the antennas), "the remaining 60 dB, a factor of a million";
  - line 503 (recap): "about 140 to 290 bit/s, close to its actual 160" must agree with `09-deep-space-network.md`, which quotes this lesson as "about 144 bit/s at 160 AU with a 3 dB margin, from a 23 W transmitter and a 3.7 m dish into a 70 m dish";
  - the received power of Voyager must agree with "a few times $10^{-19}$ W" in error-correction (my estimate is 5 × 10⁻¹⁹ W);
  - $C/N_0$ should be introduced as the $P/N_0$ of channel-capacity.
- **After that:** read `glossary-comms-2.yaml` against modulation, error-correction, antennas and link-budget, and run `bun run check --part comms`.

In the seven lessons below: every page read in order as a picture (desktop, then phone), every drawing and figure looked at in its larger version, one variant of every problem worked before its solution was read. Numbers recomputed where a number is stated.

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

## glossary-comms-1.yaml

Read: all.

Changed:
- `noise-temperature`: "$T = 290(F-1)$ for noise figure $F$" → "for a noise figure $F$ written as a plain ratio, not in decibels". Noise figures are nearly always quoted in decibels, and with the number in decibels the formula gives the wrong temperature.

## Changes needed in files that are not mine

- `content/09-control/08-lqr.md`, line 156: "as **the think block** about doubling $Q$ and $R$ led us to expect" → "as **the question** about doubling $Q$ and $R$ led us to expect". "Think block" is the authors' word; the page calls it "Stop and think".
