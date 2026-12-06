import { TimingBadge } from "@/components/quote/TimingBadge"
import { Badge } from "@/components/ui/badge"
import { formatDay, formatMoney } from "@/lib/format"
import type { SavedRequest } from "@/lib/types"

/** One saved request as a row card. It is an <li>, so put it inside a <ul>. */
export function RequestItem({ request }: { request: SavedRequest }) {
  return (
    <li className="flex flex-col gap-3 rounded-2xl border bg-card p-4 transition-shadow duration-200 hover:shadow-md sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="min-w-0">
        <p className="font-mono font-semibold tracking-wide">{request.reference}</p>
        <p className="font-semibold break-words">{request.club}</p>
        <p className="text-sm text-muted-foreground">
          {request.quantity} shirts · Event {formatDay(request.eventDate)}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
        {request.timing && <TimingBadge timing={request.timing} />}
        <span className="font-bold tabular-nums">{formatMoney(request.totalCents)}</span>
        <Badge variant="secondary">{request.status}</Badge>
        <Badge variant="outline">Version {request.version}</Badge>
      </div>
    </li>
  )
}
