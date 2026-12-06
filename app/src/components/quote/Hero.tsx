import { ArrowRight } from "reicon-react"

import { EstimateCard } from "@/components/quote/EstimateCard"
import { Button } from "@/components/ui/button"
import type { Estimate } from "@/lib/types"

// A fixed example, written out by hand so the hero never depends on quote.js.
// 40 Standard tees, 2 front colors, no back print, event 30 days away.
const SAMPLE_ESTIMATE: Estimate = {
  lines: [
    { kind: "blank", label: "Blank: 40 × Standard tee", cents: 16000 },
    { kind: "front", label: "Front print: 2 colors × 40", cents: 10000 },
    { kind: "setup", label: "Screen setup: 2 screens", cents: 3000 },
    { kind: "timing", label: "Standard timing", cents: 0 },
  ],
  subtotalCents: 29000,
  totalCents: 29000,
  perShirtCents: 725,
  timing: "standard",
  daysAway: 30,
}

/** The top of pages A and B: the promise on the left, a sample estimate on the right. Identical on both. */
export function Hero({ onStart }: { onStart?: () => void }) {
  return (
    <section className="rounded-[2rem] bg-secondary bg-dots p-6 sm:p-10 lg:p-14">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col items-start gap-6">
          <h1 className="text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Price the shirts, then ask for the money.
          </h1>
          <p className="max-w-xl text-lg text-pretty text-muted-foreground">
            Enter five shirt details to get an itemized demo estimate and see if the shirts can arrive in time.
            Nothing is printed or charged.
          </p>
          {/* Deferred so the browser's jump to #estimate-form finishes first, or it steals the focus. */}
          <Button size="xl" asChild>
            <a href="#estimate-form" onClick={onStart ? () => window.setTimeout(onStart, 0) : undefined}>
              Start Your Estimate
              <ArrowRight data-icon="inline-end" className="size-5" aria-hidden="true" />
            </a>
          </Button>
        </div>
        <EstimateCard sample estimate={SAMPLE_ESTIMATE} className="lg:rotate-[1.5deg] lg:shadow-xl lg:shadow-foreground/10" />
      </div>
    </section>
  )
}
