import { AlertCircle, Check, Clock } from "reicon-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import type { Timing } from "@/lib/types"

// Semantic status colors from MASTER.md: never the brand accent.
const LOOK = {
  standard: { text: "Standard", className: "bg-ok text-ok-foreground", Icon: Check },
  rush: { text: "Rush", className: "bg-warn text-warn-foreground", Icon: Clock },
  "too-soon": { text: "Too Soon", className: "bg-bad text-bad-foreground", Icon: AlertCircle },
}

/** "Standard", "Rush" or "Too Soon" as a small colored badge with its icon. */
export function TimingBadge({ timing, className }: { timing: Timing; className?: string }) {
  const { text, className: colors, Icon } = LOOK[timing]
  return (
    <Badge className={cn(colors, className)}>
      <Icon aria-hidden="true" />
      {text}
    </Badge>
  )
}
