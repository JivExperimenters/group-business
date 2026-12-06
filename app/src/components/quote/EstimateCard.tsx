import { Check, Receipt } from "reicon-react"
import { cn } from "cn"

import { EstimateLines } from "@/components/quote/EstimateLines"
import { TimingBadge } from "@/components/quote/TimingBadge"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import type { Estimate } from "@/lib/types"

/** The live estimate panel. null (details still missing) shows a dashed placeholder card. */
export function EstimateCard({
  estimate,
  sample = false,
  className,
}: {
  estimate: Estimate | null
  sample?: boolean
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
      <CardHeader className="flex flex-wrap items-center justify-between gap-2">
        {sample ? (
          // The sand fill sets the hero's sample apart from a visitor's own estimate.
          <Badge variant="secondary">Sample Demo Estimate</Badge>
        ) : (
          <Badge variant="outline">Demo Estimate</Badge>
        )}
        {estimate.timing && <TimingBadge timing={estimate.timing} />}
      </CardHeader>
      <CardContent>
        <EstimateLines estimate={estimate} />
      </CardContent>
      <CardFooter className="gap-2 border-t text-sm text-muted-foreground">
        <Check className="size-4 shrink-0" aria-hidden="true" />
        <p>No hidden fees: every cost is a line above.</p>
      </CardFooter>
    </Card>
  )
}
