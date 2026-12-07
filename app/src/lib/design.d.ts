import type {
  Design,
  Layer,
  Preset,
  PriceChange,
  SavedRequest,
  Side,
  UploadCheck,
} from "./types"

/** Print area in inches (demo choice): front and back are both 12 wide by 14 tall. */
export const PRINT_AREA: Record<Side, { width: number; height: number }>
/** Smallest layer width, as a fraction of the print-area width. */
export const MIN_WIDTH: 0.1
/** One arrow-key step, as a fraction of the print area. */
export const NUDGE: 0.01
/** Allowed ink color counts, matching the quote rules. */
export const INK_LIMITS: Record<Side, { min: number; max: number }>
/** Where each preset puts a layer: center x, distance from the print area's top to the layer's top, and width. */
export const PRESETS: Record<Preset, { side: Side; x: number; top: number; width: number }>
/** Accepted upload MIME types. */
export const UPLOAD_TYPES: string[]
/** Largest accepted upload size in bytes. */
export const MAX_UPLOAD_BYTES: number
/** Minimum upload width and height in pixels. */
export const MIN_UPLOAD_PX: number
/** Long-side pixel threshold below which an upload gets a blurry warning. */
export const SHARP_UPLOAD_PX: number
/** Uploads are shrunk to this long side before saving. */
export const SAVE_MAX_PX: number
/** One saved design's JSON must stay under this many characters. */
export const DESIGN_MAX_CHARS: number

/** Returns { reference, shirtColor: "white", sides: { front: [], back: [] } } as a new object. */
export function newDesign(reference: string): Design

/** Height as a fraction of the print area's height: width * aspect * (PRINT_AREA[side].width / PRINT_AREA[side].height). */
export function layerHeight(layer: Layer, side: Side): number

/** Returns a new layer. First clamps width to [MIN_WIDTH, maxWidth], where maxWidth = min(1, 1 / (aspect * areaWidth / areaHeight)), then clamps x to [w / 2, 1 - w / 2] and y to [h / 2, 1 - h / 2]. */
export function clampToPrintArea(layer: Layer, side: Side): Layer

/** Returns the preset names for the side in PRESETS order. */
export function presetsFor(side: Side): Preset[]

/** Returns a new layer with x = preset.x, width = preset.width and y = preset.top + h / 2, then clamps it. Throws Error("That spot isn't on this side.") when the preset belongs to the other side. */
export function applyPreset(layer: Layer, side: Side, preset: Preset): Layer

/** Returns a new layer with its center moved by dx and dy, then clamps it to the side. */
export function nudge(layer: Layer, side: Side, dx: number, dy: number): Layer

/** Returns a new layer with the requested width and the same center when it fits, then clamped to the side. */
export function resize(layer: Layer, side: Side, width: number): Layer

/** Builds quote input from the request's club, blank, quantity, eventDate and color counts overridden by counts. Returns validate()'s first message when invalid. Otherwise returns estimate(input, today) and differenceCents = new total minus request.totalCents, reusing quote.js for every price rule. */
export function priceChange(
  request: SavedRequest,
  counts: { frontColors?: number; backColors?: number },
  today: Date,
): PriceChange

/** Returns the first upload problem in this order: unsupported type, over 10 MB, either dimension under 200 px, or long side under 1500 px. The first three are errors, the last is a blurry warning, and all other uploads are ok. */
export function checkUpload(upload: {
  type: string
  size: number
  width: number
  height: number
}): UploadCheck

/** Returns { width, height } scaled so the long side is at most max, preserving ratio and rounding each with Math.round. Never scales up. */
export function fitSize(width: number, height: number, max: number): { width: number; height: number }
