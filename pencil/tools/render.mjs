#!/usr/bin/env node
// Draws your definitions in coloured pencil and lets you look at them.
//   node pencil/tools/render.mjs my-drawings.js --out public/pencil --sheet look.png [--only home,search] [--size 256]
// The file exports one or more maps { name: { parts: [...] } } (.js or .ts). Writes <name>.webp, .line (not coloured in yet), .felt (Looseleaf's own
// look), .move and .felt-move when there is a second pose, and a contact sheet:
//   --names src/drawings.ts   also writes the list that addDrawings() takes
// each drawing in pencil, felt and line, large, at 32 and 24 px, on the desk and in the dark, with its second pose.  Run `npm install` in the repo once first.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs"
import path from "node:path"
import { build } from "esbuild"
import { launch } from "../../tools/browser.mjs"
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(`--${n}`); return i < 0 ? d : args.splice(i, 2)[1] }
const out = opt("out"), sheet = opt("sheet"), only = opt("only")?.split(","), names = opt("names"), px = Number(opt("size", 256)), files = args
if (!files.length || !(out || sheet)) { console.error("usage: render.mjs <drawings.js ...> --out <folder> --sheet <picture.png>"); process.exit(2) }
const here = import.meta.dirname, pen = path.join(here, "../components/draw/pen.js")
const { outputFiles } = await build({ stdin: { contents: `export * as pen from ${JSON.stringify(pen)}\n${files.map((f, i) => `import * as m${i} from ${JSON.stringify(path.resolve(f))}`).join("\n")}\nexport const maps=[${files.map((_, i) => `m${i}`)}]`, resolveDir: here }, bundle: true, alias: { "pencil/figure": path.join(here, "../components/draw/figure.js"), "pencil/pen": pen }, write: false, format: "iife", globalName: "P", logLevel: "error" })
const browser = await launch(), page = await browser.newPage({ deviceScaleFactor: 2 })
page.on("pageerror", (e) => console.error(String(e)))
await page.setContent("<body></body>"); await page.addScriptTag({ content: outputFiles[0].text })
const res = await page.evaluate(async ({ px, only }) => {
  const defs = {}; for (const m of P.maps) for (const v of Object.values(m)) if (v && typeof v === "object") for (const [n, d] of Object.entries(v)) if (d?.parts) defs[n] = d
  const good = [], bad = []
  for (const [n, d] of Object.entries(defs)) { if (only && !only.includes(n)) continue
    try { const c = document.createElement("canvas"); c.width = c.height = px; P.pen.drawPencil(c.getContext("2d"), d, px, { seed: n })
      const a = c.getContext("2d").getImageData(0, 0, px, px).data; let edge = 0, x0 = px, x1 = 0, y0 = px, y1 = 0
      for (let y = 0; y < px; y++) for (let x = 0; x < px; x++) if (a[(y * px + x) * 4 + 3] > 60) { if (!x || !y || x === px - 1 || y === px - 1) edge++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) }
      const notes = []
      if (d.move) { const e = document.createElement("canvas"); e.width = e.height = 128; P.pen.drawPencil(e.getContext("2d"), { ...d, parts: d.move }, 128, { seed: n, mode: "felt" }); const b = e.getContext("2d").getImageData(0, 0, 128, 128).data; for (let i = 0; i < 128; i++) if (b[i * 4 + 3] > 60 || b[(127 * 128 + i) * 4 + 3] > 60 || b[i * 512 + 3] > 60 || b[i * 512 + 511] > 60) { notes.push("the second pose runs off the edge"); break } }
      const s = 64 / px, big = Math.max(x1 - x0, y1 - y0) * s, mx = ((x0 + x1) / 2) * s, my = ((y0 + y1) / 2) * s
      const scene = d.tags?.includes("scene"); if (edge && !scene) notes.push("runs off the edge"); if (big < 46) notes.push(`small: fills ${big.toFixed(0)} of 64, aim for 50 to 60`); if (Math.abs(mx - 32) > 4) notes.push(`off centre by ${(mx - 32).toFixed(0)} sideways`)
      if (!d.tags?.length) notes.push("no tags"); if (d.parts.length > 26 && !scene) notes.push(`${d.parts.length} parts: will be mud at 32 px`)
      const more = (def, o) => { const e = document.createElement("canvas"); e.width = e.height = px; P.pen.drawPencil(e.getContext("2d"), def, px, { seed: n, ...o }); return e.toDataURL("image/webp", 0.9) }
      good.push({ n, url: c.toDataURL("image/webp", 0.9), line: more(d, { mode: "line" }), felt: more(d, { mode: "felt" }), move: d.move && more({ ...d, parts: d.move }), feltMove: d.move && more({ ...d, parts: d.move }, { mode: "felt" }), tags: d.tags ?? [], notes })
    } catch (e) { bad.push([n, e.message]) } }
  return { good, bad }
}, { px, only })
for (const { n, notes } of res.good) if (notes.length) console.log(`look  ${n}: ${notes.join("; ")}`)
for (const [n, m] of res.bad) console.log(`ERROR ${n}: ${m}`)
if (out) { mkdirSync(out, { recursive: true }); for (const { n, url, line, move, felt, feltMove } of res.good) for (const [f, u] of [[n, url], [`${n}.line`, line], [`${n}.move`, move], [`${n}.felt`, felt], [`${n}.felt-move`, feltMove]]) if (u) writeFileSync(path.join(out, `${f}.webp`), Buffer.from(u.split(",")[1], "base64")) }
if (names) writeFileSync(names, `// Written by pencil/tools/render.mjs. Drawings of ours: m = has a second pose, t = search words.\nexport const drawn: Record<string, { m?: 1; t: string }> = {\n${res.good.map(({ n, move, tags }) => `  ${JSON.stringify(n)}: { ${move ? "m: 1, " : ""}t: ${JSON.stringify(tags.join(", "))} },`).join("\n")}\n}\n`)
if (sheet) {
  const b64 = (f) => `data:image/webp;base64,${readFileSync(path.join(here, "..", f)).toString("base64")}`, im = (u, s) => `<img src="${u}" width=${s} height=${s}>`
  const fig = (cap, url, felt, line, move, feltMove) => `<figure>${im(url, 112)}${im(felt, 112)}${im(line, 112)}${move ? im(move, 112) + im(feltMove, 112) : ""}<div>${[32, 24].map((s) => [url, felt, line].map((u) => im(u, s)).join("")).join("<br>")}<br><span class=d>${im(url, 32)}${im(line, 32)}</span><span class=n>${im(url, 32)}${im(line, 32)}</span></div><figcaption>${cap}</figcaption></figure>`
  const old = (res.good.some((g) => g.move) ? ["squat", "lunge"] : res.good.some((g) => g.tags.includes("topic")) ? ["research-paper", "savings", "medicine"] : ["home", "camera", "gift"]).map((n) => fig(`<b>${n} (in the set: yours should look at home beside it)</b>`, ...["", ".felt", ".line"].map((k) => b64(`drawn/${n}${k}.webp`)))).join("")
  await page.setViewportSize({ width: 1480, height: 400 })
  await page.setContent(`<style>body{margin:0;background:#f8f5ee;font:13px sans-serif;display:flex;flex-wrap:wrap;gap:10px;padding:10px}figure{margin:0;display:flex;flex-wrap:wrap;align-items:center;gap:4px;outline:1px solid #0001;padding:4px}figure>div{line-height:1}figcaption{width:100%}.d{background:#8fae97;padding:3px;display:inline-block}.n{background:#24272e;padding:3px;display:inline-block}</style>${old}${res.good.map((g) => fig(g.n, g.url, g.felt, g.line, g.move, g.feltMove)).join("")}`)
  await page.screenshot({ path: sheet, fullPage: true })
}
await browser.close(); console.log(`${res.good.length} drawn, ${res.bad.length} failed`); process.exit(res.bad.length ? 1 : 0)
