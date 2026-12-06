export type Estimate = {
  lines: { kind: string; label: string; cents: number }[];
  subtotalCents: number;
  totalCents: number;
  perShirtCents: number;
  timing: "standard" | "rush" | "too-soon" | null;
  daysAway: number | null;
};
export type SavedRequest = {
  reference: string; version: "A" | "B"; club: string; blank: string; quantity: number;
  frontColors: number; backColors: number; eventDate: string; timing: Estimate["timing"];
  lines: Estimate["lines"]; totalCents: number; perShirtCents: number; savedAt: string; status: string;
};
export const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const formatMoney = (cents: number) => money.format(cents / 100);
export function formatDay(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return value;
  const [, year, month, day] = match;
  return new Date(Number(year), Number(month) - 1, Number(day)).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
export const timingLabel = (timing: Estimate["timing"]) => timing === "rush" ? "Rush" : timing === "too-soon" ? "Too Soon" : "Standard";
