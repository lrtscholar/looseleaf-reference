# Napkin

A paper napkin to write on: tissue with a pinked edge and a pressed border, folded so it has creases (a valley with a shade on one side and a pale line on the other), optionally ringed by a coffee cup. Notes on it are set in the script font, as if in marker.

![Napkin examples](../screens/components/napkin.jpg)

## Must know

- **Set:** `fold`, `stain`
- **Watch:** Title is a div. Not `coffee`
- **Keep:** Fold creases catch the light and a coffee ring overlaps one corner.

```tsx
import { Napkin, NapkinContent, NapkinFooter, NapkinTitle } from "@/components/ui/napkin"

<Napkin fold="quarter" stain tape="top">
  <NapkinTitle>Specials</NapkinTitle>
  <NapkinContent>soup of the day, a very small pie</NapkinContent>
  <NapkinFooter>until six</NapkinFooter>
</Napkin>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Rough ideas, quick notes, a menu, casual testimonials.
- **Not for:** Forms with many fields; legal text.
- **Goes with:** command, sticker, handwritten

## How it behaves

- Soft, creased paper with a visible cross fold.
- Sending the form **writes the note on the napkin**, replacing the field and the button, under the heading "Sent!". The blue draft becomes black ink.

![Sending](../screens/interactions/napkin-send.jpg)

Source: [`original/src/components/ui/napkin.tsx`](../original/src/components/ui/napkin.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/napkin.json`

## Props

**`Napkin`** A Paper on the `napkin` stock (crimped edge, embossed border, both drawn once it is measured) with the creases as a second layer of ink. 18 rem wide, at least 14 rem tall, padded 36 px so text sits inside the pressed border.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `fold` | `"quarter" \| "half" \| "none"` | `"quarter"` | A crease each way through the middle; one across; or unfolded. |
| `stain` | `boolean` | `false` | A coffee ring (multiply-printed, faint). |
| `tape / fastener / tilt / seed / size / as` | `Paper props` |  | As on any sheet. A napkin turns up to 1.2 degrees. |

**`NapkinTitle`** A script title, 32 px bold, leading none.

**`NapkinContent`** The note: script font at 24 px, growing to fill.

**`NapkinFooter`** Small ink-soft text at the foot.

## Examples to copy

- [A napkin](../original/src/docs/examples/napkin/01-default.tsx): Folded in four, so it has a crease each way. The edge is pinked and the border pressed into the tissue.
- [Quarter, half, flat](../original/src/docs/examples/napkin/02-folds-and-stains.tsx): Folded in four, in half with a coffee ring, and unfolded.
- [Ideas on a napkin](../original/src/docs/examples/napkin/03-scribbles.tsx): Doodles and stickers go on a napkin as on any paper; here a star and a sticker beside the note.
- [A note for the table](../original/src/docs/examples/napkin/04-table-card.tsx): A real use: a guest writes a note on the napkin and pins it to the board. The napkin holds a form; its script font is only for what is written.

## Accessibility

- A napkin is a plain `div`; use `as="article"` with a label when it means more. The creases, the stain and the pressed border are aria-hidden decoration.
- Ink on the napkin is 14:1; the footer 9:1. The creases only shade the paper by a few percent, so they never cost contrast. The tilt is zero in calm density.

Related: [paper](paper.md), [sticky-note](sticky-note.md), [index-card](index-card.md), [receipt](receipt.md). [All components](INDEX.md)
