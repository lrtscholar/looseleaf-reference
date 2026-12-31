# Typing indicator

"Somebody is writing": a small pencil that draws three dots one after another, or scrawls a line of cursive. A polite live region with a screen-reader label, at home inside a bubble.

![Typing indicator examples](../screens/components/typing-indicator.jpg)

## Must know

- **Set:** `pencil`, `label`
- **Keep:** A tiny pencil draws the three dots, or scrawls a line.

```tsx
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { TypingIndicator } from "@/components/ui/typing-indicator"

export function Example({ typing }: { typing: boolean }) {
  return (
    <div className={typing ? undefined : "sr-only"}>
      <Bubble variant="muted">
        <BubbleContent>
          <TypingIndicator active={typing} label="Stubby is typing" />
        </BubbleContent>
      </Bubble>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Someone or something is writing.
- **Not for:** Loading a page.
- **Goes with:** bubble, message

## How it behaves

- A tiny yellow pencil **writes** the three dots one at a time, or scrawls a loop. The dots appear under the pencil tip as it moves.
- The plain version is three blue felt dots with no pencil.

![Loop](../screens/interactions/typing-indicator-loop.jpg)

Source: [`original/src/components/ui/typing-indicator.tsx`](../original/src/components/ui/typing-indicator.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/typing-indicator.json`

## Props

**`TypingIndicator`** A `role="status"` region 56 x 24 px (80 x 24 for the scrawl) holding the drawing and a visually hidden label. Every CSS animation ends on the fully drawn frame, so reduced motion shows the dots, the line and the pencil at rest.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `"dots" \| "squiggle"` | `"dots"` | Three dots, or a line of cursive scrawl. |
| `pen` | `"ink" \| "you"` | `"ink"` | `you` writes in blue felt. |
| `pencil` | `boolean` | `true` | Draw the pencil that does the writing. |
| `active` | `boolean` | `true` | False leaves an empty live region mounted, so a screen reader announces the label when it turns on. |
| `label` | `string` | `"Typing"` | What assistive technology announces. |
| `seed` | `string \| number` |  | Pins the hand. |

## Examples to copy

- [Three dots and a scrawl](../original/src/docs/examples/typing-indicator/01-default.tsx): The pencil writes the dots one after another, walks back and starts again. The second variant scrawls a line of cursive instead.
- [Inside a bubble](../original/src/docs/examples/typing-indicator/02-in-a-bubble.tsx): Put it in a BubbleContent and the bubble draws itself round it. Keep the region mounted and exposed (hide the bubble with sr-only, never display: none) and toggle `active`, so assistive tech announces it.
- [Who is typing](../original/src/docs/examples/typing-indicator/03-status.tsx): A message row with an avatar, a header and the indicator in blue felt for the person on the other end. The label names them for screen readers.

## Accessibility

- `role="status"` with `aria-live="polite"`: it never interrupts. The label is visually hidden text; the drawing is an aria-hidden svg.
- A live region announces changes, not arrivals: keep the indicator mounted and toggle `active` (the examples do) instead of mounting it when someone starts typing. Keep it exposed too: `hidden`, `display: none` or `visibility: hidden` on an ancestor removes the region from the accessibility tree, so collapse the bubble around it with `sr-only`.
- The animation is decoration. With `prefers-reduced-motion` (or the app's calm setting) every animation ends on its last frame, which is the complete drawing; nothing blinks or loops.
- Ink on paper is 14:1 (blue felt 7.1:1); the marks are not the only carrier of meaning, the label is.

Related: [bubble](bubble.md), [message](message.md), [spinner](spinner.md), [prompt-input](prompt-input.md). [All components](INDEX.md)
