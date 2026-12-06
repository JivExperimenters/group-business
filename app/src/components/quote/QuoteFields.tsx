import { cn } from "cn"

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import type { FieldName, FormValues } from "@/lib/types"

const LABELS: Record<FieldName, string> = {
  club: "Club Name",
  blank: "Shirt",
  quantity: "Quantity",
  frontColors: "Front Colors",
  backColors: "Back Colors",
  eventDate: "Event Date",
}

const HINTS: Partial<Record<FieldName, string>> = {
  club: "A made-up name is fine for this demo.",
  quantity: "12 to 300 shirts.",
  eventDate: "The day you need the shirts.",
}

const inputClass = "h-11 text-base md:text-base"

/**
 * The quote form's fields, only the ones named in `fields`, in that order. Each control's id and
 * name equal the field name, so document.getElementById("quantity")?.focus() finds it.
 */
export function QuoteFields({
  fields,
  values,
  errors,
  onChange,
}: {
  fields: FieldName[]
  values: FormValues
  errors: Partial<Record<FieldName, string>>
  onChange: (name: FieldName, value: string) => void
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
            <FieldLabel htmlFor={name}>{LABELS[name]}</FieldLabel>

            {name === "club" && (
              <Input
                {...common}
                type="text"
                maxLength={60}
                autoComplete="off"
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
              <Input
                {...common}
                type="date"
                className={inputClass}
                onChange={(event) => onChange(name, event.target.value)}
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
              <FieldError id={`${name}-error`} role={undefined}>
                {error}
              </FieldError>
            )}
          </Field>
        )
      })}
    </div>
  )
}
