// Screens to files, from the lab or from your own running app:
//   node tools/shot.mjs 390x844 out.jpg http://localhost:5173 [out2.jpg "http://localhost:5173/settings"] ...
//   node tools/shot.mjs 1280x800 out.jpg "#/x/all"          (a lab route; the lab preview must run, see guide/setup.md)
//   --before "click:text=Orders; click:[data-row] >> nth=0; fill:#name=Ada; key:Escape; wait:500"   steps to reach the screen
// Env: FULL=1 whole page, SCALE=2 sharper, WAIT=1800. It also reports errors and sideways scroll.
import { act, launch } from "./browser.mjs"
const BASE = process.env.LAB ?? "http://localhost:5181/"
const argv = process.argv.slice(2), bi = argv.indexOf("--before")
const before = bi < 0 ? "" : argv.splice(bi, 2)[1]
const [size, ...rest] = argv
const [width, height] = size.split("x").map(Number)
const scale = Number(process.env.SCALE ?? 1)
const browser = await launch()
for (let i = 0; i < rest.length; i += 2) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, hasTouch: width < 500, isMobile: width < 500 })
  page.on("pageerror", (e) => console.log("ERR", rest[i + 1], e.message.slice(0, 300)))
  page.on("console", (m) => m.type() === "error" && console.log("CONSOLE", rest[i + 1], m.text().slice(0, 300)))
  await page.goto(/^\w+:\/\//.test(rest[i + 1]) ? rest[i + 1] : BASE + rest[i + 1])
  if (before) { await page.waitForTimeout(800); await act(page, before) }
  if (process.env.FULL) { // walk down once, so that everything that waits to be seen has arrived
    await page.waitForTimeout(900)
    const h = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < h; y += height * 0.6) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(250) }
    await page.waitForTimeout(900); await page.evaluate(() => scrollTo(0, 0))
  }
  await page.waitForTimeout(Number(process.env.WAIT ?? 1800))
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  if (over > 0) console.log("WIDE", rest[i + 1], over)
  await page.screenshot({ path: rest[i], type: "jpeg", quality: 80, fullPage: !!process.env.FULL })
  await page.close()
}
await browser.close()
