#!/usr/bin/env node
// Puts mockups side by side on one picture, with their names, to show the person before building.
//   node tools/mockups.mjs mockups.jpg 390x844 "A. A page for each day=http://localhost:5173/?mock=a" "B. One long list=http://localhost:5173/?mock=b"
// Plain HTML files work too: "A. ...=file:///path/a.html". Picture files too: "A. ...=a.jpg". A taller screen is cut at the size you give.
import { execFileSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync, existsSync } from "node:fs"
import os from "node:os"
import path from "node:path"
import { launch } from "./browser.mjs"
const [out, size, ...list] = process.argv.slice(2)
if (!out || !/^\d+x\d+$/.test(size ?? "") || !list.length) { console.error('Use: mockups.mjs out.jpg 390x844 "A. Name=address" "B. Name=address" ...'); process.exit(1) }
const [w, h] = size.split("x").map(Number), here = import.meta.dirname, tmp = mkdtempSync(path.join(os.tmpdir(), "mock-"))
const all = list.map((s, i) => { const at = s.search(/=(?=\w+:\/\/|[^=]+\.(jpe?g|png|webp)$)/); if (at < 0) throw new Error(`Write "Name=address", not "${s}"`); return { name: s.slice(0, at), url: s.slice(at + 1), file: path.join(tmp, `${i}.jpg`) } })
const shots = all.filter((m) => /^\w+:\/\//.test(m.url))
if (shots.length) process.stdout.write(execFileSync(process.execPath, [path.join(here, "shot.mjs"), size, ...shots.flatMap((m) => [m.file, m.url])], { env: { ...process.env, SCALE: "2" } }))
const font = readFileSync(path.join(here, "../kit/fonts/KevinSans-Regular.woff2")).toString("base64")
const pic = (m) => { const f = existsSync(m.file) ? m.file : m.url; return `data:image/${f.endsWith("png") ? "png" : f.endsWith("webp") ? "webp" : "jpeg"};base64,${readFileSync(f).toString("base64")}` }
const cols = w > 700 ? 1 : all.length, esc = (s) => s.replace(/[&<]/g, (c) => (c === "&" ? "&amp;" : "&lt;"))
const browser = await launch(), page = await browser.newPage({ viewport: { width: cols * (w + 40) + 40, height: 600 }, deviceScaleFactor: w > 700 ? 1 : 1.5 })
await page.setContent(`<style>@font-face{font-family:K;src:url(data:font/woff2;base64,${font})}body{margin:0;background:#f8f5ee;color:#2b2622;font:26px/1.2 K;display:grid;grid-template-columns:repeat(${cols},${w}px);gap:40px;padding:36px 40px 40px}figure{margin:0}figcaption{min-height:${cols > 1 ? 64 : 0}px;padding-bottom:14px}img{display:block;width:${w}px;max-height:${h}px;object-fit:cover;object-position:top;box-shadow:0 1px 0 #0002,0 6px 14px #4a3a2a2e}</style>${all.map((m) => `<figure><figcaption>${esc(m.name)}</figcaption><img src="${pic(m)}"></figure>`).join("")}`)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: out, type: "jpeg", quality: 88, fullPage: true }); await browser.close(); rmSync(tmp, { recursive: true })
console.log(`${out}: ${all.length} mockups side by side`)
