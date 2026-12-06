// Version A: Estimate Beside the Form. Task T5, issue #25.
// The estimate beside the form updates as the visitor types; one Save button at the end.
// b.tsx is a working example of each step.
import { useState } from "react"

import { EstimateCard } from "@/components/quote/EstimateCard"
import { ErrorSummary } from "@/components/quote/ErrorSummary"
import { Hero } from "@/components/quote/Hero"
import { MyRequests } from "@/components/quote/MyRequests"
import { QuoteFields } from "@/components/quote/QuoteFields"
import { TimingNote } from "@/components/quote/TimingNote"
import { Button } from "@/components/ui/button"
import { SiteShell } from "@/components/site/SiteShell"
import { EMPTY_VALUES, FIELD_ORDER } from "@/lib/form"
import { mountPage } from "@/lib/mount"
import type { FieldName } from "@/lib/types"

function VersionA() {
  const [values, setValues] = useState(EMPTY_VALUES)

  function change(name: FieldName, value: string) {
    // TODO (T5, step 6): typing in a field clears that field's error. Keep the errors in
    //   useState<Partial<Record<FieldName, string>>>({}) and delete errors[name] here.
    // TODO (T5, step 2): also recompute the estimate here (or in a useMemo on `values`):
    //   runRules(() => estimate(toInput(values), new Date())) from "@/lib/rules" and "@/lib/form".
    //   Show the result in <EstimateCard estimate={...} /> below. Show a problem (quote.js not
    //   built, or any thrown message) in a <ProblemNote> above the form.
    setValues((current) => ({ ...current, [name]: value }))
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault() // stops the browser reloading the page with the form values in the address bar
    // TODO (T5, step 4): save, as save() does in b.tsx, with version "A":
    //   1. validate(toInput(values), new Date()). When there are errors: store them (shown by
    //      QuoteFields and ErrorSummary), focus the first wrong field with
    //      document.getElementById(field)?.focus(), and stop. Every other value stays (S5).
    //   2. saveRequest({ version: "A", ...input, timing, lines, totalCents, perShirtCents }) from
    //      "@/lib/storage" inside try/catch. A throw shows a ProblemNote and stops.
    //   3. Swap the form for <Receipt record={record} />, focus its heading, then add 1 to the
    //      refreshKey passed to <MyRequests /> so the new request appears in the list.
    // TODO (T5, step 5): the Start Another Estimate button resets `values` to EMPTY_VALUES and
    //   brings the form back, as startAnother() does in b.tsx.
  }

  return (
    <SiteShell>
      <div className="pt-8 sm:pt-12">
        <Hero />

        <section id="estimate-form" className="mt-16">
          <h2 className="sr-only">Your Estimate</h2>
          {/* TODO (T5, step 1): lay this wrapper out as a grid, with the form and the estimate side by side
              from lg: "grid gap-8 lg:grid-cols-[1fr_minmax(0,420px)] lg:items-start". Give the
              EstimateCard className="lg:sticky lg:top-6". Stacked on phones. */}
          <div className="flex flex-col gap-8">
            <form noValidate onSubmit={submit} className="flex flex-col gap-6">
              <ErrorSummary errors={[]} />
              <QuoteFields fields={FIELD_ORDER} values={values} errors={{}} onChange={change} />
              {/* TODO (T5, step 3): date check. Pass the estimate's timing and daysAway; when only the date
                  is set (no estimate yet), use daysUntil() and timingFor() from "@/lib/quote". */}
              <TimingNote timing={null} daysAway={null} />
              <Button type="submit" size="xl" className="self-start">
                Save This Request
              </Button>
            </form>
            <EstimateCard estimate={null} />
          </div>
        </section>

        <div className="mt-16">
          <MyRequests refreshKey={0} />
        </div>
      </div>
    </SiteShell>
  )
}

mountPage(<VersionA />)
