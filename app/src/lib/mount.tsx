import { StrictMode, type ReactNode } from "react"
import { createRoot } from "react-dom/client"
import "@/index.css"

/** Every page file ends with mountPage(<ThePage />): it loads the theme and draws the page into #root. */
export function mountPage(page: ReactNode) {
  const root = createRoot(document.getElementById("root")!)
  root.render(<StrictMode>{page}</StrictMode>)
  if (import.meta.env.DEV) {
    if (new URLSearchParams(location.search).has("tune")) {
      void import("@/tune/Panel").then(({ default: Panel }) => {
        root.render(<StrictMode>{page}<Panel /></StrictMode>)
      })
    }
  }
}
