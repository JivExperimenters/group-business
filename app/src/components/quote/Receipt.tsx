import type { Ref } from "react"
import { CheckCircle, Printer, Tshirt } from "reicon-react"

import { EstimateLines } from "@/components/quote/EstimateLines"
import { TimingBadge } from "@/components/quote/TimingBadge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { formatDay, formatSavedAt } from "@/lib/format"
import { BLANK_LABELS } from "@/lib/form"
import type { SavedRequest } from "@/lib/types"

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`

/** "40 Standard tee, 2 front colors, no back print" */
function describeShirts(record: SavedRequest) {
  const blank = record.blank === "" ? "" : BLANK_LABELS[record.blank]
  return [
    `${record.quantity} ${blank}`,
    plural(record.frontColors, "front color"),
    record.backColors > 0 ? plural(record.backColors, "back color") : "no back print",
  ].join(", ")
}

/**
 * What the visitor sees after saving: reference, facts, the itemized lines and a print button.
 * Printing shows only this card (data-print-area). Pages focus the heading through headingRef.
 */
export function Receipt({ record, headingRef }: { record: SavedRequest; headingRef?: Ref<HTMLHeadingElement> }) {
  return (
    <Card data-print-area className="gap-6 text-base shadow-lg shadow-foreground/5">
      <CardHeader className="flex flex-wrap items-center gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ok text-ok-foreground">
          <CheckCircle className="size-6" aria-hidden="true" />
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold tracking-tight outline-none">
          Request Saved
        </h2>
        <p className="w-full font-mono text-lg font-bold tracking-wide sm:ml-auto sm:w-auto">
          <span className="sr-only">Reference </span>
          {record.reference}
        </p>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        {/* Size carries the order: club first, then the shirts and date, then the quiet saved/status line.
            The dt labels stay for screen readers only. */}
        <dl className="flex flex-col gap-2">
          <div>
            <dt className="sr-only">Club</dt>
            <dd className="text-3xl leading-tight font-extrabold tracking-tight break-words">{record.club}</dd>
          </div>
          <div>
            <dt className="sr-only">Shirts</dt>
            <dd className="text-lg">{describeShirts(record)}</dd>
          </div>
          <div>
            <dt className="sr-only">Event Date</dt>
            <dd className="flex flex-wrap items-center gap-2 text-lg font-semibold">
              {formatDay(record.eventDate)}
              {record.timing && <TimingBadge timing={record.timing} />}
            </dd>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
            <dt className="-mr-2">Saved</dt>
            <dd>{formatSavedAt(record.savedAt)}</dd>
            <dt className="sr-only">Status</dt>
            <dd>
              <Badge variant="secondary">{record.status}</Badge>
            </dd>
          </div>
        </dl>

        <EstimateLines estimate={record} />

        <p>Print this for your funding request, and keep the reference to find it again.</p>

        {record.version === "B" ? (
          <div className="flex flex-wrap gap-3" data-no-print>
            <Button asChild size="xl">
              <a href={`editor.html?ref=${encodeURIComponent(record.reference)}`}>
                <Tshirt data-icon="inline-start" className="size-5" aria-hidden="true" />
                Design Your Shirt
              </a>
            </Button>
            <Button size="xl" onClick={() => window.print()}>
              <Printer data-icon="inline-start" className="size-5" aria-hidden="true" />
              Print for Your Funding Request
            </Button>
          </div>
        ) : (
          <Button size="xl" data-no-print className="self-start" onClick={() => window.print()}>
            <Printer data-icon="inline-start" className="size-5" aria-hidden="true" />
            Print for Your Funding Request
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
