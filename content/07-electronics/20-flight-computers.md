---
id: flight-computers
title: Flight Computer Architecture
summary: How a flight computer senses, decides and acts, with fixed-rate loops, state machines, watchdogs and redundancy,
  and what "fail safe" means when the output is an igniter.
minutes: 50
prereqs:
  - sensors
  - actuators-power
  - serial-buses
exercises:
  - sensors
  - actuators-power
objectives:
  - Sketch a flight computer as a fixed-rate loop (sense, estimate, control, actuate) and budget its time
  - Model flight phases as a state machine whose transitions need persistent, independent evidence
  - Explain watchdogs, redundancy and voting, and compute the reliability gain of triple redundancy
  - Describe radiation upsets and their mitigations, and how logging, telemetry and hardware-in-the-loop testing fit in
  - Design an igniter channel that fails safe
terms:
  - flight-computer
  - state-machine
  - watchdog-timer
  - triple-modular-redundancy
  - single-event-upset
  - fault-tolerance
  - telemetry
  - hardware-in-the-loop
notes: "Static SVG figures/e6-flight-states.svg for PAD → BOOST → COAST → APOGEE → DESCENT → LANDED. Falcon 9
  avionics claim hedged as 'public descriptions'. No Apollo alarm story. Pyro arming at circuit/logic level
  only."
---

A model rocket's parachute has to come out at apogee, and that sounds like an easy thing to ask for until you list the moments when it mustn't come out. It mustn't come out on the pad when somebody knocks the launch rail. It mustn't come out during boost, when the motor is shaking the accelerometer. And it mustn't come out at Mach 1, when the shock wave passing the static port makes the barometer read, for a moment, as if the rocket were falling.

Telling those situations apart is the job of a small board with a few sensors and a battery. It has to do it on its own, within milliseconds, on every flight, and there's nobody it can ask.

That board is a [[flight-computer]], and an orbital launcher has the same problem on a bigger scale: read the sensors, work out what's happening, decide what to do, and do it. So how do you build a machine like that so that it can be trusted? You might guess the answer is clever algorithms, and there are some, but I don't think that's where most of the trust comes from. Most of it comes from how the thing is organized: what runs when, what has to be true before it moves on, and what happens when a part of it breaks.

## Sense, decide and act, on a clock

Take any flight computer apart, a hobby altimeter or the avionics of a launcher, and at the bottom of it you find one loop that runs over and over at a fixed rate. Each pass does four things in order.

First it senses. It reads the IMU, the barometer and perhaps a GPS receiver, over the [buses](lesson:serial-buses) we've already met. Raw readings aren't what we want, though, so the second thing it does is estimate: it turns them into a best guess of the vehicle's state, meaning its attitude, altitude and velocity. That's [estimation](lesson:estimation-filters), done by a complementary or a Kalman filter. Third, it guides and controls. It decides where the vehicle should go and then what the actuators have to do to get it there, and these are the [control loops](lesson:pid-control) of the Control part. And fourth it acts, by commanding the servos, valves and igniters of [the last lesson](lesson:actuators-power).

Then it waits for the next tick of its clock and does all four again.

How fast should the clock tick? As fast as the quickest thing being controlled needs. [Digital control](lesson:digital-control) will show that an attitude loop should run 10–20 times faster than its own bandwidth, and that every millisecond of delay costs [[phase-margin|phase margin]]. For small vehicles that usually works out to attitude control at a few hundred hertz. Not everything has to go that fast. Guidance, the state machine we'll meet a little later and the telemetry are slower jobs, and they're put in slower *rate groups* that run only once every few ticks.

## Deadlines, and the watchdog

A computer that runs a loop like this on a clock is called *real time*, and the name misleads people. It doesn't mean fast. It means that deadlines are met: every pass of the loop has to finish before the next tick arrives, every single time, and that includes the worst case. A loop that averages 1 ms is useless if once a minute a pass takes 20 ms.

So what makes a pass take 20 ms? Nearly always it's a blocking call, a line of code that stops and waits for something outside the processor. An SD card does this. Most writes take well under a millisecond, and then now and again one stalls for tens of milliseconds while the card tidies itself up inside. A bus read does it too, and worse, if the code waits for an answer from a sensor that has died, because then it waits forever. The rule that comes out of this is that nothing in the fast loop is allowed to wait on anything slow. Log records go into a buffer in memory, which a background task writes out to the card when it gets the chance, and every bus read is given a timeout, so a dead sensor costs a fraction of a millisecond and no more.

