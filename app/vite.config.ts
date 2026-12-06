import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: resolve(__dirname, "dist"),
    emptyOutDir: true,
    rollupOptions: { input: { index: resolve(__dirname, "index.html"), a: resolve(__dirname, "a.html"), b: resolve(__dirname, "b.html"), shop: resolve(__dirname, "shop.html"), styleguide: resolve(__dirname, "styleguide.html") } },
  },
});
