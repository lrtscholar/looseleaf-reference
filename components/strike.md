# Strike

A red pencil through real words: one line, two lines, or a cross-out. The text stays readable and real underneath, so a price that was 49 can still be copied and read by a screen reader.

![Strike examples](../screens/components/strike.jpg)

## Must know

- **Set:** `tone`, `kind`, `show`, `animate`
- **Watch:** `show={done}` turns it on and off
- **Keep:** Red pencil runs a little past the words. Draw it after the tick.

```tsx
import { Strike } from "@/components/ui/strike"

export function Example() {
  return (
    <p>
      Was <Strike>$49</Strike>, now $29.
    </p>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Old prices, finished tasks, edits.
- **Not for:** Deleting without a label for screen readers.
- **Goes with:** checkbox, receipt, badge

## How it behaves

- Ticking a task **draws a red line through its words** from left to right, starting just before the first letter and overshooting the last.
- Other kinds: a double line, a zigzag, and an old price crossed out.

![Drawing](../screens/interactions/strike-draw.jpg)

Source: [`original/src/components/ui/strike.tsx`](../original/src/components/ui/strike.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/strike.json`

## Props

**`Strike`** A <s> (or your own element with asChild) that hosts the drawing, in front of the words. One line per line of the phrase; a cross-out is one X over the whole phrase.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `kind` | `"single" \| "double" \| "cross"` | `"single"` | One line, two lines, or two long diagonals across the phrase. |
| `tone` | `"red" \| "ink" \| "blue" \| "green" \| "pencil" \| "marker" \| "orange"` | `"red"` | The pen. Red is a waxy colored pencil. |
| `weight` | `"fine" \| "regular" \| "brush"` | `"regular"` | Fine-liner, regular or brush. |
| `animate` | `boolean` | `false` | Draw the line on the first time it scrolls into view. |
| `show` | `boolean` | `true` | Show or hide the line. With animate, turning it on plays the draw-on. |
| `delay` | `number` |  | Milliseconds to wait before drawing on. |
| `seed` | `string \| number` |  | Pins the hand. |
| `asChild` | `boolean` | `false` | Render the line on your own child element. |

## Examples to copy

- [Default](../original/src/docs/examples/strike/01-default.tsx): Red pencil through the old plan. The line tilts a little and pokes out past both ends.
- [Kinds and pens](../original/src/docs/examples/strike/02-kinds.tsx): A single line, a double line, a cross-out over the whole phrase, and other pens.
- [A price that dropped](../original/src/docs/examples/strike/03-price.tsx): The old price stays in the text (and in the accessibility tree as <s>), so nothing is lost to a screen reader; the card says what changed.
- [A to-do list](../original/src/docs/examples/strike/04-todo.tsx): Tick a box and the task is struck through in red pencil, drawn on as you tick it.

## Accessibility

- A real <s> element, which browsers and many screen readers treat as content that is no longer accurate. Say what changed in the surrounding text ("was", "now") rather than relying on the line alone.
- When the line is only decoration (a ticked-off task whose state a checkbox already announces) use `asChild` on a <span>, so the words are not marked as deleted for everyone, and `show` for the on and off states; with `show={false}` the native line-through is hidden too.
- The text underneath stays selectable and copyable; the drawing is aria-hidden and pointer-events-none.
- Before the drawing exists and in Windows high contrast the browser's own line-through is shown.

Related: [scribble](scribble.md), [underline](underline.md), [highlight](highlight.md), [annotate](annotate.md). [All components](INDEX.md)
