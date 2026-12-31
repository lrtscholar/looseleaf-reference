# Command

A command palette on a slip of paper. Type and the list is sorted and cut down (cmdk's fuzzy match); the row you are on wears the highlighter, keys show as pencil keycaps, an empty search gets Stubby with his magnifier. Put it in a dialog and it is set on a napkin.

![Command examples](../screens/components/command.jpg)

Open:

![Command open](../screens/open/command.jpg)

## Must know

- **Set:** `CommandDialog` with `open`, `onOpenChange`, `title`
- **Watch:** Give the list and its rows `min-w-0` so long text does not widen it
- **Keep:** In a dialog it is written on a napkin. A blue rule sits under the search line, the current row wears the highlighter, and an empty search gets Stubby with a magnifier.

```tsx
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"

export function Example() {
  return (
    <Command className="w-80">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>Calendar</CommandItem>
          <CommandItem>
            Settings
            <CommandShortcut>Ctrl S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Jump to anything, quick actions, search with keyboard.
- **Not for:** The only way to reach a feature; phone-first apps.
- **Goes with:** dialog, kbd, mascot

## How it behaves

- The search box has no frame: a magnifier, the text and a pencil rule. **On focus the rule becomes a thick blue pen line.**
- The first result is already highlighted yellow, and the band jumps between rows with the arrow keys or pointer, without sliding.
- Shortcut keys are drawn key caps at the row end.
- As a dialog it drops in like any sheet.

![States](../screens/interactions/command-states.jpg)

Drawn states: rest, focus, disabled. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/command.tsx`](../original/src/components/ui/command.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/command.json`

## Props

**`Command`** The palette (cmdk `Command`): every cmdk prop works (`value`, `onValueChange`, `filter`, `shouldFilter`, `loop`, `label`...). It lies on a slip of paper of its own, which switches itself off inside a Popover, Dialog, Card, Sheet or Drawer that already is paper. Like upstream's it is `h-full w-full`: put it in a box with a height, or pass `className="h-auto"` (in a container that only has a `min-height` WebKit resolves `100%` against that and stretches the slip).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `sheet` | `boolean \| { stock, edge, tilt, tape, tapeKind, shadow, seed }` | `true` | The slip under the palette. `false` draws none; an object picks another stock (`{ stock: "napkin" }`). |
| `label` | `string` |  | Accessible name (cmdk keeps it in a screen-reader-only label). |

**`CommandDialog`** The palette in a Dialog, set on a napkin with a pinked edge, pinned near the top of the window (a centered sheet would move the search field under your eyes as the list grows and shrinks; `className` overrides it). The title and description are for screen readers only. Opening it with a shortcut (Ctrl / Cmd + K) is yours to wire (see the example).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title / description` | `string` | `"Command Palette" / "Search for a command to run..."` | The dialog's accessible name and description. |
| `showCloseButton` | `boolean` | `false` | The corner x. Off by default (upstream: on): a palette closes with Escape or a click outside. |
| `stock / edge / tape / tilt / seed` | `PaperProps` | `stock "napkin"` | What the sheet is made of and how it is cut; passed to the dialog's Paper. |
| `commandProps` | `Omit<CommandProps, 'children'>` |  | Props for the Command inside (`shouldFilter`, `filter`, `loop`, `value`...). |

**`CommandInput`** The search field: a magnifier, blue felt text, a double rule drawn under the row (a blue one joins it when the field has focus). One ink drawing, on the wrapper; the input is a plain direct child. A polite status says how many results are left.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `resultsLabel` | `(count: number) => string` | `"No results" \| "1 result" \| "n results"` | Text of the screen-reader status (translate it). It stays empty until something is typed. |
| `wrapperClassName` | `string` |  | Classes for the row around the input. |
| `seed` | `string \| number` |  | Pins the hand that draws the rule. |

**`CommandList`** The scrolling list (`role=listbox`, max 300 px). The list scrolls, not the paper, so the slip's shadow and edge stay whole. cmdk sets `--cmdk-list-height` on it if you want to animate the height. A listbox may only hold options and groups (axe fails anything else), so `CommandEmpty` and `CommandLoading` are written into a slot beside it; put any other text (a hint, a footer) outside the list.

**`CommandEmpty`** Shown by cmdk when nothing matches: Stubby with his magnifier and your words in script. Write it inside `CommandList` as usual; it is drawn just below the (empty) listbox so the listbox stays valid.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `mascot` | `boolean` | `true` | `false` leaves Stubby out. |

**`CommandLoading`** cmdk's `Loading` (a `progressbar`) for results on their way: a line of cursive loops and your words, written beside the listbox like `CommandEmpty`. Pass `progress` if you know it.

**`CommandGroup`** Items under a `heading`, set like a typewritten kicker. Groups with no match hide themselves.

**`CommandItem`** One command. Props of cmdk's Item: `value`, `keywords`, `onSelect`, `disabled`, `forceMount`. The row under the cursor (`data-selected`) wears the highlighter; a disabled row is graphite and inert. No ink per row, so a palette of hundreds of commands costs nothing extra.

**`CommandShortcut`** The keys for a command at the end of its row. A text child becomes a pencil keycap (Kbd); pass several `<Kbd>`s yourself for a chord.

**`CommandSeparator`** A hand-drawn pencil rule between groups. It is `role="none"` (a listbox may not contain a separator) and hides while a search is typed, like cmdk's own.

## Examples to copy

- [Default](../original/src/docs/examples/command/01-default.tsx): The shadcn demo on a slip. Type to cut the list down (\"cal\"), use the arrow keys, Enter to choose. The row you are on wears the highlighter; Calculator is disabled; the last three end in a keycap.
- [In a dialog, on a napkin](../original/src/docs/examples/command/02-command-dialog.tsx): Press Ctrl + K (or Cmd + K) anywhere, or the button. The palette is set on a napkin with a pinked edge, over the dim; Escape puts it away and focus goes back to the button.
- [Empty and loading](../original/src/docs/examples/command/03-empty-and-loading.tsx): Results that come from a server: filtering is off (`shouldFilter={false}`), the loops show while a search is on its way, and Stubby comes out with his magnifier when the answer is nothing. Try \"inv\", then \"zzz\".
- [A status picker in a popover](../original/src/docs/examples/command/04-status-picker.tsx): The classic use: a Command inside a Popover. The popover is the paper (the palette's own slip switches itself off), the chosen status gets a tick, and picking one closes the slip.

## Accessibility

- cmdk: the input is a `role=combobox` with `aria-controls` and `aria-activedescendant`; the list is a `role=listbox` of `role=option` rows with `aria-selected` and `aria-disabled`. Focus stays in the input; the arrow keys move the highlight, Home and End jump, Enter chooses, and `loop` wraps.
- Ctrl + N / P / J / K also move the highlight (cmdk's vim bindings; `vimBindings={false}` turns them off).
- A polite status under the search field says "3 results" or "No results" after each keystroke, which cmdk does not do by itself. The empty message is shown as well.
- The highlighted row is a highlighter-yellow shape, not only a hue; a disabled row is graphite and dimmed but still readable.
- CommandDialog is a Radix dialog: focus goes into the input and Escape closes. Radix returns focus only to a `DialogTrigger`; a palette opened by a shortcut or a button that sets `open` has none, so CommandDialog remembers who had the focus when it opened and gives it back when it closes, unless the app has moved it on by then (choose a result, go to that page, and the focus stays on the new page's heading instead of jumping back to the button). Its title and description are `sr-only`.
- The input's `aria-activedescendant` always names the selected row: cmdk records it before it has redrawn the rows, so after typing it could name a row that was gone; `CommandInput` corrects it after every keystroke. If you render cmdk's `Command.Input` yourself inside a `Command`, call `useFreshActiveDescendant(inputRef)` from this file.
- Reduced motion: no drop-in or zoom, and no loop animation in Loading. Forced colors: the rule under the field becomes a real border and the highlighted row gets a Highlight background.

Related: [combobox](combobox.md), [dialog](dialog.md), [popover](popover.md), [kbd](kbd.md). [All components](INDEX.md)
