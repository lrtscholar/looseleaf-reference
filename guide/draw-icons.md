# Drawing new icons, doodles and stickers in the same hand

There are 186 icons, 51 doodles, 98 stickers and 15 Stubby poses. **Look there first**: `node <this repo>/tools/names.mjs plant` searches names and tags of all kinds, [NAMES.md](../kit/art/NAMES.md) lists them, and `screens/boards` has [the icons as one picture](../screens/boards/icons.jpg). A cactus may exist as a sticker and not as an icon: then copy its shapes and redraw them simpler. Icons take lucide names. Twenty-six of them are ours, in [extras/components/art](../extras/components/art), all drawn with this page: flame, droplet, leaf, dumbbell, utensils, pill, bed, bike, car, plane, paw, thermometer, graduation-cap, sofa, watering-can, ticket, squat, bench-press, deadlift, kettlebell, pull-up-bar; backpack, potted-plant, alarm-clock; party-cake, gold-medal. Never bring in another icon set or an emoji: one foreign icon breaks the page. **This page is for felt lines**: icons inside buttons, and decoration. Icons for navigation, cards and lists start in the [Blend look](../pencil/GUIDE.md), with 1,188 pictures findable by purpose and its own drawing tool; draw those there.

![The new icons at real sizes, beside three originals](../screens/extras/icons.jpg)

## You give the skeleton, the engine gives the hand

You write where the pen goes. The engine adds the wobble, the ink and the pressure. So a drawing is a few lines of data:

```ts
// src/art/my-icons.ts
import { defineIcons } from "@/lib/ink/art/types"

export const myIcons = defineIcons({
  droplet: {
    tags: ["water", "drink"],
    accent: "sky",
    grid: 24,
    parts: [
      ["f", "acc", "M12.6 6.2 C15.4 9.8 17.9 12.2 17.6 15.4 C17.3 18.4 15.2 20 12.6 20.1 C9.6 20.1 7.7 18.1 7.8 15.3 C7.9 12.3 10.3 9.7 12.6 6.2 Z"],
      ["s", "M11.9 2.8 C14.8 7.1 18.9 10.6 18.8 15 C18.7 18.8 15.8 21.2 12 21.2 C8.1 21.2 5.3 18.7 5.3 14.9 C5.3 10.7 9.2 7.2 11.9 2.8 Z", 1.1],
      ["s", "M8.3 14.7 Q8.4 17.3 10.6 18.3", 0.75, { end: "flick" }],
    ],
    small: [
      ["s", "M11.9 2.2 C15 6.8 19.7 10.4 19.6 15.1 C19.5 19.2 16.2 21.8 12 21.8 C7.7 21.8 4.6 19.1 4.6 15 C4.6 10.5 8.9 6.9 11.9 2.2 Z", 1.15],
      ["s", "M8.2 15 Q8.4 17.6 10.7 18.5", 0.95],
    ],
  },
})
```

```ts
// once, before the first render: now <Icon name="droplet" /> works in every component
import { icons } from "@/lib/ink/art/icons"
Object.assign(icons, myIcons)
```

Do the same with `doodles` and `stickers`. For the 26 above: `import "@/components/extras/art/register"`.

| Part | Means |
|---|---|
| `["s", path, weight?, { start, end, taper }?]` | pen stroke in ink. Ends: `soft` (default), `pool` (the pen rested), `flick` (the pen left quickly) |
| `["f", color, path]` | flat marker fill, laid under the lines if it comes first |
| `["c", color, path, weight?]` | colored brush stroke. In `photo` it is the white glint on a doodle |
| `["d", x, y, radius?]` | a blot: an eye, a dot, a button |
| `["t", text, x, y, size]` | hand lettering |

Path commands: `M L l Q C Z`, plus `O cx cy rx [ry]` for a circle drawn by hand (it overlaps where it closes) and `E cx cy rx ry from to` for an arc. No `A`, `H`, `V` or `S`. Colors are token names (`tomato`, `sky`, `photo`, `kraft`), never hex. `acc` is the icon's own accent: it shows only in the `doodle` tone, so an icon must read without it. To see the wash: `<Icon name="mist" tone="doodle" size={40} />`.

**Wide or tall?** `grid: [120, 64]` draws a street, a long table, a skyline. Everything stays as thick as in a 64 doodle, so keep 4 units free at each edge and use about 14 strokes for every 64 units of width. `size` is the longest side: `<Doodle>` thickens with it, so give a wide drawing `nibK: 0.05 * 64 / 120` (the longest side below the line). [party-art.ts](../demos/street-party/party-art.ts) has two.

**No React?** `node <this repo>/tools/draw-check.mjs my-drawings.ts --svg kit/art` saves each one as a finished `.svg` next to the others, for `<img src="kit/art/doodles/terrace.svg">`. (It sorts them into `icons/`, `doodles/` and `stickers/` inside the folder you name; move them where you like.) In an image the lines grow with the picture: show a 120 wide drawing up to about 540 px, and for a full-width scene put two or three drawings beside each other.

## The rules that make it look right

