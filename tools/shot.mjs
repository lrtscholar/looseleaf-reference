// One or more lab routes to files:  node tools/shot.mjs WIDTHxHEIGHT out.jpg "#/x/all" [out2.jpg "#/d/phone"] ...
import { chromium } from "playwright-core"
const BASE = process.env.LAB ?? "http://localhost:5181/"
const [size, ...rest] = process.argv.slice(2)
const [width, height] = size.split("x").map(Number)
const scale = Number(process.env.SCALE ?? 1)
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome" })
for (let i = 0; i < rest.length; i += 2) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, hasTouch: width < 500, isMobile: width < 500 })
  page.on("pageerror", (e) => console.log("ERR", rest[i + 1], e.message.slice(0, 300)))
  page.on("console", (m) => m.type() === "error" && console.log("CONSOLE", rest[i + 1], m.text().slice(0, 300)))
  await page.goto(BASE + rest[i + 1])
  await page.waitForTimeout(1800)
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  if (over > 0) console.log("WIDE", rest[i + 1], over)
  await page.screenshot({ path: rest[i], type: "jpeg", quality: 80, fullPage: !!process.env.FULL })
  await page.close()
}
await browser.close()
