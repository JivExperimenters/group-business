import { Check } from "reicon-react"
import { cn } from "cn"

const STEPS = ["Event Date", "Your Shirts", "Review"]

/** The three-step indicator for Version B. `current` is 1, 2 or 3. */
export function Stepper({ current }: { current: number }) {
  return (
    <ol className="flex items-center gap-4">
      {STEPS.map((label, index) => {
        const number = index + 1
        const done = number < current
        const active = number === current
        return (
          <li key={label} aria-current={active ? "step" : undefined} className="flex items-center gap-2">
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold tabular-nums",
                active && "bg-primary text-primary-foreground",
                done && "bg-secondary text-foreground",
                !active && !done && "bg-muted text-muted-foreground",
              )}
            >
              {done ? <Check className="size-4" aria-hidden="true" /> : number}
              {done && <span className="sr-only">Done</span>}
            </span>
            {/* Phones show only the current label so the row fits. */}
            <span className={cn("text-sm font-medium", active ? "text-foreground" : "text-muted-foreground max-sm:hidden")}>
              {label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
