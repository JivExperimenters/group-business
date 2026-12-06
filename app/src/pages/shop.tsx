// Shop Requests: what Elena, the print shop estimator, sees. Task T7, issue #27.
// Lists every request saved in this browser by A and B. Nothing is sent anywhere.
import { Trash } from "reicon-react"

import { SiteShell } from "@/components/site/SiteShell"
import { Button } from "@/components/ui/button"
import { mountPage } from "@/lib/mount"

function ShopRequests() {
  return (
    <SiteShell>
      <div className="flex flex-col items-start gap-8 pt-8 sm:pt-12">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Shop Requests</h1>

        {/* TODO (T7, step 1): replace this placeholder with the list. Call readRequests() from
            "@/lib/storage" (already newest first) inside try/catch, keep the result in useState, and
            render each request with <RequestItem request={request} /> inside a <ul>. RequestItem already
            shows the reference, club, quantity, date, Rush badge, total and A/B tag.
            TODO (T7, step 2): an empty list shows "No requests yet." (S4). When readRequests() throws,
            show the error message in a <ProblemNote> instead of the list. */}
        <div className="w-full rounded-2xl border border-dashed bg-card/60 p-6 text-center text-muted-foreground">
          The request list goes here.
        </div>

        {/* TODO (T7, step 3): wire this button. Wrap it in shadcn AlertDialog to confirm first (copy
            the pattern in MyRequests.tsx), then clearRequests() from "@/lib/storage" and read the list again.
            TODO (T7, step 4): check S4 in plan.md. Save one request from A at 30 days and one from B at 10 days;
            only the 10-day one shows Rush; both survive a reload; clearing empties the list. */}
        <Button variant="outline" size="xl">
          <Trash data-icon="inline-start" className="size-5" aria-hidden="true" />
          Clear Demo Data
        </Button>
      </div>
    </SiteShell>
  )
}

mountPage(<ShopRequests />)
