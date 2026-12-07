// Version B: Date First, Three Steps.
// Step 1 asks the event date and answers at once, step 2 takes the shirt details,
// step 3 shows the itemized estimate and saves the request.
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react"
import { ArrowRight, Refresh } from "reicon-react"

import { ErrorSummary } from "@/components/quote/ErrorSummary"
import { EstimateCard } from "@/components/quote/EstimateCard"
import { Hero } from "@/components/quote/Hero"
import { MyRequests } from "@/components/quote/MyRequests"
import { ProblemNote } from "@/components/quote/ProblemNote"
import { QuoteFields } from "@/components/quote/QuoteFields"
import { Receipt } from "@/components/quote/Receipt"
import { TimingNote } from "@/components/quote/TimingNote"
import { SiteShell } from "@/components/site/SiteShell"
import { Stepper } from "@/components/version-b/Stepper"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { EMPTY_VALUES, toInput } from "@/lib/form"
import { mountPage } from "@/lib/mount"
import { runRules } from "@/lib/rules"
import { daysUntil, estimate, timingFor, validate } from "@/lib/quote"
import { saveRequest } from "@/lib/storage"
import type { FieldName, FormValues, SavedRequest, ValidationError } from "@/lib/types"

type Step = 1 | 2 | 3

const STEP_FIELDS: Record<Step, FieldName[]> = {
  1: ["eventDate"],
  2: ["blank", "quantity", "frontColors", "backColors", "club"],
  3: [],
}
const STEP_HEADINGS: Record<Step, string> = {
  1: "When Is Your Event?",
  2: "Your Shirts",
  3: "Review Your Estimate",
}

/** What to focus after the next render: the step's heading, or one field by id. */
type Focus = "heading" | FieldName | null