:::example[Budgeting a 200 Hz loop]
A flight computer runs its attitude loop at 200 Hz. Reading the IMU's 14 data bytes over 400 kHz I²C takes about 0.4 ms, reading the barometer 0.3 ms, the attitude filter 0.6 ms, and control and servo output 0.2 ms. How much of the time budget is used? What happens if the loop also writes its log directly to an SD card that occasionally stalls for 20 ms?

---

The budget is the length of one tick. At 200 Hz that's $1/200\,\text{s} = 5\,\text{ms}$. Now add up what we're spending:

$$0.4 + 0.3 + 0.6 + 0.2 = 1.5\,\text{ms}$$

So the loop is busy for 1.5 ms out of every 5, which is 30% of the processor. That leaves a lot of headroom, and it'll get used: interrupts take some, the slower rate groups take some, and the features somebody adds next year take the rest.

Now the SD card. A 20 ms stall is four whole ticks. For those four ticks the controller isn't running, so the servos just hold the last command they were given, and from the control loop's point of view that's 20 ms of extra delay arriving without warning. Afterward the loop is running late, or it has skipped samples. A faster processor wouldn't help, because the processor isn't what's slow. What helps is moving the card out of the loop. The fast loop copies its log record into a RAM buffer, which takes microseconds, and a low-priority task drains the buffer to the card whenever there's time to spare.
:::

Suppose that in spite of all this the loop hangs anyway. A bug nobody found sends it around a `while` forever, and the rocket is now flying with a frozen computer. The last line of defense against that is a [[watchdog-timer]]. It's a separate hardware timer that counts down on its own, and if it ever reaches zero it resets the processor. The software's job is to keep restarting it before it gets there, which is called kicking the watchdog.

