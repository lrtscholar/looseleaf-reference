# Context Menu

The right-click menu, written on the same slip of paper as the dropdown and set down where the pointer was. Highlighter rows, drawn keycaps, pencil boxes and felt ticks, a red pencil hatch for what deletes. It opens on a right click, a long press on touch, or the menu key, and pops in where the pointer was.

![Context Menu examples](../screens/components/context-menu.jpg)

Open:

![Context Menu open](../screens/open/context-menu.jpg)

## Must know

- **Set:** Same parts as a dropdown menu; `variant="destructive"`
- **Watch:** Always offer the same actions behind a visible button
- **Keep:** It pops from the pointer, and a destructive row hatches in red pencil rather than turning red.

```tsx
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="grid h-40 w-72 place-items-center">Right click here</ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuItem>
          Back <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Reload</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Rows, files, canvas items, on desktop. Repeat each action somewhere visible.
- **Not for:** The only home of an action; phones without a visible alternative.
- **Goes with:** item, table, dropdown-menu

## How it behaves

- The menu is a slip of paper that **pops from the click point**: scale .7 and -6deg, up to 1.08, then flat (180 ms).
- Rows highlight in yellow. Ticks inside the menu wipe in after it opens (300 ms). Destructive rows are red pencil, unavailable ones light gray.
- Long press opens it on touch.

![Open](../screens/interactions/context-menu-open.jpg)

Source: [`original/src/components/ui/context-menu.tsx`](../original/src/components/ui/context-menu.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/context-menu.json`

## Props

**`ContextMenu`** The Radix root: `onOpenChange`, `modal`, `dir`.

**`ContextMenuTrigger`** The region that answers a right click. Use `asChild` to make an existing element the region; `disabled` leaves the browser's own menu.

**`ContextMenuPortal`** Portal for content you compose by hand.

**`ContextMenuContent`** The slip: a Paper that is also the Radix content (role=menu), opened at the pointer. A CSS sheet with no SVG unless a torn edge is asked for; rows scroll in a viewport inside it so the shadow is not cut. `max-h-*`, `overflow-*` and `overscroll-*` in `className` are applied to that viewport (shadcn code writes them on the content), the rest stays on the slip. Every Radix Content prop passes through.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `stock` | `StockName` | `"slip"` | What it is made of: slip, paper, kraft, sticky-*, index-card ... |
| `edge` | `EdgeSpec` | `"cut"` | Cut (pure CSS), torn, deckle ... |
| `tilt` | `boolean \| number` | `true` | Small seeded tilt of the sheet; text stays upright. |
| `tape` | `"corner" \| "top" \| "both" \| false` | `false` | Strips of masking tape holding the slip down. |
| `seed` | `string \| number` |  | Pins the hand. |

**`ContextMenuGroup`** Groups rows (role=group).

**`ContextMenuLabel`** A heading in the typewriter.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `inset` | `boolean` | `false` | Lines the text up with rows that carry a tick or an icon. |

**`ContextMenuItem`** A row; the highlighter is a CSS background, so it costs no ink.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `inset` | `boolean` | `false` | Lines the text up with rows that carry a tick or an icon. |
| `variant` | `"default" \| "destructive"` | `"default"` | Destructive is red, and its highlight is a red pencil hatch. |
| `onSelect` | `(event: Event) => void` |  | Runs when it is chosen; `event.preventDefault()` keeps the menu open. |

**`ContextMenuCheckboxItem`** A pencil box at the start of the row, ticked in blue felt when `checked`.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `checked` | `boolean \| 'indeterminate'` |  | Controlled state. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Called when toggled. |

**`ContextMenuRadioGroup`** Holds radio rows; `value` and `onValueChange` make it controlled.

**`ContextMenuRadioItem`** One choice: a pencil ring with a bold felt dot in the chosen one.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `string` |  | The value this row stands for. |

**`ContextMenuSeparator`** A pencil rule between groups (the Separator component).

**`ContextMenuShortcut`** Keys at the end of a row: a string is drawn as keycaps (`⌘[` is two keys, `Ctrl+R` two, `F2` one), anything else is put in as it is.

**`ContextMenuSub`** A nested menu (Radix Sub).

**`ContextMenuSubTrigger`** The row that opens it, with a hand-drawn chevron; it keeps the highlighter while its sub-menu is open.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `inset` | `boolean` | `false` | Lines the text up with rows that carry a tick or an icon. |

**`ContextMenuSubContent`** The sub-menu's own slip, set down beside its row with its first row level with the one that opened it (`alignOffset` -4, the slip's padding). Takes the same paper props as the content.

## Examples to copy

- [Right-click anywhere](../original/src/docs/examples/context-menu/01-page.tsx): The shadcn demo: back, forward and reload with keycaps, a sub-menu, ticked rows and a radio group. The slip opens where you clicked (or press the menu key on the focused note).
- [On a list row](../original/src/docs/examples/context-menu/02-file-list.tsx): asChild makes each row its own region, so the menu knows which row you clicked. The chosen row is remembered below the list; rows are focusable, so the menu key works from the keyboard.
- [Pen picker on a sticky note](../original/src/docs/examples/context-menu/03-canvas-tools.tsx): A composed use: right-click a sticky note to choose the pen it is written with. The menu is a second sticky, in another color so it reads as its own note, taped down; the radio rows tick the choice.

## Accessibility

- Radix ContextMenu: opens on a right click, a long press on touch and the ContextMenu key or Shift+F10 on the focused region; the content is role=menu with menuitem, menuitemcheckbox and menuitemradio rows.
- Up and Down move (disabled rows are skipped), Home and End jump, typing a letter jumps to the next row that starts with it, ArrowRight opens a sub-menu and ArrowLeft closes it, Enter or Space chooses, Escape closes.
- A context menu must never be the only way to reach an action: put the same actions on a visible control (a DropdownMenu on a button) as well.
- The highlight follows the keyboard as well as the pointer (`data-highlighted`); a row with keyboard focus also gets a bar of blue felt at its start edge. Ticks, dots, chevrons and the pencil boxes are aria-hidden drawings; keycaps are real `kbd` elements.
- Rows are 32 px high (28 compact and calm). Portalled content repeats the InkProvider's data-density, data-motion and data-theme; with reduced motion it appears without the slide and zoom. In forced-colors mode the highlighted row takes the system highlight colors.

Related: [dropdown-menu](dropdown-menu.md), [menubar](menubar.md), [popover](popover.md). [All components](INDEX.md)
