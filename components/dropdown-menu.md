# Dropdown Menu

A menu written on a slip of paper that drops from a button. The row under the pointer or the keyboard wears the highlighter, a ticked row is a pencil box with a felt-tip tick over it, shortcuts are drawn keycaps, and a destructive row hatches in red pencil instead. Sub-menus, typeahead and focus handling are Radix's.

![Dropdown Menu examples](../screens/components/dropdown-menu.jpg)

Open:

![Dropdown Menu open](../screens/open/dropdown-menu.jpg)

## Must know

- **Set:** `align="end"`; `variant="destructive"` on an item
- **Keep:** While open, the trigger stays highlighted and the slip hangs from it. Ticked rows are a pencil box with a felt tick; shortcuts are drawn keycaps.

```tsx
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>My account</DropdownMenuLabel>
        <DropdownMenuItem>
          Profile <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>Billing</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Row actions, view options, account menu.
- **Not for:** Choosing a form value (select); primary actions.
- **Goes with:** button, item, table, kbd

## How it behaves

- Opens on **mouse down**, not on release (180 ms: fade, 95% to full size, 8 px travel from the trigger).
- The menu can be a different paper. The "Quick actions" slip is a **yellow sheet hanging from the button by a strip of clear tape**.
- While open, the trigger drops its yellow hover and rests plain.
- Shortcuts are drawn key caps. Groups are separated by a ruled pencil line. The destructive row is red pencil with a red icon.

![Slip and row menu](../screens/interactions/dropdown-menu-slip.jpg)

Source: [`original/src/components/ui/dropdown-menu.tsx`](../original/src/components/ui/dropdown-menu.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/dropdown-menu.json`

## Props

**`DropdownMenu`** The Radix root: `open`, `defaultOpen`, `onOpenChange`, `modal`, `dir`.

**`DropdownMenuTrigger`** Opens the menu. Use `asChild` on a Button.

**`DropdownMenuPortal`** Portal for content you compose by hand.

**`DropdownMenuContent`** The slip: a Paper that is also the Radix content (role=menu). A CSS sheet with no SVG unless a torn edge is asked for. Rows scroll in a viewport inside it, never the slip, so its shadow and tape are not cut. `max-h-*`, `overflow-*` and `overscroll-*` in `className` are applied to that viewport (shadcn code writes them on the content), the rest stays on the slip. Every Radix Content prop passes through (`side`, `align`, `sideOffset`, `collisionPadding`...).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `sideOffset` | `number` | `6` | Gap between the trigger and the slip (upstream's is 4). |
| `stock` | `StockName` | `"slip"` | What it is made of: slip, paper, kraft, sticky-*, index-card ... |
| `edge` | `EdgeSpec` | `"cut"` | Cut (pure CSS), torn, deckle ... |
| `tilt` | `boolean \| number` | `true` | Small seeded tilt of the sheet; text stays upright. |
| `tape` | `"corner" \| "top" \| "both" \| false` | `false` | Strips of masking tape holding the slip down. |
| `seed` | `string \| number` |  | Pins the hand. |

**`DropdownMenuGroup`** Groups rows (role=group).

**`DropdownMenuLabel`** A heading in the typewriter, like the kicker of a form.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `inset` | `boolean` | `false` | Lines the text up with rows that carry a tick or an icon. |

**`DropdownMenuItem`** A row. It is not an ink host: the highlighter is a CSS background, so a plain row costs one element. (A ticked row carries two small icons, about 4 KB of markup: for a list of hundreds to choose from, reach for Command or Combobox.)

| Prop | Type | Default | What it does |
|---|---|---|---|
| `inset` | `boolean` | `false` | Lines the text up with rows that carry a tick or an icon. |
| `variant` | `"default" \| "destructive"` | `"default"` | Destructive is red, and its highlight is a red pencil hatch (a pattern, not only a hue). |
| `onSelect` | `(event: Event) => void` |  | Runs when it is chosen; call `event.preventDefault()` to keep the menu open. |
| `disabled` | `boolean` | `false` | Pencil-gray, skipped by the arrow keys, cannot be chosen. |

**`DropdownMenuCheckboxItem`** A toggle row: a pencil box at the start, ticked in blue felt (written on) when `checked`.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `checked` | `boolean \| 'indeterminate'` |  | Controlled state. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Called when it is toggled. |

**`DropdownMenuRadioGroup`** Holds radio rows; `value` and `onValueChange` make it controlled.

**`DropdownMenuRadioItem`** One choice: a pencil ring with a bold felt dot in the chosen one.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `string` |  | The value this row stands for. |

**`DropdownMenuSeparator`** A pencil rule between groups (the Separator component, so it is hand-drawn).

**`DropdownMenuShortcut`** Keys at the end of a row. A string is drawn as keycaps: `⌘S` is two keys, `⇧⌘P` three (`⌘` is the drawn command glyph), `Ctrl+K` two, `F2` one. Anything that is not a string is put in as it is.

**`DropdownMenuSub`** A nested menu (Radix Sub): `open`, `defaultOpen`, `onOpenChange`.

**`DropdownMenuSubTrigger`** The row that opens it, with a hand-drawn chevron. It keeps the highlighter while its sub-menu is open.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `inset` | `boolean` | `false` | Lines the text up with rows that carry a tick or an icon. |

**`DropdownMenuSubContent`** The sub-menu's own slip, set down beside its row with its first row level with the one that opened it (`alignOffset` -4, the slip's padding). Takes the same paper props as the content.

