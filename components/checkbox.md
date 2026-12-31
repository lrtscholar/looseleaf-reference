# Checkbox

A hand-drawn box you tick. Checking fills it with solid marker and writes a heavy felt tick over it, stroke by stroke; a dash means partly checked. Radix behavior, keyboard and form support are untouched.

![Checkbox examples](../screens/components/checkbox.jpg)

## Must know

- **Set:** `checked`, `onCheckedChange`
- **Watch:** 16 px: `className="size-5"` on phones, no `size` prop. Let the label be the 44 px target, or use `CheckRow` from extras
- **Keep:** The box fills with marker, then a heavy felt tick is written stroke by stroke and overshoots the box. Let the tick finish, then strike the text.

```tsx
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept the terms</Label>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** To-dos, consent, multi-select lists, filters.
- **Not for:** One immediate on/off setting (switch); one of many (radio-group).
- **Goes with:** field, strike, item, confetti

## How it behaves

- **Hover** thickens the box and adds the drop line.
- **Tick**: the fill pops in (180 ms) and the tick is then **drawn stroke by stroke** (300 ms), overshooting the box.
- **Untick**: no reverse drawing. The mark fades in 90 ms. Doing is celebrated, undoing is quick.

![Ticking](../screens/interactions/checkbox-tick.jpg)

Drawn states: rest, hover, checked, indeterminate, focus. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/checkbox.tsx`](../original/src/components/ui/checkbox.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/checkbox.json`

## Props

**`Checkbox`** Radix Checkbox.Root (a <button role="checkbox">, plus Radix's hidden native input inside a form) with the drawing behind it. Size it with size-*: 16, 20 and 28 px are drawn and tested. The tick is written with ll-draw when the state turns checked or indeterminate (instantly with reduced motion).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `checked` | `boolean \| "indeterminate"` |  | Controlled state. "indeterminate" draws the dash and reports aria-checked="mixed". |
| `defaultChecked` | `boolean` |  | Initial state when uncontrolled. |
| `onCheckedChange` | `(checked: boolean \| "indeterminate") => void` |  | Called on click and Space. |
| `disabled` | `boolean` | `false` | Dashed pencil box on a pale wash, graphite tick when on. Not focusable, no hover. |
| `aria-invalid` | `boolean \| "true" \| "false"` |  | true draws the box in red pencil. |
| `name / value / required / form` | `string \| boolean` |  | Forwarded to Radix's hidden input, so the value is in FormData ("on" unless you give value) and forms validate and reset. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same box and tick. Default: derived from useId(). |

## Examples to copy

- [Default](../original/src/docs/examples/checkbox/01-default.tsx): Tick it and watch the felt tick get written. Clicking the label works too.
- [States and sizes](../original/src/docs/examples/checkbox/02-states.tsx): Off, on, partly on, invalid and disabled in 16, 20 and 28 px. The label of a disabled box fades with it (peer-disabled).
- [Select all](../original/src/docs/examples/checkbox/03-select-all.tsx): A parent box that shows the dash when only some children are ticked, and a Field-like row whose hover lights the box.
- [In a form](../original/src/docs/examples/checkbox/04-settings-form.tsx): Boxes with a name and value submit like native checkboxes; required blocks the submit until the box is ticked.
- [With a description](../original/src/docs/examples/checkbox/50-with-description.tsx): A label and a line of help beside the box. Field keeps the box level with the first line of text however long the help runs, and `data-disabled` on the Field dims the label and the help together with the disabled box.
- [The whole card is the checkbox](../original/src/docs/examples/checkbox/51-choice-cards.tsx): The shadcn demo's bordered label. Wrap a Field in a FieldLabel and the pair becomes a hand-drawn card; when the box inside is ticked the card gets a highlighter wash and a felt outline. Click anywhere on it, or Tab to the box and press Space.

## Accessibility

- role="checkbox" with aria-checked true, false or mixed; Space toggles, Tab focuses, Enter is left to the form (Radix).
- Label it with <Label htmlFor>, wrap it, or use aria-label. A Label next to it is a peer: peer-disabled dims it, and hovering the label (a Field row with group/field, or a label right after the box) lights the box's hover overlay.
- The hit area is 8 px larger than the box on every side (an ::after, so layout never moves): 28 px for the 16 px box.
- Keyboard focus draws a blue felt ring; the drawing is aria-hidden, pointer-events: none and never focusable. Windows high contrast replaces it by a real border.
- The tick is drawn on with a stroke reveal (0.3 s). Reduced motion (the OS setting or data-motion="reduced") shows the finished mark at once.
- Right-to-left layouts need nothing: the box is symmetric and every offset is logical.

Related: [label](label.md), [radio-group](radio-group.md), [switch](switch.md), [toggle](toggle.md), [field](field.md). [All components](INDEX.md)
