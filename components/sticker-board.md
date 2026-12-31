# Sticker board

A page you can stick stickers on: drag them anywhere, turn them, size them, stack them, with the pointer or the keyboard. The value is plain JSON ({ id, name, x, y, rot, scale, z }) and it exports to one standalone SVG.

![Sticker board examples](../screens/components/sticker-board.jpg)

## Must know

- **Set:** `value`, `onValueChange`, `bounds`
- **Watch:** Needs a height
- **Keep:** Stickers lift with a bigger shadow while held; export as SVG.

```tsx
import * as React from "react"

import { StickerBoard, addSticker } from "@/components/ui/sticker-board"

export function Example() {
  const [items, setItems] = React.useState(() => addSticker([], "rocket", { x: 160, y: 120 }))
  return (
    <>
      <StickerBoard className="h-96" value={items} onValueChange={setItems} />
      <button onClick={() => setItems((all) => addSticker(all, "done"))}>Add</button>
    </>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Scrapbooks, reward pages, profile decoration, avatars.
- **Not for:** Work layouts.
- **Goes with:** sticker-sheet, sticker

## How it behaves

- **Hover**: a thin dashed pencil box appears around the sticker.
- **Selected**: the box turns blue and gains a rotate knob on a stem and a resize handle.
- The toolbar (forward, back, remove) is dashed until a sticker is selected, then solid.

![Editing](../screens/interactions/sticker-board-edit.jpg)

Drawn states: rest, hover, focus. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/sticker-board.tsx`](../original/src/components/ui/sticker-board.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/sticker-board.json`

## Props

**`StickerBoard`** The state and the layout: a column holding the canvas and the toolbar (pass children to arrange them yourself). Owns the stickers, the picked one, the live region and the export.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value / defaultValue` | `StickerBoardItem[]` |  | The stickers. x and y are the center of the visible sticker in px from the canvas's top-left; rot is degrees clockwise (-180 to 180); scale 1 is the drawn size; a higher z lies on top. Ids must be unique. JSON that lacks a rot, scale or z (written by hand, or by an older version) is completed on the way in (0, 1, its position in the list), and what comes out through onValueChange is always whole. Built for tens of stickers: each is about 35 KB of markup at 96 px. |
| `onValueChange` | `(value: StickerBoardItem[]) => void` |  | Called once when a drag ends, and on every key press, toolbar action or removal. The pointer writes styles while it drags and does not render per move. |
| `selectedId / defaultSelectedId / onSelectedIdChange` | `string \| null` |  | The picked sticker. Focusing or pressing a sticker picks it; pressing the bare page or Escape lets go. |
| `size` | `number` | `96` | Drawn size of a sticker at scale 1, px. Below 80 the 64 px redraw is used. |
| `minScale / maxScale` | `number` | `0.3 / 3` | The limits of sizing. |
| `bounds` | `"center" \| "inside" \| "none"` | `"center"` | Where a sticker may go: its center stays on the canvas, all of it stays on the canvas, or anywhere (the canvas clips). |
| `readOnly / disabled` | `boolean` | `false` | Look but do not touch: no tab stops, no handles, toolbar actions off (Export still works when read-only). |
| `label` | `string` | `"Sticker board"` | Accessible name of the canvas group. |
| `onExport` | `(data: StickerBoardExport) => void` |  | Receives { items, json, svg, width, height, png() } when Export is pressed. Without it, Export downloads stickers.svg. |

**`StickerBoardCanvas`** The page the stickers lie on: a Paper (dot grid by default; any stock and edge work) whose stickers are clipped to it while its shadow and tape are not. Shows a hint while the board is empty.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `empty` | `ReactNode` | `"Nothing stuck down yet."` | What the empty board says. |
| `stock / edge / tape / …` | `PaperProps` |  | Everything Paper takes. |

**`StickerBoardToolbar`** Buttons for what the keyboard does, acting on the picked sticker: turn left and right, smaller and larger, send to back, backward, forward and to front, duplicate, delete and export. One row; every enabled button is a tab stop and left and right arrows also move along it.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `actions` | `("turn" \| "size" \| "layer" \| "duplicate" \| "delete" \| "export")[]` |  | Which groups to show, in order. Default all. |

**`useStickerBoard`** The board's context for your own controls: items, selectedId, select, patch, remove, duplicate, reorder, turn, resize, exportBoard.

**`addSticker`** addSticker(items, name, { x, y, rot, scale, id, canvas }) returns the array with a new sticker on top: a fresh id (rocket-1, rocket-2), a small turn seeded from the id, a position that fans out.

**`reorderSticker`** reorderSticker(items, id, "front" \| "back" \| "forward" \| "backward") returns the array with z re-ranked 0..n-1, or the same array when nothing moves.

**`boardPoint`** boardPoint(root, clientX, clientY) returns { x, y, inside }: where a pointer is on the canvas, and whether that is on the page at all. Use it to drop a sticker that came from a sheet or a drag (ignore the drop when inside is false); null when root holds no canvas.

## Examples to copy

- [Stick things down](../original/src/docs/examples/sticker-board/01-default.tsx): Drag a sticker anywhere. Pick one and a dashed frame appears with a ring to turn it by and a square to size it; the toolbar and the keyboard do the same.
- [The value is JSON](../original/src/docs/examples/sticker-board/02-controlled.tsx): The board keeps no secrets: every sticker is { id, name, x, y, rot, scale, z }. Store it, send it, restore it. addSticker puts a new one on top of the pile.
- [A reward chart](../original/src/docs/examples/sticker-board/03-reward-chart.tsx): A read-only board is a display: the stickers a student has earned, lying where the teacher stuck them. No handles, no tab stops, no toolbar.
- [Board and picker](../original/src/docs/examples/sticker-board/04-with-a-picker.tsx): The picker chooses, addSticker sticks: the new sticker lands in the middle of the page, already picked, so it can be turned and sized straight away. Export downloads the whole page as one SVG.

## Accessibility

- The canvas is a named group; every sticker is a focusable group with aria-roledescription "sticker", the picked one carries aria-current, and one line of instructions describes them all.
- Keys on a focused sticker: arrows move it 8 px (Shift 32, Alt 1); [ and ] (or R and Shift+R) turn it 5 degrees (Shift 15); + and - size it; 0 sets it upright at full size; PageUp and PageDown move it through the stack (Shift goes to the front or the back); Ctrl or Cmd D duplicates; Delete or Backspace removes it and moves focus on; Escape lets go.
- Every change is announced politely, once, after the last key press ("Rocket at 216, 150.").
- The turn ring and the size square are pointer handles only (aria-hidden); the keys and the toolbar do the same. Shift while turning snaps to 15 degrees. Deleting from the toolbar moves focus to the bare page with nothing picked (the button that was pressed is disabled by then), so a second press cannot take the next sticker.
- A read-only or disabled board has no keys, so it offers no instructions: its stickers are named groups and nothing more.
- The frame and the focus ring are drawn; Windows high contrast gives the picked sticker a real outline.
- Reduced motion: the small growth on hover is instant. Calm density: stickers do not grow on hover and the frame is drawn thinner.

Related: [sticker](sticker.md), [sticker-sheet](sticker-sheet.md), [sticker-picker](sticker-picker.md), [corkboard](corkboard.md), [paper](paper.md). [All components](INDEX.md)
