# Label

The words that go with a field, in the bold hand font, with an optional red pencil star for required fields. It fades with a disabled control and hands its click to it.

![Label examples](../screens/components/label.jpg)

## Must know

- **Set:** `htmlFor`, `required`
- **Keep:** A small red pencil star marks required.

```tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function Example() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="name" required>Your name</Label>
      <Input id="name" required />
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Every control needs one.
- **Not for:** Placeholder as label.
- **Goes with:** field, input, checkbox

Source: [`original/src/components/ui/label.tsx`](../original/src/components/ui/label.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/label.json`

## Props

**`Label`** Radix Label.Root (a real <label>). htmlFor or nesting associate it with a control; double-clicking its text does not select it. required draws a star after the text.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `required` | `boolean` | `false` | A red-pencil star after the text: three crossing strokes, drawn once per label. It is decorative (aria-hidden) and adds nothing to the accessible name: put required on the control so it is announced. |
| `seed` | `string \| number` |  | Pins the hand of the star. Default: derived from useId(). |
| `htmlFor` | `string` |  | The id of the control. |

## Examples to copy

- [Default](../original/src/docs/examples/label/01-default.tsx): Click the words and the field takes focus.
- [Required](../original/src/docs/examples/label/02-required.tsx): The star is drawn, not typed, and it is decorative: required on the control is what a screen reader hears.
- [Dimmed with a disabled control](../original/src/docs/examples/label/03-disabled-peer.tsx): A label after a peer control fades to graphite when the control is disabled: checkbox as a peer, a drawn Input marked peer, or a group with data-disabled.
- [Accept terms](../original/src/docs/examples/label/50-terms.tsx): shadcn's `label-demo`: a Label next to a Checkbox, joined by `htmlFor` and `id`. Click the words and the box ticks itself; the row is the hit area.

## Accessibility

- A native <label>: clicking it focuses or toggles its control; the control's accessible name is the label's text (the star is aria-hidden).
- Bold Kevin Sans at 15 px in ink on paper (14:1). Disabled controls dim their label: put peer on the control before the label (peer-disabled), on a drawn Input / Textarea frame (peer-has-[>input:disabled]), or wrap both in a group with data-disabled="true".
- The star is intrinsic art: it stays visible in Windows high contrast and never takes focus.

Related: [input](input.md), [textarea](textarea.md), [checkbox](checkbox.md), [field](field.md). [All components](INDEX.md)
