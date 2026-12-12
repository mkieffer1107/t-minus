/**
 * Shared data for the Thermal Engineering figures built in the second pass.
 * Solar absorptivity α and infrared emissivity ε of representative spacecraft surfaces.
 * Values are typical, rounded, and vary with manufacturer, ageing and contamination.
 */

export type CoatingId = "ideal" | "black" | "white" | "osr" | "gold";

export const COATINGS: Record<CoatingId, { option: string; name: string; alpha: number; eps: number }> = {
  ideal: { option: "Ideal gray body · α = ε = 1", name: "gray body", alpha: 1, eps: 1 },
  black: { option: "Black paint · α ≈ 0.95, ε ≈ 0.90", name: "black paint", alpha: 0.95, eps: 0.9 },
  white: { option: "White paint · α ≈ 0.25, ε ≈ 0.88", name: "white paint", alpha: 0.25, eps: 0.88 },
  osr: { option: "Optical solar reflector · α ≈ 0.08, ε ≈ 0.80", name: "optical solar reflector", alpha: 0.08, eps: 0.8 },
  gold: { option: "Polished gold · α ≈ 0.30, ε ≈ 0.03", name: "polished gold", alpha: 0.3, eps: 0.03 },
};

export type ShapeId = "sphere" | "cylinder" | "plate2" | "plate1";

/** Ratio of sunlit (projected) area to radiating area, for an isothermal body. */
export const SHAPES: Record<ShapeId, { label: string; ratio: number; long: string }> = {
  sphere: { label: "Sphere", ratio: 1 / 4, long: "sphere" },
  cylinder: { label: "Cylinder, side-on", ratio: 1 / Math.PI, long: "long cylinder, axis perpendicular to the sunlight" },
  plate2: { label: "Plate, both faces radiate", ratio: 1 / 2, long: "thin flat plate facing the Sun, both faces radiating" },
  plate1: { label: "Plate, back insulated", ratio: 1, long: "flat plate facing the Sun with an insulated back" },
};
