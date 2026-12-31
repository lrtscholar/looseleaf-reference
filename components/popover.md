# Popover

A slip of paper set down next to its trigger. It can be held with a push-pin or a strip of tape, given a hand-drawn arrow to point at what it is about, and cut from any stock. Focus moves into it, Escape puts it away.

![Popover examples](../screens/components/popover.jpg)

Open:

![Popover open](../screens/open/popover.jpg)

## Must know

- **Set:** `PopoverTrigger asChild`; `pin`, `tape` on the content
- **Keep:** Held by a push-pin or a strip of tape, so it looks placed there.

```tsx
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

export function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent pin className="w-80">
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
        </PopoverHeader>
        <Label htmlFor="width">Width</Label>
        <Input id="width" defaultValue="100%" />
      </PopoverContent>
    </Popover>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Small edits near their subject: share link, filter, pick a color.
- **Not for:** Long forms; menus of commands.
- **Goes with:** button, field, calendar

## How it behaves

- Opens in 180 ms (fade, 95% to full, 8 px travel).
- The share version points back to its button with a **small inked arrow** and is held by tape. The link inside is selected in yellow, ready to copy.

![Open](../screens/interactions/popover-pointer.jpg)

Timings used: pop 180 ms.

Source: [`original/src/components/ui/popover.tsx`](../original/src/components/ui/popover.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/popover.json`

## Props

**`Popover`** The root (Radix Popover): `open`, `defaultOpen`, `onOpenChange`, `modal`.

**`PopoverTrigger`** Toggles it. Use `asChild` on a Button.

**`PopoverAnchor`** Position the popover from another element than the trigger.

**`PopoverContent`** The slip: a Paper that is also the Radix popover content (role=dialog, so give it a name with a title or `aria-label`). A CSS sheet, no SVG, unless a torn edge or the arrow is asked for. It takes every Radix Content prop (`side`, `align`, `sideOffset`, ...) and these.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `sideOffset` | `number` | `8` | Gap between the trigger and the slip (upstream's default is 4: a slip needs room for its shadow and pin). The slip is also capped to the viewport width. |
| `collisionPadding` | `number \| Partial<Record<Side, number>>` | `8` | Room kept between the slip and the viewport edge when it has to shift to fit (upstream's default is 0: a wide slip touched the window). |
| `pin` | `boolean \| Accent` | `false` | A push-pin through the top edge: `true` for tomato, or a stationery color (sky, lemon, grass ...). |
| `arrow` | `boolean` | `false` | A felt-tip arrow between the slip and the trigger. Radix turns it to whichever side the popover opened on and adds its height to `sideOffset`. |
| `tape` | `"corner" \| "top" \| "both" \| false` | `false` | Strips of masking tape at the corners or the top edge. |
| `stock` | `StockName` | `"slip"` | What it is made of: slip, paper, kraft, sticky-*, index-card ... |
| `edge` | `EdgeSpec` | `"cut"` | Cut (pure CSS), torn, deckle, ... |
| `tilt` | `boolean \| number` | `true` | Small seeded tilt of the sheet; text stays upright. |
| `seed` | `string \| number` |  | Pins the hand. |
| `data-slot` | `string` | `"popover-content"` | For a component built on the popover to rename the slip (a combobox list is `combobox-content` in shadcn). The Command and Calendar that lie on a popover's paper look for `popover-content`, so keep it unless yours brings its own rules. |

**`PopoverHeader`** Stacks a title and a description.

**`PopoverTitle`** A heading in the script font (a div, as upstream).

**`PopoverDescription`** Muted explanatory text.

## Examples to copy

- [Dimensions](../original/src/docs/examples/popover/01-dimensions.tsx): The shadcn demo on a slip with a push-pin through its top edge. A CSS sheet: it costs no SVG.
- [Arrow and sides](../original/src/docs/examples/popover/02-arrow-sides.tsx): A felt-tip arrow points at the trigger, whichever side the popover opens on (Radix flips it near the edge of the screen). The arrow's height is added to sideOffset for you.
- [Stocks and fasteners](../original/src/docs/examples/popover/03-stocks-and-fasteners.tsx): Any stock, held down by a pin of any color or by tape. A torn edge is drawn when the popover opens (the only case where it costs SVG).
- [Share link (composed)](../original/src/docs/examples/popover/04-share-link.tsx): A real use: a share popover with a read-only link and a copy button that confirms. Focus goes to the field, the link is selected on focus, Escape returns you to the trigger.
- [Demo](../original/src/docs/examples/popover/50-demo.tsx): Official `popover-demo` with the same markup: a plain heading and paragraph, four label and input rows on a grid. The slip is a CSS sheet. Two small changes: the field ids are prefixed so they cannot clash with another example on the page, and the content is named for screen readers (a popover is a dialog).

## Accessibility

- Radix Popover: the trigger has aria-expanded and aria-controls; the content is a role=dialog that needs an accessible name (PopoverTitle wired with `aria-labelledby`, or `aria-label`). Focus moves into it on open, Escape and an outside click close it, and focus returns to the trigger.
- A popover with no trigger (opened by a menu item or a shortcut, positioned by a `PopoverAnchor`) gives the focus back to whoever had it when it opened: Radix only knows the trigger and would drop the focus on the page. It does not when you clicked somewhere else, when the app has already moved the focus on, or when your `onCloseAutoFocus` prevents the default.
- Tab moves out of a non-modal popover into the page as usual; set `modal` on Popover to trap focus.
- The pin, tape and arrow are aria-hidden decoration with no pointer events.
- Touch: works with a tap like any button; nothing depends on hover.
- Portalled content repeats the InkProvider's `data-density`, `data-motion` and `data-theme`. With reduced motion it appears without the slide and zoom.

Related: [hover-card](hover-card.md), [tooltip](tooltip.md), [dialog](dialog.md), [select](select.md). [All components](INDEX.md)
