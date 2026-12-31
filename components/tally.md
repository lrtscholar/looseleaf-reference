# Tally

A count as tally marks, 1 to 99: bundles of four struck through by a fifth. The number is the accessible name, the box is exactly as big as the marks, and it is drawn on the server.

![Tally examples](../screens/components/tally.jpg)

## Must know

- **Set:** `count`, `size`, `tone`, `label`
- **Watch:** Avoid `animate` for a count people need at once. Leave `animate` off a count people need at once. For one that grows: `TallyUp` in extras
- **Keep:** Four strokes and a fifth through them. Written in marker for the current period and pencil for the past.

```tsx
import { Tally } from "@/components/ui/tally"

export function Example() {
  return (
    <p>
      Votes for tea: <Tally count={12} label="12 votes for tea" />
    </p>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Streaks, visits, votes, small counts, position in a set.
- **Not for:** Numbers over about thirty; exact money.
- **Goes with:** item, card, carousel, progress

## How it behaves

- Counts are pencil strokes; **the fifth stroke crosses the other four**. No two strokes are alike.
- With `animate` (off by default), when it first scrolls into view the strokes are **drawn one after another**.
- Use it for small counts people build up themselves (votes, times read, steps done). Keep a number for screen readers.

![Drawing](../screens/interactions/tally-draw.jpg)

Source: [`original/src/components/ui/tally.tsx`](../original/src/components/ui/tally.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/tally.json`

## Props

**`Tally`** A <span role="img" aria-label="7"> whose box is the marks' own footprint, so it sits in a line of text or a table cell without shifting anything.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `count` (required) | `number` |  | The number to show, clamped to 0..99 and rounded down. |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` | Height of the strokes: sm 14 px, md 22, lg 34, or a number of px. |
| `tone` | `"ink" \| "blue" \| "red" \| "green" \| "pencil" \| "marker" \| "orange"` | `"ink"` | The pen. |
| `weight` | `"fine" \| "regular" \| "brush"` | `"regular"` | Fine-liner, felt tip or brush. |
| `label` | `string` |  | The accessible name. Default: the number. Say what is counted: "7 votes". |
| `animate` | `boolean` | `false` | Wipe the marks on, left to right, the first time they scroll into view. |
| `show` | `boolean` | `true` | Show or hide them. |
| `delay` | `number` |  | Milliseconds before the drawing starts. |
| `seed` | `string \| number` |  | Pins the hand. |

## Examples to copy

- [Default](../original/src/docs/examples/tally/01-default.tsx): Seven: one bundle struck through and two more. `size` takes sm, md, lg or a number of pixels. The number is what a screen reader hears.
- [Counts, sizes and pens](../original/src/docs/examples/tally/02-counts-and-sizes.tsx): Add a mark and watch the bundles build. Sizes sm, md, lg; ink, blue, red and pencil pens.
- [A vote board](../original/src/docs/examples/tally/03-vote-board.tsx): Tallies beside the words they count. Each has its own accessible name (\"12 votes for tea\").

## Accessibility

- role="img" with aria-label set to the number (or your label): a screen reader hears "7", not seven strokes. Add the counted thing in visible text nearby.
- The marks are the only place the number is shown as a drawing, so the svg is kept in Windows high contrast (as system colors).
- Right-to-left pages start the first bundle on the right.
- Reduced motion zeroes the wipe.

Related: [badge](badge.md), [annotate](annotate.md), [asterisk](asterisk.md). [All components](INDEX.md)
