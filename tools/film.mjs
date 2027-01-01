// A film strip of a movement, so you can look at an animation instead of guessing. Works on your own running app.
//   node tools/film.mjs <url or #/lab-route> out.jpg [--before "click:text=Orders; wait:500"] [--clip "<selector>"]
//        [--click|--hover|--press "<selector>"] [--drag "<selector>" --by 140,0] [--at 0,60,120,200,300] [--size 900x700] [--pad 24] [--cols 6] [--scale 1.5] [--width 1600]
// Time is slowed ten times and stopped for each picture. CSS, setTimeout, setInterval, requestAnimationFrame and the clock
// all slow down together, so confetti and a "Saving" of 900 ms show at their true moment. --at is in milliseconds as a person sees them.
// One film takes 10 to 40 seconds (time is slowed), so run several in the background or one at a time.
// A drag takes 300 ms and is let go after that, so give a few times below 300 and a few above.
// Without an action the film starts at page load. --before gets you to the screen first, at normal speed.
import { act, launch } from "./browser.mjs"
import { writeFileSync } from "node:fs"
const [url, out, ...rest] = process.argv.slice(2)
const o = {}
for (let i = 0; i < rest.length; i += 2) o[rest[i].slice(2)] = rest[i + 1]
const at = (o.at ?? "0,60,120,200,300").split(",").map(Number)
const [width, height] = (o.size ?? "900x700").split("x").map(Number)
const RATE = 0.1, pad = Number(o.pad ?? 24)
const browser = await launch()
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: Number(o.scale ?? 1.5) })
page.on("pageerror", (e) => console.log("ERR", e.message.slice(0, 300)))
const cdp = await page.context().newCDPSession(page)
await cdp.send("Animation.enable")
// one clock for all scripts, whose speed can be changed
await page.addInitScript(() => {
  const real = performance.now.bind(performance), rST = setTimeout.bind(window), rRAF = requestAnimationFrame.bind(window), epoch = Date.now()
  let rate = 1, r0 = real(), v0 = r0
  const now = () => v0 + (real() - r0) * rate
  const jobs = new Map(); let id = 1e6
  const run = () => { const t = now(); for (const [k, j] of [...jobs].sort((a, b) => a[1].due - b[1].due)) if (j.due <= t && jobs.has(k)) { if (j.every) j.due = t + j.every; else jobs.delete(k); typeof j.fn === "function" ? j.fn(...j.args) : (0, eval)(j.fn) } rST(run, 4) }
  run()
  window.setTimeout = (fn, ms = 0, ...args) => (jobs.set(++id, { fn, args, due: now() + ms }), id)
  window.setInterval = (fn, ms = 0, ...args) => (jobs.set(++id, { fn, args, due: now() + ms, every: Math.max(4, ms) }), id)
  window.clearTimeout = window.clearInterval = (k) => void jobs.delete(k)
  window.requestAnimationFrame = (fn) => rRAF(() => fn(now()))
  performance.now = now
  const start = r0
  Date.now = () => Math.round(epoch + now() - start)
  window.__film = (r) => { v0 = now(); r0 = real(); rate = r }
})
const speed = async (r) => { await cdp.send("Animation.setPlaybackRate", { playbackRate: r }); await page.evaluate((r) => window.__film(r), r) }
const action = o.click ?? o.hover ?? o.press ?? o.drag
const target = url.startsWith("#") || url.startsWith("?") ? (process.env.LAB ?? "http://localhost:5181/") + url : url
if (!action) await cdp.send("Animation.setPlaybackRate", { playbackRate: RATE })
await page.goto(target)
if (o.before) { await page.waitForTimeout(800); await act(page, o.before) }
const clip = page.locator(o.clip ?? "body").first()
await (action ? page.locator(action).first() : clip).waitFor({ state: "attached" })
if (action) {
  await page.waitForTimeout(1800)
  const t = page.locator(action).first()
  await t.scrollIntoViewIfNeeded()
  await page.waitForTimeout(100)
  const b = await t.boundingBox()
  if (!b) throw new Error(`${action} is not visible`)
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
  if (!o.hover) { await page.waitForTimeout(300); await page.mouse.down() }
  await speed(RATE)
  if (o.click) await page.mouse.up()
} else await page.evaluate((r) => window.__film(r), RATE)
// a strip of the wrong place is worse than none: bring what is filmed into the window, and say so if it does not fit
if (o.clip) {
  const b = await clip.boundingBox().catch(() => null)
  if (b && (b.y < 0 || b.y + b.height > height)) console.log(`NOTE ${o.clip} is ${Math.round(b.height)} px high and reaches outside the ${height} px window: only the visible part is filmed. Use --size ${width}x${Math.ceil(b.height + 2 * pad + 40)}, or clip a smaller part.`)
}
let shown = 0, left = 0, since = Date.now()
const shots = [], from = o.drag && await page.locator(o.drag).first().boundingBox(), by = (o.by ?? "0,0").split(",").map(Number)
let held = !!o.drag
const pull = async (part) => { for (let i = 1; i <= 4; i++) await page.mouse.move(from.x + from.width / 2 + by[0] * (part - (4 - i) * 0.02), from.y + from.height / 2 + by[1] * (part - (4 - i) * 0.02)) }
for (const ms of at) {
  if (held) { await pull(Math.min(1, ms / 300)); if (ms > 300) { await page.mouse.up(); held = false } }
  await page.waitForTimeout(Math.max(0, (ms - left) / RATE - (Date.now() - since)))
  await speed(0)
  shown = left + (Date.now() - since) * RATE
  // without --clip the whole window is filmed
  const b = o.clip ? await clip.boundingBox().catch(() => null) : { x: 0, y: 0, width, height }
  if (b && b.height) {
    const x = Math.max(0, b.x - pad), y = Math.max(0, b.y - pad)
    shots.push([Math.round(shown), (await page.screenshot({ clip: { x, y, width: Math.min(width - x, b.width + 2 * pad), height: Math.min(height - y, b.height + 2 * pad) } })).toString("base64")])
  }
  left = shown; await speed(RATE); since = Date.now()
}
const cols = Number(o.cols ?? Math.min(shots.length, 6)), W = Number(o.width ?? 1600)
const sheet = await browser.newPage({ viewport: { width: W, height: 80 } })
await sheet.setContent(`<style>body{margin:0;padding:10px;background:#fff;font:14px monospace;width:${W - 20}px}div{display:grid;grid-template-columns:repeat(${cols},1fr);gap:8px;align-items:start}figure{margin:0}img{width:100%;display:block}figcaption{padding:2px}</style><div>${shots.map(([t, s]) => `<figure><img src="data:image/png;base64,${s}"><figcaption>${t} ms</figcaption></figure>`).join("")}</div>`)
await sheet.waitForTimeout(100)
writeFileSync(out, await sheet.screenshot({ type: "jpeg", quality: 82, fullPage: true }))
await browser.close()
console.log(out, shots.map((s) => s[0]).join(" "))
