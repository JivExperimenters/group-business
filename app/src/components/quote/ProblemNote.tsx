import type { ReactNode } from "react"
import { AlertCircle } from "reicon-react"

import { Alert, AlertDescription } from "@/components/ui/alert"

/** A one-line problem, such as a thrown rules error caught by runRules or a save that failed. */
export function ProblemNote({ children }: { children: ReactNode }) {
  return (
    <Alert variant="destructive" role="alert">
      <AlertCircle className="size-4" aria-hidden="true" />
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  )
}
