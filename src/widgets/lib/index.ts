/**
 * The figure toolkit. Every widget imports from here:
 *
 *   import { Figure, Slider, Readout, Plot, Svg, Arrow, C, sample } from "../lib";
 *
 * See AUTHORING.md → "Interactive figures" for the conventions.
 */
export { Button, ControlRow, Figure, M, PlayControls, Readout, Segmented, Select, Slider, StepButton, Toggle } from "./controls";
export type { FigureProps, ReadoutProps, SliderProps } from "./controls";
export { Plot, seriesColor, tickLabel } from "./Plot";
export type { Axis, Band, ColorRef, Marker, PlotProps, RefLine, Series } from "./Plot";
export { Arrow, C, GridLines, Label, Svg, arcPath, labelSize, pathFrom } from "./svg";
export type { ArrowProps, LabelProps, SvgProps } from "./svg";
export { useAnimationFrame, useCanvas, useElementSize, usePlayback, useSvgDrag, useThemeColors } from "./hooks";
export type { CanvasFrame, Playback, ThemeColors } from "./hooks";
export { loadJax, useJax } from "./jax";
export type { Jax } from "./jax";
export { LabContext, useLab } from "./lab";
export type { Lab } from "./lab";
export * from "./math";
export { compact, formatMinutes, formatNumber, roundSig } from "../../core/format";