Where you put the kick matters. It goes at the end of the main loop, after every task has run, so that if any task hangs the kicks stop. (Put it in a timer interrupt and it'll go on happily kicking while the main loop is dead.) What the watchdog buys is that a computer frozen for good becomes a computer that has a short reset. But think about what the software sees when it comes back up. It looks exactly like power-on, sitting on the pad. That's no good at 300 m and climbing, so the reset only helps if the software can find out which flight phase it was in, and that means the phase has to be kept somewhere that survives a reset.

```problem
id: cpu-utilisation
level: 1
quick: true
params:
  f: {choice: [100, 200, 250, 400, 500, 1000]}
  tex: {range: [0.2, 1.8], step: 0.1}
derived:
  T: 1000 / f
  Ts: 1 / f
  u: 100 * f * tex / 1000
require: u < 95
prompts:
  - |
    A control loop runs at ${{f}}\,\text{Hz}$, and each iteration takes ${{tex}}\,\text{ms}$ in the worst case. What percentage of the processor's time does the loop use?
  - |
    One pass of a flight computer's fast loop takes at most ${{tex}}\,\text{ms}$, and the loop runs ${{f}}$ times a second. What is its processor utilization, in percent?
answer: u
unit: "%"
solution: |
  The loop gets one tick to do its work in, so first find how long a tick is. At ${{f}}\,\text{Hz}$ it's $T = 1/({{f}}\,\text{Hz}) = {{Ts}}\,\text{s} = {{T}}\,\text{ms}$. The loop fills ${{tex}}\,\text{ms}$ of that, so the fraction of the processor it uses is

  $$U = \frac{ {{tex}} }{ {{T}} } = {{u:3}}\,\%$$

  Designers keep the worst case well below 100%, so that interrupts, slower tasks and next year's features still fit.
```

## Flight phases as a state machine

The loop does the same four things on every tick, but what it should decide depends on where in the flight it is. On the pad the computer waits, with every igniter channel safe. In boost it steers. Near apogee it fires the charge that throws out a small first parachute, the *drogue*, and lower down it fires another for the big one, the *main*. You could write that as a tangle of `if` statements and flags, and people do, and it's where the bugs live.

The clean way to organize it is a [[state-machine]]. You write down a fixed list of states, and the computer is always in exactly one of them. Each state has its own behavior. And for each state there's an explicit condition, called a *guard*, that has to hold before the computer moves on to the next one.

::figure[A model-rocket flight computer as a state machine. The two guards that matter most, liftoff and apogee, each need two pieces of evidence, held for some time.]{src="figures/e6-flight-states.svg" alt="A model rocket flight computer as a state machine: pad, boost, coast, apogee, descent, landed. Each arrow carries a guard, the condition that must hold to move on."}

Notice that the arrows only go one way. That's forced on us by the hardware, because the transitions are *irreversible*: you can't un-fire a parachute charge. So all the care goes into the guards, and each one has to be hard to satisfy by accident. Let's see how hard that is by trying to write one.

:::think
Write a guard for the COAST → APOGEE transition, which fires the drogue charge. Start with the obvious one, "barometric altitude has started to fall". What could fool it?

---

Several things could. Plain sensor noise can do it on a single sample: the barometer jitters, and one reading comes in a little lower than the one before. A gust of wind across the static port can do it. And the Mach transient can do it in a big way. Near the speed of sound, shock waves disturb the pressure at the static port, and the barometer can read as if the rocket had suddenly climbed or fallen.

So we ask for more. A better guard requires that the filtered altitude has been falling for at least 0.5 s, *and* that the vertical velocity estimated from the accelerometer is near zero, *and* that the rocket isn't near Mach 1. That last condition is called a Mach lockout, and it works by ignoring the barometer altogether while the estimated speed is high.

Now we've made the guard hard to satisfy, and that's a danger of its own, because a parachute that never comes out is a failure too. So a timer backs it up. If nothing has triggered by a few seconds after the predicted apogee, the charge fires anyway.
:::

Two ideas were at work in that guard. The evidence has to *persist*, because one reading over a threshold on one sample should be treated as noise until shown otherwise. And it has to come from *independent* sources, a barometer and an accelerometer, which aren't fooled by the same things.

How much does persistence buy? Let's put numbers on it. Say noise pushes any one sample over the threshold with probability $p = 0.05$, one sample in twenty. A detector running at 100 Hz that fires on a single sample would then go off about $100 \times 0.05 = 5$ times a second, which is hopeless. Now require five samples in a row. Before reading on, guess how often that one goes off.

If the samples are independent, their chances multiply. Two in a row has probability $p \times p$, three in a row $p^3$, and $N$ in a row

$$p^N = 0.05^5 \approx 3.1 \times 10^{-7}$$

At 100 samples a second that's $3.1 \times 10^{-5}$ false triggers per second, or one every 32,000 seconds or so, which is about nine hours. We went from five times a second to once in nine hours on the pad, and all it cost was a delay of five samples, 50 ms.

```problem
id: false-trigger
level: 2
params:
  p: {choice: [0.01, 0.02, 0.05]}
  N: {int: [3, 6]}
  f: {choice: [50, 100, 200]}
  hrs: {choice: [0.5, 1, 2]}
derived:
  M: f * 3600 * hrs
  pN: p ^ N
  ex: M * pN
prompt: |
  On the pad, sensor noise pushes a liftoff detector over its threshold on a fraction ${{p}}$ of samples, independently. The detector requires ${{N}}$ consecutive samples over threshold, and runs at ${{f}}\,\text{Hz}$. How many false liftoff detections should we expect during ${{hrs}}\,\text{h}$ on the pad?
answer: ex
hints:
  - The samples are independent, so the chance that a given run of ${{N}}$ of them are all over threshold is $p^N$.
  - Then multiply by the number of samples in the waiting time.
solution: |
  Think of each sample as the start of a run of ${{N}}$. The samples are independent, so their chances multiply, and the whole run lies over the threshold with probability

  $$p^N = {{p}}^{ {{N}} } = {{pN}}$$

  Now count how many chances there are. The detector takes ${{f}}$ samples a second for ${{hrs}}\,\text{h}$, so the wait on the pad contains $M = {{f}} \times 3{,}600 \times {{hrs}} = {{M}}$ samples, and the expected number of false detections is

  $$M\,p^N = {{M}} \times {{pN}} = {{ex:3}}$$

  I should say that assuming independence is optimistic. Vibration and a knocked rail produce *correlated* runs of high readings, where one high sample makes the next one more likely. That's why the guard also asks for a second, physically different piece of evidence, the barometer showing a climb.
```

There's one loose end. The backup timer fires "a few seconds after the predicted apogee", so the computer needs a prediction, and it needs one that errs on the right side. Here's a simple one. Suppose there were no drag. A rocket that burns out climbing at $v_b$ then loses $g$ of climb rate every second, so it stops rising after a time $v_b/g$. Real drag slows the rocket down faster than that, so the real coast is always shorter. That makes $v_b/g$ an upper bound, and a backup timer set beyond it can fire late but never early.

```problem
id: coast-time
level: 1
quick: true
params:
  vb: {range: [60, 300], step: 10}
derived:
  tc: vb / 9.81
prompts:
  - |
    A rocket burns out climbing vertically at ${{vb}}\,\text{m/s}$. Ignoring drag, how long does it coast before reaching apogee?
  - |
    The apogee backup timer starts at burnout, when the rocket is climbing at ${{vb}}\,\text{m/s}$. Ignoring drag, what is the longest coast time it could need?
answer: tc
unit: s
solution: |
  With gravity alone, the climb rate falls by $9.81\,\text{m/s}$ every second, which is what $g = 9.81\,\text{m/s}^2$ means. It starts at $v_b$, so it reaches zero, which is apogee, after

  $$t_c = \frac{v_b}{g} = \frac{ {{vb}} }{9.81} = {{tc:3}}\,\text{s}$$

  Drag slows the rocket further, so the real apogee comes sooner than this. That's what makes it an upper bound, and a safe number to set the backup by.
```

## Redundancy and voting

However well we build it, a single flight computer is a single point of failure. The natural thing to do is to fly a spare, and the natural first guess is that two computers are enough. Let's see what two give us. They run side by side, and one day they disagree: one says tilt the nozzle 3°, the other says 12°. Which one do we obey? We don't know. Two computers can tell us that something is wrong, but they can't tell us which of them it is.

Three can, because three can vote.

That scheme is called [[triple-modular-redundancy]]. Three units compute the same thing and the majority wins. A unit that has died is outvoted, and so is one that's still running but has computed a wrong answer, which is the harder failure to catch any other way. The vote can be taken on the outputs, so that each actuator obeys the majority, or among the computers themselves, so that a unit that disagrees is taken offline.

There's a wiring question hiding in this. If each computer had its own private sensors, losing a computer would lose its sensors too. So every computer is connected to every sensor and every actuator, which is called *cross-strapping*. The drawing shows both ideas at once: one computer has gone wrong, and the voter passes on the answer the other two agree on.

::figure[Three flight computers voting. All three read every sensor (cross-strapping); computer B produces a wrong command (in color), and the voter passes on the value that two of the three agree on.]{src="figures/flight-computers-voting.svg" alt="Sensors feed a shared line to three flight computers A, B and C; A and C output +3.0 degrees, B outputs +12.4 degrees; a two-out-of-three voter sends +3.0 degrees to the servo, and B is outvoted."}

How much does the third computer buy? We'll meet this arithmetic again in [systems engineering](lesson:systems-engineering), and it's short enough to do here. Say each unit works with probability $R$, independently of the others. The voted system works whenever at least two of the three work, and there are two ways for that to happen. All three might work, and since they're independent the probability of that is $R \times R \times R = R^3$. Or exactly two work and one has failed. For a particular unit to be the failed one, the probability is $R^2(1-R)$, and any of the three could be that unit, so this case has probability $3R^2(1-R)$. The two cases can't both happen, so we add them, and then multiply out the bracket:

$$R_\text{TMR} = R^3 + 3R^2(1-R) = R^3 + 3R^2 - 3R^3 = 3R^2 - 2R^3$$

It's hard to see from that whether we've gained anything. It gets much clearer if we ask about failure in place of success. Write $\epsilon = 1 - R$ for the small probability that one unit fails, put $R = 1 - \epsilon$ into the formula, and expand:

$$R_\text{TMR} = 3(1-\epsilon)^2 - 2(1-\epsilon)^3 = 3 - 6\epsilon + 3\epsilon^2 - 2 + 6\epsilon - 6\epsilon^2 + 2\epsilon^3 = 1 - 3\epsilon^2 + 2\epsilon^3$$

The terms in $\epsilon$ alone have canceled, and that cancellation is what the vote is for. The system fails with probability

$$1 - R_\text{TMR} = 3\epsilon^2 - 2\epsilon^3 \approx 3\epsilon^2$$

and now we can read it. One failure does nothing. It takes two at once, which is where the $\epsilon^2$ comes from, and there are three pairs of units that could supply them, which is the 3. Try it on a unit with a 5% chance of failing: $3 \times 0.05^2 = 0.0075$, less the small cubic term, so about 0.7%. That's seven times better.

The gain depends on the units being good to begin with. As they get worse it shrinks, and at $R = 0.5$ the formula gives $3 \times 0.25 - 2 \times 0.125 = 0.5$, no better than one unit. Below that, voting makes things worse, because a wrong majority is now more likely than a right one.

```problem
id: tmr-reliability
type: expression
level: 2
vars: {R: [0.6, 0.999]}
prompt: |
  Three identical, independent units each work with probability `R`. A voter takes the majority, so the system works if at least two units work. Write the system's reliability.
answer: 3 * R^2 - 2 * R^3
answerTex: 3R^2 - 2R^3
hints:
  - Add the probability that all three work and the probability that exactly two work.
solution: |
  The system works in two ways, and we add them. All three units work with probability $R^3$. Exactly two work in three ways, one for each choice of the unit that failed, and each has probability $R^2(1 - R)$:

  $$R_{\text{TMR}} = R^3 + 3R^2(1 - R) = 3R^2 - 2R^3$$

  For $R = 0.95$ this is 0.993, so the probability of failure falls from 5% to 0.7%. Below $R = 0.5$ voting makes matters *worse*, and all of this assumes that the failures are independent.
```

I slipped the word "independently" into that calculation, and it's the assumption that makes redundancy hard in practice. Three copies of the same software have every bug in common, so when one hits the bug all three do, and the vote is unanimous and wrong. Three computers fed from one power supply all go down when it does. That's why real [[fault-tolerance]] puts as much work into keeping the copies apart, with separate power, separate wiring and separate timing, as it does into adding them.

## Radiation

Space adds a kind of failure in which nothing is broken at all. A single energetic particle goes through a chip and leaves a trail of electric charge behind it in the silicon. If the trail crosses a memory cell, it can be enough charge to flip the bit stored there. That's called a [[single-event-upset]]. The chip is undamaged and will store the next value perfectly well, but the value it's holding now is wrong, and nothing has announced the fact.

Upsets are the mild case. In a latch-up, the particle switches on a short circuit inside the chip that stays on until the power is removed. And over years in orbit the accumulated dose slowly degrades the transistors themselves. [The space environment](lesson:space-environment) covers where the particles come from. Here I want to go through what the electronics do about them, and most of it you've already seen.

For memory, the answer is error correction. The memory stores a few extra check bits with every word, enough to find and fix any single wrong bit each time the word is read. That leaves one hole. A word that nobody reads for a long time could collect a second upset, and two wrong bits are more than the code can fix. So the memory is *scrubbed*: a background task reads every word and writes it back, regularly, so that errors get corrected before they can pile up.

For the processor, voting does the job. An upset in one of three units is one more wrong answer, and it's outvoted like any other. A processor that an upset has sent off into nonsense stops kicking its watchdog and gets reset. And for latch-up there's a current monitor, which sees the chip suddenly drawing far too much and cuts its power.

The other approach is to buy radiation-hardened parts, which are built to resist upsets in the first place. They work, but they're expensive, and they run several generations behind commercial parts in speed.

Which way to go depends a lot on how long you'll be up there. A launcher spends minutes in flight, and a satellite spends years in orbit. So many launch vehicles and short missions use ordinary commercial processors and get their robustness from redundancy. Public accounts of Falcon 9's avionics, for example, describe flight computers built from commercial processors that cross-check one another.

```problem
id: seu-count
level: 1
params:
  B: {choice: [8, 32, 128, 512]}
  lam: {choice: [1e-8, 3e-8, 1e-7]}
  d: {choice: [2, 7, 30, 365]}
derived:
  bits: B * 1000000
  ex: bits * lam * d
prompt: |
  A flight computer has ${{B}}\,\text{Mbit}$ of memory (count a megabit as $10^6$ bits). Assume that each bit suffers ${{lam}}$ upsets per day in its orbit (the real rate depends strongly on the part and the orbit). How many upsets should we expect in ${{d}}$ days?
answer: ex
solution: |
  Every bit has the same small chance of being hit each day, so the expected number of upsets is the number of bits, times the rate per bit per day, times the number of days. ${{B}}\,\text{Mbit}$ is ${{bits}}$ bits, so

  $$N = {{bits}} \times {{lam}} \times {{d}} = {{ex:3}}$$

  Each one is a wrong bit somewhere. Error-correcting memory with regular scrubbing fixes single-bit errors before a second upset can land in the same word.
```

## Logging, telemetry and testing

Every flight computer keeps two records of what it did, and it's worth seeing why it needs both. The first is the *log*. It's stored on board, at full rate, and it has everything in it: every sensor sample, every state transition, every command. If you get the vehicle back, the log tells you all you could want to know.

But the flights you most need to understand are the ones where you don't get it back, and a vehicle that's lost takes its log with it. So the second record is [[telemetry|telemetry]], which goes to the ground by radio while the vehicle is still flying. The trouble with a radio link is that it carries only so many bits per second ([the link budget](lesson:link-budget) decides how many survive the distance), and that's usually far fewer than the log is producing. So telemetry is a selection: the most important channels, sent at reduced rates.

```problem
id: telemetry-rate
level: 2
params:
  N: {choice: [20, 30, 40, 60]}
  R: {choice: [9.6, 19.2, 38.4, 57.6]}
derived:
  bpf: N * 16 * 1.25
  f: R * 1000 / bpf
prompt: |
  A radio link carries ${{R}}\,\text{kbit/s}$ of telemetry. We want to send ${{N}}$ channels of 16 bits each, and framing, checksums and timestamps add 25% overhead. At what rate, in samples per second per channel, can all of them be sent?
answer: f
unit: Hz
solution: |
  Start with what one complete set costs: one sample of every channel, plus the overhead that goes with it. That's

  $${{N}} \times 16 \times 1.25 = {{bpf}}\,\text{bits}$$

  The link carries ${{R}}\,\text{kbit/s}$, which is ${{R}} \times 1{,}000$ bits every second, so dividing by the size of a set tells us how many sets get through each second:

  $$f = \frac{ {{R}} \times 1{,}000 }{ {{bpf}} } = {{f:3}}\ \text{sets per second}$$

  If it's a 200 Hz attitude loop we care about, that isn't enough to send every sample, so the data are decimated. The state machine and the faults go in every frame, and the high-rate channels go at a fraction of their rate.
```

Before any of this flies, the software flies in a lab. The method is called [[hardware-in-the-loop]] testing. The real flight computer runs its real software, and it's plugged into a simulator where the rocket would be. The simulator feeds it the sensor readings of a flight, takes the commands it sends back, works out how a vehicle would move in response, and feeds it the next readings. As far as the computer can tell, it's flying. So the timing faults, the bus errors and the state-machine mistakes show up on a bench, where they cost an afternoon, and not in the sky. The [desktop thrust-vector lab](lesson:lab-servo-gimbal) uses a small version of this.

## Failing safe

To *fail safe* is to choose, ahead of time, what a failure is going to do. Something will fail eventually, and you'd like to have picked the outcome.

Take an igniter channel, the circuit that fires a parachute charge or lights a motor. It can fail in two ways: it can fire when it shouldn't, or not fire when it should. The first is the one that hurts people, so that's the one we design against first, and the requirement is strict: *no single failure can fire it*. The drawing shows how that's done. The firing current has to pass through three switches in series, and each one is controlled by something different.

::figure[An igniter channel that fails safe. Firing current reaches the igniter (in color) only if the arming switch, the high-side switch and the low-side switch are all closed; each is controlled by a different thing, and the lines that drive the two MOSFETs are pulled down so they stay off through reset.]{src="figures/flight-computers-igniter.svg" alt="Circuit loop: firing battery, a physical arming switch shown open, a high-side MOSFET driven by microcontroller pin 1, the igniter, and a low-side MOSFET driven by pin 2 back to ground; the lines from both pins are pulled down by resistors."}

Let's go around the loop. Two of the switches are MOSFETs, typically one on the high side of the igniter and one on the low side, and they're driven by different signals. The reason for two is the way MOSFETs die, which is often as a short circuit, permanently on. With one switch, that fires the igniter. With two in series, a shorted MOSFET leaves the other one still open and nothing happens.

The third switch is a physical one, the arming switch. Until someone deliberately arms the vehicle it removes the firing supply altogether, so no fault in the electronics can fire anything, because there's nothing to fire it with. Often a short across the igniter is kept in place until then as well.

Then there's the question of what the switches do when nobody is driving them. During reset, brown-out and boot, the microcontroller's pins aren't under the software's control, and a gate left floating can drift on. So the line from each pin has a pull-down resistor, which holds its switch off until the pin actively drives it. The defaults are safe. Once the software is running, it arms the channel only in the right state, such as after liftoff has been confirmed, so the state machine is one more interlock.

Last, the computer needs to check that an igniter is actually connected, and the only way to check is to pass a current through it. So the test current is limited: the continuity check stays far below the igniter's no-fire current, the largest current it's rated to carry without going off.

That leaves the opposite failure, not firing when it must. It's tempting to deal with it by loosening something, one switch in place of two, and that's exactly what isn't done. Failure to fire is handled by redundancy, never by weakening the safety. On large hobby rockets it's common practice to fly two independent altimeters, each with its own battery and its own igniter.

```problem
id: fail-safe-igniter
type: self
level: 3
prompt: |
  Design, at block-diagram level, the igniter channel that fires a model rocket's drogue parachute charge. Explain how the design prevents an inadvertent firing on the pad, and how it still makes sure the parachute comes out if something fails.
rubric:
  - Two independent series switches (e.g. high-side and low-side), so no single shorted transistor or stuck pin can fire the channel
  - An arming interlock (physical switch or key) that removes the firing supply until the rocket is deliberately armed, with gates pulled off by default through reset and brown-out
  - Software that only enables firing in the right state (after liftoff and coast are confirmed) with a guarded apogee transition and a backup timer
  - Redundancy against failure to fire, e.g. a second independent altimeter, battery and igniter; a continuity check far below the no-fire current
solution: |
  There are two failures to design against, and I'd take them one at a time.

  The first is firing early. The firing current passes through two switches in series, a high-side and a low-side MOSFET, driven from different microcontroller pins, so one shorted transistor or one stuck pin can't fire the channel. A pull-down resistor on the line from each pin holds both switches off through reset, brown-out and boot. A physical arming switch in the firing-battery lead keeps the channel dead while the rocket is being handled, and it's closed only once the rocket is on the rail and everyone else has stepped back. In software, the channel is enabled only after the state machine has seen liftoff (acceleration *and* climbing altitude, held for a while) and reached COAST, and the fire command requires the guarded apogee transition. A continuity check, with a current of the order of a milliamp through a resistor, confirms that the igniter is connected without coming anywhere near its no-fire current.

  The second is not firing at all. A backup timer fires the charge shortly after the latest plausible apogee if the guard never triggers. For real protection against a hardware failure, a second independent altimeter with its own battery and igniter fires a redundant charge a second or two later.

  So redundancy covers the failure to fire, and the series switches and interlocks cover firing too soon. They're designed separately because they pull in opposite directions: everything that makes the channel harder to fire by accident also makes it a little harder to fire on purpose.
```

:::recap
- A flight computer is a fixed-rate loop of sensing, estimation, control and actuation, and *real time* means meeting every deadline in the worst case. Nothing slow belongs in the fast loop, and a watchdog catches whatever hangs anyway.
- Flight phases form a state machine. Transitions are irreversible, so guards combine independent evidence, require it to persist, and are backed up by timers.
- Triple redundancy with voting gives a reliability of $3R^2 - 2R^3$ and outvotes a unit that is wrong as well as one that is dead, but it protects only against independent failures.
- Radiation flips bits. Error-correcting memory with scrubbing, voting and watchdogs handle the upsets, which lets many launchers use commercial processors.
- Everything is logged on board, what matters is sent by telemetry, the system is tested with hardware in the loop, and igniter channels are designed so that no single failure can fire them.
:::
