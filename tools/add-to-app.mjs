#!/usr/bin/env node
// Copies all of Looseleaf (and the extras) from a clone of this repo into a React 19 + Tailwind v4 app.
// Works with no network and with a private repo.
//   node /path/to/looseleaf-reference/tools/add-to-app.mjs [app folder] [--src src] [--blocks login-01,inbox] [--force]
//   --pictures lunch-box,sneaker  also these of the 1,000 pictures (pencil/GUIDE.md). Run it again any time for more
//   --no-pictures                 without the Blend icons and pictures: felt lines only
import fs from "node:fs"
import path from "node:path"
const repo = path.resolve(import.meta.dirname, "..")
const args = process.argv.slice(2)
const opt = (n) => { const i = args.indexOf(`--${n}`); return i < 0 ? undefined : args.splice(i, 2)[1] }
const force = args.includes("--force") && args.splice(args.indexOf("--force"), 1).length > 0
const src = opt("src"), blocks = opt("blocks")?.split(",") ?? [], pictures = opt("pictures")?.split(",") ?? []
const flag = (n) => args.includes(n) && args.splice(args.indexOf(n), 1).length > 0
flag("--pencil") // older name: it is the start now
const pencil = !flag("--no-pictures")
const app = path.resolve(args[0] ?? ".")
const base = path.join(app, src ?? "src")
if (!fs.existsSync(path.join(app, "package.json"))) { console.error(`No package.json in ${app}. Make the app first, for example:  npm create vite@latest my-app -- --template react-ts`); process.exit(1) }
if (!src && !fs.existsSync(path.join(app, "src"))) fs.mkdirSync(path.join(app, "src")) // the guide and the demos expect src/
let n = 0; const kept = []
const copy = (from, to) => {
  if (fs.statSync(from).isDirectory()) return fs.readdirSync(from).forEach((f) => copy(path.join(from, f), path.join(to, f)))
  if (fs.existsSync(to) && !force) { if (!fs.readFileSync(to).equals(fs.readFileSync(from))) kept.push(path.relative(app, to)); return }
  fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); n++
}
const repaired = path.join(repo, "extras/hooks") // these stand in for the original file of the same name
for (const d of ["components/ui", "lib", "styles"]) copy(path.join(repo, "original/src", d), path.join(base, d))
for (const f of fs.readdirSync(path.join(repo, "original/src/hooks"))) copy(fs.existsSync(path.join(repaired, f)) ? path.join(repaired, f) : path.join(repo, "original/src/hooks", f), path.join(base, "hooks", f))
copy(path.join(repo, "extras/components"), path.join(base, "components/extras"))
copy(path.join(repo, "extras/looseleaf-fixes.css"), path.join(base, "styles/looseleaf-fixes.css"))
copy(path.join(repo, "extras/kevin-sans-extra.css"), path.join(base, "styles/kevin-sans-extra.css"))
copy(path.join(repo, "extras/fonts"), path.join(base, "styles/fonts"))
for (const b of blocks) copy(path.join(repo, "original/src/blocks", b), path.join(base, "blocks", b))
copy(path.join(repo, "LICENSE"), path.join(base, "lib/ink/LICENSE"))
if (pencil) {
  const from = path.join(repo, "pencil"), pub = path.join(app, "public/pencil")
  for (const f of ["picture.tsx", "pencil.css", "drawn.ts", "exercises.ts"]) copy(path.join(from, "components", f), path.join(base, "components/pencil", f))
  copy(path.join(from, "drawn"), path.join(pub, "drawn")); copy(path.join(from, "LICENSES"), path.join(pub, "LICENSES"))
  for (const f of pictures) if (fs.existsSync(path.join(from, "drawn", `${f}.webp`)) && !fs.existsSync(path.join(from, "pictures", `${f}.webp`))) console.log(`"${f}" is one of our own drawings and always comes along.`); else fs.existsSync(path.join(from, "pictures", `${f}.webp`)) ? ["", ".line", ".felt"].forEach((k) => copy(path.join(from, "pictures", `${f}${k}.webp`), path.join(pub, "pictures", `${f}${k}.webp`))) : console.error(`No picture "${f}". Search: node ${path.relative(process.cwd(), path.join(repo, "tools/names.mjs"))} ${f.split("-").at(-1)}`)
}
const { dependencies } = JSON.parse(fs.readFileSync(path.join(repo, "original/package.json"), "utf8"))
const mine = JSON.parse(fs.readFileSync(path.join(app, "package.json"), "utf8"))
const have = { ...mine.dependencies, ...mine.devDependencies }
const need = Object.entries(dependencies).filter(([k]) => !have[k]).map(([k, v]) => `"${k}@${v}"`)
console.log(`Copied ${n} files into ${path.relative(process.cwd(), base) || "."}${pencil ? " and public/pencil" : ""}.`)
if (kept.length) console.log(`Kept your own version of (use --force to replace):\n  ${kept.join("\n  ")}`)
if (need.length) console.log(`\n1. npm install ${need.join(" ")}`)
const dev = ["vite", "@vitejs/plugin-react", "typescript", "@types/react", "@types/react-dom", "@types/node", "tailwindcss", "@tailwindcss/vite"].filter((d) => !have[d])
if (fs.existsSync(path.join(app, "next.config.js")) || have.next) { if (!have.tailwindcss) console.log("   npm install -D tailwindcss @tailwindcss/postcss") }
else if (dev.length) console.log(`   npm install -D ${dev.join(" ")}   (for Vite; plugins: [react(), tailwindcss()] in vite.config.ts)`)
console.log(`\n2. Your global CSS, the whole file:  @import "./styles/looseleaf.css";  @import "./styles/looseleaf-fixes.css";
3. Point the "@/*" alias at ${path.relative(app, base) || "."}/* in tsconfig and the bundler.
4. Wrap the app once:  <InkProvider textures={["linen"]}>${pencil ? "<PictureStyle>" : ""}<TooltipProvider>{app}</TooltipProvider><Toaster />${pencil ? "</PictureStyle>" : ""}</InkProvider>
   from "@/lib/ink/react", ${pencil ? '"@/components/pencil/picture", ' : ""}"@/components/ui/tooltip", "@/components/ui/sonner".
5. Put a <Desk> at the root. On it one <Page> or a few cards (on phones: AppBar, cards, TabBar). Then read AGENTS.md, "Before you say it is done".`)
if (pencil) console.log(`6. Icons start in the Blend look: <Picture name="home" size={28} /> for places and things, <Icon /> inside buttons and for arrows. Guide: pencil/GUIDE.md`)
