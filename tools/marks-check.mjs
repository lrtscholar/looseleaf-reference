// Do pen marks sit on their words after a sheet has landed? Needs the lab preview. node tools/marks-check.mjs
import { launch } from "./browser.mjs"
const browser = await launch(), page = await browser.newPage({ viewport: { width: 800, height: 1000 } })
await page.goto((process.env.LAB ?? "http://localhost:5181/") + "#/s/landing")
await page.waitForTimeout(2600)
const off = await page.evaluate(() => [...document.querySelectorAll("svg[data-ink][data-line]")].map((svg) => {
  const host = svg.parentElement, s = svg.getBoundingClientRect(), cx = s.left + s.width / 2, cy = s.top + s.height / 2
  return Math.min(...[...host.getClientRects()].filter((r) => r.width > 2).map((r) => Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy)))
}))
await browser.close()
const worst = Math.max(...off)
console.log(`${off.length} lines marked, worst is ${worst.toFixed(1)} px from its words`)
process.exitCode = off.length && worst < 3 ? 0 : 1
