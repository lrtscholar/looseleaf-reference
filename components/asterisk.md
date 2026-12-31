# Asterisk

Hand-drawn footnote marks: an asterisk, a star, a dagger or a double dagger, in red pencil, sized like a superscript after the word they belong to. Give it a label and an href and it links to the footnote.

![Asterisk examples](../screens/components/asterisk.jpg)

## Must know

- **Set:** `mark`, `tone`, `href`, `label`
- **Watch:** Give `label` when it links to a note
- **Keep:** Red pencil, larger than type would set it. A big one beside a price is a deliberate accent.

```tsx
import { Asterisk } from "@/components/ui/asterisk"

export function Example() {
  return (
    <p>
      Free shipping<Asterisk label="footnote 1" href="#fn1" />
    </p>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Prices with conditions, estimated figures, required legends, sources under a chart.
- **Not for:** Required fields (Label draws its own star).
- **Goes with:** typography, table, card

## How it behaves

- A drawn asterisk that grows on hover (120 ms) and leads to its footnote. The same mark, in red, means "required".

Timings used: hover 120 ms.

Source: [`original/src/components/ui/asterisk.tsx`](../original/src/components/ui/asterisk.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/asterisk.json`

## Props

**`Asterisk`** A <span> holding the drawn mark. Children come first and the mark follows them: <Asterisk>fine print</Asterisk>. The glyph is intrinsic art (kept in Windows high contrast) drawn once per seed.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `mark` | `"asterisk" \| "star" \| "dagger" \| "double-dagger"` | `"asterisk"` | Which mark. |
| `tone` | `"red" \| "ink" \| "blue" \| "pencil"` | `"red"` | The pen color of the mark. |
| `label` | `string` |  | The accessible name ("footnote 1"). Without it the mark is decoration and hidden from assistive technology. |
| `href` | `string` |  | Turns the mark into a link to the footnote. Its accessible name is `label`, or "footnote". |
| `seed` | `string \| number` |  | Pins the hand of the strokes. |

## Examples to copy

- [Default](../original/src/docs/examples/asterisk/01-default.tsx): A red-pencil asterisk after a word, raised like a superscript.
- [Marks and pens](../original/src/docs/examples/asterisk/02-marks-and-pens.tsx): Asterisk, star, dagger and double dagger; red, ink, blue and pencil. Text inside comes first and the mark follows it.
- [A price with a footnote](../original/src/docs/examples/asterisk/03-price-footnote.tsx): The mark is a link (with a name) to the footnote at the foot of the card, sized to the 36 px price it follows.

## Accessibility

- Decorative by default (aria-hidden). With `label` it is role="img" with that name; with `label` and `href` it is a real link (its hit area is 24 px or more).
- A footnote mark points at a footnote: keep the footnote in text, and link the two (`href="#fn1"` here and an id on the note).
- Sized in em, so it follows the text it sits in. Kept in Windows high contrast as a drawn glyph.

Related: [label](label.md), [annotate](annotate.md), [tally](tally.md). [All components](INDEX.md)
