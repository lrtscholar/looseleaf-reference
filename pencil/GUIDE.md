# Icons and pictures: Blend to start with, Felt and Pencil one switch away

**New apps start with Blend**: a dark, wobbly pen outline over Looseleaf's own flat colors. It comes from two projects by Looseleaf's own author, [Inkloop](https://github.com/kevintngo/inkloop) (the pen) and [Undoodle](https://github.com/kevintngo/undoodle) (1,000 finished pictures), in the colors of the rest of the page. One switch changes every picture to the other two hands, and back. Keep that switch in the settings.

| Style | App icons | Exercises, topics, the 1,000 | Choose it |
|---|---|---|---|
| **`blend`**, the start | our outline, Looseleaf's felt colors | the same | nearly always |
| `felt` | Looseleaf's own line icons; one it lacks (truck, wrench, store) becomes our drawing, in lines | flat, in felt colors | sober tools, and when the person wants it plainer |
| `pencil` | crayon, light from the upper left | crayon | picture books, food, children, exercise, a drawing as the menu |

![Each picture as line, pencil and felt](../screens/pencil/three-ways.jpg)

![The same workout app in Blend, Pencil and Felt](../screens/pencil/workout.jpg)

## 1. What there is

| Set | How many | Look at | Good from |
|---|---|---|---|
| **App icons**: home, search, calendar, chart, lock, truck, wallet ... | 101 | [board](../screens/pencil/app-icons.jpg) | 24 px |
| **Topics and results**: sleep, budget, exam, streak, empty-inbox, all-done ... | 37 | [board](../screens/pencil/topics.jpg) | 40 px |
| **Exercises and sports**: squat, plank, tennis, yoga-tree ... lifts with every kind of equipment ... 129 of them move | 139 | [board](../screens/pencil/exercises.jpg), **[how to do each](EXERCISES.md)** | 60 px |
| **The 1,000** single pictures | 1,000 | [animals](../screens/pencil/pictures-animals.jpg), [food and kitchen](../screens/pencil/pictures-food.jpg), [nature](../screens/pencil/pictures-nature.jpg), [home, clothes, play](../screens/pencil/pictures-life.jpg), [work, school, tools](../screens/pencil/pictures-work.jpg), [places and stories](../screens/pencil/pictures-places-stories.jpg) | 44 px, up to 110 (215 for the 40 large ones) |

> **Every exercise is drawn twice**, once in felt marker (Blend and Felt) and once in pen and colored pencil (Pencil), so the switch changes the people along with everything else. Both are examples of the style: toy build with a large head, few parts, a fat uneven line. Look at them before you draw or order new people.

**Find one by what it is for**, not only by what it is:

```sh
node <this repo>/tools/names.mjs deadline      # hourglass, pocket-watch, stopwatch
node <this repo>/tools/names.mjs insurance     # finds the umbrella
```

It knows words, not sentences: search one noun at a time. For an idea, ask what you could photograph for it: the place, the tool, the moment before or after.

Each of the 1,000 has been looked at one by one, and what it shows and can stand for is written in [pictures.tsv](pictures.tsv) (name, purposes, look out). **Read the "look out" note, then look at the picture** before you use it: the plate is broken, the sock has a hole, the credit card is being cut up. Every picture has three files: `snail.webp`, `snail.line.webp`, `snail.felt.webp`. Boards show line, pencil, felt; the exercise board shows the second pose, the one a still picture shows, line, pencil.

## 2. Put it in an app

The installer brings the component and our own 191 drawings. Pictures from the 1,000 you name:

```sh
node <this repo>/tools/add-to-app.mjs . --pictures lunch-box,thermos     # again later for more
```

```tsx
import { Picture, PictureStyle, PictureStyleSwitch } from "@/components/pencil/picture"

<PictureStyle> {/* once, around the app; starts as Blend */}
  <TabBarItem active={tab === "home"} icon={<Picture name="home" size={28} coloured={tab === "home"} />}>Today</TabBarItem>
  <SidebarMenuButton isActive={tab === "home"}><Picture name="home" size={26} coloured={tab === "home"} />Today</SidebarMenuButton>
  <Picture name="squat" size={128} play label="Squat, shown moving" />
  <Picture name="lunch-box" size={96} />
  <Button><Icon name="check" />Done</Button>   {/* inside a button: felt */}
</PictureStyle>
```

In this repo run `npm install` once before its drawing tool.

| Prop | Does |
|---|---|
| `name` | One of ours, a lucide name for it (`house`, `message-circle`), or one of the 1,000 |
| `size` | Pixels, square. 28 to 32 in a tab bar, 26 in a sidebar, 40 to 48 in a list row, 80 to 128 on a card |
| `coloured` | `false` is the line drawing, `true` colors it in, scribbled from the upper left. Leave it out for a plain picture |
| `play`, `beat` | Shows the two poses in turn; `beat` is seconds there and back (1.6; running 0.6, a slow squat 2.4) |
| `drop`, `delay` | Falls onto the sheet when it appears |
| `label` | Only when no words beside it say the same |
| `detailed` | The picture from the 1,000 when ours has the same name: bell, dumbbell, pencil, sun |
| `felt` | In the felt style, show this Looseleaf icon instead of the flat picture: `felt="utensils"`. Only for small pictures beside other icons. Only icon names work; `names.mjs --check src` finds wrong ones |

**No React?** Copy [drawn/](drawn), the files you want from `pictures/`, [pencil.css](components/pencil.css), [pencil-lite.js](components/pencil-lite.js) and LICENSES into one folder `pencil/` beside your page. The script does the same as the component, switch included:

```html
<link rel="stylesheet" href="pencil/pencil.css">
<script src="pencil/pencil-lite.js" data-base="pencil/" defer></script>

<a href="#plan" aria-current="page"><span class="pp" data-picture="calendar" data-coloured="true" data-felt="kit/art/icons/calendar.svg" style="width:32px;height:32px"></span> Plan</a>
<span class="pp" data-picture="squat" data-play style="width:112px;height:112px"></span>
<button class="btn" data-picture-style="blend" aria-pressed="true">Blend</button>   <!-- blend, felt, pencil -->
```

Change `data-picture`, `data-coloured` or `data-play` at any time and the picture follows. `data-felt` is the file for the felt style; leave it out and the flat version shows.

## 3. Changing it, and changing it back

- **The person decides:** put `<PictureStyleSwitch />` on the settings page. The choice is remembered.
- **You decide:** `<PictureStyle initial="pencil">`, or `const [style, setStyle] = usePictureStyle()`. `initial` is only for someone who has never chosen; while building, clear `localStorage["picture-style"]`.
- **One area only:** wrap it in `<PictureStyle fixed="pencil">`.
- **Only two choices?** `<PictureStyleSwitch styles={["felt", "pencil"]} />`.
- **What to show beside the switch:** app icons and one exercise. The 1,000 look nearly the same in Blend and Felt, since both are flat.
- **Your own drawings** follow the switch too: flat in `felt` and `blend`, crayon in `pencil`.
- Line drawings (`coloured={false}`) look the same in `blend` and `pencil`.
- Nothing else in the app changes. Look at all the styles you offer before you say it is done.

## 4. Where a picture goes, and where the felt line stays

| A picture (`Picture`) | A felt line (`Icon`), in every style |
|---|---|
| Tab bar and sidebar places | Inside a button with words, a field, a menu, a table cell |
| An icon button that stands alone on paper and shows a thing: search, settings, camera. 24 px or more | Arrows, chevrons, plus, close, sort, drag, more |
| Link cards, category tiles, list rows, settings rows | Anything under 24 px |
| Exercises, food, places, things people own | Status words and form errors: they need the red pencil |
| Empty states, rewards, the top of a page | |

![Blend under each felt icon, 16 to 28 px, and in the four buttons](../screens/pencil/blend-small.jpg)

Why not in buttons: on terracotta or yellow the picture's own colors fight the button's, and the one color that says "press me" is lost. Under 24 px the outline eats the color.

1. **One style in one row.** All five tabs, or none. All the link cards, or none.
2. **One size in one group.** One picture of 120 px or more on a screen; a group of cards at 80 is fine beside it. Within a group take all from ours or all from the 1,000: those are finer drawn.
3. **Color means "here" or "done".** In tabs, steps and collections show the rest as line drawings (`coloured={false}`). Food, goods and people's own things stay colored even in such a list, unless lines mean "not here now" (lent out, used up) and a word says so. In a list of choices, color them all.
4. **The picture never speaks alone.** A word stands beside it, and the tab keeps its highlighter and blue bar.
5. They are drawn for paper. On a dark surface add `className="pp-cut"` for the cream edge of a cut-out.
6. With pictures on a screen leave out doodles and stickers; Stubby may stay. They count in the charm budget of [AGENTS.md](../AGENTS.md), but navigation and content pictures do not.

**Movement:** tabs color themselves in, links lift when pointed at (built in), a new picture uses `drop`, an exercise in use has `play`. Only one thing plays at a time: the current exercise, not the list. Where the list is the content, play the one that is due or pointed at, and give it a Stop button. With reduced motion the picture stands still in its most telling pose.

Finished examples: [workout](../demos/workout/index.tsx) (tabs, link cards, exercises), [moves](../demos/moves/index.tsx) (how to do an exercise with the equipment you have), [house](../demos/house/index.tsx) and [garden](../demos/garden/index.tsx) (a drawing that is the menu: on is colored, off is lines), [norsk](../demos/norsk/index.tsx) (a trail, pictures as answers), [checkin](../demos/checkin/index.tsx) (big choices on a tablet). Pictures of them: [navigation](../guide/navigation.md#six-apps-six-ways). And what an agent made with this page alone, in `blend`:

![A planner for a thesis, phone and desktop](../screens/pencil/thesis.jpg)

## 5. Draw a new one

Look first: 1,277 exist, and they are also your models. Find the nearest thing by purpose, open it large, and ask what it does: which two planes are dark, where the one glint sits, what small surprise it has. Then write where the pen goes; the engine adds wobble, crayon, shading and the felt version.

```js
// src/art/my-drawings.js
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

Open `look.png`. Its first row is from the set, and yours should look at home beside it in pencil, felt and line, at 32 and 24 px, and on green and dark. Fix what the tool reports. Then ask: **what else could this be?** Coins turned out as balls, a dashed map as a face, QR squares as letters. Expect three rounds.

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
| `put(path, x, y, turn, scale)` | Not a part: moves and turns a path, so a pair shares one shape. `import { put } from "pencil/pen"` |

**In the line version** pieces become paper with an outline, `c` turns to ink, `f` and `g` vanish, and a thin `t` becomes two lines that clot: for rods under 3 wide use a thick `s`.

Later parts cover earlier ones. Paths: `M L l Q C Z`, `O cx cy rx [ry]` a circle, `E cx cy rx ry from to` an arc in degrees. Colors: red orange yellow green moss teal sky blue navy purple pink brown tan cream white grey black skin1 skin2 skin3.

**What makes it look right**

1. A 64 grid. Fill 50 to 60 of it, centered. Lying people are wide and low: that is right, and a mat helps.
2. One object, recognizable by its outline alone. Three to eight parts for an icon, up to 15 for a picture.
3. Big pieces of color that touch, each with its own outline. Not outlines with color inside one.
4. Two or three colors, one of them dark or neutral. Put a light piece next to a dark one. Navy, blue and red get much darker in pencil: `{ shade: 0.5 }` on small pieces.
5. Nothing exact: one decimal, sides that lean by 0.3 to 0.8, no two halves alike. Never by more, or it looks broken.
6. `weight: 1.25` for icons used under 40 px, 1.05 for topics at 40 to 60, 0.9 to 1 for larger pictures.
7. One glint, upper left, on something smooth. Shading is automatic: never draw your own shadow.
8. Few inner lines, 1 to 1.5 thick in an icon, with 5 units of air between them. Circles under radius 4 go angular. If it is mud at 24 px, take one away.
9. Front or side view, flat. A box or a stack may be seen from above. No letters or words; ticks, plus signs and quote marks are fine.
10. Use lucide's name when it has one, so the felt style finds its icon. Tag a picture that is no icon `topic`: it then stays a picture in felt.

**People: have them generated** (next part). The 139 exercises in the set are, and a figure drawn in code looks stiff beside them. Without an image model, `figure` in [figure.js](components/draw/figure.js) draws one from its joints; [exercises.js](components/draw/exercises.js) has examples to copy. Then draw all people of that app this way, and never put both kinds in one list.

### Have it generated

For a whole scene, or for objects richer than the pen engine manages, and for **people**, ask an image model (Nano Banana in Gemini, GPT Image) and cut the result into `Picture` files. [garden](../demos/garden/index.tsx) was made this way: [the plot](../demos/garden/art/source/plot.webp) and [its tools](../demos/garden/art/source/things.webp) are two generated pictures. If you cannot reach an image model, ask the person for access or use the pen engine, and say which of the two it was.

1. **Ask for the scene first**, square, on pure white. Say what stands where, row by row, from one viewpoint. Keep a plain area on each place for its name. Then add the style:

   > Loose, playful, simple hand, shown only 300 pixels wide in an app. Few, big, charming shapes, no realism. Ink line like a felt-tip pen drawn by hand: dark navy-black, medium weight, slightly wobbly, lines do not always close. Flat fills of solid color, slightly misregistered from the lines, no shading, no watercolor, no texture. Palette: grass #7cb77b, dark leaf #3f8a5a, blue-green #5b9a98, wood #d9a566, soil #9a6a44, terracotta #d9683c, butter yellow #f2cf63, cream #f7efdc, tomato red #d8483a. No people, no text, no labels, no shadows, pure white background.

2. **Ask for the single objects in the same chat**, so the hand stays the same: "Keep exactly this hand: same line, same weight, same flat colors. Now a sheet of 12 separate objects on pure white, 4 columns and 3 rows, wide space between them, no ground, no shadow, no text", then name them row by row.
3. **Look before you cut.** Is every thing what it should be, whole, and different from its neighbors in outline alone? If not, say what to change and ask again.
4. **Cut**, which writes the crayon, `.felt` and `.line` file of each:

```sh
python3 <this repo>/pencil/tools/from_image.py things.png --names rake,oil-can,can --out public/pencil/drawn --list src/art/things.ts
python3 <this repo>/pencil/tools/from_image.py plot.png --scene plot.json --out public/pencil/drawn --list src/art/plot.ts --size 1600
```

**People and movements.** The set's exercises were made this way: 23 sheets in each style, in [sources/people](sources/people). To add people that fit in, attach pictures instead of describing the style in words:

1. **The style**: one of our sheets ([felt-01](sources/people/felt-01.webp) or [pencil-01](sources/people/pencil-01.webp)), or for anything other than people a board ([felt](../screens/pencil/style-felt.jpg), [pen](../screens/pencil/style-pen.jpg)).
2. **The poses**: 12 figures on a wide sheet, 4 columns and 3 rows, so two exercises in a row, each start left and end right. A rough drawing or an older picture is enough; the model keeps the movement and changes only the hand.
3. **A short prompt.** Long ones with many rules fail or are half followed:

   > Redraw the second picture in exactly the style of the first: bold dark navy outline, slightly wobbly, flat felt-tip colors. Keep all drawings in the same places, same size, same poses, same people, same clothes, same objects. Pure white background, 16:9.

   For pencil say "coarse diagonal colored pencil strokes with white paper shining through on everything, muted colors". Send the next sheets in the same chat ("in the style of the sheet you just made"). Ask for 2K.
4. **Felt first, then pencil from the felt sheet.** That way both styles show the same poses. If a skin or shirt color keeps coming out wrong, color it right in the pose sheet; words do not help.
5. Heads too small, bodies too slim: that is the look to avoid. Enlarge the heads in the pose sheet and have it redrawn.

What to ask for, and to check:

- Wide empty space between the figures, nothing touching or cut off. What to watch with machines, cables and bands: [EXERCISES.md](EXERCISES.md#add-one).
- Say what stays: "Within a pair the same size, same place, same supporting hand and foot, same bench drawn complete and identical."
- Describe each pose by its joints: "hips low just above the floor, knees bent, feet flat", "one level line from shoulders to knees, shins upright". The name of the exercise alone gives a wrong pose.
- The cast, so that new people fit in: a man with a brown beard and quiff, red T-shirt, blue trousers; a woman with brown skin and a dark bun, in felt a green T-shirt and in pencil a teal one, purple leggings; a woman with short curls and a mustard T-shirt, blue trousers (in felt brown skin and dark hair, in pencil light skin and grey hair). In felt grey shoes, in pencil brown shoes and striped socks. Weights, frames and stacks slate grey in pencil and blue and yellow in felt, pads and bands red.
- **Check every pose before you cut**: could someone copy it safely? Count arms, hands and feet. What came out wrong here: a head lying on the bench in a hip thrust, two poses that were the same, a stair missing in one of them. Ask for those again.

`--pairs` then lays the two poses on each other and writes the second one too, so `play` works:

```sh
python3 <this repo>/pencil/tools/from_image.py felt.png --pairs squat,pull-up:top,leg-raise:left,running:air:first,lunge,plank:left --grid 4x3 --only felt --out public/pencil/drawn --list src/art/people.ts
python3 <this repo>/pencil/tools/from_image.py pencil.png --pairs ... --grid 4x3 --only pencil --out public/pencil/drawn
```

Without `--only` one sheet gives all three styles, and the crayon is laid over it by the script; that is fine for objects, less good for people. After the name comes what lies still: the feet (when you say nothing), `top` (a bar), `left` or `right` (a head, a machine), `air` (nothing). `first` shows the left pose when the picture stands still, and `-` skips a pair. View both poses on a colored ground: white that should be see-through shows there, and `--keep x,y,radius` holds on to a white ball, `--open x,y,radius` opens a small gap, such as the loop of a band.

`plot.json` names the places and runs roughly round each ([example](../demos/garden/art/source/plot.json)); the top of the script explains it. Use `addDrawings` as above, and check the line version of every place on the colored ground.

**What to draw when nobody says.** [Undoodle](sources/undoodle/SKILL.md) lists what an AI always reaches for: lighthouses, mushrooms, moons, sleepy cats, tiny crowns. Take the object from the app's own world instead, in the middle of being used. Its rule against wobbly dark outlines and cream paper does not apply here, since that is the style asked for.

**Ornament.** For something rich and medieval (an illuminated first letter, a crest, a game) use Inkloop's full kit, [Rune](sources/rune/SKILL.md). It is darker and busier: one piece on a page, never for navigation.

## 6. Where it comes from

Both projects are MIT licensed: [Inkloop](LICENSES/inkloop.txt), [Undoodle](LICENSES/undoodle.txt). Keep those files with the pictures (the installer does). `pictures/` was cut from Undoodle's 20 sheets by [tools/cut_sheets.py](tools/cut_sheets.py), which removed the paper. The line and felt versions of the 1,000 come from [tools/versions.py](tools/versions.py). The app icons, topics and engine are new, and follow Inkloop's pen. The exercises were generated with Nano Banana in January 2027 for this repository; [sources/people/people.json](sources/people/people.json) says what is on each sheet, and `python3 pencil/tools/people.py --cut` cuts them again. `sources/` holds both skills as they were on 2026-12-31. After changing our own drawings: run `npm run pencil`, which draws them all, the boards and the list of names.
