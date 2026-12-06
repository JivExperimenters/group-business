// Version A: Estimate Beside the Form. One form with the itemized estimate beside it, updating as the visitor types.
// The date check appears once a date is entered; one Save button at the end.
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react"
import { Refresh } from "reicon-react"

import { ErrorSummary } from "@/components/quote/ErrorSummary"
import { EstimateCard } from "@/components/quote/EstimateCard"
import { Hero } from "@/components/quote/Hero"
import { MyRequests } from "@/components/quote/MyRequests"
import { ProblemNote } from "@/components/quote/ProblemNote"
import { QuoteFields } from "@/components/quote/QuoteFields"
import { Receipt } from "@/components/quote/Receipt"
import { TimingNote } from "@/components/quote/TimingNote"
import { SiteShell } from "@/components/site/SiteShell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { EMPTY_VALUES, FIELD_ORDER, toInput } from "@/lib/form"
import { formatMoney } from "@/lib/format"
import { mountPage } from "@/lib/mount"
import { daysUntil, estimate, timingFor, validate } from "@/lib/quote"
import { runRules } from "@/lib/rules"
import { saveRequest } from "@/lib/storage"
import type { FieldName, FormValues, SavedRequest, ValidationError } from "@/lib/types"

/** What to focus after the next render: the heading, or one field by id. */
type Focus = "heading" | FieldName | null

function VersionA() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<ValidationError[]>([])
  const [rulesProblem, setRulesProblem] = useState<string | null>(null)
  const [saveProblem, setSaveProblem] = useState<string | null>(null)
  const [record, setRecord] = useState<SavedRequest | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  const headingRef = useRef<HTMLHeadingElement>(null)
  const receiptRef = useRef<HTMLHeadingElement>(null)
  const pendingFocus = useRef<Focus>(null)

  // Focus runs after the render that shows the form or receipt, so the heading or field exists by then.
  useEffect(() => {
    const target = pendingFocus.current
    if (!target) return
    pendingFocus.current = null
    if (target === "heading") (record ? receiptRef : headingRef).current?.focus()
    else document.getElementById(target)?.focus()
  })

  const fieldErrors: Partial<Record<FieldName, string>> = {}
  for (const error of errors) fieldErrors[error.field] ??= error.message

  // The live estimate, recomputed on every keystroke. Errors stay hidden until Save (S5).
  const estimateResult = useMemo(() => runRules(() => estimate(toInput(values), new Date())), [values])
  const liveEstimate = estimateResult.ok ? estimateResult.value : null

  // With no estimate yet, a complete date still gets its timing answer.
  const dateOnly = useMemo(
    () =>
      !liveEstimate && /^\d{4}-\d{2}-\d{2}$/.test(values.eventDate)
        ? runRules(() => {
            const days = daysUntil(values.eventDate, new Date())
            return { days, timing: timingFor(days) }
          })
        : null,
    [liveEstimate, values.eventDate],
  )

  const renderProblem =
    (!estimateResult.ok && estimateResult.problem) || (dateOnly && !dateOnly.ok && dateOnly.problem) || null
  const problem = rulesProblem ?? renderProblem

  function change(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }))
    // Typing in a field clears that field's own error, and its line in the summary.
    setErrors((current) => current.filter((error) => error.field !== name))
    setRulesProblem(null)
  }

  function save(event: FormEvent) {
    event.preventDefault() // stops the browser reloading the page with the form values in the address bar
    const input = toInput(values)
    const now = new Date()
    const validation = runRules(() => validate(input, now))
    if (!validation.ok) {
      setRulesProblem(validation.problem)
      return
    }
    if (validation.value.length > 0) {
      setErrors(validation.value)
      pendingFocus.current = FIELD_ORDER.find((field) => validation.value.some((error) => error.field === field)) ?? null
      return
    }
    const result = runRules(() => estimate(input, now))
    if (!result.ok) {
      setRulesProblem(result.problem)
      return
    }
    const quote = result.value
    if (quote === null) return

    let saved: SavedRequest
    try {
      saved = saveRequest({
        version: "A",
        ...input,
        timing: quote.timing,
        lines: quote.lines,
        totalCents: quote.totalCents,
        perShirtCents: quote.perShirtCents,
      })
    } catch {
      setSaveProblem("Couldn't save in this browser. Your estimate is still here; print it instead.")
      return
    }
    setSaveProblem(null)
    setRulesProblem(null)
    setErrors([])
    setRecord(saved)
    setRefreshKey((key) => key + 1)
    pendingFocus.current = "heading"
  }

  function startAnother() {
    setValues(EMPTY_VALUES)
    setErrors([])
    setRulesProblem(null)
    setSaveProblem(null)
    setRecord(null)
    pendingFocus.current = "heading"
  }

  // The Hero button jumps to the section first, then calls this, so focus must not scroll again.
  function startEstimate() {
    ;(record ? receiptRef : headingRef).current?.focus({ preventScroll: true })
  }

  return (
    <SiteShell>
      <div className="pt-8 sm:pt-12">
        <Hero onStart={startEstimate} />

        <section id="estimate-form" className="mt-16 scroll-mt-6">
          {record ? (
            <div className="mx-auto flex max-w-2xl flex-col gap-6">
              <Receipt record={record} headingRef={receiptRef} />
              <Button variant="outline" size="xl" data-no-print className="self-start" onClick={startAnother}>
                <Refresh data-icon="inline-start" className="size-5" aria-hidden="true" />
                Start Another Estimate
              </Button>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,420px)] lg:items-start">
              <form noValidate onSubmit={save}>
                <Card className="gap-6 text-base shadow-lg shadow-foreground/5">
                  <CardHeader>
                    <h2 ref={headingRef} tabIndex={-1} className="text-xl font-bold tracking-tight outline-none">
                      Your Shirts and Event Date
                    </h2>
                  </CardHeader>

                  <CardContent className="flex flex-col gap-6">
                    <ErrorSummary errors={errors} />
                    <QuoteFields fields={FIELD_ORDER} values={values} errors={fieldErrors} onChange={change} />
                    <TimingNote
                      timing={liveEstimate?.timing ?? (dateOnly?.ok ? dateOnly.value.timing : null)}
                      daysAway={liveEstimate?.daysAway ?? (dateOnly?.ok ? dateOnly.value.days : null)}
                    />
                    {/* Right above Save, so a phone user sees why the save didn't go through. */}
                    {problem && <ProblemNote>{problem}</ProblemNote>}
                    {saveProblem && <ProblemNote>{saveProblem}</ProblemNote>}
                  </CardContent>

                  <CardFooter className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                    <Button type="submit" size="xl" className="w-full sm:w-auto">
                      Save This Request
                    </Button>
                    {liveEstimate && (
                      <p className="tabular-nums lg:hidden">
                        Total {formatMoney(liveEstimate.totalCents)} ·{" "}
                        <span className="text-muted-foreground">{formatMoney(liveEstimate.perShirtCents)} per shirt</span>
                      </p>
                    )}
                  </CardFooter>
                </Card>
              </form>
              <EstimateCard estimate={liveEstimate} className="lg:sticky lg:top-6" />
            </div>
          )}
        </section>

        <div className="mx-auto mt-16 max-w-2xl">
          <MyRequests refreshKey={refreshKey} />
        </div>
      </div>
    </SiteShell>
  )
}

mountPage(<VersionA />)
