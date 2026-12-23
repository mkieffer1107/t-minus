# check-capstone-2

Lessons: `mars-mission`, `capstone-design`, `where-next`. Solved blind with `--n 2`, then read. After the changes each lesson has 0 errors and 0 warnings, `try.ts` has nothing to fix, voice 0 flags, spelling clean, and `arith.ts` is clean on every new problem.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| mars-mission | 25 | 0 |
| capstone-design | 20 | 0 |
| where-next | 13 | 0 |

No wrong key, and no prompt I had to guess at. (Two variants of each problem, and the stops. Written problems aren't in the count.)

## mars-mission

- `plant-pays-for-itself`, last part: the solution said that with the plant sent early the crew can stay at home "until the gauge says there's a way back". The plant in the question is sized to finish on the day the crew leave Mars, so the tanks are far from full when they leave the Earth. It now says that the plant will have been making propellant for well over a year by the day they have to decide.
- `last-of-the-fall`, first part: the reply to `vt(1 − g/a)` began "Gravity is helping here", which could be read as telling the reader so. Now "That has gravity helping."
- Halves: `shortest-crossing` is set by the tanks or by the shield half the time each; `thirsty-plant` is 0 in 51%; `storm-before-the-window` is negative in 56%.
- The author's plant figures: 100 to 160 kg/kW and 35 to 55 MJ/kg aren't sourced, and each is given in its prompt. 35 to 55 MJ/kg agrees with the lesson's own half a megawatt to a megawatt for 1,000 t in 780 days (34 to 67).

## capstone-design

- First stop: the text just before it said "as in the drawing", and the drawing comes after the stop, so it's hidden on a first reading (and has the answer in it). The phrase is out.
- `design-review`, model answer: hydrogen "would nearly have halved it again", after methane had taken off only a fifth. Now "nearly have halved what was left" (972 t to about 530 t).
- The limit of 30: see below. The control step now says where it comes from.
- Halves: `do-the-numbers-agree` is 0 in 54%, `engine-came-in-short` negative in 44%, `narrowest-that-steers` limited by steering or by the building half the time each. In `do-the-numbers-agree` the steel tanks are always the bad sheet and the aluminum ones always the good one. The shortfall still has to be calculated, so I left it.

### The workbook's model against the text

I ran `designVehicle` and `judge` in a script.

| | Text | Model |
|:--|:--:|:--:|
| Starting vehicle, liftoff mass | about 1,150 t | 1,154.9 t |
| Liftoff F/W | 0.45 | 0.450 |
| Upper-stage F/W | (fails) | 0.467 |
| Length, length over diameter | 133 m, 36 | 132.9 m, 35.9 |
| μ_c | 0.20 | 0.199 |
| Checks that fail | four | four |
| Reference design | 359 t, 1.45, 51 m, 1.7 | 359.4 t, 1.447, 50.9 m, 1.67 |
| Reference upper stage | 58.6 t, 3.23 t, 0.052 | 58.6 t, 3.23 t, 0.0522 |
| Model answer | 972 t, 688/205 t, 43/10.4 t, 70 m, 1.47, 0.68, 1.2 | 972.1 t, 688.0/205.4 t, 43.3/10.4 t, 69.7 m, 1.469, 0.678, 1.24 |
| Both stages 20% heavier | about 250 m/s, three quarters from the upper | 255 m/s, 74% |
| And both Isp 2% low | about 460 m/s, a little over 5% left | 465 m/s, 5.2% |
| Margin as payload | about 12 t | 12.2 t |
| 200 m/s more in losses | almost 3 t | 2.8 t |
| 1 t more on the booster | about 0.1 t | 0.11 t |

Also right: the start at 10 t recovers some checks and not all (liftoff F/W is still 1.04); the best split for the reference is 34%, and 30 to 40% stays within 1.5% of it; hydrogen comes to 4.7% payload fraction. The 9.75 km/s is right too: a direct velocity triangle gives 0.28 km/s for Florida to 51.6° and 0.07 km/s for Vandenberg to 97°.

I found no fault in the workbook's code. One small thing, which the author chose on purpose: the payload is compared as displayed, so 24.5 t counts as 25.

### Is 30 a fair limit?

Yes, as a line for the exercise. I found no published limit. What I found on real vehicles:

| Vehicle | Length over diameter | From |
|:--|:--:|:--|
| Falcon 9 | about 19 | 70 m by 3.66 m. Space Launch Report's data sheet called v1.1 the highest fineness ratio of any large rocket then flying |
| Scout G-1 | about 20 to 23 | 23 or 26 m by 1.14 m; sources differ on the length |
| Ares I-X | about 27 | NASA press kit: 327.24 ft high, 12 ft first stage (the upper part is 18 ft wide). Flown once, in 2009 |

So 30 is a little past the slimmest large vehicle I could find, and the warning at 20 is about where Falcon 9 sits. The ratios are my own division. Small sounding rockets, which I didn't look up, may well be slimmer, so the lesson says "the slimmest big rocket I know of".

## where-next

Nothing to change. `two-parachutes` is 0 in 47%. The propellant warning isn't behind a stop.

## Doubts

- `capstone-design` has six in its practice, not seven. The author's reason (the design is the big exercise) seems right to me.
- 15 m/s off the rail and 150 m for the big parachute are given in the prompts as the club's own rules, and no answer depends on their being standard.
- I didn't look at any of this in a browser.
