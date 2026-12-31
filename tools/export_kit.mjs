// Saves the art, frames, textures and tokens as plain files. Needs the lab preview running.
//   npm run lab:build && npx vite preview --config lab/vite.config.ts --port 5181 &   then: node tools/export_kit.mjs
import { chromium } from "playwright-core"
import fs from "node:fs"
const BASE = process.env.LAB ?? "http://localhost:5181/"
const b = await chromium.launch({ executablePath: process.env.CHROME ?? "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome" })
const out = async (route, sel, dir, one) => {
  const p = await b.newPage({ viewport: { width: 1300, height: 900 } })
  await p.goto(BASE + route); await p.waitForSelector(sel); await p.waitForTimeout(1200)
  const got = await p.evaluate(({ sel, one }) => {
    const root = getComputedStyle(document.documentElement)
    const tok = (s) => { for (let i = 0; i < 6 && s.includes("var("); i++) s = s.replace(/var\((--[a-z0-9-]+)(?:,\s*([^()]*))?\)/gi, (_, n, d) => root.getPropertyValue(n).trim() || d || "currentColor"); return s }
    return [...document.querySelectorAll(sel)].filter((el) => !one || el.querySelector("svg")).map((el) => {
      const svg = (one ? el.querySelector("svg") : el).cloneNode(true)
      const name = el.dataset.frame ?? el.dataset.icon ?? el.dataset.doodle ?? el.dataset.sticker ?? el.dataset.pose
      const keep = el.dataset.layers?.split(" ") ?? ["rest"]
      svg.querySelectorAll("[data-layer]").forEach((g) => { if (!keep.includes(g.dataset.layer)) g.remove() })
      const vb = svg.getAttribute("viewBox").split(/[ ,]+/).map(Number)
      svg.querySelectorAll("*").forEach((n) => { if ((n.getAttribute("mask") ?? "").includes("#ll-")) n.removeAttribute("mask"); if ((n.getAttribute("filter") ?? "").includes("#ll-")) n.removeAttribute("filter"); n.removeAttribute("data-hide-on") })
      let s = tok(svg.innerHTML).replace(/ data-[a-z-]+="[^"]*"/g, "").replace(/ll-r/g, `${name}-`)
      if (el.dataset.icon) s = s.replace(/currentColor/g, "#2a2420")
      return [name, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(" ")}" width="${vb[2]}" height="${vb[3]}">${s}</svg>\n`]
    }).filter(([n]) => n)
  }, { sel, one })
  fs.mkdirSync(dir, { recursive: true })
  for (const [n, s] of got) fs.writeFileSync(`${dir}/${n}.svg`, s)
  console.log(dir, got.length)
  return p
}
await Promise.all([
  out("?art=icons#/s/art", "svg[data-icon]", "kit/art/icons"),
  out("?art=doodles#/s/art", "svg[data-doodle]", "kit/art/doodles"),
  out("?art=stickers#/s/art", "svg[data-sticker]", "kit/art/stickers"),
  out("?art=poses#/s/art", "svg[data-pose]", "kit/art/stubby"),
])
const p = await out("#/s/frames", "[data-frame]", "kit/frames", true)
const tokens = await p.evaluate(() => {
  const names = new Set()
  const walk = (rules) => { for (const r of rules) { if (r.selectorText?.split(",").some((s) => [":root", ":host"].includes(s.trim()))) for (const n of r.style) if (n.startsWith("--ll-") && !n.startsWith("--ll-tex")) names.add(n); if (r.cssRules) walk(r.cssRules) } }
  for (const s of document.styleSheets) walk(s.cssRules)
  const c = getComputedStyle(document.documentElement)
  return [...names].sort().map((n) => { const v = c.getPropertyValue(n).trim(); return [n, n.startsWith("--ll-dur") ? v.replace("* 1)", "* var(--ll-motion))") : v] })
})
fs.mkdirSync("tokens", { recursive: true })
fs.writeFileSync("tokens/tokens.css", `/* Looseleaf tokens, resolved. No Tailwind needed. Written by tools/export_kit.mjs. */\n:root {\n${tokens.map(([n, v]) => `  ${n}: ${v};`).join("\n")}\n}\n`)
fs.writeFileSync("tokens/tokens.json", JSON.stringify(Object.fromEntries(tokens.map(([n, v]) => [n.slice(5), v])), null, 1) + "\n")
console.log("tokens", tokens.length)
const tiles = fs.readFileSync("original/src/lib/ink/textures-paper.generated.ts", "utf8")
fs.mkdirSync("kit/textures", { recursive: true })
for (const m of tiles.matchAll(/PAPER_([A-Z]+): PaperTile = \{\s*uri: 'data:image\/(\w+);base64,([^']+)'/g)) fs.writeFileSync(`kit/textures/${m[1].toLowerCase()}.${m[2]}`, Buffer.from(m[3], "base64"))
await b.close()
await import("./kit_tidy.mjs")
