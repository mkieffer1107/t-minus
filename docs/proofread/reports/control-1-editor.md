# control-1: editor's report

State at hand-back:

- `bun run check --part control` and `bun run check --lesson <id>` for all seven lessons pass with 0 errors and 0 warnings.
- Every simulator number below comes from the real `src/widgets/labs/_pid-sim.ts`, run with bun. The scripts are in `<scratch, not kept>/control-1-editor/` (sim1–sim7.ts).
- These numbers agree with the figure editor's own measurements in `fig-labs-b-editor.md` §4.
- No figure, `src/` file, `## ` heading, id, parameter range or frontmatter field was changed.
- Every number the PID lab quotes has been checked against the simulator at the settings the reader will have.

## SETTLED

### content/09-control/05-lab-pid-tuning.md

- **Spelling.** All 17 "set-point" are now "setpoint", including the label **Step setpoint**. No other file in the batch had one.

- **L59, the "Feel P" step.** The reader now chooses the **2 m** step ("asks for 2 m more altitude"). One sentence says why: on a bigger step the stiffer spring would ask the engine for more than it can give.
  - Simulator, following the lab's procedure (2 m step at $K_p$ 0.5, then $K_p$ raised to 2 at any time from 26 to 36 s):
    - $K_p$ 0.5: 8.89 s.
    - $K_p$ 2: 4.44 s while the swing stays under 1.9 m, which is where it reaches the throttle floor ($3.81/2$). 4.48 to 4.64 s when the swing is bigger.
  - On the old 5 m step, $K_p$ 2 gives 6.5 to 6.9 s.

- **L73, the think answer.** It keeps 8.9 s and 4.4 s, and now adds two things:
  - 4.4 s is what the figure shows on the 2 m step.
  - Once the swing passes about 1.9 m, the throttle touches its 40% floor at the top of each swing and the period stretches toward 4.6 s.

- **L75, the lag paragraph.**
  - "Each swing picks up a little energy" is now "it more than doubles every cycle, until the rocket hits the ground". In the simulator the swing grows ×2.69 per cycle (the linear cubic gives ×2.64). On the lab's procedure it went 1.9 → 6.2 → 15.4 m and hit the ground 17 s after the lag was switched on.
  - New sentence: with the lag switched off, the 50 Hz sample-and-hold still makes the swing grow a few percent per cycle (simulator: +3.4% per cycle at $K_p$ 2).

- **L79, step 2.** Now reads "Switch **Engine lag** off again (and leave it off from here on), press **Reset**, and choose the **5 m** step size".
  - Lag is meant to be on only in Feel P.
  - Reset is needed because after the lag run the rocket is bouncing off the ground, and the setpoint sits at 12 m, so the button would first step 2 m down.

- **L101, the saturation step.**
  - Added: "step the setpoint back down to 10 m if it isn't there already, and once the rocket has settled, step it up". After step 3 the setpoint sits at 15 m, and the button returns to 10 m before it can step up (`pid-lab.tsx` L169–171).
  - "Several seconds" at full throttle is now "about two seconds" (simulator: 1.86 s).
  - The 40% floor sentence is corrected. The throttle sits on the floor from when the rocket reaches the setpoint (2.96 s) until just after the peak (6.00 s; the peak is 41.5 m at 5.38 s), not "on the way back down".

- **L108.** "for several seconds" is now "For the first two seconds or so of the climb".

- **L149–151, the explain-windup solution.**
  - "about two seconds".
  - "while the engine is pinned the integral stays at the hover value" (it was "through the climb … roughly").
  - It reads correctly under both prompts.

- **L155, L163, L165, the noise step and its think answer.** "Both remedies quiet the throttle" was false.
  - At the reader's settings, the throttle sits at a limit 90% of the time with no filter, 5% with the filter, and 80% with $K_d$ halved.
  - The step now asks "Which remedy quiets the throttle, and which costs more damping?"
  - L163 now reads "your $K_d = 1.6$ … over 30 m/s²" (34 m/s²).
  - L165 adds that halving $K_d$ hardly quiets the throttle.

- **L297, the Place the poles checklist.** Now includes "**Engine lag** is off".
  - With lag off: 2.6% and 4.66 s on the 5 m step, 2.6% and 4.20 s on the 2 m step. These match the example's "about 2.6% and 4.7 s" and "close".
  - The windup figures at lag off (57.7% without anti-windup, 22.3% with) match the ">50%" and "about 20%" the lab quotes. With lag on they would have been 89.7% and 21.5%.

