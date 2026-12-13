/**
 * The cast of spacecraft drawn over the Earth on Home. One is picked at random, with equal odds, each
 * time the page is opened, and kept while it is open.
 *
 * Adding a craft is adding its drawing, `src/app/home/craft/<id>.svg`, and one entry below. The drawing
 * is a static SVG with a viewBox, no width or height, a transparent background and no text, using only
 * the book's figure classes: `ink`, `thin`, `faint` (line weights), `paper`, `tone1`, `tone2` (fills),
 * `solid` (ink-filled areas), and sparingly `c1` / `f1` (accent stroke / fill). Every part of the craft
 * is a closed, filled shape, so that it hides the Earth behind it. Ids inside are prefixed with the craft
 * id. The page inlines it in `.home-craft`, whose `data-treatment` sets the colours (home.css).
 */

/** Where the drawing sits for one window shape. */
export interface Placement {
  /** Centre of the drawing, as fractions of the window's width and height. */
  x: number;
  y: number;
  /** Width as a fraction of the window's width… */
  w: number;
  /** …but never taller than this fraction of its height. */
  h: number;
  /** Turn, in degrees (clockwise). */
  rot: number;
}

export interface Craft {
  id: string;
  name: string;
  /** One line for the credit, under the picture's other credit. */
  caption: string;
  /** For windows wider than they are tall, and for tall ones. */
  wide: Placement;
  tall: Placement;
}

/** How the drawings are coloured: a paper cut-out laid on the photograph, or an engraving. */
export type Treatment = "paper" | "engraving";
export const TREATMENT: Treatment = "paper";

export const CAST: Craft[] = [
  {
    id: "iss",
    name: "International Space Station",
    caption: "The International Space Station, and craft that have docked with it: a Crew Dragon, a Soyuz and a Space Shuttle.",
    wide: { x: 0.64, y: 0.6, w: 0.62, h: 0.72, rot: 0 },
    tall: { x: 0.5, y: 0.6, w: 1.0, h: 0.5, rot: 0 },
  },
  {
    id: "apollo",
    name: "Apollo",
    caption: "An Apollo spacecraft turning to dock with its lunar module, on the Saturn V’s third stage.",
    wide: { x: 0.62, y: 0.6, w: 0.62, h: 0.72, rot: 0 },
    tall: { x: 0.5, y: 0.6, w: 1.0, h: 0.5, rot: 0 },
  },
  {
    id: "starship",
    name: "Starship",
    caption: "A Starship upper stage, releasing Starlink satellites in orbit.",
    wide: { x: 0.64, y: 0.63, w: 0.6, h: 0.72, rot: -26 },
    tall: { x: 0.52, y: 0.6, w: 1.0, h: 0.5, rot: -12 },
  },
  {
    id: "orion",
    name: "Orion",
    caption: "An Orion spacecraft on its European Service Module, solar wings out.",
    wide: { x: 0.64, y: 0.6, w: 0.52, h: 0.7, rot: 0 },
    tall: { x: 0.5, y: 0.6, w: 0.98, h: 0.5, rot: 0 },
  },
  {
    id: "falcon9",
    name: "Falcon 9",
    caption: "A Falcon 9 second stage, the halves of its payload fairing coming away from a satellite.",
    wide: { x: 0.64, y: 0.6, w: 0.46, h: 0.74, rot: 0 },
    tall: { x: 0.5, y: 0.6, w: 0.9, h: 0.52, rot: 0 },
  },
  {
    id: "skylab",
    name: "Skylab",
    caption: "Skylab with its parasol sunshade and one workshop wing, an Apollo spacecraft coming in to dock.",
    wide: { x: 0.63, y: 0.6, w: 0.62, h: 0.72, rot: 0 },
    tall: { x: 0.57, y: 0.6, w: 0.86, h: 0.5, rot: 0 },
  },
  {
    id: "shuttle",
    name: "Space Shuttle Discovery",
    caption: "Space Shuttle Discovery releasing the Hubble Space Telescope.",
    wide: { x: 0.64, y: 0.62, w: 0.5, h: 0.68, rot: 0 },
    tall: { x: 0.5, y: 0.6, w: 0.96, h: 0.5, rot: 0 },
  },
];

// Vite turns this into a map of lazy loaders for the drawings that exist; plain Bun (tests) has none.
const drawings: Record<string, () => Promise<string>> = (() => {
  try {
    return import.meta.glob<string>("./*.svg", { query: "?raw", import: "default" });
  } catch {
    return {};
  }
})();

/** A plain outline that stands in until a craft's drawing exists. */
const PLACEHOLDER = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">
  <rect x="20" y="20" width="360" height="160" rx="4" class="paper ink" />
  <path d="M20 20 L380 180 M380 20 L20 180" class="faint" />
</svg>`;

/** The drawing for a craft: its SVG as text, or the placeholder outline. */
export async function loadDrawing(id: string): Promise<string> {
  const load = drawings[`./${id}.svg`];
  if (!load) return PLACEHOLDER;
  try {
    return await load();
  } catch {
    return PLACEHOLDER;
  }
}

/** One craft for this visit, equal odds; `?craft=<id>` picks one in the development build. */
export function pickCraft(): Craft {
  if (import.meta.env.DEV && typeof location !== "undefined") {
    const want = new URLSearchParams(location.search).get("craft");
    const found = CAST.find((c) => c.id === want);
    if (found) return found;
  }
  return CAST[Math.floor(Math.random() * CAST.length)]!;
}

/** The colouring; `?treatment=paper|engraving` overrides it in the development build. */
export function pickTreatment(): Treatment {
  if (import.meta.env.DEV && typeof location !== "undefined") {
    const want = new URLSearchParams(location.search).get("treatment");
    if (want === "paper" || want === "engraving") return want;
  }
  return TREATMENT;
}
