# Radio Group

Pick exactly one. Each choice is a hand-circled ring; picking it colors the dot in with a terracotta blot and writes a felt spiral into it. Radix Radio Group underneath: roving focus, arrow keys, form value, orientation and direction.

![Radio Group examples](../screens/components/radio-group.jpg)

## Must know

- **Set:** `value`, `onValueChange`
- **Watch:** 16 px circles. As a card people can tap: `<FieldLabel card><Field orientation="horizontal"><FieldContent><FieldTitle className="w-full">…</FieldTitle></FieldContent><RadioGroupItem /></Field></FieldLabel>`
- **Keep:** The dot is a terracotta blot with a felt spiral written into it.

```tsx
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function Example() {
  return (
    <RadioGroup defaultValue="comfortable" aria-label="Density">
      <div className="flex items-center gap-3">
        <RadioGroupItem value="default" id="r1" />
        <Label htmlFor="r1">Default</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="comfortable" id="r2" />
        <Label htmlFor="r2">Comfortable</Label>
      </div>
    </RadioGroup>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Pick one of two to six.
- **Not for:** On/off (switch), long lists (select).
- **Goes with:** field choice cards, card

## How it behaves

- The chosen dot is **drawn as a small scribble** (300 ms), not faded in.
- Focus moves with the arrow keys and draws the blue loop around the circle.

![Choosing](../screens/interactions/radio-group-pick.jpg)

Drawn states: rest, hover, checked, focus. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/radio-group.tsx`](../original/src/components/ui/radio-group.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/radio-group.json`

## Props

**`RadioGroup`** The root (Radix RadioGroup, role=radiogroup): a grid with a gap; `orientation="horizontal"` lays it out as a wrapping row.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value / defaultValue / onValueChange` | `string / string / (value: string) => void` |  | Controlled or uncontrolled selection. |
| `name / required / disabled / form` | `string \| boolean` |  | Forwarded to Radix's hidden native radios, so the value is in FormData and `required` blocks the submit. A form reset puts the group back to its `defaultValue`. `disabled` on the group draws every radio disabled. |
| `aria-invalid` | `boolean \| "true" \| "false"` |  | On the group (where FormControl puts it) every radio is drawn in red pencil; a radio can still set its own aria-invalid. |
| `orientation` | `"horizontal" \| "vertical"` |  | Arrow-key axis (and, here, the layout). Radix arrows work on both axes either way. |
| `dir` | `"ltr" \| "rtl"` |  | Direction for the arrow keys. |
| `loop` | `boolean` | `true` | Arrow keys wrap around. |

**`RadioGroupItem`** Radix RadioGroup.Item (a <button role="radio">, plus a hidden input inside a form) with the ring drawn behind it. Size it with size-*: 16, 20 and 28 px are drawn and tested. The spiral is written with ll-draw when the state turns checked after a touch (instantly with reduced motion; never at load).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `string` |  | The value the group takes when this radio is chosen. |
| `disabled` | `boolean` | `false` | Dashed pencil ring on a graphite wash, graphite dot when chosen. Not focusable. |
| `aria-invalid` | `boolean \| "true" \| "false"` |  | true draws the ring in red pencil, and keeps it red over the dot. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same ring and dot. Default: derived from useId(). |

## Examples to copy

- [Default](../original/src/docs/examples/radio-group/01-default.tsx): Pick one. The choice is circled, then colored in: a terracotta blot with a felt spiral written into it. Arrow keys move the choice.
- [Sizes and states](../original/src/docs/examples/radio-group/02-states.tsx): 16, 20 and 28 px; off, on, invalid (red pencil, still red on top of the dot) and disabled (dashed, graphite dot). A horizontal group lays its radios in a row.
- [Plan picker](../original/src/docs/examples/radio-group/03-plans.tsx): Radios with a title and a line of help, and a second horizontal group for billing. Hovering the row lights its radio; the description hangs off the label with aria-describedby.
- [In a form](../original/src/docs/examples/radio-group/04-in-a-form.tsx): `name` on the group puts the chosen value in FormData (Radix keeps hidden native radios in sync) and `required` blocks the submit until one is picked.
- [Demo](../original/src/docs/examples/radio-group/50-demo.tsx): Official `radio-group-demo`: three options, the middle one chosen. Click, or focus the group and use the arrow keys; the chosen ring gets its dot written in. Only change: the ids are prefixed to stay unique on a page with other examples.

## Accessibility

- role="radiogroup" with role="radio" items and aria-checked. Tab enters the group at the chosen radio (or the first), arrow keys move AND choose, Space chooses the focused radio (Radix roving focus). Give the group a name with aria-label or aria-labelledby (a fieldset legend works too).
- Label each radio with <Label htmlFor>, wrap it, or use aria-label. A Label beside it is a peer: peer-disabled dims it, and hovering the row (a `group/field`) or the label right after the radio lights the ring's hover overlay.
- The hit area reaches 8 px past the ring on every side (an ::after, so layout never moves): 32 px for the 16 px ring.
- Keyboard focus draws a blue felt ring; the drawing is aria-hidden, pointer-events: none and never focusable. Windows high contrast replaces it by a real border and the Indicator shows a real dot.
- The chosen state is a filled dot, not only a color: a bold blot with a dark spiral. Reduced motion shows the finished dot at once.
- Right-to-left needs nothing: the ring is symmetric and every offset is logical. Pass `dir="rtl"` to mirror the arrow keys.

Related: [checkbox](checkbox.md), [switch](switch.md), [toggle-group](toggle-group.md), [field](field.md), [label](label.md). [All components](INDEX.md)
