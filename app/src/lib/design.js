import { estimate, validate } from "./quote.js";

/** Print area in inches (demo choice): front and back are both 12 wide by 14 tall. */
export const PRINT_AREA = { front: { width: 12, height: 14 }, back: { width: 12, height: 14 } };
export const MIN_WIDTH = 0.1;   // smallest layer width, fraction of print-area width
export const NUDGE = 0.01;      // one arrow-key step, fraction of the print area
export const INK_LIMITS = { front: { min: 1, max: 4 }, back: { min: 0, max: 4 } }; // same as the quote rules
/** Where each preset puts a layer: center x, distance from the print area's top to the layer's top, width. */
export const PRESETS = {
  "center-chest": { side: "front", x: 0.5, top: 0.05, width: 0.8 },
  "left-chest":   { side: "front", x: 0.72, top: 0.05, width: 0.3 },
  "full-back":    { side: "back",  x: 0.5, top: 0.05, width: 1 },
};
export const UPLOAD_TYPES = ["image/png", "image/jpeg", "image/webp"];
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
export const MIN_UPLOAD_PX = 200;
export const SHARP_UPLOAD_PX = 1500;
export const SAVE_MAX_PX = 1000;    // uploads are shrunk to this long side before saving
export const DESIGN_MAX_CHARS = 500000; // one saved design's JSON must stay under this

export function newDesign(reference) {
  throw new Error("Not implemented yet: see design.test.js (#46 L1)");
}

export function layerHeight(layer, side) {
  throw new Error("Not implemented yet: see design.test.js (#46 L1)");
}

export function clampToPrintArea(layer, side) {
  throw new Error("Not implemented yet: see design.test.js (#46 L1)");
}

export function presetsFor(side) {
  throw new Error("Not implemented yet: see design.test.js (#46 L1)");
}

export function applyPreset(layer, side, preset) {
  throw new Error("Not implemented yet: see design.test.js (#46 L1)");
}

export function nudge(layer, side, dx, dy) {
  throw new Error("Not implemented yet: see design.test.js (#46 L1)");
}

export function resize(layer, side, width) {
  throw new Error("Not implemented yet: see design.test.js (#46 L1)");
}

export function priceChange(request, counts, today) {
  throw new Error("Not implemented yet: see design.test.js (#46 L2)");
}

export function checkUpload(upload) {
  throw new Error("Not implemented yet: see design.test.js (#46 L3)");
}

export function fitSize(width, height, max) {
  throw new Error("Not implemented yet: see design.test.js (#46 L3)");
}
