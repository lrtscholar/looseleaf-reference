# Handwritten

Text that looks written, not typeset: every word sits a hair off the baseline and a touch lighter, by a seeded amount. The words stay real inline text; code, links and forms inside are left exactly as typed.

![Handwritten examples](../screens/components/handwritten.jpg)

## Must know

- **Set:** `as`, `strength`
- **Watch:** A few words only
- **Keep:** Each word sits a hair off the line by a seeded amount, so it never changes between visits.

```tsx
import { Handwritten } from "@/components/ui/handwritten"

export function Example() {
  return (
    <Handwritten as="p" className="font-script text-2xl">
      ask sam about the pond, and bring the big umbrella!
    </Handwritten>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Notes, quotes, a letter, a sticky's text.
- **Not for:** Data, buttons, instructions, long reading.
- **Goes with:** sticky-note, napkin, quote

Source: [`original/src/components/ui/handwritten.tsx`](../original/src/components/ui/handwritten.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/handwritten.json`

## Props

**`Handwritten`** Any element (`as`, a span by default) whose text nodes are split into word spans carrying `--jy` / `--jr` / `--jo`. The component turns them into a relative offset from the baseline and a lighter ink (the words stay plain inline text: a word of its own layer, rotated or faded, was clipped at its advance by WebKit, so a final d, l or ! lost its top); `--jr` is kept for stylesheets of your own. The same seed always writes the same line, on the server and in the browser.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `as` | `React.ElementType` | `"span"` | The element to render. |
| `strength` | `number` | `1` | 0 renders plain text (no spans, no utility class), 1 is the default hand, 2 a hurried one. Compact density writes it lighter. |
| `seed` | `string \| number` |  | Pins the hand. Default: derived from useId(). |

## Examples to copy

- [Default](../original/src/docs/examples/handwritten/01-default.tsx): Typeset on the left, written on the right: the same words, the same size.
- [Strength, and what it leaves alone](../original/src/docs/examples/handwritten/02-strength-and-skips.tsx): 0.5, 1 and 2. Code, keys and links inside are never touched; data-handwritten=\"off\" opts anything else out.
- [A sticky note](../original/src/docs/examples/handwritten/03-sticky-note.tsx): Handwritten inside a sticky note: the sheet turns a little, the words only jitter.

## Accessibility

- The text is unchanged: words are inline spans with real spaces between them, so it wraps, selects, copies and is read as ordinary text.
- Elements that must stay exact are skipped: code, pre, kbd, samp, var, links, buttons, inputs, media. Add data-handwritten="off" to any element to opt it (and everything in it) out.
- A text-decoration on the element (underline, line-through) is passed on to every word. For a drawn line use Underline or Strike around the text instead: they follow the words when they wrap.
- Calm density and reduced motion switch the effect off in CSS (--ll-jitter-k = 0); compact writes it lighter. Never apply it to long reading text: it is for notes, captions, labels and titles.

Related: [lettering](lettering.md), [callout](callout.md), [signature](signature.md), [typography](typography.md). [All components](INDEX.md)
