import { cn } from "cn"
import { X } from "reicon-react"

import { DesignPreview } from "@/components/editor/DesignPreview"
import { TimingBadge } from "@/components/quote/TimingBadge"
import { Badge } from "@/components/ui/badge"
import { formatDay, formatMoney } from "@/lib/format"
import { readDesign } from "@/lib/storage"
import type { Design, SavedRequest } from "@/lib/types"

/**
 * One saved request as a row card. It is an <li>, so put it inside a <ul>.
 * Pass onDelete to show a small X in the corner (on hover with a mouse, always on touch screens).
 */
export function RequestItem({ request, onDelete }: { request: SavedRequest; onDelete?: () => void }) {
  let preview: Design | null = null
  if (request.version === "B") {
    try {
      const saved = readDesign(request.reference)
      if (saved && (saved.sides.front.length > 0 || saved.sides.back.length > 0)) preview = saved
    } catch {
      preview = null
    }
  }

  return (
    <li
      className="group relative flex flex-col gap-3 rounded-2xl border bg-card p-4 transition-shadow duration-200 hover:shadow-md sm:flex-row sm:items-center sm:justify-between sm:p-5"
    >
      <div className="flex min-w-0 items-center gap-4">
        {preview && <DesignPreview design={preview} />}
        <div className="flex min-w-0 flex-col gap-1">
          <p className="text-xl leading-tight font-bold tracking-tight break-words">{request.club}</p>
          <p className="text-base text-muted-foreground">
            {request.quantity} shirts · {formatDay(request.eventDate)}
          </p>
          <p className="font-mono text-xs tracking-wide text-muted-foreground/80">
            {request.reference}
            <span className="font-sans"> · Version {request.version}</span>
          </p>
          {request.version === "B" && (
            <a
              href={`editor.html?ref=${encodeURIComponent(request.reference)}`}
              className="mt-1 inline-flex min-h-8 self-start items-center text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              Design Shirt
            </a>
          )}
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end sm:text-right">
        <span className="text-2xl leading-none font-extrabold tracking-tight tabular-nums">
          {formatMoney(request.totalCents)}
        </span>
        <div className="flex flex-wrap gap-2">
          {request.timing && <TimingBadge timing={request.timing} />}
          <Badge variant="secondary">{request.status}</Badge>
        </div>
      </div>

      {onDelete && (
        <button
          type="button"
          aria-label={`Delete ${request.reference}`}
          onClick={(event) => {
            // The card fades and shrinks a little before it goes; with reduced motion it goes at once.
            const card = event.currentTarget.closest("li")
            if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return onDelete()
            card
              .animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(0.97)" }], {
                duration: 150,
                easing: "cubic-bezier(0.23, 1, 0.32, 1)",
                fill: "forwards",
              })
              .finished.then(onDelete)
          }}
          // A 28px circle sitting on the card's corner, with a 44px hit area (the after: box).
          // With a mouse it pops in on hover (from 90% size, never from nothing); touch screens always show it.
          className={cn(
            "absolute -top-2.5 -right-2.5 z-10 flex size-7 items-center justify-center rounded-full border bg-card text-muted-foreground shadow-sm",
            // Leaves in 100ms, arrives in 150ms: exits are faster than entrances.
            "transition-[opacity,scale,color,background-color] duration-100 ease-[cubic-bezier(0.23,1,0.32,1)] after:absolute after:-inset-2",
            "hover:bg-bad hover:text-destructive focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
            "[@media(hover:hover)]:scale-90 [@media(hover:hover)]:opacity-0",
            "[@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:duration-150",
            // Press feedback, written after the hover rule so it wins while the card is hovered.
            "active:scale-95 [@media(hover:hover)]:group-hover:active:scale-95",
            "[@media(hover:hover)]:focus-visible:scale-100 [@media(hover:hover)]:focus-visible:opacity-100",
            "motion-reduce:transition-[opacity,color,background-color]",
          )}
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      )}
    </li>
  )
}