## Examples to copy

- [Account menu](../original/src/docs/examples/dropdown-menu/01-account.tsx): The shadcn demo on a slip: a typewriter label, rows with drawn icons and keycaps, a disabled row, a sub-menu, and a destructive row last.
- [Ticks and dots](../original/src/docs/examples/dropdown-menu/02-ticks-and-dots.tsx): Checkbox rows are a pencil box with a felt tick written over it; radio rows are a ring with a bold dot. Both are controlled here, and the rows keep the menu open so you can tick several.
- [Other paper](../original/src/docs/examples/dropdown-menu/03-slips.tsx): The slip is a Paper, so it can be cut from any stock and held down with tape. A sticky note with a taped corner for quick actions; the destructive row hatches when you reach it.
- [Row actions (composed)](../original/src/docs/examples/dropdown-menu/04-row-actions.tsx): A real use: a list of notebooks, each row with an ellipsis button that opens its own menu. Choosing Rename or Move to trash changes the list, so you can see the handlers run.
- [Checkboxes](../original/src/docs/examples/dropdown-menu/50-checkboxes.tsx): shadcn's `dropdown-menu-checkboxes`: three controlled rows, the middle one disabled. The state is a boolean (or \"indeterminate\") that you own; the menu stays open while you tick.
- [Radio group](../original/src/docs/examples/dropdown-menu/51-radio-group.tsx): shadcn's `dropdown-menu-radio-group`: one value for the whole group, `value` and `onValueChange` as in Radix. The chosen row carries the drawn dot.
- [Opening dialogs from a menu](../original/src/docs/examples/dropdown-menu/52-dialog.tsx): shadcn's `dropdown-menu-dialog`: the dialogs live beside the menu, not inside it, and `onSelect` flips their open state. `modal={false}` on the menu keeps the page interactive while it closes, so focus lands in the dialog.

## Accessibility

- Radix DropdownMenu: the trigger has aria-haspopup=menu, aria-expanded and aria-controls; the content is role=menu labeled by the trigger. Rows are menuitem, menuitemcheckbox (aria-checked) and menuitemradio.
- Enter, Space and ArrowDown on the trigger open it with the first row highlighted (ArrowUp opens nothing). Up and Down move (pass `loop` to the content to wrap), Home and End jump, typing a letter jumps to the next row that starts with it, ArrowRight opens a sub-menu and ArrowLeft closes it, Enter or Space chooses, Escape closes and returns focus to the trigger. Disabled rows are skipped.
- The highlight follows the keyboard as well as the pointer (`data-highlighted`) and is the focus indicator: dark text on the highlighter is 12:1, and because the highlighter itself is faint against the slip, a row with keyboard focus also gets a bar of blue felt at its start edge. A destructive row's cue is the word, the red glyph and the hatch.
- Ticks, dots, chevrons and the pencil boxes are aria-hidden drawings. Keycaps are real `kbd` elements; the command glyph carries the name Command.
- Rows are 32 px high (28 compact and calm). Nothing depends on hover. Portalled content repeats the InkProvider's data-density, data-motion and data-theme; with reduced motion it appears without the slide and zoom. In forced-colors mode the ticks keep the system text color and the highlighted row takes the system highlight colors.

Related: [context-menu](context-menu.md), [menubar](menubar.md), [select](select.md), [popover](popover.md), [kbd](kbd.md). [All components](INDEX.md)
