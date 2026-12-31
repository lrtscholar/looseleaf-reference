# Switch

An on/off switch drawn as one clean felt pill: the terracotta marker fills the track when it is on, and a paper coin for a thumb slides across. Radix Switch underneath.

![Switch examples](../screens/components/switch.jpg)

## Must know

- **Set:** `checked`, `onCheckedChange`, `size`
- **Watch:** 24 px high: let its row be the target
- **Keep:** A paper coin slides on a felt pill that fills with terracotta. Off and on also differ by the thumb's side.

```tsx
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Switch id="airplane" />
      <Label htmlFor="airplane">Airplane mode</Label>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** One setting that takes effect now.
- **Not for:** Forms with a Save button (checkbox).
- **Goes with:** field, item

## How it behaves

- The knob slides with a small overshoot (180 ms pop) while the track fill pops in.
- Turning off is quicker (fill 90 ms), without the pop in the fill.

![Flipping](../screens/interactions/switch-flip.jpg)

Drawn states: rest, hover, checked, focus. They switch by CSS, so never rebuild them with background colors.

Timings used: pop 180 ms.

Source: [`original/src/components/ui/switch.tsx`](../original/src/components/ui/switch.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/switch.json`

## Props

**`Switch`** Radix Switch.Root (a <button role="switch">, plus Radix's hidden checkbox inside a form) with the track drawn behind it and the thumb (data-slot="switch-thumb") inside. On, hover, focus and pressed follow the element's state in CSS, so a click never redraws anything.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `size` | `"default" \| "sm"` | `"default"` | 44 x 24 px or 36 x 20 px (calm density always uses the small one). The thumb and its travel follow the size through two custom properties. |
| `checked` | `boolean` |  | Controlled state. |
| `defaultChecked` | `boolean` |  | Initial state when uncontrolled. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Called on click, Space and Enter. |
| `disabled` | `boolean` | `false` | Dashed pencil track on a graphite wash. Not focusable, no hover. |
| `aria-invalid` | `boolean \| "true" \| "false"` |  | true draws the outline in red pencil, and keeps it red on top of the fill when the switch is on. |
| `name / value / required / form` | `string \| boolean` |  | Forwarded to Radix's hidden input: on submits "on" (or `value`), off submits nothing. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same track and coin. Default: derived from useId(). |

## Examples to copy

- [Default](../original/src/docs/examples/switch/01-default.tsx): Flip it: the marker fills the track and the paper coin slides across. The label toggles it too.
- [Sizes and states](../original/src/docs/examples/switch/02-states.tsx): Default and sm, off and on, invalid (red pencil outline that stays red when it is on) and disabled (dashed pencil, graphite fill). The thumb's side and the fill carry the state, so it never rests on color alone.
- [Settings list](../original/src/docs/examples/switch/03-settings-list.tsx): The usual settings page: a title and a line of help on the left, the switch at the end. Hovering anywhere on a row lights its switch (the row is a `group/field`).
- [In a form](../original/src/docs/examples/switch/04-in-a-form.tsx): With a name (and optional value) a switch submits like a native checkbox: on gives \"on\" or its value, off sends nothing. Controlled here, so the summary follows it.
- [Demo](../original/src/docs/examples/switch/50-demo.tsx): Official `switch-demo`: a switch and its label. Flip it and the marker fills the track while the paper coin slides across; the label toggles it too. Only the id is prefixed, so it stays unique on a page with other examples.

## Accessibility

- role="switch" with aria-checked true or false. Space and Enter toggle it, Tab focuses it (Radix). Label it with <Label htmlFor>, wrap it, or use aria-label.
- State is not carried by color alone: the thumb sits at the start when off and at the end when on, and the track fills when it is on.
- The hit area is 8 px larger than the track on every side (an ::after, so layout never moves). The track is 24 px tall at the default size, 20 px small with the enlarged hit area.
- A Label beside it is a peer: peer-disabled dims it, and hovering the row (a `group/field`) or the label right after it lights the switch's hover overlay.
- Keyboard focus draws a blue felt ring; the drawing is aria-hidden, pointer-events: none and never focusable. Windows high contrast replaces the ink by a real border, a Highlight fill when on and a solid thumb.
- Reduced motion (the OS setting or data-motion="reduced") makes the thumb jump and the marker appear at once.
- Right-to-left: the thumb starts at the right and travels left (rtl: twins).

Related: [checkbox](checkbox.md), [toggle](toggle.md), [radio-group](radio-group.md), [field](field.md), [label](label.md). [All components](INDEX.md)
