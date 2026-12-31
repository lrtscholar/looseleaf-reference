# Spinner

A pencil that will not stop scribbling: a hand-wound spiral whose line is drawn and undrawn round and round, in the color of the text around it. Still, and whole, when motion is reduced. Stubby can write instead, in three frames like a flip book.

![Spinner examples](../screens/components/spinner.jpg)

## Must know

- **Set:** `variant`, `size`
- **Watch:** In a button use `aria-busy`, not `disabled`: dashed means unavailable
- **Keep:** A scribbled spiral that winds and unwinds. For a longer wait let Stubby write.

```tsx
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <Spinner />
      <Spinner className="size-8" aria-label="Fetching your notes" />
      <Button disabled>
        <Spinner />
        Saving
      </Button>
      <Spinner variant="loops" />
      <Spinner variant="write" />
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Inside a button or a short unknown wait.
- **Not for:** Whole pages with known layout (skeleton).
- **Goes with:** button, badge, mascot

## How it behaves

- The spinner never rotates. A **spiral is drawn** from one end to the other, wiped, and drawn again (1200 ms loop). It works at 12 px and at 48 px, and in blue, red, green or gray.
- For long waits the pencil mascot scribbles a curl over and over, with a line of plain, friendly copy ("Pencils are slow, and careful.").

![Drawing](../screens/interactions/spinner-draw.jpg)

Timings used: draw 600 ms.

Source: [`original/src/components/ui/spinner.tsx`](../original/src/components/ui/spinner.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/spinner.json`

## Props

**`Spinner`** A role=status span (shadcn's is the svg itself, so its props are the span's) with an accessible name, wrapping an aria-hidden drawing. Size it with size-* like shadcn's (default size-4); the scribble is redrawn for the size, thinner and tighter when small. The line is a filled pen drawing hidden behind a mask whose stroke is dashed, and the dash slides round the line (Stubby is his own three drawings, shown one after the other); nothing is measured, so the whole thing renders on the server.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `"scribble" \| "loops" \| "write"` | `"scribble"` | scribble = the spiral, for buttons and badges. loops = a line of cursive loops written on and off, four times as wide as it is tall, for a wide inline wait. write = Stubby, the pencil-stub mascot, in three frames flipped like a flip book while he writes: for a page or a panel that is loading. |
| `size` | `number` |  | Pixels, if you would rather not use a size-* class: the side of a scribble, the height of the loops (their width is four times that), the height of Stubby. Default: the size-N in className, else 16 (Stubby: 64). |
| `aria-label` | `string` | `"Loading"` | The accessible name. Say what is loading ("Saving your page") when the surrounding text does not. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same scribble. Default: derived from useId(). |

## Examples to copy

- [Sizes and colors](../original/src/docs/examples/spinner/01-sizes-and-colours.tsx): Size it with size-*; the scribble is redrawn for the size (fewer, wider turns when it is small). It draws in whatever text color it sits in. With reduced motion on, every one of these stands still, whole.
- [In buttons and badges](../original/src/docs/examples/spinner/02-in-buttons.tsx): A spinner in front of a label is shadcn's pattern. The button is disabled while the request runs and says what is happening; press it to see a save go through.
- [Stubby is writing](../original/src/docs/examples/spinner/03-stubby-writes.tsx): For a page or a panel that is loading rather than a button: Stubby writes in three frames, flipped like a flip book, and the words say what they are waiting for. The role=status carries the name. With reduced motion he holds still with the scribble finished.
- [Demo](../original/src/docs/examples/spinner/50-demo.tsx): Official `spinner-demo`: a muted row that reads \"Processing payment...\" with a spinner as its media and the amount at the end. The scribble is a hand-wound spiral whose line is drawn and undrawn round and round; with reduced motion it stands still, whole.
- [Basic](../original/src/docs/examples/spinner/51-basic.tsx): Official `spinner-basic`: the bare `<Spinner />`, 16 px by default. It is `role=\"status\"` with the name \"Loading\", and it draws in the current text color.
- [Button](../original/src/docs/examples/spinner/52-button.tsx): Official `spinner-button`: a spinner as the first child of a disabled small button, in the default, outline and secondary variants. The button dashes itself when disabled, so the wait shows in the outline as well as in the scribble.
- [Badge](../original/src/docs/examples/spinner/53-badge.tsx): Official `spinner-badge`: Syncing, Updating and Processing badges in the default, secondary and outline variants, each with a spinner in front of the word.
- [Input group](../original/src/docs/examples/spinner/54-input-group.tsx): Official `spinner-input-group`: a disabled field with a spinner at its end, and a disabled textarea whose footer says \"Validating...\" beside a send button. The group draws itself dashed because its control is disabled. Only change: the controls get an `aria-label`.
- [Empty](../original/src/docs/examples/spinner/55-empty.tsx): Official `spinner-empty`: an Empty state whose icon slip holds a spinner, with a title, a sentence and a Cancel button. For a whole page or panel that is waiting, `variant=\"write\"` on the Spinner has Stubby writing instead.
- [Color](../original/src/docs/examples/spinner/56-color.tsx): Official `spinner-color`: five 24 px spinners, each in its own text color. shadcn uses the palette's red, green, blue, yellow and purple; here they are red felt-tip, green pencil, blue biro, orange marker and grape marker (yellow highlighter is too pale to read as a line on paper).
- [Custom](../original/src/docs/examples/spinner/57-custom.tsx): Official `spinner-custom`: a spinner is nothing more than a status role around an icon that turns, so you can build one from any glyph. Here the hand-drawn `loader-circle` spins with `animate-spin` (and stops for reduced motion, which Tailwind's utility alone does not do). A drawn icon must stay decorative, so the role and the name sit on a span around it instead of on the icon, as they do on the original's lucide svg.
- [Size](../original/src/docs/examples/spinner/58-size.tsx): Official `spinner-size`: `size-3`, `size-4`, `size-6` and `size-8`. The scribble is redrawn for each size (fewer, wider turns when it is small) rather than scaled, so the pencil line keeps its weight.
- [Item](../original/src/docs/examples/spinner/59-item.tsx): Official `spinner-item`: an outlined row for a download, with the spinner as icon media, a title and sizes, a Cancel button that appears from the `sm` breakpoint up, and a progress bar in the footer. The bar carries an `aria-label`, which the original lacks.

## Accessibility

- Like shadcn's, it is role=status with aria-label="Loading": a polite live region that announces its name when it appears. Put a visible word next to it when you can ("Saving...").
- The drawing is aria-hidden. It uses the current text color, so it is as visible as the text next to it (in a disabled button that is the disabled text color).
- Reduced motion (the OS setting, or the in-app calm-ink setting) stops the slide and shows the whole scribble, standing still; Stubby holds his last frame, the finished scribble.
- In Windows high contrast the drawing is kept (it is art, not a border) and takes the system text color.

Related: [button](button.md), [skeleton](skeleton.md), [progress](progress.md), [mascot](mascot.md). [All components](INDEX.md)
