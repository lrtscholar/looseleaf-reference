# Corkboard

A wooden-framed corkboard with notes you can pick up. Drag them with a pointer, or focus one and use the arrow keys to move it and R to turn it. Positions are plain JSON you can store and restore.

![Corkboard examples](../screens/components/corkboard.jpg)

## Must know

- **Set:** `value`, `onValueChange`; `x`, `y`, `pinned` on each note
- **Watch:** Needs a height. Give each note a `label`
- **Keep:** Each note keeps its pin, tilt and shadow while you drag it, and R turns it. Mixed stocks look right here: index card, napkin, kraft, photo.

```tsx
import { Corkboard, CorkboardNote } from "@/components/ui/corkboard"

export function Example() {
  return (
    <Corkboard className="h-96" onValueChange={(positions) => save(positions)}>
      <CorkboardNote id="mum" x={24} y={28}>Call mum</CorkboardNote>
      <CorkboardNote id="ink" x={220} y={90} stock="sticky-pink" pinned={false}>Buy ink</CorkboardNote>
    </Corkboard>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Mood boards, team notes, pinned tasks, a family board.
- **Not for:** Sorted data; long lists.
- **Goes with:** sticky-note, polaroid, paper, ticket

## How it behaves

- **Rest**: every note hangs at its own small angle. Some are pinned, some taped, and pins are different colors.
- **Pick up**: the note **straightens, grows slightly and its pin pulls out and enlarges**; the shadow gets bigger; a blue pen loop marks it as held.
- **Drag**: it passes over the other notes.
- **Drop**: the pin pushes back in. The blue loop stays while the note keeps focus, so arrow keys can move it.

![Moving a note](../screens/interactions/corkboard-drag.jpg)

Timings used: hover 120 ms.

Source: [`original/src/components/ui/corkboard.tsx`](../original/src/components/ui/corkboard.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/corkboard.json`

## Props

**`Corkboard`** The board: a frame of marker and felt round a cork made from one seeded speckle tile (an SVG pattern, so a big board costs no more cork than a small one). It is a positioned box; give it a height and put notes in it.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value / defaultValue` | `Record<string, { x?, y?, r?, z? }>` |  | Positions by note id: x and y in px from the top-left of the cork, r the turn in degrees, z the stacking order. Only notes that were moved, turned or raised are in it. |
| `onValueChange` | `(value) => void` |  | Called when a drag ends, and on every key move, turn or raise. |
| `label` | `string` | `"Corkboard"` | Accessible name of the group. |
| `disabled` | `boolean` | `false` | Nothing can be picked up or moved; notes leave the tab order. |
| `seed` | `string \| number` |  | Pins the hand of the frame and the cork. |

**`CorkboardNote`** A piece of paper on the board (a Paper: sticky note by default, any stock works) held by a push-pin or a strip of tape. Lifting it (dragging) raises the pin and lengthens the shadow; dropping it pops the pin back in.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `id` (required) | `string` |  | Unique id; the key in the board's value. |
| `x / y` | `number` | `16` | Where it starts, px from the top-left of the cork. |
| `rotate` | `number` |  | How it starts turned, degrees. Default a small seeded angle (flat in calm density). |
| `stock` | `StockName` | `"sticky-yellow"` | What it is made of: sticky-*, index-card, photo, kraft… |
| `pinned / pinColor` | `boolean / PaintKey` | `true` | A pin, or a strip of tape when false. The pin color is seeded from the id unless given. |
| `label` | `string` |  | Accessible name (default the id), also used in announcements. |
| `paperProps` | `PaperProps` |  | Anything else the sheet takes. |
| `bare` | `boolean` | `false` | No sheet of its own: the children are the paper (a StickyNote, a Polaroid, a Ticket). The note still moves, turns, raises and is pinned. |

## Examples to copy

- [Default](../original/src/docs/examples/corkboard/01-default.tsx): Pick a note up and move it. Or focus one, then use the arrow keys, R to turn it, Enter to bring it to the front.
- [Any paper](../original/src/docs/examples/corkboard/02-stocks.tsx): A note is a Paper: sticky notes, an index card with a list, a kraft tag, a photo. With bare, any paper object of the library can be the note. Same drag, same keys.
- [Saved layout](../original/src/docs/examples/corkboard/03-saved-layout.tsx): Controlled positions: the board is a JSON value, so a layout can be saved, shared and restored. Move things, then reset.

## Accessibility

- The board is a named group; every note is a focusable group with aria-roledescription "note", described by one line of instructions.
- Arrow keys move the focused note by 8 px (Shift 32 px), R turns it 4 degrees clockwise (Shift+R back, limited to 24), Enter or Space brings it to the front. Notes stay inside the cork.
- Where a note ended up is announced politely, once, after the last key press ("Call mum at 56, 30.").
- Pointer: notes are picked up anywhere except on links, buttons, inputs and elements marked data-corkboard-nodrag, so a note can hold controls. Escape while dragging with the keyboard focus on the note puts it back.
- The focus ring is drawn round the note; it never depends on color alone. Windows high contrast gives the note a real outline.
- Reduced motion: no lift animation, the pin does not pop. Calm density: notes lie flat and the pins are left out.
- Resizing: a layout saved on a wide board is drawn inside a narrower one (a note is pulled back in as the cork changes size), while the stored positions are left alone, so widening the board again puts everything where it was saved.
- Every note is a tab stop, so a board of fifty notes is fifty Tab presses: keep boards to a handful of notes, or put the board behind a skip link. Touch: a note is touch-action none (a drag on it never scrolls the page), the cork around the notes still scrolls.

Related: [paper](paper.md), [tape](tape.md), [sketchpad](sketchpad.md), [flip-card](flip-card.md). [All components](INDEX.md)
