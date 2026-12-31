// Capture component sheets and block screens from the lab.
//   npm run lab:build && npx vite preview --config lab/vite.config.ts --port 5181
//   node tools/shoot.mjs components|blocks [slug ...]
import { chromium } from "playwright-core"
import fs from "node:fs"
const BASE = process.env.LAB ?? "http://localhost:5181/"
const [what, ...only] = process.argv.slice(2)
const exe = process.env.CHROME ?? "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome"
const out = `screens/${what}`
fs.mkdirSync(out, { recursive: true })
const slugs = only.length ? only : what === "components"
  ? fs.readdirSync("original/src/docs/examples")
  : fs.readdirSync("original/src/docs/content/blocks").filter((f) => f.endsWith(".meta.ts") && !f.startsWith("sidebar-shared")).map((f) => f.replace(".meta.ts", ""))
const browser = await chromium.launch({ executablePath: exe })
let i = 0
async function worker() {
  while (i < slugs.length) {
    const slug = slugs[i++]
    const runs = what === "components" ? [["", 900, 1500]] : [["", 1280, 860], ["-phone", 390, 844]]
    for (const [suffix, width, height] of runs) {
      const page = await browser.newPage({ viewport: { width, height } })
      const errors = []
      page.on("pageerror", (e) => errors.push(e.message))
      try {
        await page.goto(`${BASE}?n=5#/${what === "components" ? "c" : "b"}/${slug}`)
        await page.waitForFunction(() => document.querySelector("#root")?.innerText.length > 5 || document.querySelector("[data-example]"), null, { timeout: 15000 })
        await page.waitForTimeout(what === "components" ? 900 : 1300)
        const full = await page.evaluate(() => document.querySelector("[data-lab]")?.scrollHeight ?? document.documentElement.scrollHeight)
        const h = Math.min(full, what === "components" ? 1700 : suffix ? 844 : 1100)
        await page.setViewportSize({ width, height: h })
        await page.waitForTimeout(500)
        await page.screenshot({ path: `${out}/${slug}${suffix}.jpg`, type: "jpeg", quality: 74, timeout: 60000 })
        if (errors.length) console.log("ERR", slug, errors[0].slice(0, 120))
      } catch (e) { console.log("FAIL", slug, suffix, String(e).slice(0, 100)) }
      await page.close()
    }
  }
}
await Promise.all([worker(), worker(), worker()])
await browser.close()
console.log("done", slugs.length)
