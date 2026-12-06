import { ArrowRight, Palette, Receipt } from "reicon-react"

import { SiteShell } from "@/components/site/SiteShell"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { mountPage } from "@/lib/mount"

// Both versions share one shape and weight, so the test does not favor either.
const VERSIONS = [
  {
    label: "Version A",
    title: "Estimate Beside the Form",
    line: "The estimate updates beside the form as you type.",
    cta: "Try Version A",
    href: "a.html",
  },
  {
    label: "Version B",
    title: "Date First, Three Steps",
    line: "Check your event date first, then add the shirts.",
    cta: "Try Version B",
    href: "b.html",
  },
]

const quietLink = "inline-flex min-h-11 items-center gap-2 rounded-4xl text-primary underline-offset-4 hover:underline"

function Home() {
  return (
    <SiteShell>
      <div className="flex flex-col gap-10 pt-8 sm:pt-12">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">ClubThread Quotes Demo</h1>
          <p className="max-w-xl text-lg text-pretty text-muted-foreground">
            Two ways to price club shirts with a made-up demo estimate. Try the same task in both and tell us which
            felt easier.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {VERSIONS.map((version) => (
            <a
              key={version.href}
              href={version.href}
              className="group rounded-2xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <Card className="h-full transition-shadow duration-200 group-hover:shadow-md">
                <CardContent className="flex h-full flex-col items-start gap-4">
                  <p className="text-sm text-muted-foreground">{version.label}</p>
                  <h2 className="text-xl font-bold tracking-tight">{version.title}</h2>
                  <p className="text-base">{version.line}</p>
                  {/* Looks like a button; the whole card is the link, so a real button here would nest links. */}
                  <span className={`${buttonVariants({ variant: "outline", size: "xl" })} mt-auto`}>
                    {version.cta}
                    <ArrowRight data-icon="inline-end" className="size-5" aria-hidden="true" />
                  </span>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <a href="shop.html" className={quietLink}>
            <Receipt className="size-5" aria-hidden="true" />
            Shop Requests
          </a>
          <a href="styleguide.html" className={quietLink}>
            <Palette className="size-5" aria-hidden="true" />
            Style Guide
          </a>
        </div>
      </div>
    </SiteShell>
  )
}

mountPage(<Home />)
