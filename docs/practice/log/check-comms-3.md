# check-comms-3

Lessons: `deep-space-network`, `laser-physics`, `optical-comms`. Solved blind with `--n 2`, then read. After the changes each lesson has 0 errors and 0 warnings, `try.ts` has nothing to fix, voice 0 flags, spelling clean, and `arith.ts` is clean on every problem in the three practice lists.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| deep-space-network | 18 | 0 |
| laser-physics | 17 | 0 |
| optical-comms | 17 | 0 |

No answer key was wrong. (Written problems aren't in the count. I worked those too, and they agree with their rubrics.)

## deep-space-network

- `last-years`: the section before it has just taught arraying, and the prompt only said that nothing better would be built. A careful reader could array the station's 34 m dishes and get a longer life from the link. The prompt now says that the other dishes are busy. It also asks how long we can count on getting data, since a bare carrier can be heard for longer than the slowest data rate. One clause of the solution follows.
- Nothing else changed.

## laser-physics

- `one-mode`: the crystal losses were wrong by a factor of 20 or more. The prompt gave 6 to 12 per meter for Nd:YAG and 18 to 36 for Nd:YVO₄. Suppliers' sheets give about 0.3 per meter for Nd:YAG and about 0.1 for Nd:YVO₄ (that last from one sheet with odd units). It's now 0.2 to 0.5, given as the supplier's figure, and the solution says that it hardly counts in a chip this thin. So a reader who forgets the loss is marked right here; the stop on the threshold is what tests it.
- `one-mode`, other data: the Nd:YAG gain band was 120 or 150 GHz and is now 120 or 160 (the sources give 0.6 nm, which is 160; 0.45 nm, the older figure, is 120, and I found no source for it in the search). The Nd:YVO₄ index was 2.1 and is now 2.17 (2.165 published). Its 250 GHz agrees with the published 257.
- `one-mode`, wording: it said the most light comes out when the front mirror lets through as much as possible. That's false, because at that mirror the laser only just reaches threshold, as the solution itself says. Reworded. Solved again from the new prompt for 40 variants, all agree.
- `fill-the-upper-level`: 1.6 × 10²⁵ chromium atoms per m³ is confirmed (0.05% ruby, 1.6 × 10¹⁹ per cm³), and so are the pump bands at about 410 and 550 nm.

## optical-comms

- Nothing changed.

## Still in doubt

- `one-mode`: the gain coefficients (60 to 160 per meter for Nd:YAG, 200 to 500 for Nd:YVO₄) aren't confirmed. The prompt gives them as this chip's own. One thesis reports a far higher gain in Nd:YVO₄, so they aren't too large.
- `laser-physics`, second stop: the cavity drawing above it has the lossless round trip in its alt text, as the author noted. The reader still has to add the loss and solve for the gain.
- Supposed numbers left as they are, because each prompt gives them as its own: photons per bit at the relay, the mirror's settling time, the 200 W floor.
- `prereqs`: `prereqs.ts` asks for `antennas` in `laser-physics` and `gravitation` in `optical-comms`. Left alone, like the author.
