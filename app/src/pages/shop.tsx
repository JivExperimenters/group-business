// Shop Requests: what Elena, the print shop estimator, sees.
// Lists every request saved in this browser by A and B, newest first, with a confirmed Clear Demo Data.
import { useEffect, useRef, useState } from "react"
import { Trash } from "reicon-react"

import { ProblemNote } from "@/components/quote/ProblemNote"
import { RequestItem } from "@/components/quote/RequestItem"
import { SiteShell } from "@/components/site/SiteShell"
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
import { mountPage } from "@/lib/mount"
import { clearRequests, readRequests } from "@/lib/storage"
import type { SavedRequest } from "@/lib/types"

const emptyCard = "rounded-2xl border border-dashed bg-card/60 p-6 text-center text-muted-foreground"

function ShopRequests() {
  const [requests, setRequests] = useState<SavedRequest[]>([])
  const [problem, setProblem] = useState<string | null>(null)
  // Goes up after Clear Demo Data: the list is read again and focus moves to the empty message.
  const [clearCount, setClearCount] = useState(0)
  const emptyRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    try {
      setRequests(readRequests())
      setProblem(null)
    } catch (error) {
      setRequests([])
      setProblem(error instanceof Error ? error.message : String(error))
    }
  }, [clearCount])

  // The Clear button is gone after a clear, so focus the "No requests yet." message.
  useEffect(() => {
    if (clearCount > 0) emptyRef.current?.focus()
  }, [clearCount, requests, problem])

  function clearDemoData() {
    try {
      clearRequests()
    } catch (error) {
      setProblem(error instanceof Error ? error.message : String(error))
      return
    }
    setClearCount((count) => count + 1)
  }

  const canClear = requests.length > 0 || problem !== null

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-3xl pt-8 sm:pt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <h1 tabIndex={-1} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Shop Requests
            </h1>
            <p className="text-sm text-muted-foreground">
              Every request saved in this browser by Version A or B, newest first.
            </p>
          </div>
          {canClear && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" size="xl">
                  <Trash data-icon="inline-start" className="size-5" aria-hidden="true" />
                  Clear Demo Data
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Clear Demo Data?</AlertDialogTitle>
                  <AlertDialogDescription>Delete the demo requests saved in this browser?</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel size="xl">Cancel</AlertDialogCancel>
                  <AlertDialogAction variant="destructive" size="xl" onClick={clearDemoData}>
                    Delete Demo Data
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>

        <div className="mt-8">
          {problem ? (
            <ProblemNote>{problem}</ProblemNote>
          ) : requests.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {requests.map((request) => (
                <RequestItem key={request.reference} request={request} />
              ))}
            </ul>
          ) : (
            <p ref={emptyRef} tabIndex={-1} className={emptyCard}>
              No requests yet.
            </p>
          )}
        </div>
      </div>
    </SiteShell>
  )
}

mountPage(<ShopRequests />)
