# Lettering

Display titles in the script font with a riso print look: ink with a second color printed a hair off register. Pure CSS text-shadow, so the words are real text at any size. No gradients, no filters.

![Lettering examples](../screens/components/lettering.jpg)

## Must know

- **Set:** `as="h1"`, `size`: sm to hero, `tone` (accents)
- **Watch:** Not `accent`. One per screen
- **Keep:** A second riso color sits a hair off register behind the ink. Pick the accent to fit the product.

```tsx
import { Lettering } from "@/components/ui/lettering"

export function Example() {
  return (
    <Lettering as="h1" size="xl" tone="teal">
      Paper Club
    </Lettering>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** One hero title, a poster, an empty-state headline, a section opener.
- **Not for:** Body text, buttons, more than one per view.
- **Goes with:** ribbon, sticker, underline

Source: [`original/src/components/ui/lettering.tsx`](../original/src/components/ui/lettering.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/lettering.json`

## Props

**`Lettering`** A heading (any element with `as`) in the script role, bold, with `ll-riso`. The offset color is a token (`--ll-riso`) set by `tone`; `calm` density and the misregistration knob bring it to zero.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `as` | `React.ElementType` | `"h2"` | The element: a heading level, or p / span for lettering that is not a heading. |
| `size` | `"sm" \| "md" \| "lg" \| "xl" \| "hero"` | `"lg"` | 30, 48, 60, 72 to 96 (responsive), and 72 to 128 px (responsive). |
| `tone` | `"marker" \| "tomato" \| "tangerine" \| "lemon" \| "grass" \| "teal" \| "sky" \| "grape" \| "bubblegum"` | `"marker"` | The second color of the print. |
| `duotone` | `same as tone` |  | A third pass in another accent, printed to the other side. |
| `wobble` | `number` | `0` | Per-word baseline jitter, 0 (typeset) to 2 (hurried). Words stay real, selectable text. |
| `seed` | `string \| number` |  | Pins the hand of the wobble. |

## Examples to copy

- [Default](../original/src/docs/examples/lettering/01-default.tsx): Ink with a marker-colored second pass, printed a hair out of register.
- [Sizes, colors, duotone and wobble](../original/src/docs/examples/lettering/02-sizes-and-colours.tsx): Five sizes; the second color is a token; a duotone print adds a third pass; wobble writes each word a hair off the baseline.
- [A poster](../original/src/docs/examples/lettering/03-poster.tsx): Hero lettering, a lead line and a sticker on a sheet of paper.

## Accessibility

- A real heading (or the element you choose): headings keep their level and outline. The offset color is decoration; the ink text has 14:1 contrast on paper.
- Use one Lettering as the page's h1 at most; for repeated display text prefer p or span.
- The riso offset is a text-shadow, so it scales with the text, follows the density knob (calm = none) and disappears in Windows high contrast.

Related: [typography](typography.md), [signature](signature.md), [handwritten](handwritten.md), [quote](quote.md). [All components](INDEX.md)
