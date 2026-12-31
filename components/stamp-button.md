# Stamp button

A button that is a rubber stamp: a wooden knob on an inked die, in the color of the impression it will leave. Press it and APPROVED, PAID or VOID lands on the page with a thump. The stamps on a page are JSON, so they can be state.

![Stamp button examples](../screens/components/stamp-button.jpg)

## Must know

- **Set:** `text`, `ink`, `onStamp`, `place`
- **Watch:** Works inside a `StampSurface`
- **Keep:** A rubber stamp with a wooden knob; press it and the impression lands on the page with a thump.

```tsx
import { StampButton, StampSurface } from "@/components/ui/stamp-button"

export function Example() {
  return (
    <StampSurface className="relative w-96 p-6">
      <h3>Invoice 2026-031</h3>
      <StampButton stamp="stamp-approved" onStamp={() => approve()}>
        Approve
      </StampButton>
    </StampSurface>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Approve, reject, received, paid.
- **Not for:** Ordinary save.
- **Goes with:** receipt, page, stamp

## How it behaves

- The button **is the rubber stamp**: wooden handle, rubber face, ink pad.
- **Press** pushes it down and darkens it. The mark lands on the paper as it lifts: uneven ink, slightly turned, with the date.
- A second stamp (VOID, red) prints **over** the first. Both stay visible, so the paper keeps its history.

![Stamping](../screens/interactions/stamp-button-press.jpg)

Drawn states: rest, hover, pressed, focus, disabled. They switch by CSS, so never rebuild them with background colors.

Timings used: press 90 ms, pop 180 ms.

Source: [`original/src/components/ui/stamp-button.tsx`](../original/src/components/ui/stamp-button.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/stamp-button.json`

## Props

**`StampSurface`** The page that takes stamps: a positioned box holding your document and any number of StampButtons (a footer, a toolbar, anywhere inside). It shows the impressions above its content, gives 2 px under each stamp and announces it politely.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value / defaultValue` | `StampImpression[]` |  | The impressions on the page: { id, press, x, y (fractions of the surface), name or text, shape, ink, turn, seed, … }. Plain JSON; clear it with [] or restore a saved one. |
| `onValueChange` | `(value: StampImpression[]) => void` |  | Called on every strike. |
| `max` | `number` |  | Keep only the most recent N impressions. |

**`StampButton`** The tool: pad ink from the preset (or `ink`), a label on the die, a handle on top. Hover lifts the die on a drop-line, press sinks it and inks it heavier. Striking a stamp again replaces its own impression with a new one (own wear, own turn, one in five a double strike).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `stamp` | `string` |  | A preset from the sticker sheet: stamp-approved, stamp-paid, stamp-void, stamp-urgent, stamp-received, stamp-draft, stamp-new, stamp-member. Other props override it. |
| `text / shape / ink / sub / ring / w / h / size / ghost / dashed` | `as on Stamp` |  | The impression, when there is no preset or to change one. `ink` is red, ink-you, green or ink. |
| `impressionId` | `string` |  | Names the stamp on the page. The same id replaces its impression instead of adding one. Default the preset or the text. |
| `place` | `{ x: number; y: number }` | `{ x: .72, y: .6 }` | Where to aim, as fractions of the surface. Every strike wanders up to 3 percent from it. |
| `onStamp` | `(impression: StampImpression) => void` |  | Called with the impression that was made. |
| `asChild` | `boolean` | `false` | Draw the tool on your own element. With disabled, the element gets aria-disabled and the stamp does nothing. |
| `children` | `ReactNode` |  | The label; default the stamp's word. |

**`useStampSurface`** The surface's strike() for building your own tool.

## Examples to copy

- [Stamp the page](../original/src/docs/examples/stamp-button/01-default.tsx): Press the stamp and an impression lands on the document with a thump; the page gives a little. Press it again and a fresh strike replaces the last (Approve twice is still one APPROVED).
- [Inks and shapes](../original/src/docs/examples/stamp-button/02-inks-and-shapes.tsx): The tool takes the color of the pad it will leave: green, red, blue felt, black. Any preset from the sticker sheet works, or give the words and the shape yourself.
- [An approval](../original/src/docs/examples/stamp-button/03-review.tsx): A real review step: the stamps are the state. Approving or rejecting leaves its impression on the expense report (a second decision replaces the first), the status badge follows it, and Reset clears the page.

## Accessibility

- The tool is a real button named by its label; Enter and Space stamp exactly like a click. Outside a StampSurface it stamps on itself, so it still does something.
- Each impression is an image named by its words (role=img, "Approved"), so the stamped state is in the reading order; a polite status line says "Approved stamped." once per strike.
- Only a stamp struck now lands with the thump: impressions restored from saved JSON, a defaultValue or the server's markup are simply on the page, so a reload does not stamp everything again. The thump is an enter animation on the impression and a 2 px give on the page; with reduced motion (the OS setting, data-motion="reduced", or the provider) the impression simply appears and the page holds still.
- The drawn tool is decoration (aria-hidden); its label is DOM text on the die at 4.5:1 or better; focus draws a ring round the whole tool, knob included. Windows high contrast hides the drawing and gives the button a real outline.
- Do not carry the decision by color alone: the impression says the word, and the label says what pressing does.

Related: [stamp](stamp.md), [button](button.md), [sticker](sticker.md), [seal](seal.md), [receipt](receipt.md). [All components](INDEX.md)
