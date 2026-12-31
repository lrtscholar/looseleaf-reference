// Slides or social images from a running page to PDF and PNG.
//   node tools/slides.mjs <url> <out folder> [--select "[data-slot=slide-sheet]"] [--width 960] [--scale 2] [--no-pdf] [--before "click:..."]
// Lay each slide out 960 px wide (library parts keep their pixel sizes). It writes slide-1.png and so on, plus deck.pdf:
// one picture a page with the real words invisible on top, so it is small, sharp and can be searched. Printing live paper gives 50 MB instead.
import { mkdirSync } from "node:fs"
import { act, launch } from "./browser.mjs"
const argv = process.argv.slice(2), opt = (n, d) => { const i = argv.indexOf(`--${n}`); return i < 0 ? d : argv.splice(i, 2)[1] }
const noPdf = argv.includes("--no-pdf") && argv.splice(argv.indexOf("--no-pdf"), 1)
const sel = opt("select", "[data-slot=slide-sheet]"), width = Number(opt("width", 960)), scale = Number(opt("scale", 2)), before = opt("before", "")
const [url, out] = argv
mkdirSync(out, { recursive: true })
const b = await launch()
const p = await b.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: scale })
p.on("pageerror", (e) => console.log("ERR", e.message.slice(0, 300)))
p.on("console", (m) => /SlideSheet/.test(m.text()) && console.log("TOO TALL", m.text()))
await p.goto(url)
if (before) await act(p, before)
await p.waitForTimeout(2500)
const pages = []
for (const [i, el] of (await p.locator(sel).all()).entries()) {
  await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(900) // charts and marks draw when they come into view
  const box = await el.boundingBox()
  await el.screenshot({ path: `${out}/slide-${i + 1}.png` })
  const jpg = (await el.screenshot({ type: "jpeg", quality: 88 })).toString("base64")
  const words = await el.evaluate((root) => {
    const r0 = root.getBoundingClientRect(), list = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    while (w.nextNode()) { const t = w.currentNode; if (!t.data.trim() || !t.parentElement.checkVisibility()) continue; const r = document.createRange(); r.selectNodeContents(t); const q = r.getBoundingClientRect(); if (q.width > 2) list.push([t.data.trim(), q.x - r0.x, q.y - r0.y, q.width, parseFloat(getComputedStyle(t.parentElement).fontSize)]) }
    return list
  })
  pages.push({ w: box.width, h: box.height, jpg, words })
}
if (pages.length && !noPdf) {
  const q = await b.newPage(), esc = (s) => s.replace(/[&<]/g, (c) => ({ "&": "&amp;", "<": "&lt;" })[c]), { w, h } = pages[0]
  await q.setContent(`<style>@page{size:${w}px ${h}px;margin:0}body{margin:0}section{position:relative;width:${w}px;height:${h}px;overflow:hidden;break-after:page}img{width:100%;height:100%;display:block}span{position:absolute;color:transparent;font-family:sans-serif;line-height:1.2}</style>${pages.map((g) => `<section><img src="data:image/jpeg;base64,${g.jpg}">${g.words.map(([t, x, y, ww, s]) => `<span style="left:${x}px;top:${y}px;width:${ww + 40}px;font-size:${s * 0.8}px">${esc(t)}</span>`).join("")}</section>`).join("")}`)
  await q.pdf({ path: `${out}/deck.pdf`, preferCSSPageSize: true, printBackground: true })
}
await b.close()
console.log(`${pages.length} slides in ${out}`)
