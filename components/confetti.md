# Confetti

Paper confetti for the small victories. Strips, punched dots, stars, triangles, streamers and torn scraps, each a tiny drawing from the ink engine, thrown from a click, a state change or a function call. Nothing moves with reduced motion.

![Confetti examples](../screens/components/confetti.jpg)

## Must know

- **Set:** `ConfettiTrigger`, or call `confetti({ origin: element })`
- **Watch:** Once per achievement. Pass the row or button as `origin`, or it bursts from the wrong place
- **Keep:** Scraps are punched dots, strips, stars and torn paper from the ink engine. Fire it from the thing that was finished.

```tsx
import { ConfettiTrigger, confetti } from "@/components/ui/confetti"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <ConfettiTrigger asChild>
      <Button>Celebrate</Button>
    </ConfettiTrigger>
  )
}

export function FromAHandler() {
  return <Button onClick={(event) => confetti({ origin: event.currentTarget, count: 120 })}>Celebrate</Button>
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** A finished list, first sale, goal reached, streak day.
- **Not for:** Routine saves; more than one burst per event.
- **Goes with:** checkbox, sonner, stamp, seal

## How it behaves

- Cut-paper scraps: rectangles, dots, triangles, curls and stars in the sticker colors, each with a shaded underside so it reads as paper.
- **Burst** leaves the top of the button in a tight cone and fans out. **Ring** starts all around the edge and flies in every direction. One throw lasts 2.6 s and scraps fall with gravity over the whole page.
- It never blocks clicks, and it does not run under reduced motion.
- The best use on the site: it fires when the *last* box of a checklist is ticked, not on every tick.

![Burst and ring](../screens/interactions/confetti-burst.jpg)

Source: [`original/src/components/ui/confetti.tsx`](../original/src/components/ui/confetti.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/confetti.json`

## Props

**`ConfettiTrigger`** A button (or, with asChild, any element) that throws confetti from itself when clicked. It renders no layer of its own: the pieces fly in a click-through layer on the page.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `asChild` | `boolean` |  | Wrap your own element (a Button) instead of rendering a <button>. |
| `…ConfettiOptions` | `count, spread, angle, velocity, gravity, drift, duration, colors, shapes, scalar, seed, origin, onDone` |  | See the options below. The origin defaults to the trigger. |

**`Confetti`** A decorative layer that fills its positioned parent and throws inside it: when `active` turns true, whenever `burstKey` changes, or from `apiRef.burst()`. Use it to keep a burst inside a card or a dialog.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `active` | `boolean` |  | Throw a burst when it turns true (or is true on mount). |
| `burstKey` | `number \| string` |  | Throw again whenever it changes: bump a counter. |
| `apiRef` | `Ref<{ burst(options?) => () => void }>` |  | Imperative handle. |
| `count` | `number` | `70` | Pieces, at most 400. |
| `spread / angle` | `number` | `70 / 90` | The cone in degrees and its direction (90 up, 0 right, spread 360 for a ring). |
| `velocity / gravity / drift` | `number` | `1100 / 520 / 0` | Launch speed of the fastest piece (px/s), fall (px/s²) and wind (px/s²). |
| `duration` | `number` | `2600` | ms until the last piece has faded. |
| `colors / shapes` | `ConfettiColor[] / ConfettiKind[]` |  | Stationery accents (tomato … bubblegum) and shapes (strip, dot, star, triangle, curl, scrap). |
| `scalar` | `number` | `1` | Size multiplier. |
| `seed` | `number` |  | Same seed, same burst. Default: a counter, so every burst is different. |
| `onDone` | `() => void` |  | Called once when the last piece has landed, or when the burst was cleared. A Confetti layer forgets a burst the moment it is over. |

## Examples to copy

- [Default](../original/src/docs/examples/confetti/01-default.tsx): Click the button. Pieces leave it in a cone, slow down like paper, sway and fade.
- [Ring, streamers, one color](../original/src/docs/examples/confetti/02-ring-and-shapes.tsx): spread 360 sends a ring; shapes and colors narrow the pieces. A Valentine's burst of pink dots and stars.
- [Finishing the list](../original/src/docs/examples/confetti/03-task-done.tsx): A real use: confetti stays inside the card and goes off when the last task is ticked. Untick one and tick it again for another go.

## Accessibility

- Confetti is decoration: the pieces are aria-hidden, never focusable, and click-through (pointer-events: none). Say what happened in words too (a toast, a status line): confetti alone tells a screen reader nothing.
- Reduced motion (the OS setting, data-motion="reduced", or --ll-motion 0) throws nothing at all: no pieces, no layer.
- Pieces are removed as soon as they have faded, and the layer with them; a burst can be canceled with the function it returns, and unmounting a Confetti layer clears its pieces.
- Flight runs on the Web Animations API (off the main thread). Browsers without it simply show nothing.

Related: [sticker](sticker.md), [reveal](reveal.md), [boil](boil.md), [tear-off](tear-off.md). [All components](INDEX.md)
