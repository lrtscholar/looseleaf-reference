# Quote

A pull quote with big hand-drawn quotation marks and an attribution. A real figure, blockquote and figcaption, with marker or felt marks drawn in the gutters: an opening pair at the top, a closing pair at the bottom.

![Quote examples](../screens/components/quote.jpg)

## Must know

- **Set:** `size`, `rule` on `QuoteText`
- **Keep:** The marks are big and drawn in marker or blue felt in the gutters. Finish with a Signature.

```tsx
import { Quote, QuoteAttribution, QuoteText } from "@/components/ui/quote"

export function Example() {
  return (
    <Quote>
      <QuoteText>The best time to write it down was when it happened.</QuoteText>
      <QuoteAttribution>Ada, in the margin of a book</QuoteAttribution>
    </Quote>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Testimonials, article pull quotes, daily quote.
- **Not for:** Quoting code or logs.
- **Goes with:** page, signature, index-card

## How it behaves

Source: [`original/src/components/ui/quote.tsx`](../original/src/components/ui/quote.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/quote.json`

## Props

**`Quote`** The <figure> that holds a quotation and its attribution.

**`QuoteText`** The <blockquote> (accepts `cite`) and the ink host: the marks are drawn in its inline padding, which grows with `size`. The browser's own opening quotation mark stands in until the drawing exists.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | The size of the quotation marks (24, 32 or 46 px) and the room they get. |
| `tone` | `"marker" \| "ink" \| "blue" \| "red" \| "green" \| "pencil" \| "orange"` | `"marker"` | The pen of the marks. Marker is the terracotta felt. |
| `weight` | `"fine" \| "regular" \| "brush"` | `"regular"` | How heavy the strokes are. |
| `rule` | `boolean` | `false` | A quiet pencil rule down the start edge between the pairs of marks. |
| `animate` | `boolean` | `false` | Draw the marks on the first time the quotation scrolls into view. |
| `show` | `boolean` | `true` | Show or hide the marks. |
| `delay` | `number` |  | Milliseconds before the drawing starts. |
| `seed` | `string \| number` |  | Pins the hand. |

**`QuoteAttribution`** The <figcaption>: who said it. An em dash is added before it by CSS.

## Examples to copy

- [Default](../original/src/docs/examples/quote/01-default.tsx): A pull quote: marker marks in the gutters, the words in the script font, the source below.
- [Sizes, pens and the rule](../original/src/docs/examples/quote/02-sizes-and-pens.tsx): Three sizes of marks (the padding grows with them), felt pens instead of marker, and a pencil rule down the edge that runs between the marks of a longer quotation.
- [A testimonial card](../original/src/docs/examples/quote/03-testimonial.tsx): A quote on a taped index card with the customer's signature under it: three hand-made parts that share a pen. The words sit on the card's printed rules.

## Accessibility

- Real semantics: <figure> > <blockquote cite> + <figcaption>. Assistive technology announces a quotation and its source.
- The quotation marks are drawings (aria-hidden), not characters in the text, so they are not read aloud or copied with the words.
- The marks live in the blockquote's padding and never overlap the words; RTL mirrors the whole drawing.
- Reduced motion zeroes the draw-on.

Related: [typography](typography.md), [signature](signature.md), [lettering](lettering.md), [handwritten](handwritten.md). [All components](INDEX.md)
