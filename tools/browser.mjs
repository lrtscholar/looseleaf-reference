// Finds a Chrome or Chromium: $CHROME, then one Playwright installed, then the Chrome on this computer.
import { existsSync, readdirSync } from "node:fs"
import path from "node:path"
import { chromium } from "playwright-core"
const PW = process.env.PLAYWRIGHT_BROWSERS_PATH ?? "/opt/pw-browsers"
const found = existsSync(PW) ? readdirSync(PW).filter((d) => /^chromium-\d+$/.test(d)).map((d) => path.join(PW, d, "chrome-linux64/chrome")).find(existsSync) : undefined
export const launch = () => chromium.launch(process.env.CHROME || found ? { executablePath: process.env.CHROME ?? found } : { channel: "chrome" })
