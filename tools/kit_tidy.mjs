// Small changes to the exported kit so it stands alone. Run by tools/export_kit.mjs, or by hand: node tools/kit_tidy.mjs
import fs from "node:fs"
const edit = (f, fn) => fs.writeFileSync(f, fn(fs.readFileSync(f, "utf8")))
// the loop fits its box and stretches with the word
edit("kit/frames/circle.svg", (s) => s.replace(/<svg [^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -1 105 32" width="105" height="32" preserveAspectRatio="none">'))
// a squiggle of fixed length looks broken under a wide field: the words get theirs from CSS
edit("kit/frames/field-invalid.svg", (s) => s.replace(/<path d="M5(\.\d)? 4[89][^>]*?(\/>|><\/path>)/g, ""))
// pencil hatching that tiles sideways
let r = 5; const rnd = (a, b) => { r = (r * 16807) % 2147483647; return a + ((r % 1000) / 1000) * (b - a) }
let d = ""
for (let i = 0; i < 15; i++) { const x = i * 8.8 + rnd(-1.2, 1.2), y0 = 40 - rnd(1, 5), y1 = rnd(1, 6), x1 = x + (y0 - y1) * 0.62, b = rnd(-0.8, 0.8); for (const o of [-132, 0, 132]) if (x + o > -30 && x + o < 140) d += `M${(x + o).toFixed(1)} ${y0.toFixed(1)}Q${((x + x1) / 2 + o + b).toFixed(1)} ${((y0 + y1) / 2).toFixed(1)} ${(x1 + o).toFixed(1)} ${y1.toFixed(1)}` }
fs.writeFileSync("kit/frames/hatch.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 40" width="132" height="40"><path d="${d}" fill="none" stroke="#8e887f" stroke-width="1.3" stroke-linecap="round" opacity=".6"/></svg>\n`)
fs.copyFileSync("tokens/tokens.css", "kit/tokens.css")
for (const w of ["Regular", "Bold"]) for (const e of ["ttf", "woff2"]) fs.copyFileSync(`extras/fonts/KevinSansExtra-${w}.${e}`, `kit/fonts/KevinSansExtra-${w}.${e}`)
fs.writeFileSync("kit/fonts/kevin-sans-extra.css", fs.readFileSync("extras/kevin-sans-extra.css", "utf8").replaceAll("./fonts/", ""))
