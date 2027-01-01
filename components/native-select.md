# Native Select

The browser's own <select> in a hand-drawn frame with a pencil chevron. You keep the platform's popup, mobile picker, typeahead and autofill, and a list of hundreds of options costs nothing. Reach for Select when you want the paper slip.

![Native Select examples](../screens/components/native-select.jpg)

## Must know

- **Set:** `value`, `onChange`, `className="h-11 w-full"` (as wide as its words otherwise)
- **Watch:** Words sit at the top in new Chromium without `styles/looseleaf-fixes.css`
- **Keep:** It keeps the platform's own picker, so a phone gets its wheel.

```tsx
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

export function Example() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="country">Country</Label>
      <NativeSelect id="country" defaultValue="is" className="w-[220px]">
        <NativeSelectOption value="is">Iceland</NativeSelectOption>
        <NativeSelectOption value="pt">Portugal</NativeSelectOption>
      </NativeSelect>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Long lists on phones, country and time zone, dense admin forms.
- **Not for:** Rich options with icons (select).
- **Goes with:** field, input

## How it behaves

- The closed field is drawn like every other input, with the same loop on focus.
- The **open list is the browser's own**, with no paper. Use `select` when the open list matters, and this one for phones and long lists.

Drawn states: rest, hover, focus, invalid, disabled. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/native-select.tsx`](../original/src/components/ui/native-select.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/native-select.json`

## Props

**`NativeSelect`** A `<span data-slot="native-select-wrapper">` (the drawn frame, the ink host) around the real `<select data-slot="native-select">` and a chevron. `ref` and every prop go to the select; `className` and `style` go to the frame, except padding and control-only variants (`focus:`, `disabled:` ...).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `size` | `"default" \| "sm"` | `"default"` | 36 px or 32 px tall (28 px in calm density). Not the HTML `size` attribute; use `multiple` for a list box. |
| `aria-invalid` | `boolean \| "true" \| "false"` |  | true draws the red pencil box, a wavy underline and a bang before the chevron. |
| `disabled` | `boolean` |  | Dashed pencil on a pale wash. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same box. Default: derived from useId(). |

**`NativeSelectOption`** A styled `<option>` (paper background, ink text where the browser allows).

**`NativeSelectOptGroup`** A styled `<optgroup label>`.

## Examples to copy

- [Default](../original/src/docs/examples/native-select/01-default.tsx): The browser's own select in a hand-drawn frame: its popup, its mobile picker, its typeahead. The chevron is drawn; a first option with an empty value reads as a placeholder.
- [Groups, sizes and states](../original/src/docs/examples/native-select/02-groups-and-states.tsx): Option groups, a small size, an invalid select (red pencil box and a bang before the chevron) and a disabled one (dashed, pale).
- [Shipping form](../original/src/docs/examples/native-select/03-shipping-form.tsx): A real-world use: a native select next to inputs in a form. It submits and resets like any select, `required` stops an empty submit, and the second select follows the first.
- [Status](../original/src/docs/examples/native-select/50-demo.tsx): shadcn's `native-select-demo`: the browser's own `<select>` with a first option whose value is empty, which reads as the placeholder. Its list, keyboard and phone picker are the platform's.
- [Option groups](../original/src/docs/examples/native-select/51-groups.tsx): shadcn's `native-select-groups`: `NativeSelectOptGroup` is an `<optgroup>`, so the platform draws the group headings and indents the options under them.
- [Disabled](../original/src/docs/examples/native-select/52-disabled.tsx): shadcn's `native-select-disabled`: `disabled` on the select. The frame is drawn dashed and pale and the chevron fades with it.
- [Invalid](../original/src/docs/examples/native-select/53-invalid.tsx): shadcn's `native-select-invalid`: `aria-invalid=\"true\"` redraws the frame in red pencil with a bang before the chevron. It is the same attribute a form library sets.

## Accessibility

- It is a native select: role=combobox / listbox, the platform's keyboard (arrows, typeahead, Enter, Escape), its own mobile picker, autofill and form value. Nothing is re-implemented.
- Label it with a Label (`htmlFor` + `id`) or `aria-label`. A first option with an empty value reads as a placeholder (graphite text) when it is selected.
- The frame follows the select's own state: keyboard focus draws the blue ring, `aria-invalid` the red box, `disabled` the dashed one. The popup itself cannot be styled by any library; only its colors and font are asked for.
- The chevron is decorative (aria-hidden) and does not take the pointer, so the whole box opens the list. Windows high contrast replaces the ink by a real border.
- Right-to-left: the chevron cell, the divider tick and the bang are on the start side.

Related: [select](select.md), [input](input.md), [field](field.md), [input-group](input-group.md). [All components](INDEX.md)
