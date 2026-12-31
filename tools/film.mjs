// A film strip of a movement, so you can look at an animation instead of guessing. Slows CSS motion ten times.
//   node tools/film.mjs <url or #/lab-route> out.jpg [--clip "<selector>"] [--click|--hover|--press "<selector>"] [--at 0,60,120,200,300] [--size 900x700] [--pad 16] [--cols 6] [--scale 1.5]
// Without an action the film starts at page load (first frame = as soon as the clip exists).
// It shows what CSS animates. Timers (confetti, Boil, typewriter) run at full speed and look faster than they are.
import { launch } from "./browser.mjs"
import { writeFileSync } from "node:fs"
const [url, out, ...rest] = process.argv.slice(2)
const o = {}
for (let i = 0; i < rest.length; i += 2) o[rest[i].slice(2)] = rest[i + 1]
const at = (o.at ?? "0,60,120,200,300").split(",").map(Number)
const [width, height] = (o.size ?? "900x700").split("x").map(Number)
const RATE = 0.1, pad = Number(o.pad ?? 16)
const browser = await launch()
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: Number(o.scale ?? 1.5) })
page.on("pageerror", (e) => console.log("ERR", e.message.slice(0, 300)))
const cdp = await page.context().newCDPSession(page)
await cdp.send("Animation.enable")
const slow = () => cdp.send("Animation.setPlaybackRate", { playbackRate: RATE })
const action = o.click ?? o.hover ?? o.press
if (!action) await slow()
await page.goto(url.startsWith("#") ? (process.env.LAB ?? "http://localhost:5181/") + url : url)
const clip = page.locator(o.clip ?? "body").first()
await (action ? page.locator(action).first() : clip).waitFor({ state: "attached" })
if (action) {
  await page.waitForTimeout(1800)
  await slow()
  const t = page.locator(action).first()
  if (o.click) await t.click({ force: true })
  if (o.hover) await t.hover({ force: true })
  if (o.press) { await t.hover({ force: true }); await page.waitForTimeout(1600); await page.mouse.down() }
}
await clip.waitFor({ state: "attached" })
const t0 = Date.now(), shots = []
for (const ms of at) {
  await page.waitForTimeout(Math.max(0, ms / RATE - (Date.now() - t0)))
  const real = Math.round((Date.now() - t0) * RATE)
  // without --clip the whole window is filmed
  const b = o.clip ? await clip.boundingBox() : { x: 0, y: 0, width, height }
  if (!b || !b.height) continue
  const x = Math.max(0, b.x - pad), y = Math.max(0, b.y - pad)
  shots.push([real, (await page.screenshot({ clip: { x, y, width: Math.min(width - x, b.width + 2 * pad), height: Math.min(height - y, b.height + 2 * pad) } })).toString("base64")])
}
const cols = Number(o.cols ?? Math.min(shots.length, 6))
await cdp.send("Animation.setPlaybackRate", { playbackRate: 1 })
const sheet = await browser.newPage({ viewport: { width: 1200, height: 80 } })
await sheet.setContent(`<style>body{margin:0;padding:10px;background:#fff;font:13px monospace;width:1180px}div{display:grid;grid-template-columns:repeat(${cols},1fr);gap:8px;align-items:start}figure{margin:0}img{width:100%;display:block}figcaption{padding:2px}</style><div>${shots.map(([t, s]) => `<figure><img src="data:image/png;base64,${s}"><figcaption>${t} ms</figcaption></figure>`).join("")}</div>`)
await sheet.waitForTimeout(100)
writeFileSync(out, await sheet.screenshot({ type: "jpeg", quality: 82, fullPage: true }))
await browser.close()
console.log(out, shots.map((s) => s[0]).join(" "))
