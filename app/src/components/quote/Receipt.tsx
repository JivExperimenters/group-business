import type { Ref } from "react"
import { CheckCircle, Printer } from "reicon-react"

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
        <div className="w-full sm:ml-auto sm:w-auto sm:text-right">
          <p className="text-sm text-muted-foreground">Reference</p>
          <p className="font-mono text-2xl font-bold tracking-wide">{record.reference}</p>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-muted-foreground">Club</dt>
            <dd className="font-medium break-words">{record.club}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Shirts</dt>
            <dd className="font-medium">{describeShirts(record)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Event Date</dt>
            <dd className="flex flex-wrap items-center gap-2 font-medium">
              {formatDay(record.eventDate)}
              {record.timing && <TimingBadge timing={record.timing} />}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Saved</dt>
            <dd className="font-medium">{formatSavedAt(record.savedAt)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Status</dt>
            <dd>
              <Badge variant="secondary">{record.status}</Badge>
            </dd>
          </div>
        </dl>

        <EstimateLines estimate={record} />

        <div className="flex flex-col gap-1">
          <p className="text-sm text-muted-foreground">
            Demo estimate, not an invoice. Prices are made up for a class project.
          </p>
          <p>Print this for your funding request, and keep the reference to find it again.</p>
        </div>

        <Button size="xl" data-no-print className="self-start" onClick={() => window.print()}>
          <Printer data-icon="inline-start" className="size-5" aria-hidden="true" />
          Print for Your Funding Request
        </Button>
      </CardContent>
    </Card>
  )
}
