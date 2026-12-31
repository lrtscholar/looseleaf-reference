# Arrow

A hand-drawn arrow that points where you tell it: one of eight directions inside its own box, or straight at another element on the page. Straight, curved, or with a loop-the-loop, five heads, and an optional label.

![Arrow examples](../screens/components/arrow.jpg)

## Must know

- **Set:** `direction`, `curve`, `tone`, `pointAt={ref}`
- **Watch:** The prop is `pointAt`, not `to`
- **Keep:** Give it `pointAt` (a ref or selector) and it finds that element. The loop-the-loop shaft is the friendly one; use it once per screen.

```tsx
import { Arrow } from "@/components/ui/arrow"

export function Example() {
  return (
    <div className="flex items-center">
      <span>Start here</span>
      <Arrow direction="right" curve="curved" tone="blue" />
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Onboarding hints, "start here" on an empty screen, linking a note to a chart point.
- **Not for:** Decoration that points at nothing; navigation arrows (use icon).
- **Goes with:** callout, empty, chart, button

## How it behaves

Source: [`original/src/components/ui/arrow.tsx`](../original/src/components/ui/arrow.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/arrow.json`

## Props

**`Arrow`** A <span> that fills its box (`className` sizes it, default 80 x 40) with the drawing. Text inside becomes a label, real text placed outside the tail. The svg is aria-hidden and never takes a click.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `direction` | `"right" \| "left" \| "up" \| "down" \| "up-right" \| "up-left" \| "down-right" \| "down-left"` | `"right"` | Which way it points, inside its own box. |
| `curve` | `"straight" \| "curved" \| "curl"` | `"straight"` | A straight shaft, one lazy arc, or an arc with a loop-the-loop. |
| `head` | `"v" \| "two" \| "open" \| "solid" \| "none"` | `"v"` | The arrowhead: two strokes joined, two loose strokes, an open V, a filled triangle, or none. |
| `tone` | `"ink" \| "blue" \| "red" \| "green" \| "pencil" \| "marker" \| "orange"` | `"ink"` | The pen. Blue felt is the reserved "you" ink. |
| `weight` | `"fine" \| "regular" \| "brush"` | `"regular"` | Fine-liner, felt tip or brush. |
| `bend` | `"up" \| "down"` | `"up"` | Which way a curved shaft bulges: toward the top (the left for a vertical arrow) or the bottom (the right). |
| `pointAt` | `RefObject<Element> \| Element \| string` |  | Aim at another element (a ref, an element or a CSS selector). The arrow leaves the middle of its own box and stops `gap` px short of the target, wherever that is; it follows layout changes. |
| `gap` | `number` | `6` | With pointAt, how far short of the target the head stops, px. |
| `mirror` | `boolean` | `true` | Flip horizontal directions in a right-to-left page, so "next" keeps meaning onwards. |
| `animate` | `boolean` | `false` | Draw the arrow on, shaft first, the first time it scrolls into view. |
| `show` | `boolean` | `true` | Show or hide it. |
| `delay` | `number` |  | Milliseconds before the drawing starts. |
| `seed` | `string \| number` |  | Pins the hand. |

## Examples to copy

- [Default](../original/src/docs/examples/arrow/01-default.tsx): A straight arrow in its 80 x 40 box. The tail sits a hair lower than the head, like a real one.
- [Directions, shafts and heads](../original/src/docs/examples/arrow/02-directions-and-curves.tsx): Eight directions, each straight and curved; then the curl and the five heads.
- [Pointing at an element](../original/src/docs/examples/arrow/03-point-at.tsx): Give it a ref (or a selector) and the arrow leaves its small box and stops just short of the target, wherever the layout puts it. Resize the window and it follows.
- [With a label](../original/src/docs/examples/arrow/04-labelled.tsx): Text inside an Arrow is its label: real handwritten text, placed outside the tail on the side the arrow leaves from. Here it leaves the note at the top right and lands on the signature line.

## Accessibility

- Decorative: the drawing is aria-hidden and pointer-events-none. If the arrow says something ("start here"), put it in text; a label given as children is real text.
- It never affects layout: the box is yours, the drawing may spill 14 px beyond it (or as far as the target with pointAt).
- Windows high contrast hides the drawing, like every overlay ink; the label stays.
- Reduced motion zeroes the draw-on.

Related: [callout](callout.md), [annotate](annotate.md), [circled](circled.md), [bracket](bracket.md). [All components](INDEX.md)
