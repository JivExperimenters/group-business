import { useEffect, useState, type ReactNode } from "react"

import { ErrorSummary } from "@/components/quote/ErrorSummary"
import { EstimateCard } from "@/components/quote/EstimateCard"
import { ProblemNote } from "@/components/quote/ProblemNote"
import { QuoteFields } from "@/components/quote/QuoteFields"
import { Receipt } from "@/components/quote/Receipt"
import { RequestItem } from "@/components/quote/RequestItem"
import { TimingBadge } from "@/components/quote/TimingBadge"
import { TimingNote } from "@/components/quote/TimingNote"
import { ShirtStage } from "@/components/editor/ShirtStage"
import { Logo } from "@/components/site/Logo"
import { SiteShell } from "@/components/site/SiteShell"
import { Button } from "@/components/ui/button"
import { FIELD_ORDER } from "@/lib/form"
import { mountPage } from "@/lib/mount"
import type { Estimate, FormValues, SavedRequest, Timing, ValidationError } from "@/lib/types"

// Sample data lives here on purpose: this page never calls quote.js or storage.js.

/** Today plus `days`, as a local "YYYY-MM-DD" (toISOString would shift the day into UTC). */
function daysFromToday(days: number): string {
  const day = new Date()
  day.setDate(day.getDate() + days)
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`
}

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

const SAMPLE_RECEIPT: SavedRequest = {
  club: "Robotics Club",
  blank: "standard",
  quantity: 40,
  frontColors: 2,
  backColors: 0,
  eventDate: daysFromToday(30),
  version: "B",
  timing: "standard",
  lines: SAMPLE_ESTIMATE.lines,
  totalCents: SAMPLE_ESTIMATE.totalCents,
  perShirtCents: SAMPLE_ESTIMATE.perShirtCents,
  reference: "CTQ-4F9A21C7",
  savedAt: new Date().toISOString(),
  status: "Pending",
}

const SAMPLE_RUSH: SavedRequest = {
  ...SAMPLE_RECEIPT,
  club: "Debate Society",
  quantity: 60,
  eventDate: daysFromToday(10),
  version: "A",
  timing: "rush",
  lines: [
    { kind: "blank", label: "Blank: 60 × Standard tee", cents: 24000 },
    { kind: "front", label: "Front print: 2 colors × 60", cents: 15000 },
    { kind: "setup", label: "Screen setup: 2 screens", cents: 3000 },
    { kind: "timing", label: "Rush printing: +15%", cents: 6300 },
  ],
  totalCents: 48300,
  perShirtCents: 805,
  reference: "CTQ-81D03BE6",
}

const SAMPLE_VALUES: FormValues = {
  club: "Robotics Club",
  blank: "standard",
  quantity: "8",
  frontColors: "2",
  backColors: "0",
  eventDate: daysFromToday(30),
}

const QUANTITY_ERROR = "Quantity: enter a whole number from 12 to 300."
const SAMPLE_ERRORS: ValidationError[] = [
  { field: "quantity", message: QUANTITY_ERROR },
  { field: "eventDate", message: "Event Date: pick a date at least 7 days from today." },
]

// Each swatch reads its value from the page's CSS at runtime, so this list holds names, never colors.
const SWATCHES = [
  { token: "--background", role: "Page background, 60% of every screen" },
  { token: "--card", role: "Cards and panels" },
  { token: "--secondary", role: "Sand: hero panel and quiet areas" },
  { token: "--primary", role: "Campus green: the one primary button, links, focus rings" },
  { token: "--foreground", role: "Body text" },
  { token: "--muted-foreground", role: "Hints, why lines and meta text" },
  { token: "--border", role: "1px lines around cards" },
  { token: "--ok", role: "Standard timing" },
  { token: "--warn", role: "Rush timing" },
  { token: "--bad", role: "Too Soon timing" },
  { token: "--destructive", role: "Error text and alerts" },
]

const TYPE_ROWS: { use: string; className: string; sample: string }[] = [
  {
    use: "Hero H1",
    className: "text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] text-balance",
    sample: "Price The Shirts",
  },
  { use: "Page H1", className: "text-3xl sm:text-4xl font-extrabold tracking-tight", sample: "Request Your Quote" },
  { use: "Section H2", className: "text-2xl font-bold tracking-tight", sample: "Your Estimate" },
  { use: "Card Title", className: "text-xl font-bold tracking-tight", sample: "Date First, Three Steps" },
  {
    use: "Lede",
    className: "text-lg text-muted-foreground text-pretty max-w-xl",
    sample: "Two ways to price club shirts with a made-up demo estimate.",
  },
  { use: "Body", className: "text-base", sample: "Enter five shirt details to get an itemized estimate." },
  { use: "Hint", className: "text-sm text-muted-foreground", sample: "A made-up name is fine for this demo." },
  { use: "Money Total", className: "text-2xl font-extrabold tabular-nums", sample: "$290.00" },
  { use: "Reference", className: "font-mono font-semibold tracking-wide", sample: "CTQ-4F9A21C7" },
]

const SECTIONS = [
  { id: "logo", title: "Logo" },
  { id: "color", title: "Color" },
  { id: "type", title: "Type" },
  { id: "buttons", title: "Buttons" },
  { id: "form-fields", title: "Form Fields" },
  { id: "timing", title: "Timing" },
  { id: "estimate", title: "Estimate" },
  { id: "messages", title: "Messages" },
  { id: "receipt-and-requests", title: "Receipt and Requests" },
  { id: "shirt-mockup", title: "Shirt Mockup" },
]

const TIMINGS: { timing: Timing; daysAway: number }[] = [
  { timing: "standard", daysAway: 30 },
  { timing: "rush", daysAway: 10 },
  { timing: "too-soon", daysAway: 5 },
]

function Section({ id, title, note, children }: { id: string; title: string; note: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-16 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 id={`${id}-title`} className="text-2xl font-bold tracking-tight">
          {title}
        </h2>
        <p className="text-sm text-muted-foreground">{note}</p>
      </div>
      {children}
    </section>
  )
}

function Swatch({ token, role, value }: { token: string; role: string; value: string }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border bg-card">
      <div className="h-16 border-b" style={{ backgroundColor: `var(${token})` }} />
      <div className="flex flex-col gap-0.5 p-3">
        <p className="font-mono text-sm font-semibold">{token}</p>
        <p className="font-mono text-sm tabular-nums">{value}</p>
        <p className="text-sm text-muted-foreground">{role}</p>
      </div>
    </li>
  )
}

function StyleGuide() {
  const [colors, setColors] = useState<Record<string, string>>({})
  const [values, setValues] = useState<FormValues>(SAMPLE_VALUES)

  // Read after the first paint, once the theme's stylesheet is in the page.
  useEffect(() => {
    const style = getComputedStyle(document.documentElement)
    setColors(Object.fromEntries(SWATCHES.map(({ token }) => [token, style.getPropertyValue(token).trim()])))
  }, [])

  return (
    <SiteShell>
      <div className="pt-8 pb-4 sm:pt-12">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Style Guide</h1>
        <p className="mt-4 max-w-xl text-lg text-pretty text-muted-foreground">
          Every swatch, type size and component below is drawn from the same theme and components the app pages use.
        </p>
        <nav aria-label="Style guide sections" className="mt-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {SECTIONS.map(({ id, title }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-primary underline-offset-4 hover:underline"
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Section id="logo" title="Logo" note="Header of every page. Phones show the mark alone.">
          <div className="flex flex-wrap items-end gap-x-12 gap-y-8">
            <div className="flex flex-col gap-2">
              <Logo />
              <p className="text-sm text-muted-foreground">Nav size</p>
            </div>
            <div className="flex flex-col gap-2">
              <Logo className="[&_span]:text-4xl [&_svg]:size-16" />
              <p className="text-sm text-muted-foreground">64px tall</p>
            </div>
            <div className="flex flex-col gap-2">
              <Logo markOnly className="[&_svg]:size-16 [&_svg]:text-foreground" />
              <p className="text-sm text-muted-foreground">Mark alone, one color</p>
            </div>
          </div>
        </Section>

        <Section id="color" title="Color" note="Cream page, white cards, one green accent. Values below are read from the live theme.">
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SWATCHES.map(({ token, role }) => (
              <Swatch key={token} token={token} role={role} value={colors[token] ?? ""} />
            ))}
          </ul>
        </Section>

        <Section id="type" title="Type" note="Figtree Variable for everything, bundled locally. Money always uses tabular numbers.">
          <dl className="flex flex-col divide-y rounded-2xl border bg-card px-5">
            {TYPE_ROWS.map(({ use, className, sample }) => (
              <div key={use} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-6">
                <dt className="text-sm text-muted-foreground">{use}</dt>
                <dd className={className}>{sample}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="buttons" title="Buttons" note="Pill-shaped, 44px tall for main actions. One primary per view.">
          <div className="flex flex-wrap items-center gap-4">
            <Button size="xl">Primary Action</Button>
            <Button size="xl" variant="outline">
              Outline Action
            </Button>
            <Button size="lg" variant="secondary">
              Secondary
            </Button>
            <Button size="lg" variant="ghost">
              Ghost
            </Button>
            <Button size="xl" variant="outline" disabled>
              Disabled
            </Button>
          </div>
        </Section>

        <Section id="form-fields" title="Form Fields" note="Label above, hint below, error under the field it names.">
          <div className="max-w-2xl">
            <QuoteFields
              fields={FIELD_ORDER}
              values={values}
              errors={{ quantity: QUANTITY_ERROR }}
              onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))}
            />
          </div>
        </Section>

        <Section id="timing" title="Timing" note="Semantic green, amber and red with an icon, never the brand accent.">
          <div className="flex flex-wrap gap-3">
            {TIMINGS.map(({ timing }) => (
              <TimingBadge key={timing} timing={timing} />
            ))}
          </div>
          <div className="flex max-w-xl flex-col gap-3">
            {TIMINGS.map(({ timing, daysAway }) => (
              <TimingNote key={timing} timing={timing} daysAway={daysAway} />
            ))}
          </div>
        </Section>

        <Section id="estimate" title="Estimate" note="The raised estimate panel. The empty state shows until the details are filled in.">
          <div className="grid items-start gap-6 md:grid-cols-2">
            <EstimateCard estimate={SAMPLE_ESTIMATE} />
            <EstimateCard estimate={null} />
          </div>
        </Section>

        <Section id="messages" title="Messages" note="Destructive alerts. The summary lists every wrong field; a problem note is one line.">
          <div className="flex max-w-2xl flex-col gap-4">
            <ErrorSummary errors={SAMPLE_ERRORS} />
            <ProblemNote>Couldn't save in this browser. Your estimate is still on this page.</ProblemNote>
          </div>
        </Section>

        <Section id="receipt-and-requests" title="Receipt and Requests" note="The receipt prints on its own. Request rows list saved quotes on the shop page.">
          <div className="max-w-3xl">
            <Receipt record={SAMPLE_RECEIPT} />
          </div>
          <ul className="flex max-w-3xl flex-col gap-3">
            <RequestItem request={SAMPLE_RECEIPT} />
            <RequestItem request={SAMPLE_RUSH} />
          </ul>
        </Section>

        <Section id="shirt-mockup" title="Shirt Mockup" note="The editor's shirt, front and back. The dashed box is the 12 × 14 in print area.">
          <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
            <ShirtStage side="front" shirtColor="#ffffff" />
            <ShirtStage side="back" shirtColor="#1f2a44" />
          </div>
          <p className="text-sm text-muted-foreground">
            Drawing: “TShirt Template” by nicubunu,{" "}
            <a href="https://openclipart.org/detail/12463" className="text-primary underline-offset-4 hover:underline">
              Openclipart
            </a>
            , public domain (CC0), via{" "}
            <a
              href="https://freesvg.org/male-t-shirt-template-vector-drawing"
              className="text-primary underline-offset-4 hover:underline"
            >
              FreeSVG
            </a>
            . Labels removed and split into front and back files.
          </p>
        </Section>
      </div>
    </SiteShell>
  )
}

mountPage(<StyleGuide />)
