// Do the words sit on the printed lines? node tools/lines-check.mjs [address or lab route ...] [--before "steps"]  (none: every ruled sheet in the lab). REDUCED=1 tests it with less motion, WIDTH=390 on a phone
import { act, launch } from "./browser.mjs"
import { measureLines } from "./lines-in-page.mjs"
const BASE = process.env.LAB ?? "http://localhost:5181/", args = process.argv.slice(2), b = args.indexOf("--before"), before = b < 0 ? "" : args.splice(b, 2)[1]
const LOW = 0, HIGH = 4.5
const browser = await launch(); let bad = 0, all = 0
const one = async (to) => {
  const page = await browser.newPage({ viewport: { width: Number(process.env.WIDTH ?? 1100), height: 900 }, reducedMotion: process.env.REDUCED ? "reduce" : "no-preference" })
  await page.goto(/^\w+:\/\//.test(to) ? to : BASE + to); await page.waitForTimeout(1500); if (before) await act(page, before)
  for (const s of await page.evaluate(measureLines)) {
    const off = s.rows.filter((r) => r.d < LOW || r.d > HIGH); all += s.rows.length; bad += off.length
    if (off.length) console.log(`${to}  ${s.sheet} (${s.pitch}): ${off.length} of ${s.rows.length} off. ` + off.slice(0, 4).map((r) => `"${r.text}" ${r.fs}px ${r.d > 0 ? r.d + " above" : -r.d + " below"}`).join("; "))
    else if (process.env.VERBOSE) console.log(`${to}  ${s.sheet} (${s.pitch}): ${s.rows.length} good, ${s.rows.map((r) => r.d).join(" ")}`)
  }
  await page.close()
}
for (let i = 0; i < args.length; i += 6) await Promise.all(args.slice(i, i + 6).map(one))
await browser.close()
console.log(`${all - bad} of ${all} rows of words sit on their line`)
process.exitCode = bad ? 1 : 0
