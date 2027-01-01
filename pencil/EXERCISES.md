# Exercises: how to do each one, with what you have

139 exercises and sports are drawn, and 129 of them move. 107 also have their steps in words: every large compound lift with bodyweight, barbell, dumbbell, bands, cable and machine, then each muscle group, then arms, shoulders and the other small ones. The rest are sports, stretches and warm-ups: a picture and a name ([board](../screens/pencil/exercises.jpg)).

> **These people are not an example of the style.** They show the movement correctly, but their hand is too smooth: an even thin line, real body proportions, exact machines, clean fills. Use them when an app needs the exercise shown. Never copy their look, never show them to an image model as the model, and judge no other drawing by them. The style is in [style-felt.jpg](../screens/pencil/style-felt.jpg) and [style-pen.jpg](../screens/pencil/style-pen.jpg).

Finished example: [moves](../demos/moves/index.tsx), where you pick a movement, then your equipment ([picture](../screens/demos/moves.jpg)).

## Use them

```tsx
import { EQUIPMENT, exercises, swaps } from "@/components/pencil/exercises"
import { Picture } from "@/components/pencil/picture"

const e = exercises.find((x) => x.name === "goblet-squat")!

<Picture name={e.name} size={240} play label={`${e.label}, shown moving`} />
<h2>{e.label}</h2>
<ol><li>{e.start}</li><li>{e.then}</li></ol>
<p>{e.mind}</p>                                  // the one thing to mind

swaps("squat")                                   // the same movement with other equipment: "the rack is taken"
exercises.filter((x) => x.equipment === "band")  // everything for a bag of bands
exercises.filter((x) => x.muscles[0] === "chest") // `muscles`: the main one first
```

- **At 200 px or more** for learning a movement, 96 in a list, 60 at the least. A cable or a grip is lost below that.
- **Only the exercise in use plays.** In a list they stand still.
- **The steps stand beside the picture**, never in its place: the picture shows two moments, not the way between, the breath or the load.
- **Equipment first or movement first?** At home people know what they own: filter by `equipment`. In a gym they know what they came for: pick the `movement` and offer `swaps`.
- **Say who should take care** in an app for patients, beginners or older people, and have a professional read the steps. They are general knowledge, written for this guide and not checked by a trainer.

## The large compound lifts

![Every compound lift, both positions](../screens/pencil/exercises-compound.jpg)

<!-- compound -->
| | Bodyweight | Barbell | Dumbbell | Kettlebell | Bands | Cable | Machine |
|---|---|---|---|---|---|---|---|
| **Squat** | `bodyweight-squat` | `squat`<br>`front-squat` | `goblet-squat` |   | `band-squat` | `cable-squat` | `leg-press`<br>`hack-squat` |
| **Hip hinge** | `single-leg-deadlift`<br>`glute-bridge` | `deadlift`<br>`romanian-deadlift`<br>`hip-thrust` | `dumbbell-romanian-deadlift` | `kettlebell-swing` | `band-deadlift`<br>`band-glute-bridge` | `cable-pull-through` | `back-extension` |
| **Lunge** | `bodyweight-lunge`<br>`step-up` | `barbell-lunge` | `lunge`<br>`bulgarian-split-squat` |   | `band-split-squat` | `cable-reverse-lunge` | `smith-lunge` |
| **Push away** | `push-up`<br>`incline-push-up`<br>`dip` | `bench-press` | `dumbbell-bench-press` |   | `band-chest-press` | `cable-chest-press` | `machine-chest-press` |
| **Press overhead** | `pike-push-up` | `shoulder-press` | `dumbbell-shoulder-press` |   | `band-shoulder-press` | `cable-shoulder-press` | `machine-shoulder-press` |
| **Row** | `inverted-row` | `barbell-row` | `dumbbell-row` |   | `band-row` | `cable-row` | `machine-row` |
| **Pull down or up** | `pull-up`<br>`chin-up` |   | `dumbbell-pullover` |   | `band-pulldown` | `lat-pulldown` | `assisted-pull-up` |
<!-- /compound -->

**Bands** are drawn as tubes with clip-on handles, the Bodylastics kind, in three ways of fixing them: under both feet (squat, press, curl), in a door strap (row, pulldown, chest press, Pallof press), and as a loop round the legs (bridge, side walk). In an app that uses bands, let people enter which tubes are clipped on: the load is their sum.

## By muscle

![Exercises for one large muscle](../screens/pencil/exercises-muscle.jpg)

![Exercises for arms, shoulders and other small ones](../screens/pencil/exercises-detail.jpg)

<!-- muscles -->
| Muscle | Large ones and trunk | Small ones, for the look |
|---|---|---|
| **Quads** | `leg-extension` |   |
| **Hamstrings** | `leg-curl`, `nordic-curl` |   |
| **Calves** | `calf-raise`, `seated-calf-raise` |   |
| **Glutes** | `hip-abduction`, `band-lateral-walk`, `cable-kickback` |   |
| **Rear shoulders** | `face-pull`, `reverse-fly` | `rear-delt-machine`, `band-pull-apart` |
| **Traps** | `shrug` |   |
| **Chest** | `chest-fly`, `cable-crossover`, `pec-deck` |   |
| **Back** | `straight-arm-pulldown`, `superman` |   |
| **Grip** | `farmers-carry` |   |
| **Abs** | `hanging-leg-raise`, `cable-crunch`, `ab-wheel`, `bicycle-crunch`, `sit-up`, `leg-raise` |   |
| **Core** | `pallof-press`, `dead-bug`, `plank` |   |
| **Obliques** | `side-plank`, `russian-twist` | `side-bend` |
| **Biceps** |   | `bicep-curl`, `barbell-curl`, `hammer-curl`, `preacher-curl`, `incline-curl`, `concentration-curl`, `cable-curl`, `band-curl` |
| **Triceps** |   | `triceps-pushdown`, `band-pushdown`, `overhead-triceps-extension`, `skull-crusher`, `diamond-push-up`, `triceps-kickback`, `bench-dip` |
| **Shoulders** |   | `lateral-raise`, `cable-lateral-raise`, `band-lateral-raise`, `front-raise`, `upright-row` |
| **Upper chest** |   | `incline-bench-press`, `incline-dumbbell-press` |
| **Forearms** |   | `wrist-curl` |
<!-- /muscles -->

## Add one

1. Have both poses drawn: [GUIDE.md, "Have it generated"](GUIDE.md#have-it-generated), with the two style boards as the model, not a sheet from `sources/people`. Three exercises to a sheet, 3 rows of 2.
2. Save the sheet there, add a row with its pairs to `people.json`, and run `python3 pencil/tools/people.py --cut <sheet>`.
3. Add a line to [exercises.ts](components/exercises.ts), then run `npm run pencil`, which makes the boards and the tables on this page.

What went wrong with equipment, so ask for it by name:

- **The machine must stand still.** Cable towers and doors go at the left, and the pair gets `:left`.
- **The load stays in the same hand.** In one curl the dumbbell changed arms between the poses. Say which arm of the picture holds it, in both.
- **Say where the pad or the cable touches**: "the roller lies behind the heels". A leg curl with the roller in front of the shins is a leg extension.
- **A tube goes from one place to one place**: "one handle held by both hands", or it splits in two.
- **Two poses that look the same** come back when the movement is small (side walk, carry, twist). Ask for the widest moment.
