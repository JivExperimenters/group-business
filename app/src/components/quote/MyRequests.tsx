import { useEffect, useRef, useState } from "react"
import { Search, Trash } from "reicon-react"

import { ProblemNote } from "@/components/quote/ProblemNote"
import { RequestItem } from "@/components/quote/RequestItem"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { clearRequests, deleteRequest, readRequests } from "@/lib/storage"
import type { SavedRequest } from "@/lib/types"

const emptyCard = "rounded-2xl border border-dashed bg-card/60 p-6 text-center text-muted-foreground"

/**
 * The requests saved in this browser, newest first, with a Find by Reference box.
 * Change refreshKey (for example add 1 after each save) to read the list again.
 */
export function MyRequests({ refreshKey = 0 }: { refreshKey?: number }) {
  const [requests, setRequests] = useState<SavedRequest[]>([])
  const [problem, setProblem] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  // Goes up after Clear Demo Data, so the list is read again.
  const [clearCount, setClearCount] = useState(0)
  const emptyRef = useRef<HTMLParagraphElement>(null)
  const focusEmptyAfterClear = useRef(false)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    try {
      setRequests(readRequests())
      setProblem(null)
    } catch (error) {
      setRequests([])
      setProblem(error instanceof Error ? error.message : String(error))
    }
  }, [refreshKey, clearCount])

  // Focus the empty message once after a clear.
  useEffect(() => {
    if (focusEmptyAfterClear.current) {
      focusEmptyAfterClear.current = false
      emptyRef.current?.focus()
    }
  }, [requests, problem])

  function remove(reference: string) {
    try {
      deleteRequest(reference)
      setRequests((current) => current.filter((request) => request.reference !== reference))
    } catch {
      // Storage is blocked: reading again shows the problem note.
      setClearCount((count) => count + 1)
    }
    // The X that had focus is gone, so focus lands on the heading instead of the page top.
    headingRef.current?.focus()
  }

  function clearDemoData() {
    try {
      clearRequests()
    } catch {
      // Storage is blocked: reading again shows the same problem, which is the honest result.
    }
    focusEmptyAfterClear.current = true
    setClearCount((count) => count + 1)
  }

  const search = query.trim().toLowerCase()
  const shown = requests.filter((request) => request.reference.toLowerCase().includes(search))

  return (
    <section id="my-requests" aria-labelledby="my-requests-title" className="flex flex-col gap-6">
      <h2 ref={headingRef} tabIndex={-1} id="my-requests-title" className="text-3xl font-extrabold tracking-tight outline-none">
        My Requests
      </h2>

      {problem ? (
        <div className="flex flex-col items-start gap-4">
          <ProblemNote>{problem}</ProblemNote>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" size="xl">
                <Trash data-icon="inline-start" className="size-5" aria-hidden="true" />
                Clear Saved Requests
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Clear Saved Requests?</AlertDialogTitle>
                <AlertDialogDescription>Delete every request saved in this browser?</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel size="xl">Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive" size="xl" onClick={clearDemoData}>
                  Delete Requests
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      ) : (
        <>
          <Field className="max-w-sm">
            <FieldLabel htmlFor="find-reference">Find by Reference</FieldLabel>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="find-reference"
                type="search"
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-11 pl-10 text-base md:text-base"
              />
            </div>
          </Field>

          {shown.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {shown.map((request) => (
                <RequestItem key={request.reference} request={request} onDelete={() => remove(request.reference)} />
              ))}
            </ul>
          ) : (
            <p ref={emptyRef} tabIndex={-1} className={emptyCard}>
              {requests.length === 0 ? "No saved requests in this browser yet." : "No request with that reference."}
            </p>
          )}
        </>
      )}
    </section>
  )
}
