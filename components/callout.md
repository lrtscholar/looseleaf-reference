# Callout

A note in the margin: a few handwritten words and a hand arrow pointing at the thing they are about. It is an ordinary box, so put it where it belongs with a class: float it into the margin, absolutely position it, or drop it in a grid cell.

![Callout examples](../screens/components/callout.jpg)

## Must know

- **Set:** `direction="up-left"` (where the arrow points), `tone`
- **Watch:** Not `from`
- **Keep:** A few words in blue handwriting and an arrow that points at the thing. "best day!" beside a circled bar is the signature move of this style.

```tsx
import { Callout } from "@/components/ui/callout"

export function Example() {
  return (
    <p className="pe-56">
      The good bits get a swipe of yellow.
      <Callout className="float-end clear-end -me-56 w-48">the best line</Callout>
    </p>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** First-run hints, explaining a number, a note beside a form field, marketing margins.
- **Not for:** Error text or anything a person must read to continue.
- **Goes with:** arrow, chart, field, card

## How it behaves

Timings used: sheet 300 ms.

Source: [`original/src/components/ui/callout.tsx`](../original/src/components/ui/callout.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/callout.json`

## Props

**`Callout`** A <span role="note"> with the words (written with a little per-word jitter) and an Arrow. `direction` is where the arrow POINTS, so a note on the right of a paragraph points left. The words sit on the arrow's tail side.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `direction` | `"left" \| "right" \| "up" \| "down" \| "up-left" \| "up-right" \| "down-left" \| "down-right"` | `"left"` | Where the arrow points, so where the thing you are talking about is. |
| `curve` | `"straight" \| "curved" \| "curl"` | `"curved"` | The shaft of the arrow. |
| `head` | `"v" \| "two" \| "open" \| "solid" \| "none"` | `"v"` | The arrowhead. |
| `tone` | `"blue" \| "ink" \| "red" \| "green" \| "pencil" \| "marker" \| "orange"` | `"blue"` | The pen of the arrow. Blue felt is the reserved "you" ink and the natural one for notes. |
| `weight` | `"fine" \| "regular" \| "brush"` | `"regular"` | Fine-liner, felt tip or brush. |
| `bend` | `"up" \| "down"` | `"up"` | Which way a curved arrow bulges. |
| `arrow` | `boolean` | `true` | Draw the arrow. Without it the callout is just handwritten words. |
| `arrowClassName` | `string` | `"h-10 w-14"` | Sizes the arrow. |
| `animate` | `boolean` | `false` | Write the note on when it first scrolls into view: the words fade in, the arrow draws itself. |
| `show` | `boolean` | `true` | Show or hide the note. |
| `delay` | `number` |  | Milliseconds before the note starts to appear. |
| `seed` | `string \| number` |  | Pins the hand of the words and the arrow. |

## Examples to copy

- [Default](../original/src/docs/examples/callout/01-default.tsx): Handwritten words and an arrow that points left, at whatever is to their left.
- [Eight directions](../original/src/docs/examples/callout/02-directions.tsx): The arrow points where you say; the words sit on its tail.
- [In the margin of a paragraph](../original/src/docs/examples/callout/03-margin-notes.tsx): Float a callout into the page's padding (`float-end clear-end -me-56`) right after the words it is about: it lands on that line, whatever the width. Below md they are hidden.
- [A hint on a form](../original/src/docs/examples/callout/04-onboarding.tsx): Positioned with className over a form: a hint that points at the field it is about, that writes itself on when the form scrolls into view and goes away when you dismiss it.

## Accessibility

- role="note": announced as a note. The words are real text; the arrow is aria-hidden.
- A margin note should add to the page, not carry it: keep the essential information in the main text.
- The margin pattern (`float-end clear-end -me-56 w-48`) needs room in the page's padding; below the md breakpoint hide it (`max-md:hidden`) or let it flow.
- Per-word jitter is switched off by calm density and reduced motion; the arrow draws on with the same rules as Arrow.

Related: [arrow](arrow.md), [annotate](annotate.md), [handwritten](handwritten.md), [bracket](bracket.md). [All components](INDEX.md)
