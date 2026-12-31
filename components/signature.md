# Signature

A name signed in the script font with the pen's flourish under it: a swoosh with a loop that flicks up past the last letter. The name is ordinary text; the flourish is a drawing that can write itself on.

![Signature examples](../screens/components/signature.jpg)

## Must know

- **Set:** `flourish`, `size`
- **Keep:** A swoosh with a loop flicks past the last letter and can write itself on.

```tsx
import { Signature } from "@/components/ui/signature"

export function Example() {
  return <Signature>Ada Lovelace</Signature>
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Letters, about pages, certificates, end of an onboarding note.
- **Not for:** Body text; legal proof.
- **Goes with:** quote, page, seal

## How it behaves

- A name in blue ink with a flourish that starts as a curl under the first letter and sweeps past the last. "Sign again" writes it anew.
- Flourishes differ (curl and double line, single line, none), so two signatures on a page do not match.

![Ink](../screens/interactions/signature-ink.jpg)

Timings used: draw 600 ms.

Source: [`original/src/components/ui/signature.tsx`](../original/src/components/ui/signature.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/signature.json`

## Props

**`Signature`** An inline-block <span> holding the name (in `data-slot="signature-name"`) and the aria-hidden flourish. Size the name with `size` or any text class.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `flourish` | `"swoosh" \| "underline" \| "none"` | `"swoosh"` | The pen's tail: a swoosh with a loop and a crossing stroke, a flourished underline, or nothing. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | The name at 28, 44 or 64 px. Override with a text-* class. |
| `tone` | `"blue" \| "ink" \| "red" \| "green" \| "pencil" \| "marker" \| "orange"` | `"blue"` | The pen of the flourish (and the color of the name for blue and ink). |
| `weight` | `"fine" \| "regular" \| "brush"` | `"regular"` | Fine-liner, felt tip or brush. |
| `animate` | `boolean` | `false` | Sign it in the first time it scrolls into view: the name is written left to right, then the flourish. |
| `show` | `boolean` | `true` | Show or hide the flourish (the name always stays). |
| `delay` | `number` |  | Milliseconds before signing starts. |
| `seed` | `string \| number` |  | Pins the hand. |

## Examples to copy

- [Default](../original/src/docs/examples/signature/01-default.tsx): A name and its pen tail.
- [Flourishes, sizes and pens](../original/src/docs/examples/signature/02-flourishes-and-sizes.tsx): A swoosh, an underline, none; three sizes; blue, ink and red pens. A signature keeps its own size in a row or a grid, so names of different sizes sit on one baseline with `self-baseline`.
- [The end of a letter](../original/src/docs/examples/signature/03-letter.tsx): Sign it: the name is written left to right, then the flourish follows the pen.

## Accessibility

- The name is real text in the page, read by a screen reader; the flourish is aria-hidden. A signature is not proof of anything: say who signed in text if it matters.
- The name text is not clipped by the flourish; the drawing spills 20 px beyond its box and never takes a click.
- Reduced motion zeroes the signing animation.

Related: [lettering](lettering.md), [handwritten](handwritten.md), [quote](quote.md), [underline](underline.md). [All components](INDEX.md)
