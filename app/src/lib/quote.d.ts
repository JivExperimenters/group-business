// Types for quote.js (task T3, issue #23). quote.test.js is the full spec for each function.
import type { Estimate, QuoteInput, Timing, ValidationError } from "./types"

/** Whole calendar days from today's local date to isoDate (read as a local date). Past dates are negative. */
export function daysUntil(isoDate: string, today: Date): number

/** "standard" at 14+ days, "rush" at 7 to 13, "too-soon" under 7. */
export function timingFor(days: number): Timing

/** Every problem with the input, in field order; [] when it can be saved. */
export function validate(input: QuoteInput, today: Date): ValidationError[]

/** The itemized estimate, or null while the shirt, quantity or colors are missing or invalid. */
export function estimate(input: QuoteInput, today: Date): Estimate | null
