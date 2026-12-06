// How money and dates read on screen. Every page and component formats through these three.

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

/** 29000 → "$290.00". */
export function formatMoney(cents: number): string {
  return money.format(cents / 100)
}

/**
 * "2027-01-02" → "Jan 2, 2027". The date is read as a LOCAL date: new Date("2027-01-02") would be
 * midnight UTC, which is the evening before in New Jersey.
 */
export function formatDay(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate)
  if (!match) return isoDate
  const [y, m, d] = match.slice(1).map(Number)
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
}

/** An ISO date-time → "Dec 5, 2026, 3:04 PM" in the visitor's time zone. */
export function formatSavedAt(iso: string): string {
  return new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })
}
