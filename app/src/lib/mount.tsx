import { StrictMode, type ReactNode } from "react"
import { createRoot } from "react-dom/client"
import "@/index.css"

/** Every page file ends with mountPage(<ThePage />): it loads the theme and draws the page into #root. */
export function mountPage(page: ReactNode) {
  createRoot(document.getElementById("root")!).render(<StrictMode>{page}</StrictMode>)
}
