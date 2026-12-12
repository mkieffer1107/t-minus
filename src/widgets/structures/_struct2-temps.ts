/**
 * Typical yield strength (MPa) of the rocket structural materials at three
 * temperatures. Handbook-style round numbers for teaching, NOT design allowables:
 * they depend on temper, product form and test source, and the 500 °C column in
 * particular is rough. `null` means the material is unusable there (aluminium–lithium
 * is near its melting range; epoxy composite loses its resin). CFRP has no yield:
 * its figure is the ultimate (fibre-failure) strength of a quasi-isotropic laminate.
 * Not a widget: files starting with "_" are never registered.
 */
import type { MaterialId } from "./_materials";

export type Temp = "cryo" | "room" | "hot";

export const TEMPS: { id: Temp; label: string; short: string; kelvin: number }[] = [
  { id: "cryo", label: "Cryogenic, −196 °C (77 K)", short: "−196 °C", kelvin: 77 },
  { id: "room", label: "Room temperature, 20 °C", short: "20 °C", kelvin: 293 },
  { id: "hot", label: "Hot, 500 °C", short: "500 °C", kelvin: 773 },
];

export const CHART_IDS: MaterialId[] = ["alli", "ss-soft", "ss-hard", "ti", "cfrp", "in718"];

export const YIELD_MPA: Record<MaterialId, Record<Temp, number | null>> = {
  alli: { cryo: 690, room: 550, hot: null },
  "ss-soft": { cryo: 400, room: 210, hot: 130 },
  "ss-hard": { cryo: 1250, room: 965, hot: 550 },
  ti: { cryo: 1400, room: 880, hot: 400 },
  cfrp: { cryo: 650, room: 600, hot: null },
  al6061: { cryo: 340, room: 275, hot: null },
  in718: { cryo: 1300, room: 1100, hot: 1000 },
};
