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
  status: "Pending"
}

/** The form's raw values: every field is the string the visitor typed or picked. */
export type FormValues = Record<FieldName, string>
