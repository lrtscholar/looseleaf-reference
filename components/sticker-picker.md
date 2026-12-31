# Sticker picker

A popover of stickers to choose from: a search field, category chips and a grid you walk with the arrow keys. Reach for it in a comment box, a reaction bar or a profile editor. The highlighted sticker peels its corner.

![Sticker picker examples](../screens/components/sticker-picker.jpg)

Open:

![Sticker picker open](../screens/open/sticker-picker.jpg)

## Must know

- **Set:** `onSelect`, `recent`
- **Keep:** The highlighted sticker peels its corner before you take it.

```tsx
import { Button } from "@/components/ui/button"
import { StickerPicker, StickerPickerContent, StickerPickerTrigger } from "@/components/ui/sticker-picker"

export function Example() {
  return (
    <StickerPicker onSelect={(sticker) => attach(sticker.name)}>
      <StickerPickerTrigger asChild>
        <Button variant="outline">Add sticker</Button>
      </StickerPickerTrigger>
      <StickerPickerContent />
    </StickerPicker>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Reactions, comments, profile editor.
- **Not for:** Choosing data values.
- **Goes with:** bubble, prompt-input, message

## How it behaves

- Opens a sheet of real die-cut stickers in groups. The one you point at gets a yellow square, and its name is written at the bottom.
- In the comment example, choosing "Stamp approved" prints a rubber stamp over the top edge of the comment.

![Open](../screens/interactions/sticker-picker-open.jpg)

Timings used: hover 120 ms.

Source: [`original/src/components/ui/sticker-picker.tsx`](../original/src/components/ui/sticker-picker.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/sticker-picker.json`

## Props

**`StickerPicker`** A Popover (same open, defaultOpen, onOpenChange, modal) that also holds what the grid needs: the catalog, the recent list and what happens on choosing.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `onSelect` | `(sticker: StickerPickerItem) => void` |  | Called with { name, label, category, categoryLabel, tags } when one is chosen (Enter, or a tap). |
| `value` | `string \| null` |  | The sticker chosen elsewhere: it is marked in the grid (aria-selected, and a check). |
| `stickers` | `(string \| { name; label?; category?; tags? })[]` |  | Offer only these, in this order, under your own labels, categories and search words. Names that have not been drawn are skipped. Default: everything in the art library, grouped by the batch it was drawn in. |
| `recent` | `string[]` |  | Ids to show first under "Recent" (in the unfiltered view). Keep them in your own state. |
| `closeOnSelect` | `boolean` | `true` | Close after choosing. Turn off to add several in a row. |

**`StickerPickerTrigger`** The PopoverTrigger: pass asChild and any button. To open it from somewhere else, put a PopoverAnchor (from @/components/ui/popover) inside the StickerPicker.

**`StickerPickerContent`** The slip that opens: search field, category chips, the grid, and a caption naming the highlighted sticker. Its body exists only while open, so the search starts fresh every time.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `columns` | `number` | `5` | Stickers per row (at least 1). |
| `size` | `number` | `44` | Drawn size of a sticker in the grid, px. |
| `placeholder` | `string` | `"Search stickers"` | Placeholder of the search field. |
| `align / side / …` | `PopoverContent props` |  | Everything PopoverContent takes (stock, pin, tape, arrow, sideOffset). |

**`useStickerPicker`** The picker's context (catalog, recent, value, choose) for building your own content.

## Examples to copy

- [A sticker for the job](../original/src/docs/examples/sticker-picker/01-default.tsx): Type to search, click a category, or walk the grid with the arrow keys. The highlighted sticker peels its corner; Enter sticks it.
- [Your own set](../original/src/docs/examples/sticker-picker/02-a-small-set.tsx): Offer only the stickers you want, under your own names and words. Here a reaction picker: four to a row, it stays open so you can react more than once (choose one again to take it back), and the latest choice is marked.
- [In a comment box](../original/src/docs/examples/sticker-picker/03-comment-composer.tsx): The picker as a composer tool: choose a sticker, it waits beside the text (click it to take it off), and posting sends both. Recent stickers come first next time.

## Accessibility

- The search field is a combobox (aria-expanded, aria-controls, aria-autocomplete="list") and keeps focus; the grid is a listbox of options that the field points at with aria-activedescendant, grouped by category (role group, named by its heading).
- Arrow keys move the highlight: Left and Right one sticker, Up and Down one row (a row is `columns` wide; between categories the column is kept as far as it goes). Home and End go to the first and last while the field is empty. With text in the field, Left and Right move the caret until it reaches the end it is heading for. Enter chooses. Escape closes and returns focus to the trigger.
- Pressing a sticker with the mouse does not move the focus out of the search field, so with closeOnSelect off the arrow keys keep working between picks.
- Each option is named by its sticker ("Rocket"); the count of matches is announced politely as you type ("12 stickers.", "No stickers found.").
- The category chips are toggle buttons (aria-pressed) in their own tab stop; clicking one returns focus to the field. The row scrolls sideways on a narrow popover.
- The highlighted sticker is shown by a highlighter swipe behind it, a small turn and the peeled corner, not by color alone. Windows high contrast keeps the stickers (intrinsic art).
- The empty state has a status line and Stubby with a magnifier.

Related: [popover](popover.md), [sticker](sticker.md), [sticker-board](sticker-board.md), [sticker-sheet](sticker-sheet.md), [prompt-input](prompt-input.md). [All components](INDEX.md)