| | Icon | Doodle | Sticker |
|---|---|---|---|
| Grid | 24, keep inside 2 to 22 | 64, keep inside 4 to 60 | 64, keep inside 6 to 58 |
| Strokes and fills at most | 6 (4 in `small`) | 14 (9) | 24 (16) |
| Outline weight | 1.05 to 1.2 | 1 to 1.1 | 1.1 to 1.2 |
| Inner lines | 0.7 to 0.95 | 0.7 to 0.9 | 0.6 to 0.95 |
| Color | one accent wash, optional | 2 or 3 flat accents and one white glint | 3 or 4 flat accents, one or two glints, white border added for you |
| Used at | 14 to 32 px, 40+ in doodle tone | 48 to 160 px. As the one hero picture up to about 280 px: same data, no extra detail, on a sheet with room around it | 64 to 140 px |

1. **Start from the object's outline, in one stroke if you can.** Ask what is left if you have five strokes. Leave out the rest.
2. **Nothing is exact.** Write one decimal and avoid whole numbers. Verticals lean 0.1 to 0.4, "parallel" lines are not quite, the left half is not the mirror of the right. Off by a little, never by a lot: it must look drawn by someone good at it.
3. **Corners are round because a pen turns**, and curves bulge a little. Use `L` for straight sides, `Q` or `C` for anything else.
4. **Closed shapes end with `Z`**, which makes the pen overshoot its start. `Z` needs at least three segments before it, in strokes and in fills; split a side in two if you have fewer. Lines that should not close stop short.
5. **Color misses the line.** Draw the fill 0.6 to 1.4 units inside the outline and shift it right and down by about 0.7, so white shows on the upper left. Never trace the outline for the fill.
6. **`small` is a new drawing**, not a copy: bigger in its box, one or two details fewer, inner lines heavier. It is used under 20 px. It is required.
7. **One gesture.** End a single stroke with `flick`, or start it with `pool`. More looks nervous.
8. **Front or side view, flat.** No perspective, no shading, no shadow, no gradient, no outline in color.
9. **A little life, no more.** Steam, a drip, two rays, a tilt of 3 degrees. Faces belong to Stubby and to stickers. **People without photos:** draw what each of them makes or uses (a teapot, a brush jar) in a `Polaroid`, with the name below. Not a generic face.

## People and bodies

`draw-check` cannot see that a deadlift looks like a wheelchair. Bodies go wrong more often than things, so:

1. **Draw the object first and the person around it.** The bar, the bicycle, the book tells the story; the person is a head and two or three lines.
2. **Front or side, whichever shows the bend.** Squat: front, knees out. Bench press: side, lying. Deadlift: front, bar below the knees, arms straight down. Walking, running, cycling: side.
3. **Head** is a circle of 2 units radius (on 24), not touching the body. No face, no hands, no fingers. A foot is a short flick.
4. **The joint is the pose.** One clear corner at hip, knee or elbow. Limbs are one stroke from joint to joint to end.
5. **Keep limbs 2 units from straight lines** of the object, or they become part of it. A wheel near bent legs reads as a wheelchair; a line under a lying body as a bed.
6. **Name it from three meters.** Look at the 32 px picture and say the first word that comes. If it is not the right one, change the pose, not the detail.

Copy the lines of `squat`, `bench-press`, `deadlift` and `pull-up-bar` in [icons.ts](../extras/components/art/icons.ts).

![The five exercise icons and the others, at real sizes](../screens/extras/icons.jpg)

## Steps

1. Find the nearest existing drawing and copy its data. A round thing from `clock`, a box from `gift`, an animal from `cat-face`.
2. Write `parts`, then `small`, then the accent.
3. Check and look:
   `node <this repo>/tools/draw-check.mjs src/art/my-icons.ts look.jpg` (run `npm install` in this repo once first)
   It lists broken rules, then draws every size next to originals. Fix all errors. Then answer by looking: is the weight the same as its neighbors, can you name it at 16 px, would it pass for one of the set?
   Names in your code: `node <this repo>/tools/names.mjs --check src` (the whole `src`, so that it finds your drawings too).
4. If it does not read at 16 px, take a stroke away. Do not make it finer.

![New doodles and stickers beside originals](../screens/extras/doodles.jpg)

## Inspired by it: new elements, not only new pictures

The same thinking makes new components, illustrations and backgrounds. Go in this order and stop as soon as you have it.

1. **What would this be on a desk?** Countdown: tear-off calendar. Map place: push-pin. Filters: index flags. Queue: a roll of tickets. Version history: dated sheets in a pile. Password strength: a pencil getting sharper. Storage: a shoebox filling up. Streak: a row of stamps on a loyalty card. Volume: a ruler with a paper clip on it. If there is no honest object, use plain paper and good type.
2. **How would a person mark its state with a pen?** Chosen is circled, done is ticked and struck, not allowed is hatched, almost is dashed, best is starred, wrong is red pencil.
3. **What would happen in the hand?** That is its one movement: torn, turned, stamped, filled in, pulled out.
4. **Compose before you draw.** `Paper` with a stock and an edge, `Tape`, `Tally`, `Stamp`, `Circled` and an icon make most things. A loyalty card is `Paper stock="kraft"`, a grid of `Circled` numbers and a `Stamp` over each visit.
5. **Draw what is missing** as a recipe ([draw-your-own](draw-your-own.md)) with the same pens and all its states.

**It belongs if** you can cover the logo and still know the family: ink outline a hair uneven, flat color that misses the line, real paper under it, one accent with a meaning, and one small surprise. **It does not belong if** it needs a gradient, a glow, a perfect circle, a thin gray line, a third typeface or a second idea.

For larger scenes: one sheet or desk as the ground, two or three doodles at **one** scale, one marker color repeated twice, plenty of empty paper. Let one thing cross an edge.
