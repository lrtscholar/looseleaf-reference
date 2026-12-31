// Which drawings exist, and are yours spelled right?
//   node tools/names.mjs cactus           every icon, doodle, sticker and pose whose name or tag has that word
//   node tools/names.mjs --check src      finds <Icon name="...">, icon: "..." and the like in your app that no drawing answers to
// `name` accepts any string, so a wrong one compiles and draws a boxed question mark.
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs"
import path from "node:path"
const root = path.resolve(import.meta.dirname, "..")
export function read(file) {
  const s = readFileSync(file, "utf8"), found = {}
  for (const m of s.matchAll(/^ {2,4}["']?([a-z][a-z0-9-]*)["']?: \{\s*(?:tags: \[([^\]]*)\])?/gm)) found[m[1]] = (m[2] ?? "").replace(/["'\n]/g, "").replace(/\s+/g, " ").trim()
  return found
}
const art = path.join(root, "original/src/lib/ink/art"), mine = path.join(root, "extras/components/art")
const tags = (k) => Object.assign({}, ...readdirSync(path.join(art, k)).filter((f) => f !== "aliases.ts").map((f) => read(path.join(art, k, f))))
const kit = (dir, k) => { const t = k ? tags(k) : {}; return Object.fromEntries(readdirSync(path.join(root, "kit/art", dir)).map((f) => f.replace(".svg", "")).map((n) => [n, t[n] ?? ""])) }
const aliases = Object.fromEntries([...readFileSync(path.join(art, "icons/aliases.ts"), "utf8").matchAll(/^ +["']?([a-z][a-z0-9-]*)["']?: \[([^\]]*)\]/gm)].flatMap((m) => [...m[2].matchAll(/["']([^"']+)["']/g)].map((a) => [a[1], m[1]])))
const all = { Icon: { ...kit("icons", "icons"), ...read(path.join(mine, "icons.ts")) }, Doodle: kit("doodles", "doodles"), Sticker: kit("stickers", "stickers"), Mascot: kit("stubby") }
for (const [n, t] of Object.entries(read(path.join(mine, "doodles.ts")))) (["party-cake", "gold-medal"].includes(n) ? all.Sticker : all.Doodle)[n] = t
const [a, b] = process.argv.slice(2)
if (a === "--write") {
  const line = (k) => Object.keys(all[k]).sort().map((n) => `\`${n}\``).join(", ")
  const added = new Set([...Object.keys(read(path.join(mine, "icons.ts"))), ...Object.keys(read(path.join(mine, "doodles.ts")))])
  writeFileSync(path.join(root, "kit/art/NAMES.md"), `# Every drawing, by name\n\nWritten by \`node tools/names.mjs --write\`. Search in here before you draw: \`node tools/names.mjs plant\`. Check your spelling: \`node tools/names.mjs --check src\`, because a wrong name compiles and draws a boxed question mark.\n\nThe ${added.size} from extras need \`import "@/components/extras/art/register"\` once: ${[...added].sort().map((n) => `\`${n}\``).join(", ")}.\n\n**Want it small, in a line of text or a button?** \`Icon\`. **A colored picture on paper, 48 px and up?** \`Doodle\`. **Stuck on, with a white border, a little loud?** \`Sticker\`.\n\n## Icons: \`<Icon name="">\` (${Object.keys(all.Icon).length})\n\n![](../../screens/boards/icons.jpg)\n\n${line("Icon")}\n\n## Doodles: \`<Doodle name="">\` (${Object.keys(all.Doodle).length})\n\n${line("Doodle")}\n\n## Stickers: \`<Sticker name="">\` (${Object.keys(all.Sticker).length})\n\n${line("Sticker")}\n\n## Stubby: \`<Mascot pose="">\` (${Object.keys(all.Mascot).length})\n\n${line("Mascot")}\n`)
} else if (a === "--check") {
  const files = []; const walk = (d) => readdirSync(d).forEach((f) => { const p = path.join(d, f); if (statSync(p).isDirectory()) { if (!/node_modules|dist|components\/ui$|components\/extras$|lib\/ink$/.test(p)) walk(p) } else if (/\.[jt]sx?$/.test(f)) files.push(p) }); walk(b ?? "src")
  // names the app draws itself: any object key with parts
  const own = new Set(files.flatMap((f) => [...readFileSync(f, "utf8").matchAll(/["']?([a-z][a-z0-9-]*)["']?: \{(?:[^{}]|\{[^{}]*\})*?\bparts:/g)].map((m) => m[1])))
  let bad = 0
  for (const f of files) readFileSync(f, "utf8").split("\n").forEach((l, i) => { for (const m of l.matchAll(/<(Icon|Doodle|Sticker|WriteOn|Mascot|EmptyMedia)\b[^>]*?\b(name|pose|doodle)="([^"]+)"|\bicon: ["']([a-z][a-z0-9-]*)["']/g)) { const kind = m[1] ?? "Icon", n = m[3] ?? m[4]; const ok = own.has(n) || (kind === "WriteOn" ? all.Icon[n] ?? all.Doodle[n] : kind === "EmptyMedia" ? all[m[2] === "pose" ? "Mascot" : "Doodle"][n] : all[kind][n]) !== undefined || (n in aliases && kind !== "Mascot"); if (!ok) { bad++; console.log(`${f}:${i + 1}  no ${kind} called "${n}"`) } } })
  console.log(bad ? `${bad} wrong names` : "All names exist"); process.exitCode = bad ? 1 : 0
} else for (const [k, set] of Object.entries(all)) { const hit = Object.entries(set).filter(([n, t]) => !a || `${n} ${t}`.includes(a)).map(([n]) => n); if (hit.length) console.log(`${k}: ${hit.join(", ")}`) }
