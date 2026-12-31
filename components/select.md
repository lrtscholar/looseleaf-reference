# Select

A drop-down field. The trigger is a pencil box with a tick before its chevron; the list is a slip of paper set down over or under it, where the row you are on gets the highlighter and the chosen row is bold with a blue tick. Radix Select underneath: typeahead, keyboard, form value, item-aligned or popper placement.

![Select examples](../screens/components/select.jpg)

Open:

![Select open](../screens/open/select.jpg)

## Must know

- **Set:** `value`, `onValueChange`; `className="h-11"` on the trigger
- **Watch:** On phones prefer `NativeSelect`
- **Keep:** A small tick mark stands before the chevron, like a ruler. The chosen row is bold with a blue tick.

```tsx
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function Example() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="pen">Pen</Label>
      <Select defaultValue="felt">
        <SelectTrigger id="pen" className="w-[190px]">
          <SelectValue placeholder="Pick a pen" />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectItem value="felt">Felt tip</SelectItem>
          <SelectItem value="pencil">Pencil</SelectItem>
          <SelectItem value="marker">Marker</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Choose one of about five to fifteen.
- **Not for:** Two to four options (radio-group); long lists on phones (native-select).
- **Goes with:** field, form

## How it behaves

- Opens on mouse down. The arrow is separated by its own pencil line and flips while open, and the closed field stays yellow.
- The placeholder is gray pencil; the chosen value is **blue**.
- The highlighted row is a flat yellow bar.
- **Gotcha**: a required empty select inside a plain form triggers the browser's own gray bubble. Use `noValidate` and show your own error.

![Open](../screens/interactions/select-open.jpg)

![Chosen value in blue](../screens/interactions/select-keys.jpg)

Drawn states: rest, hover, focus, open, invalid, disabled. They switch by CSS, so never rebuild them with background colors.

Timings used: pop 180 ms.

Source: [`original/src/components/ui/select.tsx`](../original/src/components/ui/select.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/select.json`

## Props

**`Select`** The root (Radix Select): `value`, `defaultValue`, `onValueChange`, `open`, `onOpenChange`, `name`, `required`, `disabled`, `dir`.

**`SelectTrigger`** The field you press: a `<button role="combobox">` with the Input's pencil box drawn behind it.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `size` | `"default" \| "sm"` | `"default"` | 36 px or 32 px tall (28 px in calm density). |
| `aria-invalid` | `boolean \| "true" \| "false"` |  | true draws the red pencil box with a wavy underline and a bang before the chevron. |
| `disabled` | `boolean` |  | Dashed pencil on a pale wash. Not focusable, no hover. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same box. Default: derived from useId(). |

**`SelectValue`** Shows the chosen item's text, or the `placeholder` (graphite) until there is a choice. The chosen value is blue felt, like typed text.

**`SelectContent`** The list: a Paper slip that is also the Radix listbox. A CSS sheet, no SVG. The viewport scrolls, not the paper, so the shadow and any tape stay whole. Every Radix Content prop passes through.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `position` | `"item-aligned" \| "popper"` | `"item-aligned"` | `item-aligned` lays the chosen row over the value in the field (Radix's default); `popper` opens under (or over) it and matches its width. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Alignment against the trigger in popper mode. |
| `stock` | `StockName` | `"slip"` | What the list is cut from: slip, paper, kraft, sticky-* ... |
| `edge` | `EdgeSpec` | `"cut"` | Cut (pure CSS), torn, deckle ... A drawn edge is measured when the list opens. |
| `tilt` | `boolean \| number` | `true` | A small seeded tilt of the sheet; text stays upright. |
| `tape` | `"corner" \| "top" \| "both" \| false` | `false` | Strips of masking tape holding the slip. |

**`SelectGroup`** Groups items under a SelectLabel (role=group).

**`SelectLabel`** A typewriter-set kicker above a group.

**`SelectItem`** One choice: `value`, `disabled`, `textValue`. Highlighted = highlighter swipe; chosen = bold with a blue tick that is written on as the list opens.

**`SelectSeparator`** A hand-drawn pencil rule between groups.

**`SelectScrollUpButton`** Chevron shown at the top edge of a scrolling list; hovering it scrolls.

**`SelectScrollDownButton`** Chevron shown at the bottom edge of a scrolling list.

## Examples to copy

- [Default](../original/src/docs/examples/select/01-default.tsx): Press it, slide down the list, and the row under the pointer gets the highlighter. Type a letter to jump; the chosen row is bold with a blue tick.
- [Groups and a long list](../original/src/docs/examples/select/02-groups.tsx): Kicker labels, pencil rules between groups, and scroll arrows when the slip runs out of room. Radix's item-aligned placement (the default) lays the chosen row over the field.
- [Sizes and states](../original/src/docs/examples/select/03-states.tsx): Default and sm, invalid (red pencil box, a bang before the chevron), disabled (dashed, pale) and a disabled row inside the list.
- [In a form](../original/src/docs/examples/select/04-profile-form.tsx): A controlled select and a native-form select in one form: `name` puts the chosen value in FormData (Radix keeps a hidden native select in sync), `required` blocks the submit.
- [Demo](../original/src/docs/examples/select/50-demo.tsx): Official `select-demo`: a 180 px trigger with a placeholder and one labeled group of fruit. The trigger is a drawn field with a hand-drawn chevron; the list is a slip, the pointed-at row wears the highlighter and the chosen one a felt tick. Type a letter to jump to a fruit. Only addition: an `aria-label` on the trigger, because a placeholder is not a name.
- [Scrollable](../original/src/docs/examples/select/51-scrollable.tsx): Official `select-scrollable`: twenty-eight time zones in five groups, far taller than the screen allows. The list keeps to the space Radix says is available and scrolls, with a chevron at each end that scrolls it while you hold the pointer over it. Only addition: an `aria-label` on the trigger, because a placeholder is not a name.

## Accessibility

- The trigger is a role=combobox button with aria-expanded and aria-controls; the list is a role=listbox with role=option items (aria-selected on the chosen one). Radix handles everything else.
- Enter, Space, ArrowDown and ArrowUp open it. Arrow keys, Home and End move the highlight, letters jump by typeahead, Enter or Space chooses, Escape closes and puts focus back on the trigger.
- Give the trigger a name with a Label (`htmlFor` + `id`) or `aria-label`; SelectValue's text becomes its value.
- With `name` (or inside a form) Radix keeps a hidden native select in sync, so the value is in FormData and `required` blocks the submit.
- The drawing is aria-hidden and never takes the pointer. The highlight does not depend on hue alone: the row also sits on a highlighter shape and the chosen row is bold with a tick. In Windows high contrast the trigger gets a real border.
- Portalled content repeats the InkProvider's `data-density`, `data-motion` and `data-theme`, and sits above dialogs so a Select inside a Dialog works. Reduced motion shows the list without the slide and zoom.
- Right-to-left: the chevron cell, the divider tick and the bang move to the start of the field, and the tick of the chosen row follows.

Related: [native-select](native-select.md), [input](input.md), [field](field.md), [popover](popover.md), [dropdown-menu](dropdown-menu.md). [All components](INDEX.md)
