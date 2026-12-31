# Combobox

A field you can search. Press it and a command list opens on a slip; type to narrow it, arrow keys and Enter to choose. It can be the single-select of the shadcn docs, an editable field, or a multi-select whose choices are hand-drawn hang-tags you can take back; it can offer to create what you typed and wait for results from a server.

![Combobox examples](../screens/components/combobox.jpg)

Open:

![Combobox open](../screens/open/combobox.jpg)

## Must know

- **Set:** `items`, `value`, `onValueChange`, `multiple`, `loading`
- **Watch:** On phones prefer `NativeSelect`
- **Keep:** Multi-select choices are hang-tags with a punched hole, colored by group, that you can take back.

```tsx
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList, ComboboxTrigger, ComboboxValue } from "@/components/ui/combobox"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
]

export function Example() {
  return (
    <Combobox items={frameworks} label="Framework">
      <ComboboxTrigger aria-label="Framework" className="w-56">
        <ComboboxValue placeholder="Select framework..." />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput placeholder="Search framework..." />
        <ComboboxList>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          {frameworks.map((f) => (
            <ComboboxItem key={f.value} value={f.value}>
              {f.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Country, assignee, tags, any list over about ten options.
- **Not for:** Three to six options (radio-group or select).
- **Goes with:** field, popover, badge, avatar

## How it behaves

- **Open field turns yellow.** Select, combobox and date picker all fill with highlighter yellow while their list is open, so you can see which field the paper belongs to.
- **Chosen values are cut paper tags**: pointed at one end with a punched hole, each category in its own color. Hovering a tag's x dabs only that end yellow. Click removes the tag and the rest close up.
- The active option is a wide yellow highlighter band. The chosen one has a small blue tick.
- **No results** shows Stubby the pencil holding a magnifying glass and one short line ("No label like that.").

![Tags and empty state](../screens/interactions/combobox-tags.jpg)

Drawn states: rest, hover, focus, open, invalid, disabled. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/combobox.tsx`](../original/src/components/ui/combobox.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/combobox.json`

## Props

**`Combobox`** The root. Holds the value, the open state and the search text, and wraps its children in a cmdk `Command` with no box of its own, so the search input can live in the list or in the field. **Deviation from upstream:** shadcn's new Combobox is built on base-ui; this one is Popover + Command (cmdk) + a field, the recipe shadcn documented before base-ui. The part names are the same where they make sense. Values are strings (the item's `value`), not objects; the label of an item is its text (or `label`, or the `items` you give the root); the search field is a child of `ComboboxContent`, not of the trigger; `ComboboxCollection` takes plain `items` (no `Group items`); `ComboboxChips` draws one tag per chosen value itself, so upstream's `<ComboboxValue>{(values) => values.map(...)}</ComboboxValue>` becomes `renderChip` (or nothing).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value / defaultValue / onValueChange` | `string \| null \| string[] (multiple)` |  | One value, or an array with `multiple`. `value={null}` is a controlled, empty single-select. |
| `multiple` | `boolean` | `false` | Choose several. Choosing toggles and keeps the list open. |
| `items` | `(string \| { value, label?, disabled?, keywords? })[]` |  | Optional. Gives every value its label while the list is closed (a trigger or tag can show it before any row was mounted) and feeds a render-function `ComboboxList`. |
| `open / defaultOpen / onOpenChange` | `` |  | Control the list. |
| `inputValue / defaultInputValue / onInputValueChange` | `string` |  | The search text. Cleared when the list closes. |
| `shouldFilter / filter / loop` | `` |  | cmdk's: `shouldFilter={false}` to filter yourself (a server search), `filter` for your own scoring, `loop` to wrap the arrow keys. |
| `loading` | `boolean` | `false` | Results are on their way: `ComboboxEmpty` waits so a search in flight is not answered with 'no results'. |
| `name` | `string` |  | Hidden inputs, one per chosen value, for forms (one empty one when nothing is chosen). A form reset puts an uncontrolled combobox back to its `defaultValue`, like a native input (a controlled one is yours to reset). |
| `disabled / invalid` | `boolean` |  | As on an input; invalid draws the red pencil box. |
| `readOnly` | `boolean` | `false` | The value is shown (and submitted) but the list will not open and nothing can be chosen, removed or cleared. `aria-readonly` on the trigger, `readonly` on the input, disabled remove buttons on the tags. |
| `required` | `boolean` | `false` | A form will not submit while nothing is chosen. (A hidden input is exempt from form validation, so an invisible empty field does the failing; it sends the focus to the combobox. `aria-required` is set on the trigger or the input.) |
| `label` | `string` |  | Accessible name of the list and of the dialog it sits in. Give it: without it a chips field or an editable input has no name. |
| `announce` | `false \| ({ added, removed }) => string` |  | `multiple` only: what the polite status says when values are added or removed ("Astro selected", "Astro removed"). Translate it, or `false` for none. |

**`ComboboxTrigger`** The field you press: a `<button role="combobox">` in the select trigger's pencil box with `chevrons-up-down` at its end. ArrowDown / ArrowUp / Enter / Space open the list. Put a ComboboxValue in it (that is the default child).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same box. |

**`ComboboxValue`** What is chosen, as text: the label(s), comma separated, in blue felt, or the `placeholder` in graphite. A function child gets `(value, labelFor)` to draw it yourself (`n selected`).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `placeholder` | `ReactNode` |  | Shown while nothing is chosen. |

**`ComboboxContent`** The slip the list sits on: a Popover as wide as the field (the paper carries `data-slot="popover-content"`, with `data-slot="combobox-content"` on the box inside). It takes the PopoverContent props (`side`, `align`, `sideOffset`, `pin`, `tape`, `stock`...). When the field is its own search box the focus stays in the field.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `anchor` | `RefObject<Element>` |  | Line the list up with another element (from `useComboboxAnchor`). |

**`ComboboxInput`** Two things, by where it is. Inside `ComboboxContent`: the search box of the list (magnifier, blue felt text, a rule drawn under it). On its own, under `Combobox`: the field itself, an editable single-select that shows the chosen label until you type, opens as you type and puts the label back if you close without choosing.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `showTrigger` | `boolean` | `true` | Field mode: the chevron button that toggles the list. |
| `showClear` | `boolean` | `false` | Field mode: a small x that empties the field once something is chosen. |

**`ComboboxList`** The scrolling list (`role=listbox`, named by the root's `label`). A function child draws one row per item of the root's `items`.

**`ComboboxCollection`** As upstream: one child per item, from its own `items` or the root's (`{(item) => <ComboboxItem value={item.value}>{item.label}</ComboboxItem>}`). It renders no element (cmdk sorts rows inside their group, and a wrapper would be in the way).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` | `(string \| { value, label?, disabled?, keywords? })[]` |  | Default: the root's items. |

**`ComboboxItem`** One choice. `value` is what the combobox stores; the label is the text inside (or `label`); both are searched (plus `keywords`). The chosen row ends in a blue tick and says 'selected' to screen readers. Choosing in a single combobox closes the list.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `string` |  | What is stored. |
| `label` | `string` |  | The text of the row for filtering and for the trigger, when the children are not a plain string. |
| `keywords` | `string[]` |  | More words that find the row. |

**`ComboboxGroup`** cmdk Group: `heading` names the group for screen readers; a group with no match hides itself.

**`ComboboxLabel`** A visual heading you can put inside a group.

**`ComboboxSeparator`** A hand-drawn pencil rule between groups.

**`ComboboxEmpty`** What shows when nothing matches: Stubby with his magnifier and your words. Hidden while `loading`.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `mascot` | `boolean` | `true` | `false` leaves Stubby out. |

**`ComboboxLoading`** Cursive loops and your words, for results on their way (render it while `loading`).

**`ComboboxCreate`** The last row when what is typed is not one of the items: 'Create "text"'. Choosing it calls `onCreate(text)` (add it to your list there) and then chooses the text.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `onCreate` | `(text: string) => void` |  | Called before the new value is chosen. |
| `children` | `ReactNode \| ((text: string) => ReactNode)` | ``Create "text"`` | The row's text. |

**`ComboboxChips`** The field of a `multiple` combobox: a pencil box that holds one removable tag per chosen value and the input. Click anywhere in it to type; Backspace in the empty input takes the last tag back. It is the anchor of the list.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tone` | `"hi" \| "sky" \| "grass" \| "bubblegum" \| "auto"` | `"hi"` | Color of the tags; `auto` gives each value its own, from its text. |
| `renderChip` | `(value, label) => ReactNode` |  | Draw the tags yourself. |

**`ComboboxChip`** One removable tag: a hang-tag drawn with its pointed end, a punched hole and a solid highlighter (or stationery-color) body, each a little different. The x is a real button named 'Remove <label>' that wears the highlighter on hover.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` | `string` |  | The value the x removes. Optional, as upstream: a text child is the value when this is not given. |
| `tone` | `"hi" \| "sky" \| "grass" \| "bubblegum"` | `"hi"` | Color of the body. |
| `showRemove` | `boolean` | `true` | Leave the x out. |

**`ComboboxChipsInput`** The bare input inside ComboboxChips.

**`ComboboxClear`** The x that empties the field (used by `ComboboxInput showClear`); place it yourself in a custom field.

**`useComboboxAnchor`** A ref for `ComboboxContent anchor`, as upstream. `ComboboxChips` and the field input register their own anchor.

## Examples to copy

- [Framework picker](../original/src/docs/examples/combobox/01-framework.tsx): The shadcn recipe: press the field, type to narrow (\"svelte\" finds SvelteKit), arrow keys and Enter to choose. The chosen row ends in a blue tick. Try a word that matches nothing to meet Stubby.
- [Labels as hang-tags](../original/src/docs/examples/combobox/02-labels-as-tags.tsx): A multi-select whose choices are tags on a string: each a little different, a punched hole at the point, the x wearing the highlighter when you reach for it. Click anywhere in the field to type; Backspace in the empty input takes the last tag back. tone=\"auto\" gives each label its own color.
- [Create what you typed](../original/src/docs/examples/combobox/03-creatable.tsx): Type a name that is not in the list and the last row offers to add it. Choosing it calls onCreate (you add it to your list) and then chooses it. An exact match, in any case, hides the offer.
- [Results from a server](../original/src/docs/examples/combobox/04-async-search.tsx): Filtering is off (shouldFilter={false}) and the search text is watched: while a request is in flight the loops show and the empty message waits. Try \"gra\" (two people), then \"zzz\".
- [An editable field in a form](../original/src/docs/examples/combobox/05-country-field.tsx): ComboboxInput on its own is the field: it shows the chosen country until you type, opens as you type, and puts the country back if you close without choosing. The hidden input (name) submits the code.
- [A filter inside a menu](../original/src/docs/examples/combobox/50-menu-with-labels.tsx): The shadcn recipe for \"apply a label\": a row's action menu has a sub-menu, and the sub-menu holds a Command, so a long list of labels can be searched with the keyboard. The palette puts its own slip away inside a menu, because the menu is already the paper.
- [Popover and Command, by hand](../original/src/docs/examples/combobox/51-popover-status.tsx): The composable recipe behind the Combobox: a button with `role=\"combobox\"`, a Popover that opens to its side, and a Command inside it for the search and the rows. Reach for it when you want full control of the trigger; the Combobox component wraps the same parts and adds the form value.
- [Responsive: popover or drawer](../original/src/docs/examples/combobox/52-responsive.tsx): One list, two shells: a popover next to the button on a wide screen, a drawer from the bottom on a phone, where a small floating box is hard to hit. The media query is read with useSyncExternalStore, so the server renders the popover and a phone swaps after hydration.

## Accessibility

- The trigger is a `role=combobox` button with `aria-haspopup="dialog"` (Radix's: the popup is a dialog holding the search box and the list), `aria-expanded` and, when `required`, `aria-required`; it needs a name (`aria-label` or a Label with `htmlFor`). The list opens in a named dialog (the root's `label`) holding cmdk's search combobox and listbox; focus goes to the search box and Escape closes and returns focus to the trigger.
- In field mode (`ComboboxInput` on its own, `ComboboxChips`) the input is the combobox: focus never leaves it, ArrowDown / ArrowUp open the list, the arrow keys move the highlight, Enter chooses, Escape closes. `aria-expanded` follows the list.
- Chosen rows say "selected" to screen readers as well as showing a tick. Tags are named "Remove <label>" on their x; Backspace in the empty input removes the last one. In a `multiple` combobox a polite status says what was added or removed (a tag taken back leaves nothing else to hear).
- The input's `aria-activedescendant` always names the row that is highlighted, after every keystroke and every arrow key, and is dropped when the list is closed or empty (cmdk records it before it has redrawn the rows, so after typing it named a row that was gone; the same fix is in `CommandInput`).
- Pressing a row with the mouse does not pull the focus out of the search box, so you can pick a tag and keep typing (or press Backspace); the x on a tag hands the focus back to the input.
- A polite status under the search box says how many results are left; the empty message and the loading row are announced by cmdk's own roles (`progressbar` for Loading).
- Nothing depends on hue alone: the highlighted row is a highlighter shape, the chosen row has a tick and a text cue, tags are shapes with a label and a remove button. In Windows high contrast the field gets a real border.
- Touch: the trigger is 36 px tall (32 compact, 28 calm), rows 36 px, the tag's x is a 24 px target.

Related: [command](command.md), [select](select.md), [popover](popover.md), [input](input.md). [All components](INDEX.md)
