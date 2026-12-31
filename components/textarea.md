# Textarea

A multi-line text field on paper: a pencil box around a real <textarea> that grows with its text, with optional hand-ruled lines on the baselines, a drawn resize handle and a character counter.

![Textarea examples](../screens/components/textarea.jpg)

## Must know

- **Set:** `ruled`, `showCount`
- **Watch:** Does not grow by itself in Firefox: set `rows`
- **Keep:** Turn on ruled lines and typing lands on them in blue.

```tsx
import { Textarea } from "@/components/ui/textarea"

export function Example() {
  return (
    <>
      <Textarea placeholder="Tell us what happened..." />
      <Textarea ruled showCount maxLength={280} aria-label="Diary" />
    </>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Notes, messages, feedback.
- **Not for:** One-line answers.
- **Goes with:** field, input-group, form

## How it behaves

- Like `input`: blue typing, blue loop. It can carry ruled lines so the text sits on them.
- A counter is written small in the corner.
- Read-only text is blue on a dashed gray box; disabled is dashed with gray text.
- **Gotcha**: the feedback form example lets the browser show its own gray "Please fill out this field" bubble.

![Focus](../screens/interactions/textarea-focus.jpg)

Drawn states: rest, hover, focus, invalid, disabled. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/textarea.tsx`](../original/src/components/ui/textarea.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/textarea.json`

## Props

**`Textarea`** A <span data-slot="textarea-frame"> (the drawn box) around <textarea data-slot="textarea">. As with Input, every prop and ref go to the <textarea>; className and style go to the frame, and padding, resize-* and control variants (placeholder:, focus:, ...) are moved onto the textarea.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `className` | `string` |  | Classes for the frame (width, min/max height, margins, font, text color). Padding, resize-*, field-sizing-* and control-only variants are applied to the <textarea>. |
| `inputClassName` | `string` |  | Classes appended to the <textarea> itself. |
| `ruled` | `boolean` | `false` | Hand-ruled paper: pencilled rules on the text's baselines. It fixes the rhythm (28 px lines, the first 8 px from the top, min height of three lines) and always grows with its text, so lines and text never drift apart. |
| `autoGrow` | `boolean` | `true` | Grow with the text using field-sizing: content, as upstream does. false keeps rows and a fixed height. |
| `showCount` | `boolean \| (info: { length: number; max?: number }) => ReactNode` | `false` | A counter in the bottom corner (12 or 12/280 with maxLength), or your own render function. It is the field's aria-describedby, so a screen reader hears it on focus, not on every keystroke. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same box. Default: derived from useId(). |
| `aria-invalid` | `boolean \| "true" \| "false"` |  | true draws the red-pencil box, the wavy underline and a ! in the corner. |
| `disabled / readOnly` | `boolean` |  | Dashed pencil on a pale wash / a printed field. |

**`TextareaControl`** The bare <textarea> (data-slot="textarea"): typography and reset, no drawing. For composites that draw the box themselves (InputGroup).

## Examples to copy

- [Default](../original/src/docs/examples/textarea/01-default.tsx): Grows with what you write. The resize handle in the corner is drawn by hand over the browser's own.
- [Ruled paper](../original/src/docs/examples/textarea/02-ruled.tsx): ruled draws pencil lines on the baselines of the text. The rules are re-pulled as the box grows, so they always end where the paper does.
- [Counter and states](../original/src/docs/examples/textarea/03-counter-and-states.tsx): showCount with maxLength; the second field turns red when it is too short. Disabled and read-only fields are drawn as such.
- [A feedback form](../original/src/docs/examples/textarea/04-feedback-form.tsx): Label, Input and a ruled Textarea in a real form: the note is required, and the button says what happened.
- [Demo](../original/src/docs/examples/textarea/50-demo.tsx): Official `textarea-demo`: a bare textarea with a placeholder. It sits in a hand-drawn box that grows with its text (`field-sizing: content`, as upstream) and redraws the resize grip in its corner. Only addition: an `aria-label`, since there is no visible label.
- [Disabled](../original/src/docs/examples/textarea/51-disabled.tsx): Official `textarea-disabled`: the same field with `disabled`. The box is redrawn dashed in pencil gray, so the state does not rest on color alone.
- [With button](../original/src/docs/examples/textarea/52-with-button.tsx): Official `textarea-with-button`: the field stacked over a full-width Send button on a two-row grid. The gap is `gap-3` (the original's `gap-2` plus a pencil's width): a marker band bleeds a few pixels past its box, and a wide one would touch the field.
- [With label](../original/src/docs/examples/textarea/53-with-label.tsx): Official `textarea-with-label`: a Label tied to the field by `htmlFor` and `id`, so a click on the words puts the cursor in the box. The id is prefixed to stay unique on a page with other examples.
- [With text](../original/src/docs/examples/textarea/54-with-text.tsx): Official `textarea-with-text`: a label, the field and a line of help text below. The help is linked to the field with `aria-describedby` (the original leaves it unlinked), so a screen reader reads it with the field.

## Accessibility

- A native <textarea>: Enter adds a line, Tab moves on, and label / aria-describedby / required work as usual.
- aria-invalid, disabled and readOnly are the real attributes; the drawing follows them.
- Focus draws the blue felt ring; the browser's outline is used before the drawing exists and in Windows high contrast.
- The counter is aria-describedby text ("12 characters of 280"), never a live region.
- Resizing uses the browser's own handle (made transparent and redrawn by hand), so it keeps working with the mouse and touch.
- field-sizing: content needs a current browser; elsewhere the textarea keeps its rows and scrolls.

Related: [input](input.md), [label](label.md), [field](field.md). [All components](INDEX.md)
