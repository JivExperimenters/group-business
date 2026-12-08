import { useRef, useState, type ReactNode } from "react"
import { Minus, Plus } from "reicon-react"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { INK_LIMITS, priceChange } from "@/lib/design"
import { formatMoney } from "@/lib/format"
import { updateRequest } from "@/lib/storage"
import type { Estimate, PriceChange, SavedRequest, Side } from "@/lib/types"

interface PendingChange {
  side: Side
  count: number
  estimate: Estimate
}

interface StepOption {
  count: number
  change: PriceChange
}

function differenceLabel(cents: number) {
  return `${cents < 0 ? "−" : "+"}${formatMoney(Math.abs(cents))}`
}

export function InkColors({
  request,
  onRequestChange,
}: {
  request: SavedRequest
  onRequestChange: (request: SavedRequest) => void
}) {
  const [pending, setPending] = useState<PendingChange | null>(null)
  const [updateError, setUpdateError] = useState<string | null>(null)
  const [today] = useState(() => new Date())
  // The dialog has no trigger element, so remember which −/+ opened it and hand focus back there on close.
  const opener = useRef<HTMLButtonElement | null>(null)

  function closeDialog() {
    setPending(null)
    setUpdateError(null)
    requestAnimationFrame(() => {
      const button = opener.current
      if (button?.isConnected && !button.disabled) button.focus()
    })
  }

  function optionFor(side: Side, delta: number): StepOption | null {
    const current = side === "front" ? request.frontColors : request.backColors
    const count = current + delta
    const limits = INK_LIMITS[side]
    if (count < limits.min || count > limits.max) return null
    const counts = side === "front" ? { frontColors: count } : { backColors: count }
    return { count, change: priceChange(request, counts, today) }
  }

  function row(side: Side) {
    const title = side === "front" ? "Front" : "Back"
    const current = side === "front" ? request.frontColors : request.backColors
    const decrease = optionFor(side, -1)
    const increase = optionFor(side, 1)
    const message = [decrease, increase].find((option) => option && !option.change.ok)?.change

    function control(option: StepOption | null, direction: "Decrease" | "Increase", icon: ReactNode) {
      const successful = option?.change.ok ? option.change : null
      const difference = successful ? differenceLabel(successful.differenceCents) : null
      const detail =
        side === "back" && current === 0 && direction === "Increase" && difference
          ? `Print the Back, ${difference}`
          : difference
      const accessibleName = `${direction} ${title} Ink Colors${detail ? `, ${detail}` : ""}`

      return (
        <div className="flex min-w-20 flex-col items-center gap-1">
          <Button
            type="button"
            size="icon-lg"
            variant="outline"
            aria-label={accessibleName}
            disabled={!successful}
            onClick={(event) => {
              if (!successful || !option) return
              opener.current = event.currentTarget
              setUpdateError(null)
              setPending({ side, count: option.count, estimate: successful.estimate })
            }}
          >
            {icon}
          </Button>
          <span className="min-h-4 text-center text-xs text-muted-foreground">{detail}</span>
        </div>
      )
    }

    return (
      <div key={side} className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-medium">{title}</p>
            <p className="text-sm text-muted-foreground">{current} {current === 1 ? "color" : "colors"}</p>
          </div>
          <div className="flex gap-2">
            {control(decrease, "Decrease", <Minus aria-hidden="true" className="size-5" />)}
            {control(increase, "Increase", <Plus aria-hidden="true" className="size-5" />)}
          </div>
        </div>
        {message && !message.ok && <p className="text-sm text-destructive">{message.message}</p>}
      </div>
    )
  }

  function confirmUpdate() {
    if (!pending) return
    try {
      const counts = pending.side === "front" ? { frontColors: pending.count } : { backColors: pending.count }
      const updated = updateRequest(request.reference, counts, new Date())
      onRequestChange(updated)
      closeDialog()
    } catch (caught) {
      setUpdateError(caught instanceof Error ? caught.message : "Your estimate couldn't be updated.")
    }
  }

  return (
    <section className="space-y-3 py-5">
      <h2 className="text-xl font-bold tracking-tight">Ink Colors</h2>
      <div className="space-y-3">
        {row("front")}
        {row("back")}
      </div>

      <AlertDialog
        open={pending !== null}
        onOpenChange={(open) => {
          if (!open) closeDialog()
        }}
      >
        {pending && (
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Update Your Estimate?</AlertDialogTitle>
              <AlertDialogDescription>
                This changes your estimate from {formatMoney(request.totalCents)} to{" "}
                {formatMoney(pending.estimate.totalCents)}.
              </AlertDialogDescription>
            </AlertDialogHeader>
            {updateError && (
              <p role="alert" className="text-sm text-destructive">
                {updateError}
              </p>
            )}
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <Button type="button" onClick={confirmUpdate}>
                Update
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        )}
      </AlertDialog>
    </section>
  )
}
