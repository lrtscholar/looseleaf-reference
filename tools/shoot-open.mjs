// Capture overlays in their OPEN state. node tools/shoot-open.mjs [slug ...]
import { chromium } from "playwright-core"
import fs from "node:fs"
const BASE = process.env.LAB ?? "http://localhost:5181/"
const T = "[data-slot$=trigger]"
const plan = {
  dialog: ["01-", T], "alert-dialog": ["01-", T], sheet: ["01-", "button"], drawer: ["01-", "button"],
  "dropdown-menu": ["01-", T], "context-menu": ["01-", T, "right"], popover: ["01-", T], tooltip: ["01-", T, "hover"],
  "hover-card": ["01-", T, "hover"], select: ["01-", T], combobox: ["01-", "[role=combobox],button"], command: ["02-", "button"],
  menubar: ["01-", T], "navigation-menu": ["01-", T], "date-picker": ["01-", "button"], sonner: ["01-", "button", "all"], "sticker-picker": ["01-", "button"],
}
fs.mkdirSync("screens/open", { recursive: true })
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome" })
const only = process.argv.slice(2)
await Promise.all(Object.entries(plan).filter(([s]) => !only.length || only.includes(s)).map(async ([slug, [pre, sel, how]]) => {
  const file = fs.readdirSync(`original/src/docs/examples/${slug}`).find((f) => f.startsWith(pre)).replace(".tsx", "")
  const page = await browser.newPage({ viewport: { width: 900, height: 620 } })
  try {
    await page.goto(`${BASE}#/c/${slug}/${file}`)
    const el = page.locator(`[data-example] :is(${sel})`).first()
    await el.waitFor({ timeout: 10000 })
    await page.waitForTimeout(500)
    if (how === "right") await el.click({ button: "right" })
    else if (how === "hover") await el.hover()
    else if (how === "all") for (const b of (await page.locator("[data-example] button").all()).slice(0, 3)) { await b.click(); await page.waitForTimeout(300) }
    else await el.click()
    await page.waitForTimeout(1300)
    await page.screenshot({ path: `screens/open/${slug}.jpg`, type: "jpeg", quality: 78 })
  } catch (e) { console.log("FAIL", slug, String(e).slice(0, 160)) }
  await page.close()
}))
await browser.close()
