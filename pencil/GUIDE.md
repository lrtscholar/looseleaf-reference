# Colored-pencil pictures: the optional second style

Looseleaf's felt-tip icons are the default. This is the other hand: dark wobbly outline, crayon color, light from the upper left. It comes from two projects by Looseleaf's own author, [Inkloop](https://github.com/kevintngo/inkloop) (the pen) and [Undoodle](https://github.com/kevintngo/undoodle) (1,000 finished pictures). Use it when an app should feel like a picture book, or when the pictures are the content: exercises, recipes, places, collections, rewards. One switch turns every picture back to felt tip.

![A workout app, in both styles](../screens/pencil/workout.jpg)

## 1. What there is

| Set | How many | Look at | Good from |
|---|---|---|---|
| **App icons**: home, search, calendar, chart, lock, trash ... | 55 | [board](../screens/pencil/app-icons.jpg) | 24 px |
| **Exercises**: squat, plank, running, yoga-tree ... 19 of them move | 26 | [board](../screens/pencil/exercises.jpg) | 40 px |
| **The 1,000**: animals, food, tools, places, clothes | 1,000 | boards [1](../screens/pencil/pictures-1.jpg) [2](../screens/pencil/pictures-2.jpg) [3](../screens/pencil/pictures-3.jpg) [4](../screens/pencil/pictures-4.jpg) [5](../screens/pencil/pictures-5.jpg), A to Z | 48 px, up to 110 (215 for the 40 large ones) |

Find one: `node <this repo>/tools/names.mjs bottle`. In the app-icon board each has three versions: line, pencil, felt. In the exercise board: first pose, second pose, felt.

## 2. Put it in an app

```sh
node <this repo>/tools/add-to-app.mjs . --pencil --pictures lunch-box,thermos     # again later for more pictures
```

```css
@import "./styles/looseleaf.css"; @import "./styles/looseleaf-fixes.css"; @import "./components/pencil/pencil.css";
```

```tsx
import { Picture, PictureStyle, PictureStyleSwitch } from "@/components/pencil/picture"

<PictureStyle initial="pencil"> {/* once, around the app */}
  <TabBarItem active={tab === "home"} icon={<Picture name="home" size={30} coloured={tab === "home"} />}>Today</TabBarItem>
  <Picture name="squat" size={128} play label="Squat, shown moving" />
  <Picture name="lunch-box" size={96} felt="utensils" />
</PictureStyle>
```

| Prop | Does |
|---|---|
| `name` | One of ours, a lucide name for it (`house`, `message-circle`), or one of the 1,000 |
| `size` | Pixels, square. 28 to 32 in a tab bar, 40 to 48 in a row, 80 to 128 on a card |
| `coloured` | `false` is the line drawing, `true` colors it in, scribbled from the upper left. Leave it out for a plain picture |
| `play`, `beat` | Shows the two poses in turn; `beat` is seconds there and back (1.6; running 0.6, a slow squat 2.4) |
| `drop`, `delay` | Falls onto the sheet when it appears |
| `label` | Only when no words beside it say the same |
| `detailed` | The picture from the 1,000 when ours has the same name: bell, dumbbell, pencil, sun |
| `felt` | Which felt icon to show after switching back. Needed only for the 1,000, when no felt drawing has that name |

**No React?** `<img src="pencil/drawn/home.webp" width="32" alt="">`. Files per drawing: `home.webp`, `home.line.webp`, `home.felt.webp`, and `squat.move.webp`, `squat.felt-move.webp`. With [pencil.css](components/pencil.css): `<span class="pp" data-play style="width:96px;height:96px"><img src="…/squat.webp" alt=""><img class="pp-move" src="…/squat.move.webp" alt=""></span>`.

## 3. Changing it, and changing it back

- **The person decides:** put `<PictureStyleSwitch />` on the settings page. The choice is remembered.
- **You decide:** `<PictureStyle initial="felt">`, or `const [style, setStyle] = usePictureStyle()`. `initial` is only for someone who has never chosen; while building, clear `localStorage["picture-style"]`.
- **One area only:** wrap it in `<PictureStyle fixed="pencil">`.
- **What happens in felt:** app icons become Looseleaf's own icons, exercises are the same figures in felt tip, and a picture from the 1,000 becomes its `felt` icon. One without a felt name stays as it is, so give each a `felt`.
- Nothing else in the app changes. Look at both styles before you say it is done.

## 4. Where pencil goes, and where it does not

| Pencil | Felt, always |
|---|---|
| Tab bar and sidebar places | Inside buttons, inputs, menus, table cells |
| Link cards, category tiles | Anything under 24 px |
| Exercises, food, places, things people own | Arrows, chevrons, sort, drag, more |
| Empty states, rewards, the top of a page | Status and errors: they need the red pencil |

1. **One style in one row.** All five tabs, or none. All the link cards, or none.
2. **One size in one group**, and at most one large picture on a screen.
3. **Color means "here" or "done".** In tabs, steps and collections show the rest as line drawings (`coloured={false}`). In a list of choices, color them all.
4. **The picture never speaks alone.** A word stands beside it, and the tab keeps its highlighter and blue bar.
5. They are drawn for paper. On a dark surface add `className="pp-cut"` for the cream edge of a cut-out.
6. With pencil pictures on a screen leave out doodles and stickers; Stubby may stay. They count in the charm budget of [AGENTS.md](../AGENTS.md), but navigation and content pictures do not.

**Movement:** tabs color themselves in, links lift when pointed at (built in), a new picture uses `drop`, an exercise in use has `play`. Only one thing plays at a time: the current exercise, not the list. Reduced motion shows the first pose.

Finished example: [demos/workout](../demos/workout/index.tsx).

## 5. Draw a new one

Look first: 1,081 exist. Then write where the pen goes; the engine adds wobble, crayon, shading and the felt version.

```js
// src/art/my-drawings.js
import { figure, ground } from "pencil/figure"          // only for people
export const mine = {
  thermos: { weight: 1.25, tags: ["drink", "flask"], parts: [
    ["p", "red", "M20.4 20 L43.6 19.6 L44.2 57 L20 57.6 Z"],        // the body
    ["p", "grey", "M19 25.4 L45 25 L45.2 31 L19.2 31.4 Z"],         // the band
    ["p", "teal", "M22.6 7 L41.4 6.6 L43 19.8 L21 20.2 Z"],         // the cup on top
    ["g", "M26 37 L26.2 50", 1.8],                                   // one glint
  ] },
}
```

```sh
node <this repo>/pencil/tools/render.mjs src/art/my-drawings.js --out public/pencil/drawn --names src/art/my-names.ts --sheet look.png
```

```ts
import { addDrawings } from "@/components/pencil/picture"; import { drawn } from "./art/my-names"
addDrawings(drawn)   // once, before the first render; then <Picture name="thermos" />
```

Open `look.png` and compare with the originals in its first row. Fix what the tool reports.

| Part | Means |
|---|---|
| `["p", color, path, { shade, line }?]` | A piece: crayon, shading and outline. Most of a drawing. `shade` 0 to 1.6 (1), `line` is the outline weight (1), 0 for none |
| `["t", color, path, width, {…}?]` | A tube along a line: arm, handle, rope, pipe. `width` may be `[start, end]` |
| `["f", color, path]` | Color with no outline and no shading, for a stripe |
| `["s", path, weight?]` | An ink line (0.8) |
| `["c", color, path, weight?]` | A colored line |
| `["g", path, width?]` | The white glint |
| `["d", x, y, radius?]` | A dot: an eye, a keyhole |
| `["ground", x, y, half-width]` | The scribbled shadow under things that stand. Put it first |

Later parts cover earlier ones. Paths: `M L l Q C Z`, `O cx cy rx [ry]` a circle, `E cx cy rx ry from to` an arc in degrees. Colors: red orange yellow green moss teal sky blue navy purple pink brown tan cream white grey black skin1 skin2 skin3.

**What makes it look right**

1. A 64 grid. Fill 50 to 60 of it, centered.
2. One object, recognizable by its outline alone. Three to eight parts for an icon, up to 15 for a picture.
3. Big pieces of color that touch, each with its own outline. Not outlines with color inside one.
4. Two or three colors, one of them dark or neutral. Put a light piece next to a dark one.
5. Nothing exact: one decimal, sides that lean by 0.3 to 0.8, no two halves alike. Never by more, or it looks broken.
6. `weight: 1.25` for icons used under 40 px, 0.9 to 1 for larger pictures.
7. One glint, upper left, on something smooth. Shading is automatic: never draw your own shadow.
8. Few inner lines, 1 to 1.5 thick in an icon. If it is mud at 24 px, take one away.
9. Front or side view, flat. No letters or words in the picture.

**People** come from joints, so they are always the same small family. Copy the nearest in [exercises.js](components/draw/exercises.js) and move the joints:

```js
squat: { weight: 0.92, tags: ["exercise", "workout", "legs"],
  parts: [ground(), ...figure(down)], move: [ground(), ...figure({ ...down, ...up })] }
// down = { look: "a" | "b" | "c", face: 1 right | -1 left | 0 front, head: [x,y], neck, hip,
//          arms: [[elbow, hand], [elbow, hand]], legs: [[knee, foot], [knee, foot]], toes: [dx,dy], back: [parts], mid: [parts], front: [parts] }
```

Feet stand at y 55. Lengths to keep: head center to neck 8, neck to hip 15 to 16, thigh and shin 10 to 12, upper and lower arm 8 to 10. Too long or too short shows at once. The first arm and leg are the far ones. `move` is the other end of the movement; choose a pose whose outline really differs (a runner with legs together, not with legs swapped). Keep the tag `exercise`, so that all of them stay figures in felt.

**What to draw when nobody says.** [Undoodle](sources/undoodle/SKILL.md) lists what an AI always reaches for: lighthouses, mushrooms, moons, sleepy cats, tiny crowns. Take the object from the app's own world instead, in the middle of being used. Its rule against wobbly dark outlines and cream paper does not apply here, since that is the style asked for.

**Ornament.** For something rich and medieval (an illuminated first letter, a crest, a game) use Inkloop's full kit, [Rune](sources/rune/SKILL.md). It is darker and busier: one piece on a page, never for navigation.

## 6. Where it comes from

Both projects are MIT licensed: [Inkloop](LICENSES/inkloop.txt), [Undoodle](LICENSES/undoodle.txt). Keep those files with the pictures (the installer does). `pictures/` was cut from Undoodle's 20 sheets by [tools/cut_sheets.py](tools/cut_sheets.py), which removed the paper. The app icons, exercises and engine are new, and follow Inkloop's pen. `sources/` holds both skills as they were on 2026-12-31. After changing our own drawings: run `render.mjs` on the three files in `components/draw` with `--out pencil/drawn --names pencil/components/drawn.ts`, then `python3 pencil/tools/boards.py`.
