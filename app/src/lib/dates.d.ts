/** A real YYYY-MM-DD date at local midnight, or undefined for invalid input. */
export function parseIsoDate(iso: string): Date | undefined

/** YYYY-MM-DD from the date's local year, month and day. */
export function toIsoDate(date: Date): string
