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
  "full-back":    { side: "back", x: 0.5, top: 0.05, width: 1 },
};
export const UPLOAD_TYPES = ["image/png", "image/jpeg", "image/webp"];
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
export const MIN_UPLOAD_PX = 200;
export const SHARP_UPLOAD_PX = 1500;
export const SAVE_MAX_PX = 1000;   // uploads are shrunk to this long side before saving
export const DESIGN_MAX_CHARS = 500000; // one saved design's JSON must stay under this

export function newDesign(reference) {
  return {
    reference,
    shirtColor: "white",
    sides: { front: [], back: [] },
  };
}

export function layerHeight(layer, side) {
  const area = PRINT_AREA[side];
  return layer.width * layer.aspect * (area.width / area.height);
}

export function clampToPrintArea(layer, side) {
  const area = PRINT_AREA[side];
  const ratio = (layer.aspect * area.width) / area.height;
  const maxWidth = Math.min(1, 1 / ratio);
  const width = Math.min(Math.max(layer.width, MIN_WIDTH), maxWidth);
  const height = width * ratio;
  const x = Math.min(Math.max(layer.x, width / 2), 1 - width / 2);
  const y = Math.min(Math.max(layer.y, height / 2), 1 - height / 2);
  return { ...layer, width, x, y };
}

export function presetsFor(side) {
  return Object.keys(PRESETS).filter((key) => PRESETS[key].side === side);
}

export function applyPreset(layer, side, preset) {
  const spec = PRESETS[preset];
  if (!spec || spec.side !== side) {
    throw new Error("That spot isn't on this side.");
  }
  const height = layerHeight({ ...layer, width: spec.width }, side);
  return clampToPrintArea(
    {
      ...layer,
      x: spec.x,
      y: spec.top + height / 2,
      width: spec.width,
    },
    side,
  );
}

export function nudge(layer, side, dx, dy) {
  return clampToPrintArea({ ...layer, x: layer.x + dx, y: layer.y + dy }, side);
}

export function resize(layer, side, width) {
  return clampToPrintArea({ ...layer, width }, side);
}

export function priceChange(request, counts = {}, today = new Date()) {
  const input = {
    club: request.club,
    blank: request.blank,
    quantity: request.quantity,
    frontColors: counts.frontColors ?? request.frontColors,
    backColors: counts.backColors ?? request.backColors,
    eventDate: request.eventDate,
  };
  const errors = validate(input, today);
  if (errors.length > 0) {
    return { ok: false, message: errors[0].message };
  }
  const nextEstimate = estimate(input, today);
  return {
    ok: true,
    estimate: nextEstimate,
    differenceCents: nextEstimate.totalCents - request.totalCents,
  };
}

export function checkUpload(upload) {
  if (!UPLOAD_TYPES.includes(upload.type)) {
    return { status: "error", message: "Upload a PNG, JPG or WebP image." };
  }
  if (upload.size > MAX_UPLOAD_BYTES) {
    return { status: "error", message: "This file is over 10 MB. Upload a smaller copy." };
  }
  if (upload.width < MIN_UPLOAD_PX || upload.height < MIN_UPLOAD_PX) {
    return { status: "error", message: "This image is under 200 pixels wide or tall. Upload a larger copy." };
  }
  if (Math.max(upload.width, upload.height) < SHARP_UPLOAD_PX) {
    return { status: "warning", message: "This image is small and may print blurry." };
  }
  return { status: "ok" };
}

export function fitSize(width, height, max) {
  const longSide = Math.max(width, height);
  if (longSide <= max) {
    return { width, height };
  }
  const scale = max / longSide;
  return {
    width: Math.round(width * scale),
    height: Math.round(height * scale),
  };
}