- **L50.**
  - "The D term differs from the last lesson's, too" is now "The D term is the kind the last lesson settled on". pid-control ends with D applied to the measurement.
  - "That spike is called a derivative kick" is now "That spike is the derivative kick".

- **L252 and L255, broom-time-to-double.**
  - The hint now reads "With nothing moving the base".
  - The solution now reads "Nothing moves the base, so its acceleration is $a = 0$".
  - Both now read correctly under the uncontrolled-pendulum prompt.

- **L274.** `unit: m/s^3` is now `m/s³`. No other `unit:` line in the batch has a caret.

### content/09-control/06-frequency-domain.md

- **L372, gain-both-ways prompt 1.** Now reads: "with a large delay such as 200 ms, the phase margin … is largest at one particular loop gain: raising the gain above it reduces the margin, and so does lowering the gain below it."
  - The phase margin is $\arctan(4.2\omega_c/9) - \omega_c T$. It has a maximum between the ends for any delay below 467 ms.
  - At 200 ms the best gain is ×0.45 (20.8°), against 12.1° at ×1 and 13.5° at ×0.1, so both sides show on the slider.
  - At 400 ms the best gain is ×0.08, which is off the slider. That is why the prompt names 200 ms.

### content/09-control/glossary-ctrl-1.yaml

- **L195, pid-controller.** The standard form now uses $\tau_i$ and $\tau_d$ instead of $T_i$ and $T_d$.
  - $T_d$ is the delay throughout this part, and the course writes time constants as τ.
  - The lesson has no symbol of its own for derivative time.
  - τ_i and τ_d are not used anywhere else in the course.

### content/09-control/01-feedback.md

- **L50.** Alt text added: one sentence describing the block diagram (r, summing junction, C, e, u, d added from above, G, y, the sensor on the return path).
- **L135, closed-loop-time-constant solution.** Now reads "the loop gain, the plant's steady-state gain times the controller's, $L_0 = KK_p$". Prompt 2 names neither symbol.

### content/09-control/02-transfer-functions.md

- **L103.** Alt text added. It is the same sentence as in feedback, because it is the same drawing.

### content/09-control/04-pid-control.md

- **L396, ziegler-nichols-cubic prompt.** Now reads "$G = 1/(s + a)^3$ with $a = {{a}}$", so "$K_u = 8a^3$" has $a$ defined.

### Problem placement

- No problems moved. The first reader's two moves (why-not-infinite-gain, doubling-time) are kept.
- gain-both-ways stays in frequency-domain's last section: it pulls the lesson together, and no single section fits it better.

### Checked and correct, so not changed

- **Broom, with hand lag on, $K_p$ 20 and $K_d$ 4:**
  - $K_i$ = 20 holds, 25 falls after about 27 s, and 30 falls at 7.7 s, so "somewhere in the twenties" is right.
  - With hand lag off, $K_i$ = 35 falls, against the linear edge of 34.
  - $K_d$ = 0 falls, and $K_p$ = 9 falls.
- **Noise drift.** "Several meters up" is right: about +6 m, then the integral pulls it back.
- **Multi-prompt problems.** All 13 read correctly under each prompt.
- **Negative placeholders.** controllability-det parenthesizes its negative values.
- **Problem references.** No prose points at a specific problem.
- **Raw symbols.** None in objectives, rubrics, step titles, glossary shorts, table cells or headings.

## NOT DONE

Every item the coordinator assigned is settled. The rest was left on purpose:

1. `content/09-control/13-lab-tvc-hopper.md:106` has `unit: 1/s^2`, which should be `1/s²`. This file is outside my batch.
2. Pre-existing figure alt texts contain raw subscripts such as "ω_n": 02-transfer-functions L135, 03-stability-poles L81, 04-pid-control L97, 06-frequency-domain L97, 07-state-feedback L87 and L258. Alt text isn't typeset, so a screen reader would read the underscore. They are not on the brief's list, so I left them.
3. The first reader's minor notes, judged harmless and left:
   - The block-diagram SVG adds d at the plant input, while 01-feedback's text adds it at the output. The SVG belongs to the figure editor.
   - pid-control L338 "two standard ways out".
   - state-feedback's point-of-no-return "control authority is budgeted".
   - The glossary setpoint's aka "command".
4. `src/widgets/labs/_pid-sim.ts` comments still say "set-point". The reader never sees them, and the file is not mine.
