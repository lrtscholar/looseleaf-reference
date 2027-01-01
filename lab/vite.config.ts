import path from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const root = path.resolve(import.meta.dirname, "..")
export default defineConfig({
  root: import.meta.dirname,
  base: "./",
  publicDir: path.join(root, "original/public"),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@\/components\/extras\//, replacement: path.join(root, "extras/components") + "/" }, // where the installer puts them
      { find: /^@\/components\/pencil\//, replacement: path.join(root, "pencil/components") + "/" },
      { find: /^@\/hooks\/use-mark-ink$/, replacement: path.join(root, "extras/hooks/use-mark-ink.tsx") }, // the repaired one
      { find: /^@extras\//, replacement: path.join(root, "extras") + "/" },
      { find: /^@demos\//, replacement: path.join(root, "demos") + "/" },
      { find: /^@\//, replacement: path.join(root, "original/src") + "/" },
    ],
  },
  server: { fs: { allow: [root] } },
  build: { outDir: path.join(root, "dist"), emptyOutDir: true, chunkSizeWarningLimit: 9000 },
})
