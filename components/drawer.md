# Drawer

A slip of paper you pull up from the bottom of the screen (or in from any edge), built on vaul. From the bottom it is torn off a pad along its top edge with a strip of tape as the grab tab; drag it, flick it away, or give it snap points.

![Drawer examples](../screens/components/drawer.jpg)

Open:

![Drawer open](../screens/open/drawer.jpg)

## Must know

- **Set:** `open`, `onOpenChange`; `DrawerTitle` is required
- **Watch:** Put the main button in `DrawerFooter`
- **Keep:** Torn off a pad along its top edge, with a strip of kraft tape as the grab tab. Snap points let it rest half open.

```tsx
import { Button } from "@/components/ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

export function Example() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Move goal</DrawerTitle>
            <DrawerDescription>Set your daily activity goal.</DrawerDescription>
          </DrawerHeader>
          {/* content */}
          <DrawerFooter>
            <Button>Submit</Button>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Phone actions, quick add, filters, a cart, details of a row.
- **Not for:** Desktop-first forms (dialog).
- **Goes with:** dialog, button, item, slider

## How it behaves

- The sheet slides up over 500 ms, slower than a dialog, while the gray wash fades in.
- Its top edge is **torn**, and a strip of kraft tape hangs over that edge.
- It can be dragged down to close.

![Opening](../screens/interactions/drawer-open.jpg)

Source: [`original/src/components/ui/drawer.tsx`](../original/src/components/ui/drawer.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/drawer.json`

## Props

**`Drawer`** The root (vaul): `open`, `onOpenChange`, `direction`, `snapPoints`, `activeSnapPoint`, `setActiveSnapPoint`, `dismissible`, `shouldScaleBackground`, `autoFocus`, `modal`.

**`DrawerTrigger`** Opens it. Use `asChild` on a Button.

**`DrawerPortal`** Mounts the overlay and content in the body.

**`DrawerOverlay`** The lamp-lit dim behind the slip. Its opacity follows the drag.

**`DrawerContent`** The slip: a Paper that is also the vaul drawer. The drag transform vaul writes lands on the sheet, its shadow and the tape together.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tapeKind` | `TapeKind` | `"kraft"` | The grab tab's tape (bottom drawers only): kraft, masking, clear or a washi pattern. |
| `tapeColor` | `Accent` |  | The print color of a washi tape. |
| `stock` | `StockName` | `"slip"` | What the slip is made of. |
| `edge` | `EdgeSpec` | `{ top: "torn" } from the bottom, "cut" otherwise` | How it is cut. |
| `seed` | `string \| number` |  | Pins the hand. |

**`DrawerHeader`** Title and description; centered for top and bottom drawers.

**`DrawerFooter`** Buttons pushed to the bottom.

**`DrawerTitle`** The name of the drawer, in the script font. Required.

**`DrawerDescription`** What it is for; wired to `aria-describedby`.

**`DrawerClose`** Any element that closes it.

## Examples to copy

- [Move goal](../original/src/docs/examples/drawer/01-move-goal.tsx): The shadcn demo: a slip pulled up from the bottom, torn along its top edge and taped down by its grab tab. Drag the tape, flick it away, or press Escape.
- [Snap points](../original/src/docs/examples/drawer/02-snap-points.tsx): Give the slip resting heights: it stops a third, two thirds or all the way up, and remembers where it is. The list only scrolls at the top snap point so a drag never fights a scroll.
- [Directions](../original/src/docs/examples/drawer/03-directions.tsx): Pull a slip in from any edge. Only the bottom slip is torn and taped (that is where the grab tab belongs); the others are plain slips you drag toward their edge.
- [Responsive dialog](../original/src/docs/examples/drawer/04-responsive-dialog.tsx): A dialog on wide screens and a drawer on phones, from one component. The media query is read with useSyncExternalStore, so the server renders the desktop dialog and the phone swaps in after hydration.

## Accessibility

- vaul builds on Radix Dialog: role=dialog named by DrawerTitle and described by DrawerDescription, Escape closes, the page behind is inert, and focus returns to the trigger.
- Focus moves onto the sheet itself when it opens, not onto the first control (vaul's own default leaves it on the trigger behind the dim, and a field would pop a phone keyboard up over the drawer): a screen reader announces the dialog and Tab starts inside it. Pass `autoFocus` on `Drawer` to jump to the first control instead.
- The drawer sits on the same level of the z-scale as dialogs and sheets (`--ll-z-overlay`), so one opened from a dialog stacks above it by open order. A click on a Sonner toast does not count as "outside" and does not dismiss it. On a phone with a home indicator the sheet pads its bottom by `env(safe-area-inset-bottom)`.
- Dragging is a pointer shortcut only: every drawer also closes with Escape, the Cancel/Close buttons you provide, or a tap on the dim.
- The tape is a decorative aria-hidden strip, not a control. With reduced motion the slip simply appears; in `calm` density it is a plain cut slip.

Related: [sheet](sheet.md), [dialog](dialog.md), [popover](popover.md), [tape](tape.md). [All components](INDEX.md)
