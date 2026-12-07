import type { ReactNode } from "react"

import { Logo } from "@/components/site/Logo"

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8"
const link = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-primary underline-offset-4 hover:underline"

/** The frame around every app page: skip link, header, main content, footer. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-4xl focus:bg-card focus:px-4 focus:py-2 focus:font-medium focus:ring-[3px] focus:ring-ring/50"
      >
        Skip to Content
      </a>

      <header className="border-b">
        <div className={`${container} flex h-16 items-center gap-4`}>
          <a href="./" className="inline-flex min-h-11 min-w-11 items-center rounded-4xl">
            <Logo />
          </a>
        </div>
      </header>

      <main id="main" className={`${container} flex-1`}>
        {children}
      </main>

      <footer className="mt-16 border-t">
        <div className={`${container} flex flex-col gap-2 py-8 text-sm text-muted-foreground`}>
          <p>
            ClubThread Quotes is an IS117 class project by Jivitesh Duddu and Minh Nguyen. Prices are made up, and
            nothing is printed, charged or sent anywhere.
          </p>
          <p>
            <a href="../" className={link}>
              Project Record
            </a>
            {" · "}
            <a href="https://github.com/JivExperimenters/group-business/issues" className={link}>
              Issues
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
