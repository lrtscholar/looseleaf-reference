# Tape

A strip of masking, washi, kraft or cellophane tape, drawn: translucent, with slit lines along its edges, crinkles and torn or pinked ends. Stick it across a corner, use it as a label, or let Paper place it for you.

![Tape examples](../screens/components/tape.jpg)

## Must know

- **Set:** `kind`, `length`, `angle`
- **Watch:** Usually you want `tape` on the paper
- **Keep:** Translucent, wrinkled, with sawn, torn or pinked ends. Use one kind per screen.

```tsx
import { Tape } from "@/components/ui/tape"

<div className="relative w-64 p-6">
  <Tape kind="washi-dots" className="absolute -top-3 left-6" />
  …content
</div>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Holding a card or photo, labels on tape, a taped corner.
- **Not for:** On every card; in calm density.
- **Goes with:** card, polaroid, page

Source: [`original/src/components/ui/tape.tsx`](../original/src/components/ui/tape.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/tape.json`

## Props

**`Tape`** An intrinsic svg: its size is its `length` and `height`, so it is complete in server markup and needs no measuring. Position it with className (`absolute -top-3 left-6`).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `kind` | `"masking" \| "washi-dots" \| "washi-stripes" \| "washi-zigzag" \| "washi-gingham" \| "kraft" \| "clear"` | `"masking"` | Crepe masking tape; four printed washi patterns (dots, diagonal stripes, zigzag, gingham); gummed kraft with fiber streaks; nearly invisible cellophane. |
| `length` | `number` | `72` | Along the strip, px. |
| `height` | `number` | `22` | Across the strip, px. |
| `angle` | `number` |  | Degrees it lies at. Default: seeded within +-4. Clamped like a sheet's tilt (calm density lays every strip flat). |
| `ends` | `"saw" \| "torn" \| "straight" \| "scissor"` |  | How the strip ends. Default follows the kind: masking and kraft are torn with a sawtooth, washi is pinked, clear is straight. |
| `color` | `Accent` |  | Print color of a washi tape: tomato, tangerine, lemon, grass, teal, sky, grape or bubblegum. |
| `seed` | `string \| number` |  | Pins the drawing: the same seed always draws the same strip. |

## Examples to copy

- [Kinds](../original/src/docs/examples/tape/01-kinds.tsx): Crepe masking tape, four printed washi patterns, gummed kraft and nearly invisible cellophane. Every strip has slit lines along its edges and crinkles where it was pressed down.
- [Holding a card](../original/src/docs/examples/tape/02-on-a-card.tsx): Tape is placed with className, like any element: absolute, a little outside the sheet, turned. The strip's own angle is seeded and never more than a few degrees.
- [Ends and sizes](../original/src/docs/examples/tape/03-ends-and-sizes.tsx): Tear it, pink it, cut it straight. Any length and width; the middle stretches, the ends keep their teeth.
- [A label on tape](../original/src/docs/examples/tape/04-label-strip.tsx): Write on it: put the tape behind a line of text. The strip is decoration, so the label is real text a screen reader reads.

## Accessibility

- Tape is decoration: aria-hidden, focusable=false, pointer-events: none. Never put the only copy of information on it; a label written on tape is real text next to (not inside) the svg.
- Tape keeps its colors in Windows high contrast (it is an intrinsic ink kind).
- Its tilt collapses to zero in calm density.

Related: [paper](paper.md), [card](card.md), [sticker](sticker.md). [All components](INDEX.md)
