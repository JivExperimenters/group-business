import { Receipt } from "reicon-react"
import { cn } from "cn"

import { EstimateLines } from "@/components/quote/EstimateLines"
import { TimingBadge } from "@/components/quote/TimingBadge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import type { Estimate } from "@/lib/types"

/** The live estimate panel. null (details still missing) shows a dashed placeholder card. */
export function EstimateCard({
  estimate,
  className,
}: {
  estimate: Estimate | null
  className?: string
}) {
  if (!estimate) {
    return (
      <Card
        className={cn(
          "items-center gap-3 border border-dashed bg-card/60 px-6 py-10 text-center text-base text-muted-foreground ring-0",
          className,
        )}
      >
        <Receipt className="size-6" aria-hidden="true" />
        <p>Add the shirt details to see your estimate.</p>
      </Card>
    )
  }

  return (
    <Card className={cn("text-base shadow-lg shadow-foreground/5", className)}>
      {estimate.timing && (
        <CardHeader className="flex flex-wrap items-center justify-end gap-2">
          <TimingBadge timing={estimate.timing} />
        </CardHeader>
      )}
      <CardContent>
        <EstimateLines estimate={estimate} />
      </CardContent>
    </Card>
  )
}
