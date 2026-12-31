# Dialog

A modal window that is a sheet of paper dropped on the desk: it lands with a small tilt that settles, the page behind goes dim under a lamp, and the close button is a doodled x. Tape it, pin it, tear its edge; on a phone it becomes a sheet at the bottom of the screen.

![Dialog examples](../screens/components/dialog.jpg)

Open:

![Dialog open](../screens/open/dialog.jpg)

## Must know

- **Set:** `DialogTitle` is required; `tape`, `stock` on the content
- **Watch:** On phones use `Drawer`
- **Keep:** The sheet drops with a small tilt that settles, held by washi tape at the top corners, and the close button is a doodled x. On a phone it rises from the bottom.

```tsx
import { Button } from "@/components/ui/button"
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"

export function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit profile</Button>
      </DialogTrigger>
      <DialogContent tape="both" className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here. Click save when you&apos;re done.</DialogDescription>
        </DialogHeader>
        {/* form fields */}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Edit one thing, share, invite, confirm details.
- **Not for:** Long flows (use a page) or side filters (sheet).
- **Goes with:** field, button, tape, drawer on phones

## How it behaves

- **Open**: the page dims under a **warm gray wash** (not black, the page stays readable) over 300 ms while the sheet **drops onto the desk**: it starts 14 px high, turned -1.2deg and 2% large, passes its resting place by 1 px, then settles (300 ms, `ll-sheet-drop`).
- The first field takes focus with its blue loop, and any text in it is selected in **highlighter yellow**.
- **Close**: faster, a 150 ms fade with a slight shrink. Escape works.
- On phones the sheet slides up from the bottom instead.

![Opening](../screens/interactions/dialog-open.jpg)

Timings used: fade 150 ms, sheet 300 ms.

Source: [`original/src/components/ui/dialog.tsx`](../original/src/components/ui/dialog.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/dialog.json`

## Props

**`Dialog`** The root (Radix Dialog): `open`, `defaultOpen`, `onOpenChange`, `modal`.

**`DialogTrigger`** The button that opens it. Use `asChild` to make your own Button the trigger.

**`DialogPortal`** Where the overlay and content are mounted (the body). Used by `DialogContent`.

**`DialogOverlay`** The dim: a lamp-lit umber gradient, lighter in the middle. It is also the scroll container of the dialog, so a tall dialog scrolls under the lamp and the sheet's shadow and tape are never clipped.

**`DialogContent`** The sheet itself: a Paper that is also the Radix dialog (role=dialog, focus trap, scroll lock, Escape, focus return). It takes every Radix Content prop and these Paper props.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `showCloseButton` | `boolean` | `true` | The doodled x in the top corner. |
| `stock` | `StockName` | `"paper"` | What the sheet is made of: paper, card, slip, index-card, graph, kraft, sticky-* ... |
| `edge` | `EdgeSpec` | `"cut"` | Cut (pure CSS, no svg), torn, deckle, crimp, zig, perf, scallop, or one per side. |
| `tilt` | `boolean \| number` | `true` | The sheet turns by a small seeded angle; the text never does. Phones lay it flat. |
| `tape` | `"corner" \| "top" \| "both" \| false` | `false` | Tape strips across the top corners or edge. |
| `tapeKind` | `TapeKind` | `"masking"` | masking, washi-dots, washi-stripes, washi-zigzag, washi-gingham, kraft, clear. |
| `fastener` | `"clip" \| "pin" \| "staple" \| "binder-clip" \| false` | `false` | Hold the sheet with a drawn prop. |
| `rules` | `RuleName` | `"none"` | Printed rules (ruled, graph, dots ...). Off by default: arbitrary content does not sit on ruled lines. |
| `shadow` | `SheetShadowKind \| 'none'` |  | Which umber shadow the sheet casts. Default: its stock's. |
| `seed` | `string \| number` |  | Pins the hand: the same seed cuts, tilts and draws the same way. |

**`DialogHeader`** Title and description; centered on phones, left on larger screens.

**`DialogTitle`** The name of the dialog (script font, 27 px). Required by screen readers.

**`DialogDescription`** What it is for. Wired to `aria-describedby` by Radix.

**`DialogBody`** Looseleaf addition: the scrolling middle for long content (`max-h` 60dvh, `overflow-y-auto`). The sheet itself never scrolls. It is a tab stop with a drawn focus ring (`tabIndex={0}`, override it if the body holds focusable controls), because a scroll area with nothing focusable in it cannot be scrolled by keyboard.

**`DialogFooter`** Buttons, stacked on phones and right-aligned from `sm`.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `showCloseButton` | `boolean` | `false` | Adds an outline Close button after the children. |

**`DialogClose`** Any element that closes the dialog. Use `asChild` on a Button.

## Examples to copy

- [Edit profile](../original/src/docs/examples/dialog/01-edit-profile.tsx): The classic: a form in a dialog. Washi tape across the top corners, the doodled x, and a sheet that drops onto the dimmed page.
- [Paper, edges and props](../original/src/docs/examples/dialog/02-paper-and-props.tsx): The sheet is a Paper: any stock, any edge, held down by tape, a clip or a pin. A torn edge is drawn once, when the dialog opens.
- [Long content](../original/src/docs/examples/dialog/03-long-content.tsx): The sheet never scrolls (its shadow and tape would be clipped): put tall content in DialogBody, and the header and footer stay put. Very tall dialogs scroll under the lamp.
- [Invite a teammate (controlled)](../original/src/docs/examples/dialog/04-invite-teammate.tsx): A real flow: a controlled dialog around a form. Submitting closes it and the page answers; the field is cleared for next time. Focus returns to the trigger.
- [Share link](../original/src/docs/examples/dialog/50-close-button.tsx): shadcn's `dialog-close-button`, written the same way: a read-only field, a footer aligned to the start and a Close button inside DialogClose. The corner x is still there; this one is the labeled way out.

## Accessibility

- Radix Dialog: role=dialog with `aria-labelledby` (the title) and `aria-describedby` (the description); give every dialog both. Focus moves into the sheet, Tab and Shift+Tab cycle inside it, Escape closes it, and focus returns to the trigger.
- The page behind is inert while the dialog is open (pointer events off, aria-hidden on siblings) and scroll is locked.
- The close button is a real button named "Close"; the x is decorative ink. In Windows high contrast the ink hides and a plain × takes its place.
- The drop-in, the fade and the hover blot follow `--ll-motion`: with reduced motion the dialog simply appears. In `calm` density the sheet is flat, untilted and untaped.
- Portalled content repeats the InkProvider's `data-density`, `data-motion` and `data-theme`, so density and reduced motion work inside the dialog too.
- `modal={false}` works as in Radix: no dim (the sheet sits in a frame that lets clicks through), the page stays interactive and scroll is not locked. Clicking a Sonner toast never counts as "outside", so a toast action pressed over a dialog does not dismiss it. On a phone the bottom sheet pads its foot by `env(safe-area-inset-bottom)`, and the dim reserves its scrollbar gutter so the drop-in cannot make a classic scrollbar shove the sheet sideways.

Related: [alert-dialog](alert-dialog.md), [sheet](sheet.md), [drawer](drawer.md), [popover](popover.md), [paper](paper.md), [tape](tape.md). [All components](INDEX.md)
