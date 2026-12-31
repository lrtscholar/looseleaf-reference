# Peel corner

A page whose corner curls back to show the sheet underneath. Hover the corner to lift it, drag it to peel along a diagonal crease, click or press Enter to open it. For a discount code, a hint, a secret, a P.S.

![Peel corner examples](../screens/components/peel-corner.jpg)

## Must know

- **Set:** `peeled`, `onPeeledChange`, `corner`
- **Keep:** The corner lifts on hover and follows your drag along a diagonal crease.

```tsx
import { PeelCorner, PeelCornerPage, PeelCornerUnder } from "@/components/ui/peel-corner"

export function Example() {
  return (
    <PeelCorner>
      <PeelCornerPage>Spring sale. Peek under the corner for a code.</PeelCornerPage>
      <PeelCornerUnder>SAVE10</PeelCornerUnder>
    </PeelCorner>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Discount code, hint, answer, a P.S., easter egg.
- **Not for:** Anything required to finish a task.
- **Goes with:** card, ticket, label-tag

## How it behaves

- **Rest**: one corner is already turned up a little, with a sliver of brown kraft showing. The fold is the invitation.
- **Hover**: the fold grows.
- **Drag**: the paper folds along a real diagonal that follows the pointer, shows its back, and uncovers what is written underneath.
- **Release**: it springs to an **open resting fold**, not shut, so the reader can finish reading.

![Peeling](../screens/interactions/peel-corner-drag.jpg)

Source: [`original/src/components/ui/peel-corner.tsx`](../original/src/components/ui/peel-corner.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/peel-corner.json`

## Props

**`PeelCorner`** The root: a positioned box that holds the page and the sheet under it, draws the turned-back flap (the back of the paper, with its stepped shadow on the sheet underneath) and puts a 56 px corner button over it. The flap is drawn once and scaled about the corner, so crease and shadow stay in proportion at every stage.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `peeled / defaultPeeled / onPeeledChange` | `boolean` |  | Controlled or uncontrolled: true when the corner is open and the sheet underneath can be read. |
| `size` | `number` | `120` | How big the turned-back corner is when open, px. A drag can go about a third further. |
| `corner` | `"bottom-right" \| "bottom-left"` | `"bottom-right"` | Which corner curls; the bottom left mirrors the flap, the clip and the underneath content. |
| `back` | `PaintKey` | `"paper"` | The token the flap (the back of the page) is made of: "kraft" for a kraft page, "sticky-yellow" for a sticky note. |
| `label` | `string` | `"Peel back the corner"` | Accessible name of the corner button. |

**`PeelCornerPage`** The page you see: a Paper (paper stock, no tilt) cut away along the crease with a clip-path that keeps 40 px of room for its own shadow. Takes every Paper prop.

**`PeelCornerUnder`** The sheet underneath: as big as the page, behind it, kraft by default. Its content sits in the corner that peels. inert and aria-hidden until the corner is open, so its links and buttons cannot be reached early.

## Examples to copy

- [Default](../original/src/docs/examples/peel-corner/01-default.tsx): Hover the bottom-right corner, drag it, or click. The sheet underneath is out of reach until the corner is open.
- [Left corner, kraft page](../original/src/docs/examples/peel-corner/02-left-corner.tsx): corner=\"bottom-left\" mirrors everything (use it for right-to-left pages); back=\"kraft\" makes the flap the same stock as the page.
- [Voucher with a copy button](../original/src/docs/examples/peel-corner/03-voucher.tsx): A real use: the code lives on the sheet underneath, with a working button. It is inert until the corner is open, then a normal control. Controlled, so the page can open it too.

## Accessibility

- The corner is a real <button> with aria-expanded and aria-controls (the sheet underneath). Enter and Space toggle it, a screen reader's activate works, and a drag is only an extra.
- What is underneath is inert and aria-hidden while the corner is closed, so it is neither focusable nor read early; once open it is ordinary content.
- The corner button is a 56 px square laid over the page's corner: keep links and buttons out of that square, or they cannot be reached with a pointer.
- Controlled: if the parent declines a change (`peeled` stays as it was), the corner eases back to what the prop says instead of staying half open.
- The hit area is 56 px, bigger than the curl. Dragging back toward the corner closes it; a short pull that never gets half way springs back; pointercancel springs back.
- Reduced motion: the corner jumps between rest, open and closed instead of easing. Calm density keeps the flap and the button and trims the flap's shadow to two steps.
- The flap and its shadow are drawn art, aria-hidden and click-through; the keyboard focus ring is drawn round the corner button.

Related: [paper](paper.md), [tear-off](tear-off.md), [flip-card](flip-card.md), [reveal](reveal.md). [All components](INDEX.md)
