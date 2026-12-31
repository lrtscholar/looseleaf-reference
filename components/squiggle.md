# Squiggle

A hand-drawn divider: a wave, a zig-zag, a row of loops, scallops, dashes or dots, drawn to fit whatever width or height you give it. Same semantics as a separator.

![Squiggle examples](../screens/components/squiggle.jpg)

## Must know

- **Set:** `kind`, `tone`
- **Keep:** Six waves: wavy, zigzag, loops, scallops, dashes, dots.

```tsx
import { Squiggle } from "@/components/ui/squiggle"

export function Example() {
  return (
    <div>
      <p>Before.</p>
      <Squiggle kind="loops" tone="blue" className="my-4" />
      <p>After.</p>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** A soft break in a letter, article or card.
- **Not for:** Tables and forms (separator).
- **Goes with:** page, card, typography

## How it behaves

Source: [`original/src/components/ui/squiggle.tsx`](../original/src/components/ui/squiggle.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/squiggle.json`

## Props

**`Squiggle`** A <div> that fills its box with one drawn line along its long side. Full width and 16 px high by default; a vertical one is 16 px wide and as high as its container.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `kind` | `"wavy" \| "zigzag" \| "loops" \| "scallops" \| "dashes" \| "dots"` | `"wavy"` | The pattern of the line. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Along the width or the height of the box. |
| `decorative` | `boolean` | `true` | true: role="none", hidden from assistive technology. false: a real separator with aria-orientation. |
| `tone` | `"ink" \| "blue" \| "red" \| "green" \| "pencil" \| "marker" \| "orange"` | `"ink"` | The pen. |
| `weight` | `"fine" \| "regular" \| "brush"` | `"regular"` | Fine-liner, felt tip or brush. |
| `animate` | `boolean` | `false` | Draw the line on, along its length, the first time it scrolls into view. |
| `show` | `boolean` | `true` | Show or hide it. |
| `delay` | `number` |  | Milliseconds before the drawing starts. |
| `seed` | `string \| number` |  | Pins the hand. |

## Examples to copy

- [Default](../original/src/docs/examples/squiggle/01-default.tsx): A wavy line across the width, between two paragraphs.
- [Six kinds, and vertical](../original/src/docs/examples/squiggle/02-kinds.tsx): Wave, zig-zag, loops, scallops, dashes and dots; then the same patterns standing up.
- [Between sections of a card](../original/src/docs/examples/squiggle/03-section-divider.tsx): A real separator (decorative={false}) that draws itself on when the card scrolls into view.

## Accessibility

- Decorative by default (role="none"), like Radix's Separator; pass decorative={false} to expose it as a separator (with aria-orientation) between sections that really are distinct.
- The drawing is aria-hidden and pointer-events-none; it is redrawn when the box is resized. Windows high contrast hides it (a decorative divider loses nothing).
- Cost grows with length: about 3 KB for 420 px in a single pull; keep very long dividers (over 1200 px) to `dots` or `dashes`.

Related: [separator](separator.md), [underline](underline.md), [bracket](bracket.md). [All components](INDEX.md)
