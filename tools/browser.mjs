// Finds a Chrome or Chromium: $CHROME, then one Playwright installed, then the Chrome on this computer.
import { existsSync, readdirSync } from "node:fs"
import path from "node:path"
import { chromium } from "playwright-core"
const PW = process.env.PLAYWRIGHT_BROWSERS_PATH ?? "/opt/pw-browsers"
const found = existsSync(PW) ? readdirSync(PW).filter((d) => /^chromium-\d+$/.test(d)).map((d) => path.join(PW, d, "chrome-linux64/chrome")).find(existsSync) : undefined
export const launch = () => chromium.launch(process.env.CHROME || found ? { executablePath: process.env.CHROME ?? found } : { channel: "chrome" })

/** The first one that can be seen: an app often has a header for phones and one for desktops. */
const seen = (page, sel) => page.locator(sel).filter({ visible: true }).first()

/** Press it, or the point where it is when something see-through lies over it (the whole row of a CheckRow). */
const press = (page, it) => it.click({ timeout: 2500 }).catch(async (e) => { const b = await it.boundingBox({ timeout: 500 }).catch(() => null); if (!b) throw e; await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2) })

/** Steps to reach a screen: "click:text=Orders; fill:#name=Ada; key:Escape; hover:.card; scroll:#prices (or scroll:600, in pixels); wait:500" */
export async function act(page, steps) {
  for (const s of steps.split(";").map((x) => x.trim()).filter(Boolean)) {
    const [, verb, rest] = s.match(/^(\w+):(.*)$/s) ?? []
    if (verb === "wait") await page.waitForTimeout(Number(rest))
    else if (verb === "key") await page.keyboard.press(rest)
    else if (verb === "click") await press(page, seen(page, rest))
    else if (verb === "hover") await seen(page, rest).hover()
    else if (verb === "scroll" && /^-?\d+$/.test(rest)) await page.evaluate((y) => { // the page, or the tallest box that scrolls inside it (a ScreenStack)
      const was = scrollY; scrollBy(0, y); if (scrollY !== was) return
      const v = innerWidth * innerHeight / 4, box = [...document.querySelectorAll("*")].filter((e) => e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY) && e.clientWidth * e.clientHeight > v && e.checkVisibility()).at(-1); box?.scrollBy(0, y)
    }, Number(rest))
    else if (verb === "scroll") await page.locator(rest).first().scrollIntoViewIfNeeded()
    else if (verb === "fill") { const i = rest.lastIndexOf("="); await seen(page, rest.slice(0, i)).fill(rest.slice(i + 1)) }
    else throw new Error(`Unknown step "${s}". Use click, fill, key, hover, scroll, wait.`)
    if (verb !== "wait") await page.waitForTimeout(150)
  }
}
