# Circled

A hand loop around a word or phrase: a circle that overshoots where it started, a box, or a pair of square brackets. It can be written on as it scrolls into view.

![Circled examples](../screens/components/circled.jpg)

## Must know

- **Set:** `tone`, `shape`, `animate`
- **Watch:** Bleeds 8 px: add `ms-3 me-3`. Stretches as a direct child of a flex or grid box: wrap in a `<p>`
- **Keep:** The loop overshoots where it started, like a real pen. In a headline, circle a single word ("Good to see you again").

```tsx
import { Circled } from "@/components/ui/circled"

export function Example() {
  return (
    <p>
      Please reply by <Circled tone="red">Friday</Circled>.
    </p>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** The answer, the total, the word in a headline, the date that matters.
- **Not for:** Buttons; more than one per sentence.
- **Goes with:** receipt, typography, chart, table

## How it behaves

Source: [`original/src/components/ui/circled.tsx`](../original/src/components/ui/circled.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/circled.json`

## Props

**`Circled`** A <span> (or your own element with asChild) that hosts ONE drawing for the whole phrase, in front of the words. For a phrase that wraps, prefer the box or the brackets.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `shape` | `"circle" \| "box" \| "brackets"` | `"circle"` | A loop that overshoots, a hand box, or square brackets on both sides. |
| `tone` | `"ink" \| "blue" \| "red" \| "green" \| "pencil" \| "marker" \| "orange"` | `"ink"` | The pen. Red felt is the teacher's circle. |
| `weight` | `"fine" \| "regular" \| "brush"` | `"regular"` | Fine-liner, felt tip or brush pen. |
| `bleed` | `number` | `2` | How many px the mark stands off the writing, on every side (0 to 16). A loop already hugs one line of text, close enough to leave the words either side alone; raise it for a roomier ring, or for a mark that shares a line with a bigger neighbor. |
| `animate` | `boolean` | `false` | Write the loop on, following the stroke, the first time it scrolls into view. |
| `show` | `boolean` | `true` | Show or hide the mark. With animate, turning it on plays the draw-on. |
| `delay` | `number` |  | Milliseconds to wait before drawing on. |
| `seed` | `string \| number` |  | Pins the hand. |
| `asChild` | `boolean` | `false` | Render the mark on your own child element. |

## Examples to copy

- [Default](../original/src/docs/examples/circled/01-default.tsx): A loop around a word. It overshoots where it started, like a hand that did not quite stop.
- [Shapes and pens](../original/src/docs/examples/circled/02-shapes.tsx): A circle, a box and a pair of brackets; ink, blue, red and a brush pen.
- [The answer key](../original/src/docs/examples/circled/03-answer-key.tsx): Mark the right answer, written on with the pen. The circle is decoration: the answer is also given in words.
- [A word in a title, and bleed](../original/src/docs/examples/circled/04-title-and-bleed.tsx): The loop hugs one line of writing: a short word in a display title keeps clear of the lines above and below. bleed sets how far it stands off.

## Accessibility

- The words are ordinary text; the loop is aria-hidden and pointer-events-none, so it never blocks a click on a link or button inside.
- If the circle carries meaning (the correct answer, the item to check) say so in text as well; a drawing alone is not announced.
- Until the drawing exists a thin outline shows; in Windows high contrast a real outline is shown instead of the drawing.

Related: [annotate](annotate.md), [underline](underline.md), [highlight](highlight.md), [arrow](arrow.md). [All components](INDEX.md)
