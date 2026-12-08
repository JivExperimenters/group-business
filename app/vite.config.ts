import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const page = (name: string) => resolve(import.meta.dirname, `${name}.html`)

// The app is published inside the docs site at /group-business/app/, one HTML file per page.
// Source: https://vite.dev/guide/build#multi-page-app
export default defineConfig({
  base: "/group-business/app/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": resolve(import.meta.dirname, "src") },
  },
  input: {
    index: page("index"),
    a: page("a"),
    b: page("b"),
    editor: page("editor"),
    shop: page("shop"),
    styleguide: page("styleguide"),
  },
})
