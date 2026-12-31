# Bracket

A hand bracket down one side of a block: these paragraphs, this list, these three rows belong together. Square, curly or round, on either side, and it flips with the page direction.

![Bracket examples](../screens/components/bracket.jpg)

## Must know

- **Set:** `kind="curly"`, `side`, `tone`, `animate`
- **Watch:** Nothing draws itself without `animate`
- **Keep:** A brace with a tiny handwritten note at its point ("the base") explains a group better than a heading.

```tsx
import { Bracket } from "@/components/ui/bracket"

export function Example() {
  return (
    <Bracket kind="curly" tone="blue">
      <p>These two paragraphs are one idea.</p>
      <p>The bracket says so.</p>
    </Bracket>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Grouping three rows that share a price, a set of steps, related settings, a quoted passage.
- **Not for:** Around a whole page; as a border.
- **Goes with:** callout, item, table, typography

## How it behaves

Source: [`original/src/components/ui/bracket.tsx`](../original/src/components/ui/bracket.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/bracket.json`

## Props

**`Bracket`** A <div> that wraps the block and draws the bracket in its own inline padding (`ps-7` / `pe-7`) as an aria-hidden svg. The content is untouched.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `kind` | `"square" \| "curly" \| "round"` | `"square"` | A square bracket, a curly brace, or a round parenthesis. |
| `side` | `"start" \| "end"` | `"start"` | Which side of the block. Logical: start is the right side in a right-to-left page. |
| `tone` | `"ink" \| "blue" \| "red" \| "green" \| "pencil" \| "marker" \| "orange"` | `"ink"` | The pen. |
| `weight` | `"fine" \| "regular" \| "brush"` | `"regular"` | Fine-liner, felt tip or brush. |
| `inset` | `number` | `8` | How far the spine of the bracket is from the block's edge, px. |
| `animate` | `boolean` | `false` | Draw the bracket on, top to bottom, the first time the block scrolls into view. |
| `show` | `boolean` | `true` | Show or hide it. |
| `delay` | `number` |  | Milliseconds before the drawing starts. |
| `seed` | `string \| number` |  | Pins the hand. |

## Examples to copy

- [Default](../original/src/docs/examples/bracket/01-default.tsx): A square bracket down the start side of two paragraphs.
- [Kinds and sides](../original/src/docs/examples/bracket/02-kinds-and-sides.tsx): Square, curly and round; on the start side and the end side; in ink, blue and red.
- [Grouping list items](../original/src/docs/examples/bracket/03-list-group.tsx): A curly brace across three items with a note on the other side: the list is still a list.

## Accessibility

- Decorative: the bracket is aria-hidden and pointer-events-none. If grouping matters to everyone, group in the markup as well (a list, a <section>, a fieldset).
- It lives in the block's padding, so text never runs under it; change the padding with className if you move the spine (`inset`).
- Windows high contrast hides the drawing like every overlay ink.

Related: [circled](circled.md), [annotate](annotate.md), [squiggle](squiggle.md), [callout](callout.md). [All components](INDEX.md)
