# Handoff: the favicon

Written when work was paused on 2026-11-15. State: **finished and wired in**; what remains is a look by the owner in a real browser and two small follow-ups (the last section).

## What was asked

"Also design a cute little favicon." A small mark in the site's ink-and-paper look (DESIGN.md: one ink on paper, flat shapes, vermilion `#d4480c` as the one colour, the T-MINUS wordmark in a pixel face), charming and unmistakable at 16 by 16 pixels on light and dark browser tab bars, and still good at 32, 48, 180 and 512. To deliver: `public/favicon.svg` as the main icon, PNG fallbacks at 32 and 16, a 180 by 180 apple-touch icon with its own opaque background, and the `<link>` tags in `index.html`, all working when the site is served from a subfolder (GitHub Pages). The owner dislikes generic app chrome and anything gamified; they like things that are cute in a restrained, well-drawn way.

## The icon chosen, and why

A small upright rocket drawn the way the book draws its figures: an ink line, a paper fill, vermilion for the thrust (the lesson figures use vermilion for the thrust arrow). Hull with a porthole, two solid swept fins, a small flame.

- **It carries its own paper.** The hull is filled with the page colour inside an ink outline, so the drawing reads on any tab bar whatever the browser reports: an outline drawing on a light bar, a pale rocket on a dark one. A solid ink silhouette or the "T−" monogram looks stronger when the scheme is right, and all but vanishes when it is wrong (a private window in Chrome on a light system has a dark bar and reports "light"). The third block of `favicon/comparison.png` shows this.
- **Dark is the same drawing with the lights off.** Inside the SVG, `@media (prefers-color-scheme: dark)` swaps ink and paper (`#e9e6df` line on a `#131414` hull, flame `#ff8a4c`): the night theme's own tokens.
- **Fitted to the pixel grid.** `viewBox="0 0 16 16"`, plain filled shapes, no strokes. Hull 8 wide (x 4 to 12) with a 1 px wall, base at y 12, fins out to x 2 and 14 and down to y 14 with 45° edges, porthole centred on a pixel corner at (8, 6), flame 4 wide from y 13 to 16. The nose is a true tangent ogive: radius 6.5 centred on the shoulder line (a 5-12-13 triangle, halved), tip at (8, 0.5); the inner edge is the concentric arc of radius 5.5. So at 16 px every straight edge is on a pixel boundary and only the nose and the diagonals are anti-aliased.
- An earlier version drew the hull as a stroked path. Chrome's stroker left the two bottom corner pixels about 9% short of opaque at 16 px, which is why the hull is now two filled shapes (the whole silhouette in ink, then the paper inside it).

## The ideas tried, judged at true size

All of them are in `favicon/comparison.png` and `favicon/candidates/`.

| Idea | At 16 px |
|---|---|
| Rocket, ink line and paper fill (**chosen**) | Reads as a rocket on both bars and under the wrong scheme; crisp at 1x and 2x. Lighter in weight than a silhouette. |
| The same with a 1.5 px line | Bolder and a little cuter at 2x, but the inner edge falls on half pixels and looks soft at 1x. The obvious alternative if the 1 px line feels thin. |
| Solid rocket silhouette | The strongest shape, but it is the rocket of every icon set, and it depends on the scheme being right. |
| "T−": the wordmark's T and a vermilion minus | The crispest of all and true to the wordmark; handsome, not cute. Repeats the first two letters of the tab title. Depends on the scheme. |
| T lifting off (a flame under the stem) | Reads as a pin or a paintbrush, not a launch. |
| Capsule on a vermilion heat shield | Cute at 64; at 16 a bell, and with an outline a warning triangle. |
| Sputnik | Charming at 64; at 16 the antennas are thin grey lines. |
| Satellite over the Earth's limb | Mush at 16. |
| Rocket on a paper tile, an ink tile or an ink disc | Safe on any bar, but it is the app-icon look, and the drawing shrinks to 10 or 12 px. |