function VersionB() {
  const [step, setStep] = useState<Step>(1)
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<ValidationError[]>([])
  const [rulesProblem, setRulesProblem] = useState<string | null>(null)
  const [saveProblem, setSaveProblem] = useState<string | null>(null)
  const [record, setRecord] = useState<SavedRequest | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  const headingRef = useRef<HTMLHeadingElement>(null)
  const receiptRef = useRef<HTMLHeadingElement>(null)
  const pendingFocus = useRef<Focus>(null)

  // Focus runs after the render that shows the new step, so the heading or field exists by then.
  useEffect(() => {
    const target = pendingFocus.current
    if (!target) return
    pendingFocus.current = null
    if (target === "heading") (record ? receiptRef : headingRef).current?.focus()
    else document.getElementById(target)?.focus()
  })

  const fieldErrors: Partial<Record<FieldName, string>> = {}
  for (const error of errors) fieldErrors[error.field] ??= error.message

  // Step 1 answer: how many days away the date is, and which timing that means.
  const timingResult =
    step === 1 && values.eventDate
      ? runRules(() => {
          const days = daysUntil(values.eventDate, new Date())
          return Number.isFinite(days) ? { days, timing: timingFor(days) } : null
        })
      : null
  // A too-soon date already gets the red Too Soon note, so the field doesn't repeat it in words.
  const tooSoon = timingResult?.ok && timingResult.value?.timing === "too-soon"
  const stepErrors = errors.filter((error) => STEP_FIELDS[step].includes(error.field))
  // Step 3: the live estimate.
  const estimateResult = step === 3 && !record ? runRules(() => estimate(toInput(values), new Date())) : null
  const liveEstimate = estimateResult?.ok ? estimateResult.value : null

  const renderProblem =
    (timingResult && !timingResult.ok && timingResult.problem) ||
    (estimateResult && !estimateResult.ok && estimateResult.problem) ||
    null
  const problem = rulesProblem ?? renderProblem

  function goTo(next: Step) {
    setStep(next)
    pendingFocus.current = "heading"
  }

  function change(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }))
    // Typing in a field clears that field's own error, and its line in the summary.
    setErrors((current) => current.filter((error) => error.field !== name))
    setRulesProblem(null)
  }

  /** Next from step 1 or 2: stay and show errors, or move on. */
  function goNext() {
    const result = runRules(() => validate(toInput(values), new Date()))
    // If quote.js throws, show why and still move on.
    setRulesProblem(result.ok ? null : result.problem)
    const stepErrors = result.ok ? result.value.filter((error) => STEP_FIELDS[step].includes(error.field)) : []
    stepErrors.sort((a, b) => STEP_FIELDS[step].indexOf(a.field) - STEP_FIELDS[step].indexOf(b.field))
    if (stepErrors.length > 0) {
      setErrors(stepErrors)
      pendingFocus.current = stepErrors[0].field
      return
    }
    setErrors([])
    goTo((step + 1) as Step)
  }

  function save() {
    const input = toInput(values)
    const now = new Date()
    const validation = runRules(() => validate(input, now))
    if (!validation.ok) {
      setRulesProblem(validation.problem)
      return
    }
    const fieldOrder = [...STEP_FIELDS[1], ...STEP_FIELDS[2]]
    validation.value.sort((a, b) => fieldOrder.indexOf(a.field) - fieldOrder.indexOf(b.field))
    if (validation.value.length > 0) {
      const first = validation.value[0].field
      setErrors(validation.value)
      setStep(([1, 2] as Step[]).find((n) => STEP_FIELDS[n].includes(first)) ?? 2)
      pendingFocus.current = first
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
        version: "B",
        ...input,
        timing: quote.timing,
        lines: quote.lines,
        totalCents: quote.totalCents,
        perShirtCents: quote.perShirtCents,
      })
    } catch {
      setSaveProblem("Couldn't save in this browser. Your estimate is still on this page.")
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
    setStep(1)
    pendingFocus.current = "heading"
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (step < 3) goNext()
    else save()
  }

  // Enter in a text or date box already submits the form. A select does not, so it needs this.
  function onKeyDown(event: KeyboardEvent<HTMLFormElement>) {
    if (event.key === "Enter" && step < 3 && event.target instanceof HTMLSelectElement) {
      event.preventDefault()
      goNext()
    }
  }

  function startEstimate() {
    ;(record ? receiptRef : headingRef).current?.focus({ preventScroll: true })
  }

  return (
    <SiteShell>
      <div className="pt-8 sm:pt-12">
        <Hero onStart={startEstimate} />

        <section id="estimate-form" className="mx-auto mt-16 max-w-2xl scroll-mt-6">
          {record ? (
            <div className="flex flex-col gap-6">
              <Receipt record={record} headingRef={receiptRef} />
              <Button variant="outline" size="xl" data-no-print className="self-start" onClick={startAnother}>
                <Refresh data-icon="inline-start" className="size-5" aria-hidden="true" />
                Start Another Estimate
              </Button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} onKeyDown={onKeyDown}>
              <Card className="gap-6 text-base shadow-lg shadow-foreground/5">
                <CardHeader className="flex flex-col gap-4">
                  <Stepper current={step} />
                  <div className="flex flex-col gap-1">
                    <p aria-live="polite" className="sr-only">
                      Step {step} of 3
                    </p>
                    <h2 ref={headingRef} tabIndex={-1} className="text-xl font-bold tracking-tight outline-none">
                      {STEP_HEADINGS[step]}
                    </h2>
                  </div>
                </CardHeader>

                {/* key={step} replays the fade-in each time the step changes. */}
                <CardContent
                  key={step}
                  className="flex animate-in flex-col gap-6 duration-200 fade-in-0 slide-in-from-bottom-1 motion-reduce:animate-none"
                >
                  {/* One error is already shown at its field; the list only helps when there are several. */}
                  {stepErrors.length > 1 && <ErrorSummary errors={stepErrors} />}
                  {problem && <ProblemNote>{problem}</ProblemNote>}
                  {saveProblem && <ProblemNote>{saveProblem}</ProblemNote>}

                  {step === 1 && (
                    <>
                      <QuoteFields fields={STEP_FIELDS[1]} values={values} errors={fieldErrors} onChange={change} hiddenLabels={["eventDate"]} quietErrors={tooSoon ? ["eventDate"] : []} />
                      <TimingNote
                        early
                        timing={timingResult?.ok ? timingResult.value?.timing ?? null : null}
                        daysAway={timingResult?.ok ? timingResult.value?.days ?? null : null}
                      />
                    </>
                  )}
                  {step === 2 && (
                    <QuoteFields fields={STEP_FIELDS[2]} values={values} errors={fieldErrors} onChange={change} hiddenLabels={["club"]} />
                  )}
                  {step === 3 && (
                    <>
                      <EstimateCard estimate={liveEstimate} />
                      <TimingNote timing={liveEstimate?.timing ?? null} daysAway={liveEstimate?.daysAway ?? null} />
                    </>
                  )}
                </CardContent>

                <CardFooter className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  {step > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="xl"
                      className="w-full sm:w-auto"
                      onClick={() => goTo((step - 1) as Step)}
                    >
                      Back
                    </Button>
                  )}
                  <Button key={step} type="submit" size="xl" className="w-full sm:w-auto">
                    {step < 3 ? (
                      <>
                        Next
                        <ArrowRight data-icon="inline-end" className="size-5" aria-hidden="true" />
                      </>
                    ) : (
                      "Save This Request"
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </form>
          )}
        </section>

        <div className="mx-auto mt-16 max-w-2xl">
          <MyRequests refreshKey={refreshKey} />
        </div>
      </div>
    </SiteShell>
  )
}

mountPage(<VersionB />)
