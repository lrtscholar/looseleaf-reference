// Finds a Chrome or Chromium: $CHROME, then one Playwright installed, then the Chrome on this computer.
import { existsSync, readdirSync } from "node:fs"
import path from "node:path"
import { chromium } from "playwright-core"
const PW = process.env.PLAYWRIGHT_BROWSERS_PATH ?? "/opt/pw-browsers"
const found = existsSync(PW) ? readdirSync(PW).filter((d) => /^chromium-\d+$/.test(d)).map((d) => path.join(PW, d, "chrome-linux64/chrome")).find(existsSync) : undefined
export const launch = () => chromium.launch(process.env.CHROME || found ? { executablePath: process.env.CHROME ?? found } : { channel: "chrome" })

/** Steps to reach a screen: "click:text=Orders; fill:#name=Ada; key:Escape; hover:.card; scroll:#prices (or scroll:600, in pixels); wait:500" */
export async function act(page, steps) {
  for (const s of steps.split(";").map((x) => x.trim()).filter(Boolean)) {
    const [, verb, rest] = s.match(/^(\w+):(.*)$/s) ?? []
    if (verb === "wait") await page.waitForTimeout(Number(rest))
    else if (verb === "key") await page.keyboard.press(rest)
    else if (verb === "click") await page.locator(rest).first().click()
    else if (verb === "hover") await page.locator(rest).first().hover()
    else if (verb === "scroll" && /^-?\d+$/.test(rest)) await page.evaluate((y) => scrollBy(0, y), Number(rest))
    else if (verb === "scroll") await page.locator(rest).first().scrollIntoViewIfNeeded()
    else if (verb === "fill") { const i = rest.lastIndexOf("="); await page.locator(rest.slice(0, i)).first().fill(rest.slice(i + 1)) }
    else throw new Error(`Unknown step "${s}". Use click, fill, key, hover, scroll, wait.`)
    if (verb !== "wait") await page.waitForTimeout(150)
  }
}
