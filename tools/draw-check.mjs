// Checks and draws your own icons, doodles and stickers with the original's rules and pens.
//   node tools/draw-check.mjs path/to/my-icons.ts out.jpg
//   node tools/draw-check.mjs path/to/my-icons.ts --svg kit/art      also saves each one as a plain .svg file, for pages without React
// Every exported map of definitions is read. Errors stop it from being Looseleaf; warnings are taste.
// The picture shows each one at the sizes people will see, once in plain ink and once with its accent, next to originals.
import { writeFileSync, mkdirSync, mkdtempSync, rmSync, readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { build } from "esbuild"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const SRC = path.join(ROOT, "original/src")
const argv = process.argv.slice(2), si = argv.indexOf("--svg")
const svgDir = si < 0 ? undefined : argv.splice(si, 2)[1]
const [file, out] = argv.filter((a) => !a.startsWith("--"))
if (!file) { console.error("usage: node tools/draw-check.mjs my-icons.ts out.jpg"); process.exit(2) }

const tmp = mkdtempSync(path.join(ROOT, "node_modules/.draw-"))
const entry = `
export * as mine from ${JSON.stringify(path.resolve(file))}
export { validateArt, kindOfDef, checkPath } from "@/lib/ink/art/dsl"
export { drawSkeleton, dieCut } from "@/lib/ink/art-draw"
export { icons } from "@/lib/ink/art/icons"
export { doodles } from "@/lib/ink/art/doodles"
export { stickers } from "@/lib/ink/art/stickers"`
let lib
try {
  await build({
    stdin: { contents: entry, resolveDir: ROOT, loader: "ts" }, bundle: true, format: "esm", platform: "node", outfile: path.join(tmp, "a.mjs"), logLevel: "error",
    // production mode: defineIcons would throw on the first error, and here you want the whole list
    define: { "process.env.NODE_ENV": '"production"', "import.meta.env": '{"DEV":false}' },
    plugins: [{ name: "at", setup: (b) => b.onResolve({ filter: /^@\// }, (a) => b.resolve("./" + a.path.slice(2), { resolveDir: SRC, kind: a.kind })) }],
  })
  lib = await import(pathToFileURL(path.join(tmp, "a.mjs")).href)
} finally { rmSync(tmp, { recursive: true, force: true }) }

const known = { icon: lib.icons, doodle: lib.doodles, sticker: lib.stickers }
const SIZES = { icon: [14, 16, 20, 24, 32, 64], doodle: [48, 64, 96, 128], sticker: [64, 96, 128] }
const defs = []
for (const v of Object.values(lib.mine)) if (v && typeof v === "object") {
  if (v.parts) defs.push(["(default)", v])
  else for (const [id, d] of Object.entries(v)) if (d?.parts) defs.push([id, d])
}
let errors = 0, warnings = 0
// A wide or tall drawing, grid: [120, 64], is a doodle that needs more room. 64 units stay as thick as in any other doodle.
const wide = (d) => Array.isArray(d.grid)
const kindOf = (d) => (wide(d) ? "doodle" : lib.kindOfDef(d))
const longest = (d) => (wide(d) ? Math.max(...d.grid) : d.grid)
const nibOf = (d, size) => (wide(d) ? Math.min(5.2, Math.max(1.7, (size / longest(d)) * 64 * 0.05)) : undefined)
function wideRules(d) {
  const [w, h] = d.grid, list = lib.validateArt(d, { kind: "scene" })
  for (const tier of ["parts", "small"]) (d[tier] ?? []).forEach((p, i) => {
    const path = p[0] === "s" ? p[1] : p[0] === "f" || p[0] === "c" ? p[2] : null
    const b = path && lib.checkPath(path).bbox
    if (b && (b[0] < 3.5 || b[1] < 3.5 || b[2] > w - 3.5 || b[3] > h - 3.5)) list.push({ level: "error", at: `${tier}[${i}]`, msg: `reaches ${b.map((v) => v.toFixed(1)).join(",")}: keep inside 4 to ${w - 4} across and 4 to ${h - 4} down` })
  })
  const most = Math.round(14 * Math.max(1, (w * h) / 4096))
  if (d.parts.length > most) list.push({ level: "warn", msg: `${d.parts.length} strokes and fills; about ${most} is plenty for this size` })
  return list
}
for (const [id, d] of defs) {
  const kind = kindOf(d)
  const list = wide(d) ? wideRules(d) : lib.validateArt(d, { id, kind })
  if (!d.small && !wide(d)) list.push({ level: "error", code: "tier", msg: "no `small` version: redraw it bigger, simpler and heavier for 16 px icons" })
  if (kind === "icon" && !d.tags?.length) list.push({ level: "warn", code: "tags", msg: "no search words in `tags`" })
  if (known[kind]?.[id] && known[kind][id] !== d) list.push({ level: "warn", code: "exists", msg: `the original already has a ${kind} called "${id}"` })
  for (const p of list) {
    p.level === "error" ? errors++ : warnings++
    console.log(`${p.level === "error" ? "ERROR" : "warn "} ${id} ${p.at ?? ""} ${p.msg}`)
  }
}
console.log(`${defs.length} drawings, ${errors} errors, ${warnings} warnings`)

if (svgDir) {
  // the same drawing, as a file that needs nothing: token colors written out, no masks
  const tok = Object.fromEntries([...readFileSync(path.join(ROOT, "kit/tokens.css"), "utf8").matchAll(/(--ll-[a-z0-9-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]))
  const FOLDER = { icon: ["icons", 24], doodle: ["doodles", 96], sticker: ["stickers", 96] }
  for (const [id, d] of defs) {
    const kind = kindOf(d), [folder, unit] = FOLDER[kind]
    const size = wide(d) ? (longest(d) / 64) * unit : unit
    const r = kind === "sticker" ? lib.dieCut(d, size, id, { idPrefix: `${id}-` }) : lib.drawSkeleton(d, size, id, { kind, tone: kind === "icon" ? "ui" : "doodle", nib: nibOf(d, size) })
    let s = r.svg
    for (let i = 0; i < 5; i++) s = s.replace(/var\((--[a-z0-9-]+)(?:,\s*([^()]*))?\)/g, (_, k, f) => tok[k] ?? f ?? "currentColor")
    s = s.replace(/currentColor/g, "#2a2420").replace(/ (mask|filter)="url\(#ll-[^"]*"/g, "").replace(/ data-[a-z-]+="[^"]*"/g, "")
    const dir = path.join(svgDir, folder), f = path.join(dir, `${id}.svg`)
    mkdirSync(dir, { recursive: true })
    writeFileSync(f, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${r.viewBox ?? `0 0 ${r.w} ${r.h}`}" width="${r.w}" height="${r.h}">${s}</svg>\n`)
    console.log("saved", f)
  }
}

if (out && defs.length) {
  const { launch } = await import("./browser.mjs")
  const css = readFileSync(path.join(SRC, "styles/looseleaf.css"), "utf8")
  const vars = [...css.matchAll(/^\s*(--ll-[a-z0-9-]+):\s*([^;]+);/gm)].reverse().filter((m, i, a) => a.findLastIndex((x) => x[1] === m[1]) === i).map((m) => `${m[1]}:${m[2]}`).join(";")
  const svg = (r, w = r.w, h = r.h) => `<svg viewBox="0 0 ${r.w} ${r.h}" width="${w}" height="${h}" style="overflow:visible">${r.svg}</svg>`
  const one = (id, d, kind, size, tone) => kind === "sticker" ? svg(lib.dieCut(d, size, id + tone, { shadow: true })) : svg(lib.drawSkeleton(d, size, id, { kind, tone, nib: nibOf(d, size) }))
  const row = (id, d) => {
    const kind = kindOf(d)
    const cells = (wide(d) ? [140, 260] : SIZES[kind]).map((s) => one(id, d, kind, s, kind === "icon" ? "ui" : "doodle"))
    if (kind === "icon") cells.push(one(id, d, kind, 32, "doodle"), one(id, d, kind, 64, "doodle"))
    return `<div class="r"><b>${id}</b>${cells.join("")}</div>`
  }
  const kinds = [...new Set(defs.map(([, d]) => kindOf(d)))]
  const compare = { icon: ["bell", "camera", "gift"], doodle: ["cup", "umbrella"], sticker: ["coffee-to-go"] }
  const ref = kinds.flatMap((k) => (compare[k] ?? []).filter((i) => known[k][i]).map((i) => row(i, known[k][i])))
  const font = (n) => `@font-face{font-family:L;src:url(data:font/woff2;base64,${readFileSync(path.join(ROOT, n)).toString("base64")})}`
  const html = `<style>${font("kit/fonts/KevinSans-Regular.woff2")}:root{${vars}}body{margin:0;padding:24px;background:#fbf6ea;color:#2b2723;font:14px L}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(440px,1fr));gap:14px 28px}.r{display:flex;align-items:center;gap:14px;border-bottom:1px dashed #b9b0a0;padding-bottom:12px}b{width:104px}h2{font:20px L;;margin:22px 0 10px}</style><h2>New</h2><div class="g">${defs.map(([id, d]) => row(id, d)).join("")}</div><h2>From the original set, to compare weight and looseness</h2><div class="g">${ref.join("")}</div>`
  const browser = await launch()
  const page = await browser.newPage({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 2 })
  await page.setContent(html)
  writeFileSync(out, await page.screenshot({ type: out.endsWith(".png") ? "png" : "jpeg", fullPage: true, ...(out.endsWith(".png") ? {} : { quality: 85 }) }))
  await browser.close()
  console.log("Look at it:", out)
}
process.exit(errors ? 1 : 0)
