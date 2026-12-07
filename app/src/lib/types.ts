// Shared shapes for the whole app. quote.js and storage.js are plain JavaScript (so Node can run
// their tests directly); quote.d.ts and storage.d.ts describe them to TypeScript using these types.

export type Blank = "standard" | "heavyweight" | "longsleeve"
export type Timing = "standard" | "rush" | "too-soon"
export type FieldName = "club" | "blank" | "quantity" | "frontColors" | "backColors" | "eventDate"
export type LineKind = "blank" | "front" | "back" | "setup" | "timing"

/** What validate() and estimate() take. Number fields are NaN when the box is empty. */
export interface QuoteInput {
  club: string
  blank: Blank | ""
  quantity: number
  frontColors: number
  backColors: number
  /** "YYYY-MM-DD", or "" when no date is picked. */
  eventDate: string
}

/** One cost row, for example { kind: "blank", label: "Blank: 40 × Standard tee", cents: 16000 }. */
export interface Line {
  kind: LineKind
  label: string
  cents: number
}

export interface Estimate {
  lines: Line[]
  subtotalCents: number
  totalCents: number
  perShirtCents: number
  /** null when no event date is picked yet. */
  timing: Timing | null
  daysAway: number | null
}

export type Side = "front" | "back"
export type Preset = "center-chest" | "left-chest" | "full-back"

/** Position and size in fractions of the side's print area (0 to 1). x and y are the layer's CENTER; width is a fraction of the print area's width. aspect = the content's height / width (the UI measures it). */
interface LayerBase {
  id: string
  x: number
  y: number
  width: number
  aspect: number
}

export interface ArtLayer extends LayerBase {
  kind: "art"
  /** data URL of the shrunk upload */
  src: string
}

export interface TextLayer extends LayerBase {
  kind: "text"
  text: string
  font: string
  color: string
}

export type Layer = ArtLayer | TextLayer

export interface Design {
  reference: string
  shirtColor: string
  sides: Record<Side, Layer[]>
}

export type UploadCheck =
  | { status: "ok" }
  | { status: "warning" | "error"; message: string }

export type PriceChange =
  | { ok: true; estimate: Estimate; differenceCents: number }
  | { ok: false; message: string }

/** One message from validate(), for example { field: "quantity", message: "Quantity: enter …" }. */
export interface ValidationError {
  field: FieldName
  message: string
}

/** What a page passes to saveRequest(). */
export interface RequestFields extends QuoteInput {
  version: "A" | "B"
  timing: Timing | null
  lines: Line[]
  totalCents: number
  perShirtCents: number
}

/** What saveRequest() returns and readRequests() lists. */
export interface SavedRequest extends RequestFields {
  /** "CTQ-" plus 8 uppercase hex characters. */
  reference: string
  /** ISO date-time. */
  savedAt: string
  /** ISO date-time, set by updateRequest. */
  updatedAt?: string
  status: "Pending"
}

/** The form's raw values: every field is the string the visitor typed or picked. */
export type FormValues = Record<FieldName, string>
