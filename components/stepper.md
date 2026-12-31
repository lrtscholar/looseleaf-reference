# Stepper

A number you can nudge: minus, the value, plus. One hand-drawn box with a tick before each button, the number in script, buttons that repeat while you hold them, arrow keys and PageUp / PageDown for the keyboard, and a rattle of the box when there is nowhere left to go. The value is a real text input, so it types, pastes and submits with a form.

![Stepper examples](../screens/components/stepper.jpg)

## Must know

- **Set:** `value`, `onValueChange`, `min`, `max`, `step`
- **Watch:** Buttons are 30 px. For touch: `className="h-11 [&_button]:size-11"`. Draws its own buttons; no parts needed
- **Keep:** The number is script in blue felt and rolls up or down; the box rattles when it can go no further. A tally beside it counts along.

```tsx
import * as React from "react"
import { Stepper } from "@/components/ui/stepper"

export function Example() {
  const [qty, setQty] = React.useState<number | undefined>(1)
  return <Stepper aria-label="Quantity" value={qty} onValueChange={setQty} min={1} max={10} name="qty" />
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Quantity, guests, sets and reps, servings.
- **Not for:** Large ranges (slider or input).
- **Goes with:** receipt, field, tally

## How it behaves

- **Hover** washes only the half you point at (minus or plus) in yellow.
- The number sits on a pencil underline and is typed in blue.
- Holding the button repeats.
- **At the limit** the whole stepper **shakes its head** (440 ms, `ll-step-shake`) instead of doing nothing. The button is not grayed out, so the shake is the message.

![Stepping](../screens/interactions/stepper-limit.jpg)

Drawn states: rest, hover, focus, invalid, disabled. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/stepper.tsx`](../original/src/components/ui/stepper.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/stepper.json`

## Props

**`Stepper`** The control (`role="group"`, the drawn box). Without children it is `StepperDecrement`, `StepperInput` and `StepperIncrement`; compose your own to add a `StepperTally` or other parts. Uncontrolled (`defaultValue`) or controlled (`value` + `onValueChange`; `value={undefined}` is a controlled, empty field). The value is a number, or `undefined` while the field is empty (NaN and Infinity count as empty, never the text "NaN").

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value / defaultValue / onValueChange` | `number \| undefined` |  | The value. `onValueChange` fires when a button, key, wheel step or typed number (read on Enter or blur) changes it. |
| `min / max` | `number` |  | Bounds. Steps and typed numbers are clamped; a button with nothing left is `aria-disabled` (not `disabled`, so focus is not lost) and rattles the box when pressed. |
| `step` | `number` | `1` | The size of a button press or an arrow key. Zero, negative or not a number falls back to 1. |
| `largeStep` | `number` | `10 x step` | Shift + arrows and PageUp / PageDown. |
| `snap` | `boolean` | `false` | Round typed and stepped values to multiples of `step` counted from `min` (or 0). |
| `precision` | `number` |  | Decimal places to show and round to. Default: the most places the step, the minimum and the current value have, so 0.1 steps do not drift. |
| `format / parse` | `(n: number) => string / (text: string) => number \| undefined` |  | How the number is shown and read back: currency, units. The default reader takes a dot or a comma as the point, both together ("1,234.5", "1.234,5" are 1234.5), a repeated separator as thousands ("1,234,567"), and Eastern Arabic and Persian digits. A lone "1,234" is 1.234: with one separator there is no telling a decimal comma from a thousands comma, so pass `parse` for your locale. A `parse` that answers NaN puts the last good value back. |
| `wheel` | `boolean` | `false` | The mouse wheel steps the number while it has focus (and stops the page scrolling). Off by default: a wheel that changes values under a scrolling page is a trap. |
| `id / name / form / required` | `` |  | Go to the number's input: `id` for a Label, `name` and `form` for forms (with a `format`, a hidden input carries the plain number and the shown text is only the display), `required` forbids an empty field. |
| `aria-label / aria-labelledby / aria-describedby` | `string` |  | Names for the number (the spinbutton), not for the group. |
| `disabled / readOnly / invalid` | `boolean` |  | Dashed pencil on a wash / a value that is shown but not changed / the red pencil box. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same box. |

**`StepperDecrement`** The minus: a plain button with a hand-drawn `minus`, highlighter under it on hover and while held. It steps on press and keeps stepping after a pause while the pointer stays down. Not a tab stop (the number takes the keyboard). Set an `aria-label` that names the number ("Decrease quantity").

**`StepperIncrement`** The plus, the same.

**`StepperInput`** The number: a text input with `role="spinbutton"`, `inputmode="decimal"`, `aria-valuenow / min / max / valuetext`. It ticks a few pixels in the direction of a change. Arrows step, Shift + arrows and PageUp / PageDown take the large step, Home and End go to min and max, Enter or leaving reads what was typed (a non-number is put back), Escape drops the edit.

**`StepperTally`** The value as tally marks (four strokes and a slash to a group), a companion for a quantity you count on your fingers. Decorative (`aria-hidden`).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `max` | `number` | `20` | How many marks to draw at most. |

## Examples to copy

- [Quantity](../original/src/docs/examples/stepper/01-quantity.tsx): Press the plus, hold it to run, or type. Arrow keys step, Shift or PageUp / PageDown jump ten, Home and End go to the ends. At 10 the plus has nothing left and rattles the box.
- [Steps, decimals and units](../original/src/docs/examples/stepper/02-steps-and-format.tsx): A step of 0.5 on a price (no float drift, shown with two places), a temperature in whole degrees with the wheel opt-in (click into it and scroll), and a value that snaps to multiples of five.
- [Cart lines with tally marks](../original/src/docs/examples/stepper/03-cart-lines.tsx): The stepper in a cart: each line counts its quantity in tally marks next to the number, the total follows, and a line at zero says so. The tally is decoration; the number is the truth.
- [In a form](../original/src/docs/examples/stepper/04-in-a-form.tsx): name puts the number in FormData; required refuses an empty field (a blank is put back); Reset returns an uncontrolled stepper to its default. The third one is invalid, the fourth disabled.

## Accessibility

- The number is a text input with `role="spinbutton"` and `aria-valuenow / valuemin / valuemax / valuetext` (the APG pattern), so screen readers announce it as a number field; ArrowUp / ArrowDown, PageUp / PageDown, Home and End work as the pattern says. Give it a name (a Label with `htmlFor`, or `aria-label`).
- The buttons are not in the tab order (as in the APG spinbutton: the input takes the keyboard) but they are real buttons, so a pointer, a switch and a screen reader's activate (a click with no pointer) step once each. Name them for what they change.
- A button with nothing left is `aria-disabled`, not `disabled`; pressing it rattles the box (a visual cue that goes with the state, not instead of it) and the number's `aria-valuenow` stays.
- Holding a button repeats; releasing (or leaving, or blur) stops, and so does reaching a bound. No motion depends on it: reduced motion turns the number's tick and the box's rattle off.
- The wheel is opt-in, and only acts while the number has focus.
- Hit areas are the whole cell (36 px, 32 compact, 28 calm), the drawn ticks and box are `aria-hidden`; in Windows high contrast the box gets a real border.

Related: [input](input.md), [slider](slider.md), [button](button.md), [field](field.md). [All components](INDEX.md)
