# Rating

Stars, hearts or suns somebody drew, where you pick how many are filled. Hover previews, half steps are optional, and it is a real radio group (arrow keys, form value), or a plain read-only display with a text alternative. New in Looseleaf: shadcn has no rating.

![Rating examples](../screens/components/rating.jpg)

## Must know

- **Set:** `value`, `onValueChange`, `icon` (star, heart, sun), `readOnly`
- **Keep:** Stars, hearts or suns, each drawn a little differently, colored slightly past the line.

```tsx
import { Rating } from "@/components/ui/rating"

export function Example() {
  return <Rating defaultValue={3} allowHalf aria-label="Rate this notebook" />
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Reviews, mood check-in (suns), difficulty, satisfaction.
- **Not for:** Precise scores.
- **Goes with:** card, form, item

## How it behaves

- Empty stars are pencil outlines. Filled ones are marker yellow that misses the outline slightly.
- **Hover previews** the fill up to the pointer, and the star under it pops a little (180 ms). Moving away puts the old rating back.
- Hovering a lower star un-fills the ones above it, faster (90 ms) than they fill.
- Half stars, hearts and suns use the same behavior. Disabled rows are gray.

![Stars](../screens/interactions/rating-stars.jpg)

Drawn states: rest, checked, indeterminate, focus. They switch by CSS, so never rebuild them with background colors.

Timings used: pop 180 ms.

Source: [`original/src/components/ui/rating.tsx`](../original/src/components/ui/rating.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/rating.json`

## Props

**`Rating`** The row: `role="radiogroup"` of `max` glyphs (or `role="img"` when read-only). The fill of each glyph is its data-state, so previews and choices only change attributes; nothing is redrawn.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value / defaultValue / onValueChange` | `number / number / (value: number) => void` |  | Controlled or uncontrolled value, 0 to max. 0 means none chosen. |
| `max` | `number` | `5` | How many glyphs. |
| `allowHalf` | `boolean` | `false` | Steps of 0.5: two radios per glyph (one over each half) and a half-filled glyph, read from the start side. |
| `icon` | `"star" \| "heart" \| "sun"` | `"star"` | The glyph: a single-stroke pentagram, a wavering heart or a sun with rays. |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | 20, 24 or 32 px glyphs. Hit areas are 2 px larger than the glyph on the outer sides, so the row is a row of 24 px targets at least. |
| `readOnly` | `boolean` | `false` | A display: an image with the alt text "Rated 4.5 out of 5" (or your aria-label), no buttons, no tab stop. |
| `disabled` | `boolean` | `false` | Faint pencil glyphs with a graphite fill. The radios are disabled. |
| `clearable` | `boolean` | `false` | A click on the chosen value takes it back to 0. |
| `name / required` | `string / boolean` |  | `name` adds a hidden input so the value is in FormData (not while `disabled`). `required` sets aria-required and adds a native input the browser validates, so the form will not submit while the value is 0. A form reset puts the rating back to `defaultValue` (a controlled rating is asked with onValueChange). |
| `aria-invalid` | `boolean \| "true" \| "false"` |  | The empty glyphs are drawn in red pencil (filled ones keep their felt outline). FormControl sets it for you. |
| `getLabel` | `(value: number, max: number) => string` | `"3 of 5"` | The accessible name of each radio. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same glyphs. Default: derived from useId(). |

**`RatingItem`** One glyph, `index` counting from 1, to compose your own row inside `<Rating>` (default: `max` of them are rendered for you). It must be inside a Rating.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `index` (required) | `number` |  | Which glyph of the row this is (1 to max). |

## Examples to copy

- [Default](../original/src/docs/examples/rating/01-default.tsx): Hover to preview, click to choose. It is a radio group: Tab lands on the chosen glyph, then arrow keys, Home and End change the value.
- [Glyphs, halves and sizes](../original/src/docs/examples/rating/02-icons-and-halves.tsx): Stars, hearts and suns; `allowHalf` steps by 0.5 (two radios per glyph, one over each half); `max` sets how many; three sizes.
- [Review card](../original/src/docs/examples/rating/03-review.tsx): A real-world use: a read-only display (an image with a text alternative, so no tab stop), a form control with `name` and `required`, and a submit that reads the value from FormData.
- [Survey rows](../original/src/docs/examples/rating/04-survey.tsx): Several ratings side by side with their own labels and a running summary. Each row is labeled with aria-labelledby; the value text is your own.

## Accessibility

- An interactive rating is a radiogroup of role="radio" buttons, named "3 of 5" (or with `getLabel`), with aria-checked on the chosen value and a roving tabindex: Tab lands on the chosen glyph (the first when there is none). Name the group with aria-label or aria-labelledby.
- ArrowRight / ArrowUp add a step, ArrowLeft / ArrowDown remove one (left and right swap in right-to-left), Home goes to the first step and End to the last; the arrows choose as they move, like native radios. Enter and Space press the focused radio. There is no way to arrow down to 0: use `clearable` and click the chosen glyph, or a Clear button.
- With `allowHalf` there are two radios per glyph, one over each half, so a half star has its own name ("3.5 of 5") and its own hit area; pointer previews show the half under the pointer.
- A read-only rating is role="img" with a text alternative ("Rated 4.5 out of 5", or your aria-label) and its glyphs are decorative. Put the number in text next to it as well when it matters.
- Inside a Form, FormLabel's htmlFor cannot name a radiogroup: give the Rating an aria-label, or aria-labelledby with an id on the FormLabel.
- Half steps make narrow targets (half a glyph wide): on touch screens prefer whole steps, or `size="lg"`.
- The preview follows the mouse only (not touch, where hover does not exist). The filled and empty glyphs differ in fill and in outline weight, not in hue alone; in Windows high contrast each glyph shows a text star (filled, empty or half).
- Keyboard focus draws a blue felt ring around the glyph. Reduced motion removes the little bounce under the pointer.

Related: [radio-group](radio-group.md), [slider](slider.md), [toggle-group](toggle-group.md), [field](field.md). [All components](INDEX.md)
