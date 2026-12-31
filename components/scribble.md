# Scribble

Words scribbled out with tight back-and-forth strokes, like a note someone changed their mind about. A look, not a redaction: the text underneath stays in the DOM.

![Scribble examples](../screens/components/scribble.jpg)

## Must know

- **Set:** `tone`, `animate`
- **Watch:** Nothing draws itself without `animate`
- **Keep:** Tight back-and-forth strokes with the ends poking out.

```tsx
import { Scribble } from "@/components/ui/scribble"

export function Example() {
  return (
    <p>
      The plan is <Scribble>very secret</Scribble> a surprise.
    </p>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** A changed mind, spoilers, playful edits.
- **Not for:** Hiding private data: the text is still in the page.
- **Goes with:** strike, annotate

## How it behaves

Source: [`original/src/components/ui/scribble.tsx`](../original/src/components/ui/scribble.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/scribble.json`

## Props

**`Scribble`** A <span> (or your own element with asChild) that hosts a scribble per line, in front of the words.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tone` | `"ink" \| "red" \| "blue" \| "green" \| "pencil" \| "marker" \| "orange"` | `"ink"` | The pen. |
| `weight` | `"fine" \| "regular" \| "brush"` | `"regular"` | Fine scribbles are light and leave the words legible; regular and brush are dense. |
| `animate` | `boolean` | `false` | Scribble it out the first time it scrolls into view. |
| `show` | `boolean` | `true` | Show or hide the scribble. |
| `delay` | `number` |  | Milliseconds to wait before scribbling. |
| `seed` | `string \| number` |  | Pins the hand. |
| `asChild` | `boolean` | `false` | Render the scribble on your own child element. |

## Examples to copy

- [Default](../original/src/docs/examples/scribble/01-default.tsx): A word scribbled out in ink. The strokes lean, vary in pitch and spill past the letters.
- [Pens](../original/src/docs/examples/scribble/02-pens.tsx): Ink brush, a fine liner that leaves the words readable, red felt, blue felt and soft pencil: one change of mind each.
- [An edited draft](../original/src/docs/examples/scribble/03-edited-draft.tsx): Scribbles, strikes and a highlight on the same page: an editor's pass over a paragraph.

## Accessibility

- Never scribble out a secret: the text is still in the DOM, still selectable, still read by a screen reader. Remove sensitive text from the page instead.
- The drawing is aria-hidden and pointer-events-none. Before it exists, and in Windows high contrast, the browser's own line-through is shown.

Related: [strike](strike.md), [highlight](highlight.md), [underline](underline.md). [All components](INDEX.md)
