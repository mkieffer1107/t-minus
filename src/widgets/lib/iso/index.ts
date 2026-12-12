/**
 * Isometric figures: inked solids in a fixed camera, shaded by facing, painted back to front.
 * This is the "anatomy" kit (MIT, see LICENSE in this folder). Its stylesheet (iso.css) and the bridge to the
 * course's themes (theme.css) are loaded once in src/main.tsx with the other stylesheets.
 *
 *   import { fitProjection, slabOf, Solid, IsoFigure, G } from "../lib/iso";
 *
 * G is the lathe (round parts on any axis) and TUBE the pipe and cable helper. The kit's own
 * documentation is the reference: see AUTHORING.md, "Isometric figures".
 */
export * from "./iso-kit";
export * as G from "./lathe.mjs";
export * as TUBE from "./tube.mjs";
export * from "./react/draw";
export * from "./react/live";
