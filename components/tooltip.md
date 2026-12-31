# Tooltip

A sticky note stuck next to a control, with a felt-tip arrow pointing at it. It names an icon button or adds a hint, opens on hover and keyboard focus with a shared delay, and never hides anything a person needs to be able to read.

![Tooltip examples](../screens/components/tooltip.jpg)

Open:

![Tooltip open](../screens/open/tooltip.jpg)

## Must know

- **Set:** `TooltipTrigger asChild`
- **Watch:** Needs `TooltipProvider` at the root. Not a name for an icon button
- **Keep:** A tiny yellow sticky with a felt arrow.

```tsx
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export function Example() {
  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Add to library">
            <Icon name="plus" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Add to library</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Names an icon button, adds a shortcut.
- **Not for:** Information people need; touch.
- **Goes with:** button, kbd

## How it behaves

- A small yellow (or plain) slip of paper, slightly turned, with a **hand-inked arrow** that points at the control. No speech-bubble triangle.
- Appears after a short wait, then in 180 ms.

![Slips](../screens/interactions/tooltip-slips.jpg)

Timings used: pop 180 ms.

Source: [`original/src/components/ui/tooltip.tsx`](../original/src/components/ui/tooltip.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/tooltip.json`

## Props

**`TooltipProvider`** Wrap the app or a region once. Its delays are shared by every tooltip inside, and after one has opened the next opens at once (`skipDelayDuration`). Renders no element.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `delayDuration` | `number` | `0` | Milliseconds of hover before a tooltip opens (upstream's default is 0; 300-700 is calmer for dense toolbars). |
| `skipDelayDuration` | `number` | `300` | How long after one closes the next opens with no delay. |
| `disableHoverableContent` | `boolean` | `false` | Close as soon as the pointer leaves the trigger, without letting it travel onto the note. |

**`Tooltip`** The root (Radix Tooltip): `open`, `defaultOpen`, `onOpenChange`, and a per-tooltip `delayDuration`. It needs a `TooltipProvider` above it (once, at the app root, as in upstream's current source): without one Radix throws "`Tooltip` must be used within `TooltipProvider`".

**`TooltipTrigger`** The control the note is about. Use `asChild` on a Button or a link.

**`TooltipContent`** The sticky note: a Paper that is also the tooltip content (a CSS sheet, so it costs no SVG). Radix places it (`side`, `align`, `sideOffset`) and turns the arrow to face the trigger.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `arrow` | `boolean` | `true` | The hand-drawn arrow between the note and the trigger. |
| `stock` | `StockName` | `"sticky-yellow"` | What the note is made of: sticky-yellow, sticky-pink, sticky-blue, sticky-green, slip, index-card ... |
| `tilt` | `boolean \| number` | `true` | Seeded tilt of the note (sticky stock turns up to 1.6 degrees); the text stays upright. |
| `sideOffset` | `number` | `1` | Gap between the trigger and the note, on top of the arrow's height. |
| `collisionPadding` | `number \| Partial<Record<Side, number>>` | `8` | Room kept between the note and the viewport edge when it has to shift to fit (upstream's default is 0: a note at the edge of a toolbar touched the window). |
| `seed` | `string \| number` |  | Pins the hand. |

## Examples to copy

- [Icon toolbar](../original/src/docs/examples/tooltip/01-icon-toolbar.tsx): The everyday use: names for icon buttons. One provider holds the delay (a calm 300 ms), and once one note is open the next opens at once as you sweep along the row. Each button still has its own aria-label.
- [Sides and notes](../original/src/docs/examples/tooltip/02-sides-and-notes.tsx): The arrow follows whichever side the note opens on (Radix flips it near the edge of the screen). Any stock makes a note: sticky pads in four colors, or a plain slip.
- [Delays and shortcut hints](../original/src/docs/examples/tooltip/03-shortcut-hint.tsx): A per-tooltip delayDuration overrides the provider's: instant for a quick label, patient for an explanation. A shortcut hint sits in the note in the mono font.
- [Why is it disabled?](../original/src/docs/examples/tooltip/04-disabled-reason.tsx): A disabled button gets no pointer or focus events, so it cannot show a tooltip. Wrap it in a focusable span and point aria-describedby at a reason that is always in the page (the note only exists while open): keyboard, mouse and screen-reader users all learn why.
- [Demo](../original/src/docs/examples/tooltip/50-demo.tsx): Official `tooltip-demo`: a Hover button with the note \"Add to library\". The note is a sticky with a felt-tip arrow, opened by hover and keyboard focus. Radix needs a `TooltipProvider` above every tooltip (shadcn's docs site supplies it at the root), so the example wraps its own.

## Accessibility

- Radix Tooltip: the note has role=tooltip and the trigger gets `aria-describedby` while it is open; the text is announced as the trigger's description. It opens on hover and on keyboard focus, and Escape closes it.
- Tooltips never open on a touch tap (Radix ignores touch pointers) and are not focusable themselves: never put the only copy of a label, an instruction or an error in one. An icon button still needs an `aria-label`.
- A disabled button does not receive pointer or focus events, so it cannot show a tooltip: wrap it in a focusable element (see the example) if the reason it is disabled matters.
- The arrow is aria-hidden decoration. Note text is ink on sticky yellow (about 12:1). With reduced motion the note appears without the zoom; in `calm` density it is a flat, untilted note.
- Portalled content repeats the InkProvider's `data-density`, `data-motion` and `data-theme`.

Related: [popover](popover.md), [hover-card](hover-card.md), [button](button.md). [All components](INDEX.md)
