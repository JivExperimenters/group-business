import { Card, Badge } from "./ui";
import { formatMoney, type Estimate } from "../lib/presentation";

export function EstimateCard({ estimate, daysAway }: { estimate: Estimate | null; daysAway?: number | null }) {
  if (!estimate) return <Card><p className="eyebrow">Demo Estimate</p><p className="text-muted">Add the shirt details to see your estimate.</p></Card>;
  return <Card className="estimate-card" aria-live="polite">
    <div className="flex items-center justify-between gap-4"><p className="eyebrow">Itemized Demo Estimate</p>{estimate.timing && <Badge className={estimate.timing === "rush" ? "bg-amber-100 text-amber-950" : estimate.timing === "too-soon" ? "bg-red-100 text-red-900" : "bg-green-100 text-green-950"}>{estimate.timing === "too-soon" ? "Too Soon" : estimate.timing === "rush" ? "Rush" : "Standard"}</Badge>}</div>
    {typeof daysAway === "number" && estimate.timing && <p className="mt-2 text-sm text-muted">{estimate.timing === "rush" ? `Rush: ${daysAway} days away. Rush adds 15% to the order.` : estimate.timing === "too-soon" ? "Pick a date at least 7 days from today." : `Standard timing fits: ${daysAway} days away.`}</p>}
    <table className="mt-4 w-full border-collapse text-left"><caption className="sr-only">Itemized demo estimate</caption><tbody>{estimate.lines.map((line) => <tr key={line.kind} className="border-b border-line"><th scope="row" className="py-3 pr-3 font-medium"><span className="block">{line.label}</span><span className="block pt-1 text-xs font-normal text-muted">{line.kind === "blank" ? "The shirt itself, priced per shirt." : line.kind === "setup" ? "Each screen is set up once." : line.kind === "timing" ? "Timing estimate for this demo." : "Ink for each color, on every shirt."}</span></th><td className="amount py-3 text-right">{formatMoney(line.cents)}</td></tr>)}</tbody><tfoot><tr className="text-lg font-bold"><th className="pt-4">Total</th><td className="amount pt-4 text-right">{formatMoney(estimate.totalCents)}</td></tr><tr className="font-semibold text-campus-dark"><th className="pt-2">Per Shirt</th><td className="amount pt-2 text-right">{formatMoney(estimate.perShirtCents)}</td></tr></tfoot></table>
    <p className="mt-4 text-xs text-muted">No hidden fees: every cost is a line above. Demo prices only.</p>
  </Card>;
}
