import { cn } from "cn"
import { format, startOfToday } from "date-fns"
import { useState, type ComponentProps, type CSSProperties } from "react"
import { CalendarDays, HelpCircle } from "reicon-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { parseIsoDate, toIsoDate } from "@/lib/dates"
import type { FieldName, FormValues } from "@/lib/types"

const LABELS: Record<FieldName, string> = {
  club: "Club Name",
  blank: "Shirt",
  quantity: "Quantity",
  frontColors: "Front Ink Colors",
  backColors: "Back Ink Colors",
  eventDate: "Event Date",
}

const HINTS: Partial<Record<FieldName, string>> = {
  quantity: "12 to 300 shirts.",
}

const HELP: Partial<Record<FieldName, string>> = {
  frontColors: "Amount of different colors on your front design, not the shirt color. A black logo is 1, red and white is 2. Each color adds to the price.",
  backColors: "Amount of different colors on your back design. None leaves the back blank. Each color adds to the price.",
}

const inputClass = "h-11 text-base md:text-base"

/** A (?) beside a label: opens on mouse hover, and on tap or Enter, so it never depends on hover alone. */
function FieldHelp({ label, text }: { label: string; text: string }) {
  const [open, setOpen] = useState(false)
  const mouse = (event: { pointerType: string }) => event.pointerType === "mouse"

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={`About ${label}`}
          onPointerEnter={(event) => mouse(event) && setOpen(true)}
          onPointerLeave={(event) => mouse(event) && setOpen(false)}
          // A mouse already opened it on hover, so its click shouldn't toggle it shut.
          onClick={(event) => mouse(event.nativeEvent as PointerEvent) && event.preventDefault()}
          className="relative inline-flex size-5 items-center justify-center rounded-full text-muted-foreground outline-none after:absolute after:-inset-3 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <HelpCircle className="size-4" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" align="start" className="w-72 text-sm leading-relaxed" onOpenAutoFocus={(event) => event.preventDefault()}>
        {text}
      </PopoverContent>
    </Popover>
  )
}

function EventDatePicker({
  value,
  onChange,
  ...props
}: Pick<ComponentProps<typeof Button>, "id" | "aria-invalid" | "aria-describedby"> & {
  value: string
  onChange: (value: string) => void
}) {
  const [open, setOpen] = useState(false)
  const selected = parseIsoDate(value)
  const today = startOfToday()

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          {...props}
          // The label alone would name the button "Event Date"; adding the value makes a screen reader say the date too.
          aria-labelledby={`${props.id}-label ${props.id}-value`}
          type="button"
          variant="outline"
          className="h-11 w-full justify-start gap-3 px-4 text-base font-normal"
        >
          <CalendarDays className="size-5 text-muted-foreground" aria-hidden="true" />
          {selected ? (
            <span id={`${props.id}-value`} className="flex gap-3">
              <span className="font-semibold">{format(selected, "MMMM d, yyyy")}</span>
              <span className="text-muted-foreground">{format(selected, "EEEE")}</span>
            </span>
          ) : (
            <span id={`${props.id}-value`} className="text-muted-foreground">
              Pick a Date
            </span>
          )}
        </Button>
      </PopoverTrigger>
      {/* No auto focus from the popover, so the calendar's own autoFocus lands on a day, not the month arrow. */}
      <PopoverContent className="w-auto p-0" align="start" side="bottom" collisionPadding={12} onOpenAutoFocus={(event) => event.preventDefault()}>
        <Calendar
          mode="single"
          selected={selected}
          defaultMonth={selected ?? today}
          startMonth={today}
          disabled={{ before: today }}
          // 44px day buttons, the touch-target size in MASTER.md.
          style={{ "--cell-size": "2.75rem" } as CSSProperties}
          autoFocus
          onSelect={(date) => {
            onChange(date ? toIsoDate(date) : "")
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

/**
 * The quote form's fields, only the ones named in `fields`, in that order. Each control's id
 * equals the field name, so document.getElementById("quantity")?.focus() finds it.
 */
export function QuoteFields({
  fields,
  values,
  errors,
  onChange,
  hiddenLabels = [],
  quietErrors = [],
}: {
  fields: FieldName[]
  values: FormValues
  errors: Partial<Record<FieldName, string>>
  onChange: (name: FieldName, value: string) => void
  hiddenLabels?: FieldName[]
  /** Fields whose error another note on the page already shows: the field turns red, the words stay for screen readers. */
  quietErrors?: FieldName[]
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {fields.map((name) => {
        const hint = HINTS[name]
        const error = errors[name]
        const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ")
        // Props every control shares, whatever kind it is.
        const common = {
          id: name,
          name,
          value: values[name],
          "aria-invalid": error ? true : undefined,
          "aria-describedby": describedBy || undefined,
        }
        const sideBySide = name === "frontColors" || name === "backColors"

        return (
          <Field key={name} data-invalid={error ? true : undefined} className={cn(!sideBySide && "sm:col-span-2")}>
            {HELP[name] ? (
              <div className="flex items-center gap-1.5">
                <FieldLabel id={`${name}-label`} htmlFor={name}>
                  {LABELS[name]}
                </FieldLabel>
                <FieldHelp label={LABELS[name]} text={HELP[name]} />
              </div>
            ) : (
              <FieldLabel id={`${name}-label`} htmlFor={name} className={hiddenLabels.includes(name) ? "sr-only" : undefined}>
                {LABELS[name]}
              </FieldLabel>
            )}

            {name === "club" && (
              <Input
                {...common}
                type="text"
                maxLength={60}
                autoComplete="off"
                placeholder={hiddenLabels.includes("club") ? "Club Name" : undefined}
                className={inputClass}
                onChange={(event) => onChange(name, event.target.value)}
              />
            )}
            {name === "quantity" && (
              <Input
                {...common}
                type="number"
                min={12}
                max={300}
                step={1}
                inputMode="numeric"
                className={inputClass}
                onChange={(event) => onChange(name, event.target.value)}
              />
            )}
            {name === "eventDate" && (
              <EventDatePicker
                id={common.id}
                aria-invalid={common["aria-invalid"]}
                aria-describedby={common["aria-describedby"]}
                value={values.eventDate}
                onChange={(value) => onChange(name, value)}
              />
            )}
            {name === "blank" && (
              <NativeSelect
                {...common}
                size="lg"
                className="w-full"
                onChange={(event) => onChange(name, event.target.value)}
              >
                <NativeSelectOption value="">Pick a shirt</NativeSelectOption>
                <NativeSelectOption value="standard">Standard tee</NativeSelectOption>
                <NativeSelectOption value="heavyweight">Heavyweight tee</NativeSelectOption>
                <NativeSelectOption value="longsleeve">Long-sleeve tee</NativeSelectOption>
              </NativeSelect>
            )}
            {(name === "frontColors" || name === "backColors") && (
              <NativeSelect
                {...common}
                size="lg"
                className="w-full"
                onChange={(event) => onChange(name, event.target.value)}
              >
                {name === "backColors" && <NativeSelectOption value="0">None</NativeSelectOption>}
                {["1", "2", "3", "4"].map((count) => (
                  <NativeSelectOption key={count} value={count}>
                    {count}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            )}

            {hint && <FieldDescription id={`${name}-hint`}>{hint}</FieldDescription>}
            {/* role off: the ErrorSummary above the form already announces every message once. */}
            {error && (
              <FieldError id={`${name}-error`} role={undefined} className={quietErrors.includes(name) ? "sr-only" : undefined}>
                {error}
              </FieldError>
            )}
          </Field>
        )
      })}
    </div>
  )
}
