// Which drawings exist, and are yours spelled right?
//   node tools/names.mjs cactus           every icon, doodle, sticker and pose whose name or tag has that word
//   node tools/names.mjs quote            finds by meaning too: "quote", "reply", "delete" lead to the nearest drawing
//   node tools/names.mjs --check page     in a folder of plain HTML it checks that every <img src="kit/art/..."> exists
//   node tools/names.mjs --check src      (the whole src: your own drawings are read there too) finds <Icon name="...">, icon: "..." and the like in your app that no drawing answers to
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
// the colored-pencil set: ours, then the 1,000
const ours = Object.fromEntries([...readFileSync(path.join(root, "pencil/components/drawn.ts"), "utf8").matchAll(/^  "([^"]+)": \{.*?t: "([^"]*)"/gm)].map((m) => [m[1], m[2]]))
all.Picture = ours
const same = Object.fromEntries([...readFileSync(path.join(root, "pencil/components/picture.tsx"), "utf8").match(/const SAME.*?= \{(.*?)\}/)[1].matchAll(/"?([a-z-]+)"?: "([a-z-]+)"/g)].map((m) => [m[1], m[2]]))
const notes = {}, K = "Picture (of the 1,000)"
all[K] = Object.fromEntries(readFileSync(path.join(root, "pencil/pictures.tsv"), "utf8").trim().split("\n").slice(1).map((l) => { const [n, t, note] = l.split("\t"); if (note) notes[n] = note; return [n, t] }))
// what people ask for, and what is nearest in the set
const NEAR = { quote: "quote-marks bookmark book-open", reply: "message-circle undo", comment: "message-circle", delete: "trash", bin: "trash", remove: "trash x", close: "x", add: "plus", new: "plus", edit: "pencil", write: "pencil pen", save: "bookmark check", home: "house", settings: "settings", gear: "settings", like: "heart thumbs-up", money: "wallet credit-card", pay: "credit-card wallet", time: "clock", timer: "clock alarm-clock", stop: "pause square", ai: "sparkles", magic: "sparkles", email: "mail", people: "users", person: "user", photo: "image camera", picture: "image", place: "map-pin", location: "map-pin", archive: "archive folder", tag: "tag tags", shelf: "book book-open", books: "book book-open", library: "book book-open", glasses: "eye", groceries: "shopping-cart shopping-bag utensils", rent: "house", bills: "receipt file-text", savings: "wallet piggy-bank", bus: "car", travel: "plane map", workout: "dumbbell", fitness: "dumbbell", food: "utensils", plant: "leaf potted-plant", source: "book-open link", history: "clock", resolve: "check circle-check", suggest: "lightbulb sparkles", warning: "triangle-alert", stuck: "old-key rope-knot key", unstuck: "old-key key", solution: "puzzle old-key lightbulb", breakthrough: "lightbulb rocket", thesis: "graduation-cap marked-draft", manuscript: "marked-draft research-paper typewriter quill", chapter: "book-open bookmark marked-draft", defence: "lectern shield", defense: "lectern shield", viva: "lectern", proposal: "travel-plan research-paper", supervisor: "lecture user", committee: "team-meeting", hypothesis: "lightbulb microscope", cited: "citation", today: "sun calendar", plan: "calendar map list-todo", next: "navigation calendar-check", milestone: "trophy target level-up", goal: "target trophy", progress: "level-up chart reading-progress", focus: "target hourglass headphones", break: "steaming-mug teapot", breathe: "meditate", calm: "meditate lotus", lifting: "deadlift barbell kettlebell-swing", celebrate: "trophy all-done confetti", error: "triangle-alert no-connection", empty: "empty-inbox no-results", offline: "no-connection wifi", onboarding: "welcome map", security: "lock shield key", language: "globe message", data: "database chart", interview: "mic message", team: "users team-meeting", sleep: "moon sleep", growth: "garden-tasks acorn", patience: "snail hourglass", help: "help life-preserver" }
const [a, b] = process.argv.slice(2)
if (a === "--write") {
  const line = (k) => Object.keys(all[k]).sort().map((n) => `\`${n}\``).join(", ")
  const added = new Set([...Object.keys(read(path.join(mine, "icons.ts"))), ...Object.keys(read(path.join(mine, "doodles.ts")))])
  writeFileSync(path.join(root, "kit/art/NAMES.md"), `# Every drawing, by name\n\nEach is also a file: \`kit/art/icons/bell.svg\`, \`kit/art/doodles/cup.svg\`, \`kit/art/stickers/rocket.svg\`, \`kit/art/stubby/wave.svg\`.\n\nWritten by \`node tools/names.mjs --write\`. Search in here before you draw: \`node tools/names.mjs plant\`. Check your spelling: \`node tools/names.mjs --check src\`, because a wrong name compiles and draws a boxed question mark.\n\nIn React, the ${added.size} from extras need \`import "@/components/extras/art/register"\` once (in plain HTML they are ordinary files like the rest): ${[...added].sort().map((n) => `\`${n}\``).join(", ")}.\n\n**Want it small, in a line of text or a button?** \`Icon\`. **A colored picture on paper, 48 px and up?** \`Doodle\`. **Stuck on, with a white border, a little loud?** \`Sticker\`.\n\n## Icons: \`<Icon name="">\` (${Object.keys(all.Icon).length})\n\n![](../../screens/boards/icons.jpg)\n\n${line("Icon")}\n\n## Doodles: \`<Doodle name="">\` (${Object.keys(all.Doodle).length})\n\n${line("Doodle")}\n\n## Stickers: \`<Sticker name="">\` (${Object.keys(all.Sticker).length})\n\n${line("Sticker")}\n\n## Stubby: \`<Mascot pose="">\` (${Object.keys(all.Mascot).length})\n\n${line("Mascot")}\n\n## Icons and pictures in Blend, Felt and Pencil: \`<Picture name="">\` (${Object.keys(ours).length})\n\nA second hand for navigation, link cards and exercises. Installed with \`--pencil\`: [pencil/GUIDE.md](../../pencil/GUIDE.md).\n\n![](../../screens/pencil/app-icons.jpg)\n\n${line("Picture")}\n\n### The 1,000\n\nWhat each shows and is good for: [pencil/pictures.tsv](../../pencil/pictures.tsv). Files in \`pencil/pictures\`, copied one by one with \`--pictures lunch-box,thermos\`.\n\n${line("Picture (of the 1,000)")}\n`)
} else if (a === "--check") {
  const files = []; const walk = (d) => readdirSync(d).forEach((f) => { const p = path.join(d, f); if (statSync(p).isDirectory()) { if (!/node_modules|dist|components\/ui$|components\/extras$|\/kit$|lib\/ink$/.test(p)) walk(p) } else if (/\.([jt]sx?|html|css)$/.test(f)) files.push(p) }); walk(b ?? "src")
  // names the app draws itself: any object key with parts
  const own = new Set(files.flatMap((f) => [...readFileSync(f, "utf8").matchAll(/["']?([a-z][a-z0-9-]*)["']?: \{(?:[^{}]|\{[^{}]*\})*?\bparts:/g)].map((m) => m[1])))
  for (const f of files) for (const m of readFileSync(f, "utf8").matchAll(/Object\.assign\((?:icons|doodles|stickers), *\{([^}]*)\}/g)) for (const k of m[1].matchAll(/["']?([a-z][\w-]*)["']? *:/gi)) own.add(k[1])
  let bad = 0
  for (const f of files) for (const m of readFileSync(f, "utf8").matchAll(/["'(`]((?:[\w./-]*\/)?kit\/(?:art|frames|textures)\/[\w./-]+\.(?:svg|png))/g)) if (!statSync(path.resolve(path.dirname(f), m[1]), { throwIfNoEntry: false })) { bad++; console.log(`${f}  no file ${m[1]}`) }
  for (const f of files) readFileSync(f, "utf8").split("\n").forEach((l, i) => { for (const m of l.matchAll(/<(Icon|Doodle|Sticker|WriteOn|Mascot|EmptyMedia|Picture)\b[^>]*?\b(name|pose|doodle)="([^"]+)"|\bicon: ["']([a-z][a-z0-9-]*)["']/g)) { const kind = m[1] ?? "Icon", n = m[3] ?? m[4]; const ok = own.has(n) || (kind === "Picture" && (n in all["Picture (of the 1,000)"] || n in same)) || (kind === "WriteOn" ? all.Icon[n] ?? all.Doodle[n] : kind === "EmptyMedia" ? all[m[2] === "pose" ? "Mascot" : "Doodle"][n] : all[kind][n]) !== undefined || (n in aliases && kind !== "Mascot"); if (!ok) { bad++; console.log(`${f}:${i + 1}  no ${kind} called "${n}"`) } } if (/<Picture\b|felt: /.test(l)) for (const m of l.matchAll(/\bfelt(?:=|: )"([a-z][a-z0-9-]*)"/g)) if (!(m[1] in all.Icon) && !(m[1] in aliases)) { bad++; console.log(`${f}:${i + 1}  felt="${m[1]}" is no Icon, so nothing changes back`) } for (const m of l.matchAll(/\bpicture: ["']([a-z][a-z0-9-]*)["']/g)) if (!own.has(m[1]) && !(m[1] in ours) && !(m[1] in all[K]) && !(m[1] in same)) { bad++; console.log(`${f}:${i + 1}  no Picture called "${m[1]}"`) } })
  console.log(bad ? `${bad} wrong names` : "All names exist"); process.exitCode = bad ? 1 : 0
} else {
  // whole words first ("tag" is not octAGon), then beginnings, then what is near in meaning
  const words = (n, t) => `${n} ${t}`.toLowerCase().split(/[^a-z0-9]+/), BRIT = { courgette: "zucchini", courgettes: "zucchini", aubergine: "eggplant", coriander: "cilantro", rocket: "rocket", spanner: "wrench", torch: "flashlight", lorry: "truck", jumper: "sweater", trainers: "sneaker", rubbish: "trash", biscuit: "cookie", crisps: "chips", lift: "elevator", pram: "stroller", tap: "faucet", hoover: "vacuum" }, q = BRIT[a?.toLowerCase()] ?? a?.toLowerCase()
  const find = (ok) => Object.entries(all).map(([k, set]) => [k, Object.entries(set).filter(([n, t]) => ok(n, words(n, t))).map(([n]) => n)]).filter(([, hit]) => hit.length)
  const match = (ok) => find((n, w) => n === q || q.split(/[\s-]+/).every((x) => w.some((y) => ok(x, y))))
  let hits = !q ? find(() => true) : match((x, y) => y === x || y === `${x}s`)
  if (q && !hits.length) hits = match((x, y) => x.length > 2 && y.startsWith(x))
  const near = q && NEAR[q] ? find((n) => NEAR[q].split(" ").includes(n)) : []
  for (const [k, hit] of hits) console.log(`${k}: ${hit.map((n) => (k === K && notes[n] && hit.length < 40 ? `${n} (${notes[n]})` : n)).join(", ")}`)
  if (q && aliases[q] && !hits.some(([, h]) => h.includes(aliases[q]))) console.log(`Icon: ${q} works too, it draws ${aliases[q]}`)
  if (near.length) console.log(`Near in meaning: ${near.map(([k, h]) => `${k} ${h.join(", ")}`).join("; ")}`)
  if (q && !hits.length && !near.length && !aliases[q]) {
    // several words: what fits any one of them, the small words left out
    const any = q.split(/[\s-]+/).filter((x) => x.length > 3 && !/^(getting|with|from|your|this|that|being|make|have)$/.test(x)), part = q.includes(" ") ? find((n, w) => any.some((x) => w.includes(x) || NEAR[x]?.split(" ").includes(n))) : []
    for (const [k, hit] of part) console.log(`One of the words, ${k}: ${hit.slice(0, 12).join(", ")}`)
    if (!part.length) console.log(`Nothing for "${a}". Ask what you could photograph for it: the place, the tool, the moment before or after (stuck: key, knot; patience: snail, hourglass). Then search that word, read kit/art/NAMES.md, or draw it: guide/draw-icons.md, pencil/GUIDE.md`)
  }
}
