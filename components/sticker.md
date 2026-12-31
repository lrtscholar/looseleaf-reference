# Sticker

Die-cut vinyl stickers: the art with a white border, a cut line, a soft shadow and, if you like, a peeled corner. Status badges (done, sale) are generated; the rest are drawn by hand.

![Sticker examples](../screens/components/sticker.jpg)

## Must know

- **Set:** `name`, `size`, `rotate`, `peel`
- **Watch:** Cross an edge. Two per screen. 96 names: [NAMES](../kit/art/NAMES.md)
- **Keep:** White die-cut border, a peeled corner option, slapped across a card's corner at a tilt.

```tsx
import { Sticker } from "@/components/ui/sticker"

export function Example() {
  return <Sticker name="done" size={96} peel />
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** A finished badge, playful accents, category art, onboarding.
- **Not for:** Interface icons; more than three per view.
- **Goes with:** card, sticky-note, polaroid

Source: [`original/src/components/ui/sticker.tsx`](../original/src/components/ui/sticker.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/sticker.json`

## Props

**`Sticker`** An intrinsic ink svg. The border is a fat round-join stroke of the silhouette, defined once and reused; the shadow is a CSS filter.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` (required) | `StickerName \| string` |  | A sticker id (`done`, `sale`, `cursor-click`, `hand-point-right`...). Stamp ids render as flat stamps. |
| `size` | `number` | `96` | Pixels of the art; the border is added around it. Below 80 the 64 px redraw, from 128 the extras. |
| `peel` | `boolean \| number` | `false` | Fold the lower-right corner over. `true` picks a size from the sticker; a number is the fold in px. Works for any silhouette. |
| `rotate` | `number \| "auto"` | `"auto"` | Degrees, or a small seeded tilt that `density="calm"` flattens. |
| `border` | `number` |  | White border width in px (default 7.5% of the size, 3.5 to 8). |
| `shadow` | `boolean` | `true` | The soft drop shadow (`ll-drop-sticker`, a CSS filter). |
| `seed` | `string \| number` |  | Another seed, another hand (and another auto tilt). |
| `label` | `string` |  | Accessible name. Decorative (`aria-hidden`) without it. |

## Examples to copy

- [Default](../original/src/docs/examples/sticker/01-default.tsx): Die-cut vinyl: a white border, a cut line, a soft shadow and a small seeded tilt. Badges like Done and Sale are generated; the rest are drawn.
- [Peeled corner](../original/src/docs/examples/sticker/02-peel.tsx): `peel` folds the lower-right corner over along a line perpendicular to the diagonal, whatever the silhouette. A number is the fold in px.
- [Slapped on a card](../original/src/docs/examples/sticker/03-on-a-card.tsx): A sticker on an index card. Size it small and it switches to its 64 px redraw.
- [Every sticker drawn so far](../original/src/docs/examples/sticker/04-gallery.tsx): One shelf per batch, and it grows by itself as new batches land. Only the open shelf is on the page, so a gallery of nearly ninety stickers stays light.

## Accessibility

- Decorative by default. A badge that carries meaning (Done, Sale) should sit next to real text or be given a `label`.

Related: [doodle](doodle.md), [stamp](stamp.md), [icon](icon.md). [All components](INDEX.md)
