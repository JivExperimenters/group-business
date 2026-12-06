import { Badge } from "./ui";
import { formatDay, formatMoney, timingLabel, type SavedRequest } from "../lib/presentation";

export function RequestItem({ item }: { item: SavedRequest }) {
  return <li className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
    <div><p className="font-bold text-campus-dark">{item.reference}</p><p className="font-semibold">{item.club}</p><p className="text-sm text-muted">{item.quantity} shirts · Event {formatDay(item.eventDate)}</p></div>
    <div className="flex flex-wrap items-center gap-3"><Badge className={item.timing === "rush" ? "bg-amber-100 text-amber-950" : "bg-green-100 text-green-950"}>{timingLabel(item.timing)}</Badge><span className="font-bold tabular-nums">{formatMoney(item.totalCents)}</span><span className="text-sm text-muted">{item.status} · Version {item.version}</span></div>
  </li>;
}
