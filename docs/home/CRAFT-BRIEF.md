# Ink drawings of spacecraft for the Home page: common brief

T-Minus is an interactive textbook of rocket engineering at `the repository root`. Its Home page is a full-window, live photograph of the Earth (real satellite imagery, slowly turning, draggable), and in front of it sits one spacecraft drawn in ink, picked at random from a cast each time the page is opened. You are the illustrator for ONE craft of that cast, named in your instructions. The owner asked for this model by name to make these drawings.

## What the owner has said (their words)

- About the site: it should be "a special experience with beautiful, polished, clean UI/UX that makes you want to come back", in the look of an illustrated technical book. They have rejected gradients, glows and anything that tries too hard.
- An earlier Home put a real-time 3D model in front of the Earth, and they said it looked "like old 1990s, 2000s CGI. No bueno", and chose ink drawings instead: "the ink drawings might be cute actually, and work very well here."
- On the first ink drawing, the International Space Station, which is the model for yours: "the ISS looks pretty cool… it's pretty close… the Dragon capsule is highlighted orange. We don't want that. We don't need any highlights like that on it. It'd be cool though if we could have some animation… some GIF-like motion where it makes sense too… you can also begin making the other ones… for some of them it can be just spinning… the Starship, I think it'd be cool if it's releasing Starlink satellites… Figure it out. You got it."
- "Let's make sure it's written very efficiently, as efficient as possible, so it runs very well."

## What exists

- **The first drawing and the hand to match.** `src/app/home/craft/iss.svg`, made by the script `scripts/craft/iss.ts` with a small ink renderer written for this job, `scripts/craft/ink.ts` (a camera, lathes, tubes, boxes, panels, a scene that sorts and emits inked, tone-filled SVG). Read both scripts closely, and `scripts/craft/README.md` if it exists yet (the first illustrator is writing down the conventions there). See the result in place: `http://localhost:5173/?scratch&craft=iss&treatment=paper#/` (a dev server is running; never start, stop or restart it). To look at a page: `node ~/.claude/skills/anatomy/scripts/capture.mjs "<url>" --width 1440 --height 900 --scale 1 --wait 8000 --select body --out <png>` (use `--scale 2` and `--zoom x,y,w,h` for close-ups; `--times 2000,6000,12000` takes several shots over time, which is how you check a motion; `--help` lists the rest). Read every image you make.
- **The frame.** `src/app/home/craft/index.ts` is the cast list and states the contract; the page inlines the chosen SVG in a container and colors its classes in one of two treatments, "paper" (the book's paper tones with dark ink lines: the one in use) and "engraving" (light lines on a dark fill). In the dev build `?craft=<id>&treatment=paper|engraving` picks one, once the craft has an entry in the list.

## Your drawing

- **Files.** A generator script `scripts/craft/<id>.ts` (with a header saying what it makes and how to run it), which writes `src/app/home/craft/<id>.svg`. Use `scripts/craft/ink.ts`; do not edit it (several illustrators are using it at once). If it lacks something you need, write the helper in your own script. Do not edit `iss.ts`, `iss.svg`, `index.ts`, the page or its styles: at the end, give me the entry for the cast list in your report (id, name, one-line caption, and a placement for wide and for tall windows in the form the list uses) and I will add it. To see your drawing in place before that, write a small HTML harness in your scratch folder that puts the SVG over a screenshot of the Home page's Earth with the same class colors (copy the `.home-craft` rules from `src/app/styles/home.css`).
- **The contract.** A static SVG with a `viewBox`, no fixed size, a transparent background, no text. Only the classes `ink`, `thin`, `faint` (line weights), `paper`, `tone1`, `tone2` (fills) and `solid` (ink-filled areas). **No accent color at all** (`c1`, `f1`): the owner asked for it to go. Every part of the craft is a closed, filled shape, so it hides the Earth behind it. Every id inside the file starts with your craft id. Keep the file lean (the ISS is about 100 KB; aim for that or less).
- **The same set.** Use the same view convention, light direction, line weights and way of assigning tones as the ISS drawing, so that the cast reads as one set by one hand. Compose for the same place on the page: lower right of center on a wide window, center on a tall one, with the Earth's limb curving behind and the name T-MINUS in an arc above.
- **Accuracy.** Believable to someone who knows the vehicle. Look up its real geometry and proportions (reference pages are fine to read; nothing is downloaded into the repository) and do not rely on memory alone. Economy matters more than detail: decide what to leave out.

## Motion

One calm motion that the real craft really performs, named in your instructions, which loops. It should look like a quiet, hand-made animation in a book, not like a game.

- **Cheap to run.** CSS animation only, declared inside the SVG's own `<style>`, on whole groups, using `transform` and `opacity` and nothing else (these are composited without redrawing). No JavaScript, no SMIL, no filters, no animated path data. Keyframe names and classes are prefixed with your craft id. A motion out of the drawing plane (something turning toward or away from the reader) can be done either as a short run of pre-drawn frames shown in turn with `steps()` (keep it to the moving part and to few frames, and watch the file size), or, for a flat panel under this parallel projection, exactly as an animated 2D `matrix()`; a motion within the projection (a part sliding along a straight line in space) is an exact 2D translation.
- **Honest.** Directions, sequence and what moves relative to what are as in reality (speeded up is fine). Slow: a cycle of 20 to 60 seconds, eased, with pauses; nothing bounces, flashes or spins fast.
- **Safe.** All of it inside `@media (prefers-reduced-motion: no-preference)`. With motion off, the still drawing must be a complete, good picture on its own.

## Rules

- Never use any `mcp__Claude_Browser__*` tool (that pane is on the owner's screen). No git commands. Scratch files and screenshots go under `<scratch>/shots/craft-<id>/`.
- `bun run typecheck` must still pass with your script in place.

## Report (short)

What you drew and from which view; what you left out; the motion and how it is made; file size; the cast-list entry; the three or four most telling screenshot paths (the still, two moments of the motion, one close-up, in the paper treatment over the Earth); and what you think is weakest.
