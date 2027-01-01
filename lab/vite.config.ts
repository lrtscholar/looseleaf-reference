import fs from "node:fs"
import path from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const root = path.resolve(import.meta.dirname, "..")
// The lab serves pencil/ at /pencil/, as an app does from public/pencil, without copying 45 MB into every build
const serve = (s: { middlewares: { use: (at: string, f: (q: { url?: string }, r: { setHeader: (k: string, v: string) => void; end: (b: Buffer) => void }, next: () => void) => void) => void } }) => { s.middlewares.use("/pencil", (q, r, next) => {
  const f = path.join(root, "pencil", path.normalize("/" + (q.url ?? "").split("?")[0]))
  if (!/\/(drawn|pictures)\/[\w.-]+\.webp$/.test(f) || !fs.existsSync(f)) return next()
  r.setHeader("Content-Type", "image/webp"); r.end(fs.readFileSync(f))
}) }
export default defineConfig({
  root: import.meta.dirname,
  base: "./",
  publicDir: path.join(root, "original/public"),
  plugins: [react(), tailwindcss(), { name: "pencil", configureServer: serve, configurePreviewServer: serve }],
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
