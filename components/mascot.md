# Mascot

Stubby, the pencil stub who does the drawing. He waves in welcomes, thinks in empty search results, sleeps when nothing is happening. An original character drawn as a die-cut sticker: a chubby pencil stub with a face and nothing else (no arms, no legs, no clothes). His mood is his face, a small lean of the body and one doodle floating beside him.

![Mascot examples](../screens/components/mascot.jpg)

## Must know

- **Set:** `pose`, one of: wave, point, peek, idle, think, search, write, sketch, carry, sleep, celebrate, shrug, oops, halt, unplug; `size`
- **Watch:** One per screen
- **Keep:** Stubby peeks over a sheet's top edge. His mood is his face and one doodle beside him.

```tsx
import { Mascot } from "@/components/ui/mascot"

export function Example() {
  return <Mascot pose="wave" size={96} />
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Welcome, empty, loading, error, success.
- **Not for:** Data screens, every page, serious news.
- **Goes with:** empty, bubble, boil, card

Source: [`original/src/components/ui/mascot.tsx`](../original/src/components/ui/mascot.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/mascot.json`

## Props

**`Mascot`** An intrinsic ink svg, one sticker body and a pose per state: white die-cut border and a soft shadow included, so `size` is the height of the whole sticker. Redrawn per size: under 28 px a face on a silhouette, under 56 the small redraw, then the master, and from 140 px a shine and a ferrule line. Weight of the svg (idle; the busiest pose is up to 1.6 times that): about 5 KB and 25 DOM nodes at 24 px, 12 KB and 27 nodes at 96, 18 KB and 30 nodes at 160 (every size is drawn with the engine's light `lo` tier; `tier="hi"` is about 2 times that). Several big Stubbys on one busy page are cheaper drawn at 120 px and enlarged with CSS (`h-auto w-52`): the line just gets bolder.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `pose` | `MascotPose \| string` | `"idle"` | `idle`, `wave`, `think`, `write`, `sketch`, `celebrate`, `oops`, `shrug`, `sleep`, `peek`, `point`, `carry`, `halt`, `search`, `unplug`. An unknown name draws nothing. |
| `size` | `number` | `96` | Pixels tall, white die-cut border included (16 and up). Under 28 a face on a silhouette, under 56 the small redraw, up to 139 the master, from 140 the hero (a shine and a ferrule line). |
| `seed` | `string \| number` |  | Another seed, another hand. |
| `label` | `string` |  | Accessible name. Decorative (`aria-hidden`) without it. |
| `frame` | `number` |  | One drawing of a pose that is a flip book: `write` 1-3 (the lean deepens, the scribble grows), `wave` 1-3 (he rocks, the swishes move), `celebrate` 1-2 (up, and down again). Stack the frames and switch their opacity with `steps()` to animate him. A pose or number without that frame draws the still pose. |
| `tier` | `"lo" \| "hi"` | `"lo"` | The engine's drawing quality. `hi` is a finer felt edge for a poster-sized Stubby, at about 2 times the markup; you cannot see it at 160 px. |
| `shadow` | `boolean` | `true` | The soft sticker shadow (the `ll-drop-sticker` class, a CSS filter). Turn it off where he sits on something that already casts one. |

## Examples to copy

- [Poses](../original/src/docs/examples/mascot/01-default.tsx): Stubby, an original pencil stub drawn as a die-cut sticker: one bold body with a face and nothing else. A pose is a different face, a lean and a doodle.
- [Sizes are redrawn](../original/src/docs/examples/mascot/02-sizes.tsx): Under 28 px he is a face on a silhouette (two dots and a smile), 32 and 48 px add the blush, the wood and the graphite tip, 96 px is the master, 160 px adds a shine and a ferrule line.
- [An empty state](../original/src/docs/examples/mascot/03-empty-state.tsx): Where Stubby earns his keep: an empty search, a quiet inbox. The words carry the meaning, so he stays decorative.

## Accessibility

- Decorative by default; the surrounding text ("Nothing here yet") is what carries meaning.

Related: [doodle](doodle.md), [sticker](sticker.md). [All components](INDEX.md)
