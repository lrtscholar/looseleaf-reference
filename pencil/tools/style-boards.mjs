// The two boards that show the style: screens/pencil/style-felt.jpg (Looseleaf's own hand) and style-pen.jpg (Inkloop and Undoodle). Give them to an image model as the model. Run: node pencil/tools/style-boards.mjs
import { readFileSync } from "node:fs"
import path from "node:path"
import { launch } from "../../tools/browser.mjs"
const R = path.resolve(import.meta.dirname, "../.."), b = await launch()
const src = (f) => `data:image/${f.endsWith("svg") ? "svg+xml" : "webp"};base64,${readFileSync(path.join(R, f)).toString("base64")}`
const felt = [...["puppy", "fox", "bunny", "cat-loaf", "avocado-half", "cactus", "teacup", "desk-lamp"].map((n) => `kit/art/stickers/${n}.svg`), ...["wave", "carry", "celebrate", "point"].map((n) => `kit/art/stubby/${n}.svg`), ...["potted-plant", "cup", "house", "backpack"].map((n) => `kit/art/doodles/${n}.svg`)]
const pen = [...["peg-doll", "astronaut", "ladder-to-moon", "scarecrow", "gingerbread-man", "snowman", "hammock", "guitar", "teapot", "watering-can", "sneaker", "backpack"].map((n) => `pencil/pictures/${n}.webp`), ...["home", "truck", "gift", "wallet"].map((n) => `pencil/drawn/${n}.webp`)]
for (const [name, list] of [["felt", felt], ["pen", pen]]) {
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } })
  await p.setContent(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,225px)">${list.map((f) => `<div style="display:grid;place-items:center"><img src="${src(f)}" style="width:200px;height:200px;object-fit:contain"></div>`).join("")}</body>`)
  await p.screenshot({ path: path.join(R, `screens/pencil/style-${name}.jpg`), type: "jpeg", quality: 92 })
}
await b.close()
