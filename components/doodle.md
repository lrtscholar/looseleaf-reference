# Doodle

Margin doodles: a star, a sun, a flower, a mushroom. Line-led, with one flat fill in register. Use them in the decoration layer, on empty states and in corners of cards.

![Doodle examples](../screens/components/doodle.jpg)

## Must know

- **Set:** `name`, `size`, `accent`
- **Watch:** One or two per screen. 48 names: [NAMES](../kit/art/NAMES.md). In a toggle or button add `className="size-auto"`
- **Keep:** Redrawn per size, never scaled, so a 24 px flower is a simpler drawing than a 128 px one.

```tsx
import { Doodle } from "@/components/ui/doodle"

export function Example() {
  return <Doodle name="sun" size={96} />
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Empty states, card corners, category icons, celebration, headers.
- **Not for:** Meaning-bearing icons (icon); more than two per view.
- **Goes with:** empty, card, boil, sticker

Source: [`original/src/components/ui/doodle.tsx`](../original/src/components/ui/doodle.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/doodle.json`

## Props

**`Doodle`** An intrinsic ink svg drawn from a skeleton at the size you ask for, redrawn (not scaled) below 72 px.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` (required) | `DoodleName \| string` |  | A doodle id (`star`, `sun`, `flower`, `mushroom`...). |
| `size` | `number` | `96` | Pixels. Below 72 the 48 px redraw (silhouette and one detail, heavier line), from 72 the 96 px master, from 128 the hero tier. |
| `accent` | `Accent \| "hi" \| "kraft"` |  | Color of the accent washes, for doodles that have them. |
| `seed` | `string \| number` |  | Another seed, another hand. |
| `rotate` | `number` |  | Degrees. Corner flourishes are drawn for the top-left and turned by you. |
| `flip` | `boolean` |  | Mirror horizontally (CSS). |
| `label` | `string` |  | Accessible name. Decorative (`aria-hidden`) without it. |

## Examples to copy

- [Default](../original/src/docs/examples/doodle/01-default.tsx): 96 px: line-led, one marker fill that misses the outline, a light pencil shading in the lower right.
- [Sizes are redrawn](../original/src/docs/examples/doodle/02-sizes.tsx): Below 72 px a doodle switches to its 48 px drawing: the silhouette and one identifying detail, drawn with a heavier line.
- [In the margin](../original/src/docs/examples/doodle/03-margin.tsx): Doodles live in the decoration layer: turned a few degrees, tucked in the corner of a card, next to a title.
- [Every doodle drawn so far](../original/src/docs/examples/doodle/04-gallery.tsx): Grows by itself as the doodle batches land.

## Accessibility

- Decorative by default; give it a `label` only when it carries meaning that the surrounding text does not.

Related: [sticker](sticker.md), [icon](icon.md), [mascot](mascot.md). [All components](INDEX.md)
