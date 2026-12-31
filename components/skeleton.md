# Skeleton

A placeholder someone sketched in pencil: a pale hatch inside a rough ruled outline that boils gently between three redrawn frames. It costs no ink per instance, so a page of hundreds is as cheap as one.

![Skeleton examples](../screens/components/skeleton.jpg)

## Must know

- **Set:** `className="h-4 w-40"`
- **Watch:** Match the shape of what is coming
- **Keep:** Pencil hatch inside a rough outline that boils gently, like a sketch still being thought about.

```tsx
import { Skeleton } from "@/components/ui/skeleton"

export function Example() {
  return (
    <div className="flex items-center gap-4" aria-busy="true">
      <Skeleton className="size-12 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Waits of over about 300 ms with a known layout.
- **Not for:** Short waits; unknown layouts (spinner).
- **Goes with:** card, item, table

## How it behaves

- Loading shapes are **pencil boxes filled with diagonal hatching**, not gray gradients. The hatching and outlines shift between a few drawings (1080 ms loop, in steps), as if someone kept shading.
- Neighbors are offset by a third of the loop, so they never move together.
- Boxes keep the size of the real content.

![Hatching](../screens/interactions/skeleton-hatch.jpg)

Source: [`original/src/components/ui/skeleton.tsx`](../original/src/components/ui/skeleton.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/skeleton.json`

## Props

**`Skeleton`** An empty div. Shape it with classes exactly as with shadcn's (h-4 w-[250px], size-12 rounded-full). The pencil is CSS: the hatch and the outline are masks made from a few tiny drawn tiles, defined once per page in one hoisted stylesheet; three redrawn frames of each are stepped through slowly. A rounded-full box gets a drawn circle.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `className` | `string` |  | Its size and shape: any width and height, rounded-full for a circle. Colors are the theme's pencil and paper tokens. |
| `seed` | `string \| number` |  | Picks the phase of the boil this skeleton starts on, so a page of them does not flicker in unison. Default: derived from useId(). |

## Examples to copy

- [Shapes](../original/src/docs/examples/skeleton/01-shapes.tsx): Whatever shape the class says: text lines, a circle for an avatar, a picture, a row of buttons. Watch one for a few seconds: the outline and the hatch are redrawn three times over, slowly.
- [A card that has not arrived](../original/src/docs/examples/skeleton/02-card.tsx): The skeleton of a profile card placed inside the real Card, so the page does not jump when the words come in.
- [From loading to loaded](../original/src/docs/examples/skeleton/03-loading-to-loaded.tsx): The skeleton and the content occupy the same room, so nothing moves when the swap happens. The region says it is busy while it waits; press Reload to see it again.
- [Demo](../original/src/docs/examples/skeleton/50-demo.tsx): Official `skeleton-demo`: an avatar circle beside two lines of text, shaped only by classes. Each placeholder is a pale pencil hatch inside a rough outline that redraws itself slowly (three frames, each starting at its own phase); reduced motion holds it still.
- [Card](../original/src/docs/examples/skeleton/51-card.tsx): Official `skeleton-card`: a picture-sized block over two lines of text. The same one-line classes, no props; hundreds of these on a page cost about what one does, because the drawing is CSS masks from a few shared tiles.

## Accessibility

- A skeleton is an empty element, invisible to assistive tech, as shadcn's. Mark the region that is loading with aria-busy="true" (and a status or a visually hidden "Loading" for screen readers), and remove the skeletons when the content arrives.
- Nothing in it is interactive or focusable; the boil is decoration, and a page of skeletons never announces anything.
- Reduced motion (the OS setting or the in-app calm-ink setting) and calm density hold the first frame still.
- In Windows high contrast the drawing is replaced by a dashed system-color outline.
- The masks need CSS mask-image (every current browser); the stylesheet is injected with <style href precedence>, so React 19 hoists it, dedupes it and includes it in server HTML.

Related: [spinner](spinner.md), [card](card.md), [progress](progress.md), [item](item.md). [All components](INDEX.md)
