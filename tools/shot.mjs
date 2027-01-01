// Screens to files, from the lab or from your own running app:
//   node tools/shot.mjs 390x844 out.jpg http://localhost:5173 [out2.jpg "http://localhost:5173/settings"] ...
//   node tools/shot.mjs 1280x800 out.jpg "#/x/all"          (a lab route; the lab preview must run, see guide/setup.md)
//   --before "click:text=Orders; click:[data-row] >> nth=0; fill:#name=Ada; key:Escape; wait:500"   steps to reach the screen
// It waits until nothing is being drawn any more. Env: FULL=1 whole page, SCALE=2 sharper, WAIT=1800 (at least). It also reports errors and sideways scroll.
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
  // still being drawn or still falling? wait for it, up to four seconds more (a cold dev server is slow)
  await page.evaluate(async () => { const end = performance.now() + 4000; while (performance.now() < end && (document.fonts.status !== "loaded" || document.getAnimations().some((a) => a.playState === "running" && a.effect?.getTiming().iterations !== Infinity))) await new Promise((r) => setTimeout(r, 100)) })
  const over = await page.evaluate(() => [document.documentElement, document.body].some((e) => /clip|hidden/.test(getComputedStyle(e).overflowX)) ? 0 : document.documentElement.scrollWidth - document.documentElement.clientWidth) // bleeding tape that is clipped does not scroll
  if (over > 0) console.log("WIDE", rest[i + 1], over)
  // on a picture of the whole page a bar fixed to the bottom would float in the middle: let it lie at the end instead
  if (process.env.FULL) await page.evaluate(() => { for (const el of document.querySelectorAll("body *")) if (getComputedStyle(el).position === "fixed" && el.getBoundingClientRect().top > innerHeight / 2) { document.body.style.position = "relative"; document.body.append(el); el.style.position = "absolute"; document.documentElement.style.overflowX = "clip" } })
  // on a page that clips, nothing scrolls but things can still be cut off: words, buttons and fields that reach past the edge
  const cut = await page.evaluate(() => [...document.querySelectorAll("h1,h2,h3,p,button,input,select,textarea,a,li,td,label")].filter((e) => { const b = e.getBoundingClientRect(); if (!b.width || b.right <= innerWidth + 2 || !e.checkVisibility()) return false; for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowX) || /fixed|absolute/.test(getComputedStyle(p).position)) return false; return true }).slice(0, 3).map((e) => `${e.tagName.toLowerCase()} "${(e.textContent || e.name || "").trim().slice(0, 40)}"`))
  if (cut.length) console.log("CUT OFF at the right edge:", rest[i + 1], cut.join(", "))
  // taking a tall picture resizes the page, and marks that measure themselves would start to draw again: let everything arrive at once
  if (process.env.FULL) { await page.addStyleTag({ content: "*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important}" }); await page.waitForTimeout(200) }
  await page.screenshot({ path: rest[i], type: "jpeg", quality: 80, ...(process.env.FULL ? { fullPage: true, clip: { x: 0, y: 0, width: width + Math.max(over, 0), height: await page.evaluate(() => document.documentElement.scrollHeight) } } : {}) })
  await page.close()
}
await browser.close()
