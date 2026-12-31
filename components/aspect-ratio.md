# Aspect Ratio

A box that keeps its width-to-height ratio while its width changes. Exactly shadcn's; the hand-made part is what surrounds it: a photograph on a Polaroid, a print taped at its corners, a map pinned to the desk.

![Aspect Ratio examples](../screens/components/aspect-ratio.jpg)

## Must know

- **Set:** `ratio={16 / 9}`
- **Keep:** Colored paper mats around the picture and tape at the corners turn a plain image box into a print stuck on the desk.

```tsx
import { AspectRatio } from "@/components/ui/aspect-ratio"

export function Example() {
  return (
    <div className="w-72">
      <AspectRatio ratio={16 / 9}>
        <img src="/heron.jpg" alt="A heron on one leg" className="h-full w-full object-cover" />
      </AspectRatio>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Thumbnails, covers, video frames, map previews.
- **Not for:** Text boxes.
- **Goes with:** polaroid, tape, card, carousel

Source: [`original/src/components/ui/aspect-ratio.tsx`](../original/src/components/ui/aspect-ratio.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/aspect-ratio.json`

## Props

**`AspectRatio`** A Radix AspectRatio: a relatively positioned wrapper with padding-bottom set from the ratio, and an absolutely positioned inner div (which receives className, data-slot and your children). It draws nothing: put an img with h-full w-full object-cover in it, or any content, and frame it with Paper and Tape.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `ratio` | `number` | `1` | Width divided by height: 16 / 9, 4 / 3, 1. |

## Examples to copy

- [Ratios](../original/src/docs/examples/aspect-ratio/01-ratios.tsx): The same width, four ratios: 16:9, 4:3, 1:1 and 3:4, each a small print with a white border. Change the width of the container and each box keeps its shape.
- [A Polaroid](../original/src/docs/examples/aspect-ratio/02-polaroid.tsx): A square picture in a photo-stock Paper with the wide white border at the bottom and a line of handwriting. Two strips of washi hold it to the desk; the caption stays upright while the print lies a little crooked.
- [Taped at the corners](../original/src/docs/examples/aspect-ratio/03-taped-print.tsx): A 4:3 print with no border, held by four strips of masking tape laid across its corners. The tape is placed with className (absolute, a little outside, turned), like any element.
- [A photo album](../original/src/docs/examples/aspect-ratio/04-photo-album.tsx): Thumbnails that stay 4:3 whatever the columns do, each with its caption underneath. Resize the window: the grid reflows and every picture keeps its shape.
- [A real image, cropped to fit](../original/src/docs/examples/aspect-ratio/50-cover-photo.tsx): The shadcn demo: a 16:9 box with an <img> inside it, `object-cover` so the picture fills the box and is cropped, never squashed. The same picture in a square shows what gets cut. Swap the data URI for your own photograph.

## Accessibility

- Layout only: no role, no name, no keyboard behavior. Give the image inside it real alt text, or an empty alt if it is decoration.
- The frames in the examples (a Polaroid's white border, tape, a pin) are decoration and hidden from assistive tech; the caption is real text.
- A ratio box has no minimum height, so it collapses to nothing in a container that has no width: give the parent one.

Related: [paper](paper.md), [tape](tape.md), [card](card.md), [carousel](carousel.md). [All components](INDEX.md)
