# Menubar

A desktop-style menu bar: a strip of paper with a pencil ruler along its foot and the menu titles written on it. Hovered, focused or open, a title wears the highlighter; each menu opens the same slip as the dropdown. Roving focus, hover-to-switch and typeahead are Radix's.

![Menubar examples](../screens/components/menubar.jpg)

Open:

![Menubar open](../screens/open/menubar.jpg)

## Must know

- **Set:** `MenubarMenu` for each menu
- **Watch:** Desktop only
- **Keep:** It sits on a pencil ruler with tick marks.

```tsx
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"

export function Example() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New tab <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>New window</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Print…</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Desktop editors and tools.
- **Not for:** Phones; marketing sites (navigation-menu).
- **Goes with:** dropdown-menu, kbd

## How it behaves

- The bar is a **ruler**: tick marks run along its bottom edge.
- Opens on mouse down. While one menu is open, moving along the bar opens the others.
- The open name is yellow.

![Open](../screens/interactions/menubar-open.jpg)

Source: [`original/src/components/ui/menubar.tsx`](../original/src/components/ui/menubar.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/menubar.json`

## Props

**`Menubar`** The bar (Radix Menubar root, role=menubar) and the ink host of the strip: a pale paper-shade body under a fine felt outline, a pencil ruler's ticks along the foot. Hairline and without the ruler in calm density.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value / defaultValue / onValueChange` | `string / string / (value: string) => void` |  | Which menu is open (a `MenubarMenu` `value`). |
| `dir` | `"ltr" \| "rtl"` |  | Reading direction; the arrows and the drawings follow it. |
| `loop` | `boolean` | `true` | Arrow keys wrap around the ends of the bar. |
| `seed` | `string \| number` |  | Pins the hand. Default: derived from useId(). |

**`MenubarMenu`** One title with its menu (Radix Menu). Give it a `value` when the bar is controlled.

**`MenubarTrigger`** A title on the strip (role=menuitem). It is not an ink host: hover, focus and open wear the highlighter.

**`MenubarPortal`** Portal for content you compose by hand.

**`MenubarContent`** The slip: a Paper that is also the Radix content (role=menu). Rows scroll in a viewport inside it so the shadow is not cut. `max-h-*`, `overflow-*` and `overscroll-*` in `className` are applied to that viewport (shadcn code writes them on the content), the rest stays on the slip. Every Radix Content prop passes through.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `align` | `"start" \| "center" \| "end"` | `"start"` | Where the slip sits under its title. |
| `alignOffset` | `number` | `-4` | Nudges the slip so its text lines up with the title. |
| `sideOffset` | `number` | `8` | Gap between the bar and the slip. |
| `stock` | `StockName` | `"slip"` | What it is made of: slip, paper, kraft, sticky-* ... |
| `edge` | `EdgeSpec` | `"cut"` | Cut (pure CSS), torn, deckle ... |
| `tilt` | `boolean \| number` | `true` | Small seeded tilt of the sheet; text stays upright. |
| `tape` | `"corner" \| "top" \| "both" \| false` | `false` | Strips of masking tape holding the slip down. |

**`MenubarGroup`** Groups rows (role=group).

**`MenubarLabel`** A heading in the typewriter.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `inset` | `boolean` | `false` | Lines the text up with rows that carry a tick or an icon. |

**`MenubarItem`** A row; the highlighter is a CSS background.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `inset` | `boolean` | `false` | Lines the text up with rows that carry a tick or an icon. |
| `variant` | `"default" \| "destructive"` | `"default"` | Destructive is red, and hatches in red pencil when highlighted. |

**`MenubarCheckboxItem`** A pencil box at the start of the row, ticked in blue felt when `checked`.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `checked` | `boolean \| 'indeterminate'` |  | Controlled state. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Called when toggled. |

**`MenubarRadioGroup`** Holds radio rows; `value` and `onValueChange` make it controlled.

**`MenubarRadioItem`** One choice: a pencil ring with a bold felt dot in the chosen one.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `string` |  | The value this row stands for. |

**`MenubarSeparator`** A pencil rule between groups (the Separator component).

**`MenubarShortcut`** Keys at the end of a row: a string is drawn as keycaps (`⌘T` is two keys, `Ctrl+N` two, `F5` one), anything else is put in as it is.

**`MenubarSub`** A nested menu (Radix Sub).

**`MenubarSubTrigger`** The row that opens it, with a hand-drawn chevron; it keeps the highlighter while its sub-menu is open.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `inset` | `boolean` | `false` | Lines the text up with rows that carry a tick or an icon. |

**`MenubarSubContent`** The sub-menu's own slip, set down beside its row with its first row level with the one that opened it (`alignOffset` -4, the slip's padding).

## Examples to copy

- [Application menu](../original/src/docs/examples/menubar/01-app-menu.tsx): The shadcn demo on a strip of paper: File with a sub-menu and keycaps, Edit, View with ticked rows, Profiles with a radio group. Hover another title while one is open and the menu follows.
- [Format menu that acts](../original/src/docs/examples/menubar/02-editor.tsx): Controlled rows change the page under the bar: bold and italic are ticked rows, the paper is a radio group. Every state lives in your component; the menus just report it.
- [App header (composed)](../original/src/docs/examples/menubar/03-header.tsx): A real use: the bar sits in an app header beside the title and an account button. Choosing a row reports what happened, and the bar stays one tab stop for keyboard users.
- [Browser menu (as written)](../original/src/docs/examples/menubar/50-demo.tsx): shadcn's `menubar-demo`, line for line: File, Edit, View and Profiles, with shortcuts, sub-menus, two ticked rows, an inset column and a radio group. Its checkboxes and radio are fixed (`checked`, `value=\"benoit\"` with no handler), so they show the states without changing; the first example lets them change.

## Accessibility

- Radix Menubar: role=menubar with menuitem titles (aria-haspopup, aria-expanded). Left and Right (mirrored in RTL) move between titles; Enter, Space or ArrowDown opens a menu with its first row highlighted (ArrowUp on a title opens nothing). Once one is open, hovering another title or pressing Left or Right from a plain row switches menus.
- Inside a menu: Up and Down move (disabled rows are skipped), Home and End jump, typing a letter jumps to the next row that starts with it, ArrowRight opens a sub-menu and ArrowLeft closes it, Enter or Space chooses, Escape closes and returns focus to the title. The bar is one tab stop.
- The strip and its ruler are aria-hidden decoration with no pointer events; the titles keep a 28 px hit box. The highlight follows the keyboard as well as the pointer, and keyboard focus on a title also shows the theme's blue focus ring; inside a menu the row with keyboard focus gets a bar of blue felt at its start edge.
- Ticks, dots, chevrons and pencil boxes are aria-hidden drawings; keycaps are real `kbd` elements. Portalled content repeats the InkProvider's data-density, data-motion and data-theme. In forced-colors mode the strip gives way to a real outline and the hovered, focused or open title takes the system highlight colors.

Related: [dropdown-menu](dropdown-menu.md), [navigation-menu](navigation-menu.md), [context-menu](context-menu.md), [tabs](tabs.md). [All components](INDEX.md)
