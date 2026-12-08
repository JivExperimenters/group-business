import confetti from "canvas-confetti"
import { useEffect, type RefObject } from "react"
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Transition,
} from "motion/react"

import { DesignPreview } from "@/components/editor/DesignPreview"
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
import type { Design } from "@/lib/types"

// The card settles without overshoot; only the stack behind it gets a little bounce as it fans out.
const SETTLE: Transition = { type: "spring", duration: 0.45, bounce: 0 }
const FAN: Transition = { type: "spring", duration: 0.5, bounce: 0.25, delay: 0.12 }
const STACK = ["rotate(-8deg) translateX(-6px)", "rotate(7deg) translateX(6px)"]

// One burst per save, in the app's own inks. Its own canvas is drawn in a web worker (off the main
// thread, so the dialog's animations stay smooth); `ticks` makes each piece fade out over ~1.3s,
// then the canvas is removed. canvas-confetti skips the burst entirely under reduced motion.
function burstConfetti() {
  const canvas = document.createElement("canvas")
  canvas.setAttribute("aria-hidden", "true")
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:100"
  document.body.append(canvas)
  const fire = confetti.create(canvas, { resize: true, useWorker: true, disableForReducedMotion: true })
  void Promise.resolve(
    fire({
      particleCount: 70,
      spread: 75,
      startVelocity: 38,
      ticks: 80,
      gravity: 1.1,
      scalar: 0.9,
      origin: { y: 0.6 },
      colors: ["#2f6b4f", "#d4a017", "#b3261e", "#1f2a44", "#ffffff"],
    }),
  ).finally(() => canvas.remove())
}

function CountUp({ to }: { to: number }) {
  const reduceMotion = useReducedMotion()
  const value = useMotionValue(reduceMotion ? to : 0)
  const label = useTransform(value, (latest) => `${Math.round(latest)}×`)

  useEffect(() => {
    if (reduceMotion) {
      value.set(to)
      return
    }
    const controls = animate(value, to, { duration: 0.6, ease: [0.23, 1, 0.32, 1] })
    return () => controls.stop()
  }, [reduceMotion, to, value])

  return <motion.span className="tabular-nums">{label}</motion.span>
}

interface SaveDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  design: Design
  quantity: number
  reference: string
  returnFocus: RefObject<HTMLButtonElement | null>
}

export function SaveDialog({ open, onOpenChange, design, quantity, reference, returnFocus }: SaveDialogProps) {
  // Reduced motion: everything starts in place; the dialog's own fade is the only movement left.
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (open) burstConfetti()
  }, [open])

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent
        onCloseAutoFocus={(event) => {
          // No trigger element opened this dialog, so send focus back to Save Design instead of the page top.
          event.preventDefault()
          returnFocus.current?.focus()
        }}
      >
        <div aria-hidden="true" className="flex items-center justify-center gap-6 pt-2">
          <p className="text-5xl font-extrabold tracking-tight">
            <CountUp to={quantity} />
          </p>
          <div className="relative">
            {STACK.map((transform) => (
              <motion.div
                key={transform}
                className="absolute inset-0 rounded-2xl bg-card shadow-sm ring-1 ring-foreground/10"
                initial={reduceMotion ? false : { opacity: 0, transform: "rotate(0deg) translateX(0px)" }}
                animate={{ opacity: 1, transform }}
                transition={FAN}
              />
            ))}
            <motion.div
              className="relative rounded-2xl bg-card p-3 shadow-md ring-1 ring-foreground/10"
              initial={reduceMotion ? false : { opacity: 0, transform: "translateY(16px) scale(0.94)" }}
              animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
              transition={SETTLE}
            >
              <DesignPreview design={design} width="w-28" />
            </motion.div>
          </div>
        </div>
        <AlertDialogHeader className="place-items-center text-center sm:group-data-[size=default]/alert-dialog-content:place-items-center sm:group-data-[size=default]/alert-dialog-content:text-center">
          <AlertDialogTitle>Coming Right Up</AlertDialogTitle>
          <AlertDialogDescription>
            {quantity} shirts with this design. Saved to request {reference}.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep Editing</AlertDialogCancel>
          <Button asChild>
            <a href="b.html#my-requests">Back to My Requests</a>
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
