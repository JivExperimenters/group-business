// The quote form's fields, their starting values, and the words shown next to them.
import type { Blank, FieldName, FormValues, QuoteInput } from "./types"

/** Every field, in the order validate() reports problems. */
export const FIELD_ORDER: FieldName[] = ["club", "blank", "quantity", "frontColors", "backColors", "eventDate"]

/** A fresh form: one front color, no back print, everything else empty. */
export const EMPTY_VALUES: FormValues = {
  club: "",
  blank: "",
  quantity: "",
  frontColors: "1",
  backColors: "0",
  eventDate: "",
}

/** The typed form values → what validate() and estimate() take. Number fields are NaN when empty. */
export function toInput(values: FormValues): QuoteInput {
  const number = (value: string) => (value === "" ? NaN : Number(value))
  return {
    club: values.club.trim(),
    // validate() rejects anything that is not one of the three ids, so the cast is safe.
    blank: values.blank as Blank | "",
    quantity: number(values.quantity),
    frontColors: number(values.frontColors),
    backColors: number(values.backColors),
    eventDate: values.eventDate,
  }
}

export const BLANK_LABELS: Record<Blank, string> = {
  standard: "Standard tee",
  heavyweight: "Heavyweight tee",
  longsleeve: "Long-sleeve tee",
}

/** The "why" line under each cost, so every cost explains itself. Timing lines use "standard" or "rush". */
export const WHY: Record<string, string> = {
  blank: "The shirt itself, priced per shirt.",
  front: "Ink for each front color, on every shirt.",
  back: "Ink for each back color, on every shirt.",
  setup: "Each screen is set up once, so this fee is the same for 12 shirts or 300.",
  standard: "Your event is 14 or more days away, so there is no rush charge.",
  rush: "Your event is 7 to 13 days away, so the shop has to rush the order.",
}