Details that were tried and dropped: a ring for the porthole (a grey smudge at 1x), a pale tone fill instead of paper (muddier), a 2 px line (the wordmark's weight, but no room left for the porthole), round joins (blobby), a painted nose cap (lost on a dark bar), a narrow teardrop flame (two orange pixels, too little).

## Files

Finished, in the repository:

| File | State |
|---|---|
| `public/favicon.svg` | Final. 879 bytes, hand-written. |
| `public/favicon-32.png`, `public/favicon-16.png` | Final. Rasterized from the SVG in the light scheme, transparent; 32 x 32 and 16 x 16 checked. |
| `public/apple-touch-icon.png` | Final. 180 x 180, opaque `#f7f5f0`, the drawing 112 px with about a fifth of the tile free all round. |
| `index.html` | Changed: the placeholder data-URI icon replaced by four `<link>` tags (SVG first, then the PNGs, then the apple-touch icon) and two `theme-color` metas. Nothing else touched. |
| `docs/handoff/favicon/` | `compare.mjs` (all the ideas, writes `compare.html` and `candidates/*.svg`), `comparison.png` (true pixel size), `shot.mjs` (headless Chrome to PNG, no dependencies), `raster.html` and `touch.html` (the pages the PNGs are captured from). |

`bun run build` passes with these in place.

## How to rasterize and check

From the repository root (Node 22 or later and Google Chrome; ImageMagick for the checks):

```bash
H=docs/handoff/favicon
R="file://$PWD/$H/raster.html"
node $H/shot.mjs "$R?s=16" --out public/favicon-16.png --w 64 --h 64 --transparent --theme light --select "#i"
node $H/shot.mjs "$R?s=32" --out public/favicon-32.png --w 64 --h 64 --transparent --theme light --select "#i"
node $H/shot.mjs $H/touch.html --out public/apple-touch-icon.png --w 180 --h 180 --theme light

magick identify -format "%f %wx%h opaque=%[opaque]\n" public/favicon-16.png public/favicon-32.png public/apple-touch-icon.png
magick public/favicon-16.png -filter point -resize 1600% /tmp/favicon-16-zoom.png   # look at the pixels
node $H/shot.mjs "$R?s=16" --out /tmp/favicon-16-dark.png --w 64 --h 64 --transparent --theme dark --select "#i"   # the dark drawing

node $H/compare.mjs                                                                # after editing an idea
node $H/shot.mjs $H/compare.html --out $H/comparison.png --w 1400 --h 900 --select "#sheet" --pad 8
bun run build && grep -n "icon\|theme-color" dist/index.html
```

`shot.mjs` renders in software on purpose: on the GPU, headless Chrome anti-aliases paths with four samples, which gives coarse and slightly lopsided edges at 16 px. Add `--scale 2` to see what a retina screen shows. Open `favicon/compare.html` in a browser to see the ideas live.

## Paths and `base`

`vite.config.ts` sets `base: "./"` so that the built site works from any folder. Files in `public/` are copied to the root of `dist/`, and an absolute reference to one in `index.html` is rewritten relative at build time: the source says `href="/favicon.svg"` (which is what the dev server needs) and `dist/index.html` says `href="./favicon.svg"`, the same form as `./assets/index-….js`. Checked after `bun run build`: the four icon files are in `dist/` and all four links are relative. The app uses hash routing, so the relative links resolve the same on every page. `server/index.ts` and `scripts/preview.ts` serve any file that exists in `dist/`, so they serve the icons too.

## What is left, in order

1. **The owner has not seen it.** It was only ever rendered in headless Chrome (the mock tab bars in `comparison.png`), never in a real tab strip. Look at it in Chrome, Safari and Firefox, light and dark. Browsers cache favicons hard; if the old dark square lingers, reload without the cache or open a private window.
2. **`theme-color` follows the system setting, not the in-app theme switch.** With the two `media` metas, a reader whose system is light and who picks the night theme in the sidebar gets a paper-coloured browser bar over a dark page (Safari, mobile Chrome). The fix is one `<meta name="theme-color">` whose `content` the inline script in `index.html` sets from `data-theme`, with a `MutationObserver` on that attribute to follow the switch. Left undone because it changes the theme script and could not be tested in a real browser before the pause. If that is not wanted, removing the two metas restores the earlier behaviour exactly.
3. **Not verified in real browsers:** that Chrome prefers the SVG over the PNGs (it should: the SVG is listed first and has no `sizes`), and whether Safari honours `prefers-color-scheme` inside an SVG favicon. If it does not, Safari in dark mode shows the light drawing, which still reads (a pale hull with its flame; the fins are lost).
4. **Open to taste:** the flame is the only colour. The owner asked for no orange on the home page drawings; if they want none here either, change the two flame fills in `favicon.svg` to the ink colours and rasterize again. The porthole is a solid dot and can read as an eye.
5. Not asked for and not done: a `favicon.ico`, a web manifest with 192 and 512 px icons.
