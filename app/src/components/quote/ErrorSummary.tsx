import { AlertCircle } from "reicon-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { ValidationError } from "@/lib/types"

/** Every problem with the form in one list. Renders nothing when there are none. */
export function ErrorSummary({ errors }: { errors: ValidationError[] }) {
  if (errors.length === 0) return null
  return (
    <Alert variant="destructive" role="alert">
      <AlertCircle className="size-4" aria-hidden="true" />
      <AlertTitle className="font-semibold">Check These Fields</AlertTitle>
      <AlertDescription>
        <ul className="list-disc space-y-1 pl-5">
          {errors.map((error) => (
            <li key={`${error.field}:${error.message}`}>{error.message}</li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  )
}
