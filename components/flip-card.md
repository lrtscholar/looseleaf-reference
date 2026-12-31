# Flip card

An index card with two sides. It turns over in 3D when you click it or press Space, lifting off the desk on the way; the side you cannot see is inert and hidden from assistive technology. For flashcards, reveals, and anything with a back.

![Flip card examples](../screens/components/flip-card.jpg)

## Must know

- **Set:** `flipped`, `onFlippedChange`, `label`
- **Watch:** Both faces must be the same size. Turns in 600 ms, mostly in the first 150: `className="x-flip"` shows the turn. Change the word after it has turned back
- **Keep:** It lifts off the desk as it turns and lands with the tilt it had. The small curled arrow in the corner says it has a back.

```tsx
import { FlipCard, FlipCardBack, FlipCardFront } from "@/components/ui/flip-card"

export function Example() {
  return (
    <FlipCard label="Show the answer">
      <FlipCardFront>le chat</FlipCardFront>
      <FlipCardBack>the cat</FlipCardBack>
    </FlipCard>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Flashcards, vocabulary, reveal an answer, back-of-card details.
- **Not for:** Hiding required information.
- **Goes with:** index-card, button, rating

## How it behaves

- **At rest** a small curled pencil arrow in the bottom right corner hints that the card turns.
- **Hover** redraws that arrow heavier and longer. The card does not move.
- **Click** turns the card in real perspective while it lifts off the desk and lands again. The arrow stays in its place during the turn.
- **The two sides are different paper**: the front is a ruled index card, the back is plain. That tells you which side you are on without a label.

![Turning](../screens/interactions/flip-card-turn.jpg)

Drawn states: rest, hover, focus. They switch by CSS, so never rebuild them with background colors.

Timings used: sheet 300 ms.

Source: [`original/src/components/ui/flip-card.tsx`](../original/src/components/ui/flip-card.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/flip-card.json`

## Props

**`FlipCard`** The root: a perspective box holding the two faces in one grid cell (so it is as big as the bigger face) and, by default, a trigger button over the whole card. Size it with className (default h-48 w-72).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `flipped / defaultFlipped / onFlippedChange` | `boolean / boolean / (flipped: boolean) => void` |  | Controlled or uncontrolled: true shows the back. |
| `axis` | `"y" \| "x"` | `"y"` | Turn like a page (y) or like a notepad (x). |
| `trigger` | `boolean` | `true` | Lay a button over the whole card. Turn it off when the faces hold links or buttons, and compose your own FlipCardTrigger. |
| `label` | `string` | `"Flip card"` | Accessible name of the default trigger. |

**`FlipCardFront`** The side you see first: a Paper (index card by default). Takes every Paper prop.

**`FlipCardBack`** The other side: a Paper (plain slip by default).

**`FlipCardTrigger`** The button that turns the card, with aria-pressed. The default overlay carries a curled arrow in the corner that darkens on hover and a drawn focus ring round the card.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `asChild` | `boolean` |  | Use your own element (a Button) as the trigger. |
| `overlay` | `boolean` | `true` | Cover the whole card. Off: it is an ordinary button placed by you. |
| `hint` | `boolean` |  | The corner arrow; default on for the overlay. |

## Examples to copy

- [Default](../original/src/docs/examples/flip-card/01-default.tsx): Click it, or Tab to it and press Space. The card lifts off the desk as it turns.
- [Notepad flip](../original/src/docs/examples/flip-card/02-notepad.tsx): axis=\"x\" turns it like a page of a top-bound pad. Any paper works for either face.
- [Vocabulary deck](../original/src/docs/examples/flip-card/03-vocabulary-deck.tsx): A real use: a controlled flip card as a study deck. Turning is the answer; Next shows the front of the following card.
- [Buttons on the faces](../original/src/docs/examples/flip-card/04-custom-trigger.tsx): trigger={false} leaves the card free of the overlay, so a face can hold real buttons. The flip button is your own.

## Accessibility

- The trigger is a real <button> with aria-pressed (true while the back shows); Space and Enter turn the card. Give it a name that says what happens ("Show the answer").
- The hidden face is inert and aria-hidden, so Tab and screen readers only see the side that is showing.
- The default overlay covers the card, so faces should be static text. Faces with links or buttons: trigger={false} and a FlipCardTrigger placed beside them.
- The card has a fixed size (h-48 w-72 unless you pass another) and its faces do not scroll: size it (`className="h-64 w-96"`) for the longer face, and keep answers short.
- Reduced motion: the card swaps sides without turning or lifting (durations collapse to zero).
- The corner arrow and the focus ring are drawn and aria-hidden; the focus ring is the same blue felt as every other control.

Related: [paper](paper.md), [card](card.md), [corkboard](corkboard.md), [reveal](reveal.md). [All components](INDEX.md)
