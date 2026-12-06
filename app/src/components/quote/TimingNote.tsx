import { cn } from "cn"

import { TimingBadge } from "@/components/quote/TimingBadge"
import type { Timing } from "@/lib/types"

const ROW_COLORS = {
  standard: "bg-ok",
  rush: "bg-warn",
  "too-soon": "bg-bad",
}

function message(timing: Timing, daysAway: number | null) {
  if (timing === "standard") return `Standard timing fits: ${daysAway} days away.`
  if (timing === "rush") return `Rush: ${daysAway} days away. Rush adds 15% to the order.`
  return "Pick a date at least 7 days from today."
}

/**
 * The answer to "can the shirts arrive in time?". The aria-live wrapper is always in the page,
 * so a screen reader announces each new answer.
 */
export function TimingNote({ timing, daysAway }: { timing: Timing | null; daysAway: number | null }) {
  return (
    <div aria-live="polite">
      {timing && (
        <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl p-4", ROW_COLORS[timing])}>
          {/* White badge so it stands out on the row of the same color. */}
          <TimingBadge timing={timing} className="bg-card" />
          <p>{message(timing, daysAway)}</p>
        </div>
      )}
    </div>
  )
}
