# Stamp

A rubber stamp: solid ink pressed through a worn pad, double-rule border, typewriter capitals, a slight tilt and sometimes the ghost of a first impression. For APPROVED, PAID, DRAFT and friends.

![Stamp examples](../screens/components/stamp.jpg)

## Must know

- **Set:** `text` (or a preset: `name="stamp-paid"`), `ink`: red, ink-you, green, ink; `shape`, `sub`, `w`
- **Watch:** `text` is a prop, not children. Cross the sheet's edge, not the words
- **Keep:** Uneven pad ink, a slight tilt, sometimes a ghost of a first impression. Overlap an edge or a line of text.

```tsx
import { Stamp } from "@/components/ui/stamp"

export function Example() {
  return <Stamp name="stamp-approved" />
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Paid, approved, draft, void on a document or card.
- **Not for:** Live status that changes often (badge).
- **Goes with:** receipt, page, card, envelope

Source: [`original/src/components/ui/stamp.tsx`](../original/src/components/ui/stamp.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/stamp.json`

## Props

**`Stamp`** An intrinsic ink svg in one color of pad ink, drawn through the baked `stamp` wear mask.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` | `string` |  | A preset from the sticker sheet: `stamp-approved`, `stamp-draft`, `stamp-paid`, `stamp-urgent`, `stamp-received`, `stamp-void`, `stamp-new`, `stamp-member`. Other props override it. |
| `text` | `string` |  | The main word (capitals are set for you). |
| `shape` | `"rect" \| "round" \| "burst" \| "void"` | `"rect"` | Double-rule box, double ring with rim text, twelve-point seal, or big diagonal letters struck through. |
| `ink` | `"red" \| "ink-you" \| "green" \| "ink"` | `"red"` | Pad ink. Never a stationery accent. |
| `sub` | `string` |  | A smaller second line (a date, `issue`). |
| `ring` | `string` |  | Text around the rim of a round stamp. |
| `w / h / size` | `number` |  | Box in px; `size` is the diameter of round and burst stamps. |
| `tilt` | `number` |  | Degrees; default a seeded -5 to 5. |
| `ghost` | `boolean` |  | A faint first impression under the main one. |
| `dashed` | `boolean` |  | Dashed inner rule instead of a solid one. |
| `seed` | `string \| number` |  | Wear, wobble and the patches where the pad missed. |
| `label` | `string` |  | Accessible name (default: the stamp's text). |

## Examples to copy

- [Presets](../original/src/docs/examples/stamp/01-default.tsx): Ink pressed through a worn pad: about 86 percent of it survives, patches are missed, the border wobbles and the whole stamp tilts a few degrees.
- [Shapes and inks](../original/src/docs/examples/stamp/02-shapes.tsx): A box, a ring with rim text, a twelve-point seal, and big diagonal letters. Pad inks are red, blue felt, green or ink, never a stationery accent.
- [On a document](../original/src/docs/examples/stamp/03-on-a-document.tsx): Stamps go on top of real content and never block it: the svg ignores the pointer and keeps its own name for screen readers.

## Accessibility

- The svg is an image named by its text (`role="img"`), so a stamped APPROVED is announced as "Approved".

Related: [sticker](sticker.md), [doodle](doodle.md). [All components](INDEX.md)
