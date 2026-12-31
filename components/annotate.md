# Annotate

One component for every mark, in the spirit of RoughNotation: put a highlight, an underline, a circle, a box, brackets, a strike, a cross-out or a scribble on real words, and draw it on when it scrolls into view.

![Annotate examples](../screens/components/annotate.jpg)

## Must know

- **Set:** `type`: highlight, underline, circle, box, brackets; `color`, `animate`
- **Watch:** Nothing draws itself without `animate`
- **Keep:** Marks draw themselves on in order when they scroll into view, one after the other, as a person would mark a page.

```tsx
import { Annotate } from "@/components/ui/annotate"

export function Example() {
  return (
    <p>
      Read <Annotate type="circle" color="red" animate>this</Annotate> twice, and{" "}
      <Annotate type="highlight" animate>underline nothing</Annotate>.
    </p>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Reader highlights, editor review, product tours, marking the changed value on a dashboard.
- **Not for:** More than two or three marks in one view; replacing real emphasis in body copy.
- **Goes with:** callout, arrow, typography, chart

## How it behaves

- Pressing Review draws the marks on the text in turn: a black scribble hides two words, a red cross goes over a passage, blue brackets hold the lines to keep.
- Every mark sits on top of the words and overshoots them. The text under it does not move.
- Clear takes them all off again.

![Marks](../screens/interactions/annotate-marks.jpg)

Source: [`original/src/components/ui/annotate.tsx`](../original/src/components/ui/annotate.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/annotate.json`

## Props

**`Annotate`** Renders the matching mark (Highlight, Underline, Circled, Strike or Scribble) for `type`, so every behavior of those applies: the words stay text, the drawing is aria-hidden and follows line breaks, and `animate` writes it on the first time it scrolls into view.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `type` (required) | `"highlight" \| "underline" \| "circle" \| "box" \| "brackets" \| "strike-through" \| "crossed-off" \| "scribble"` |  | Which mark to put on the words. |
| `color` | `HighlightTone \| MarkPen` |  | For highlight: yellow, pink, green, blue, orange, lilac or teal. For everything else: ink, blue, red, green, pencil, marker or orange. |
| `weight` | `"fine" \| "regular" \| "brush"` | `"regular"` | Fine-liner, felt tip or brush pen (a highlighter is held light, regular or heavy). |
| `kind` | `"single" \| "double" \| "wavy" \| "scribble"` | `"single"` | The line of an underline. Ignored by the other types. |
| `show` | `boolean` | `true` | Show or hide the mark. With animate, turning it on plays the draw-on again. |
| `animate` | `boolean` | `false` | Hold the mark back and draw it on the first time the words scroll into view. Reduced motion just shows it. |
| `delay` | `number` |  | Milliseconds before the drawing starts. |
| `seed` | `string \| number` |  | Pins the hand. Default: derived from useId(), so server and client draw the same marks. |

## Examples to copy

- [Playground: a reader](../original/src/docs/examples/annotate/01-playground.tsx): One paragraph annotated the way a reader does it: a circle, two highlighters, a red underline, a struck phrase, a wavy line and margin notes with arrows. Switch each on and off, or replay the whole page being marked up.
- [Every type](../original/src/docs/examples/annotate/02-every-type.tsx): The eight marks side by side. Each is a real component underneath (Highlight, Underline, Circled, Strike, Scribble) with the same props.
- [Colors and weights](../original/src/docs/examples/annotate/03-colours.tsx): A highlighter takes a tone; every other mark takes a pen. Fine-liner, felt tip or brush.
- [An editor](../original/src/docs/examples/annotate/04-review.tsx): Turn the review on and the draft is marked up in sequence: words crossed out, a phrase scribbled, another bracketed. Nothing is removed from the text.

## Accessibility

- The words are ordinary text: selectable, copyable, found by search and read in order. Every drawing is aria-hidden and pointer-events-none.
- A mark that carries meaning (the right answer, a price that changed) needs the meaning in words as well; a drawing alone is not announced.
- Highlight is a <mark>, strike-through is an <s>. Before the drawing exists, without JavaScript, and in Windows high contrast, the browser's own decoration shows instead.
- Reduced motion (or data-motion="reduced") zeroes the draw-on: marks simply appear.

Related: [highlight](highlight.md), [underline](underline.md), [circled](circled.md), [strike](strike.md), [scribble](scribble.md), [callout](callout.md), [arrow](arrow.md). [All components](INDEX.md)
