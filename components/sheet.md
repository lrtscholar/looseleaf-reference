# Sheet

A notebook page that slides in from the edge of the screen. It is bound along the edge that faces the middle: spiral wire through punched holes, three binder holes, a perforated tear line, or torn out of a pad. Good for settings, filters, carts and mobile navigation.

![Sheet examples](../screens/components/sheet.jpg)

Open:

![Sheet open](../screens/open/sheet.jpg)

## Must know

- **Set:** `side`, `binding` on the content; `SheetTitle` is required
- **Watch:** Links to places on the same page: see "Links inside a phone menu" in guide/websites.md
- **Keep:** It slides in as a bound page: spiral, holes, perforated or torn along the inner edge.

```tsx
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

export function Example() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open settings</Button>
      </SheetTrigger>
      <SheetContent side="right" binding="spiral">
        <SheetHeader>
          <SheetTitle>Notebook settings</SheetTitle>
          <SheetDescription>Change how this notebook looks and who can read it.</SheetDescription>
        </SheetHeader>
        {/* fields */}
        <SheetFooter>
          <Button type="submit">Save changes</Button>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Settings, filters, cart, phone navigation.
- **Not for:** A quick yes or no.
- **Goes with:** sidebar, field, button

## How it behaves

- A side panel is **a page from a notebook**. The edge facing the screen is bound: spiral wire, punched holes, a torn perforation, or nothing. The margin rule and ruled lines come with the paper.
- It slides in from its side while the page behind gets the warm gray wash.
- On phones, the site's own menu is this component on yellow pad paper.

![Spiral binding](../screens/interactions/sheet-spiral.jpg)

Timings used: sheet 300 ms.

Source: [`original/src/components/ui/sheet.tsx`](../original/src/components/ui/sheet.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/sheet.json`

## Props

**`Sheet`** The root (Radix Dialog): `open`, `defaultOpen`, `onOpenChange`, `modal`.

**`SheetTrigger`** Opens it. Use `asChild` on a Button.

**`SheetClose`** Any element that closes it.

**`SheetContent`** The page: a Paper that is also the Radix dialog. Flush to its edge, never tilted, with its shadow cast toward the page underneath. It does not scroll itself (the shadow and coils would be clipped): put long content in a child with `overflow-y-auto`.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"right"` | The edge it slides in from. |
| `binding` | `"spiral" \| "holes" \| "perf" \| "torn" \| "none"` | `"spiral"` | How the inner edge is finished. `spiral`: wire coils through punched holes, crossing onto the dimmed page. `holes`: three binder holes with reinforcement rings. `perf`: a perforated tear line. `torn`: torn out of a pad. `none`: a plain cut edge. |
| `showCloseButton` | `boolean` | `true` | The doodled x. It moves clear of the coils when they run along its corner. |
| `stock` | `StockName` | `"paper"` | What the page is made of (paper, pad, graph, kraft, ...). |
| `rules` | `RuleName` | `"none"` | Printed rules (`ruled`, `graph`, `dots` ...). Off by default. |
| `seed` | `string \| number` |  | Pins the hand: the same seed draws the same coils and edge. |

**`SheetHeader`** Title and description, padded 16 px.

**`SheetFooter`** Buttons pushed to the bottom (`mt-auto`).

**`SheetTitle`** The name of the sheet, in the script font. Required.

**`SheetDescription`** What it is for. Wired to `aria-describedby`.

## Examples to copy

- [Four sides](../original/src/docs/examples/sheet/01-sides.tsx): The page is bound along whichever edge faces the middle of the screen: the coils hang on the left of a right-hand page, along the bottom of a page that comes from the top.
- [Bindings](../original/src/docs/examples/sheet/02-bindings.tsx): Five ways to finish the inner edge: spiral coils, three binder holes, a perforated tear line, a torn pad edge, or nothing. Perf and torn are drawn when the page opens; the others are cheap strips.
- [Edit profile](../original/src/docs/examples/sheet/03-edit-profile.tsx): The shadcn demo: a form in a side sheet with the footer pushed to the bottom.
- [Mobile navigation](../original/src/docs/examples/sheet/04-navigation.tsx): A menu page from the left with holes for a binder. The list scrolls inside the page (`overflow-y-auto` on the list, never on the sheet) and every link closes it.
- [Demo](../original/src/docs/examples/sheet/50-demo.tsx): Official `sheet-demo`, same parts and layout: header, two fields on a grid that fills the height, a footer with Save and Close. The page slides in from the right, bound with a wire coil along its left edge. Escape, the x and a click outside all put it away.
- [Side](../original/src/docs/examples/sheet/51-side.tsx): Official `sheet-side`: four triggers in a two-column grid, one page per edge. Three fixes to the original: its inputs were controlled with no `onChange` (frozen), so they take `defaultValue`; its ids repeated four times, so each carries its side; and the field grid gets `px-4` to line up with the header.

## Accessibility

- Radix Dialog: role=dialog named by SheetTitle and described by SheetDescription. Focus moves in, Tab cycles inside, Escape closes, focus returns to the trigger; the page behind is inert and scroll is locked.
- A click on a Sonner toast does not count as "outside" and does not dismiss the sheet. In a right-to-left page the x steps in from the corner when the coils are on the physical left edge; the coils themselves are physical, like the `side` prop. A top or bottom page is capped at 85dvh: give tall content a `min-h-0 flex-1 overflow-y-auto` child.
- The coils, holes and torn or perforated edge are aria-hidden decoration with no pointer events; the close button is a real button named "Close" (a plain × in Windows high contrast).
- Slide and fade durations follow `--ll-motion`, so with reduced motion the page just appears. In `calm` density the coils are hidden and the page is a plain cut sheet.
- Side sheets are physical (`right` is the right edge) as upstream; pass `side="left"` for right-to-left layouts.

Related: [dialog](dialog.md), [drawer](drawer.md), [popover](popover.md), [paper](paper.md). [All components](INDEX.md)
