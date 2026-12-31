# Desk

The surface everything else lies on: sage bookcloth under a lamp (linen weave, mottling, a warm vignette), with an optional layer of objects behind your content: a coffee ring, a pencil, paper clips, a ruler, push-pins. Paper is only paper against something darker than itself.

![Desk examples](../screens/components/desk.jpg)

## Must know

- **Set:** `objects={["clips"]}`, `as="main"`
- **Watch:** One, at the root. Headings and one short line may stand on it; longer text needs paper
- **Keep:** Linen weave, a lamp at the upper left and a few things lying about: paper clip, pencil, ruler, pins. They hide on phones. Two objects are plenty.

```tsx
import { Desk } from "@/components/ui/desk"
import { Page, PageHeader, PageTitle } from "@/components/ui/page"

export function Example() {
  return (
    <Desk as="main" objects={["coffee", "pencil"]} className="min-h-screen px-6 py-12">
      <Page>
        <PageHeader><PageTitle>Monday</PageTitle></PageHeader>
      </Page>
    </Desk>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** The app background, once, at the root.
- **Not for:** Text blocks set straight on it (headings only); nesting desks.
- **Goes with:** page, card, paper, sticky-note

Source: [`original/src/components/ui/desk.tsx`](../original/src/components/ui/desk.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/desk.json`

## Props

**`Desk`** A `div` with the `ll-desk` surface. It brings the two desk textures with it (a deduplicated `<style>` each, also in server markup), so it works without a provider.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `as` | `"div" \| "main" \| "section" \| "article"` | `"div"` | The element. |
| `objects` | `DeskObject[] \| boolean` | `false` | Things lying on the blotter behind the content: `coffee`, `pencil`, `clips`, `ruler`, `pins`. `true` is all five. Hidden below the `sm` breakpoint and in calm density. |
| `lamp` | `number \| boolean` | `1` | Strength of the vignette: 0 (or false) removes it, 1 is the theme's own (a whisper of shade), above 1 darkens the corners quickly (2.5 is a dim room). |
| `seed` | `string \| number` |  | Pins the hand of the objects. |

**`DeskObjects`** The layer of objects on its own: absolutely positioned, aria-hidden, clipped to its container. Place it in any relative container; `Desk` mounts it for you.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `objects` (required) | `DeskObject[]` |  | Which objects to lay out. |
| `seed` | `string \| number` |  | Pins the hand. |

## Examples to copy

- [The bare desk](../original/src/docs/examples/desk/01-default.tsx): Sage bookcloth under a lamp. Paper lies on it with a short umber shadow and the light from the upper left.
- [Things on the blotter](../original/src/docs/examples/desk/02-objects.tsx): `objects` lays a coffee ring, a pencil, paper clips, a ruler and push-pins behind your content. Pick some or take them all.
- [Lamp strength](../original/src/docs/examples/desk/03-lamp.tsx): The vignette darkens toward the corners. `lamp={0}` is a flat blotter, `1` the theme's own (a whisper of shade), `2.5` a dim room.
- [A morning at the desk](../original/src/docs/examples/desk/04-morning-desk.tsx): A whole workspace: a punched page, an index card taped up and two sticky notes, with the pencil and the coffee ring behind them.

## Accessibility

- The desk is a plain element (`div` by default); pass `as="main"` with an `aria-label` if it is your main landmark. Its texture and objects are decoration: aria-hidden, pointer-events-none.
- Objects lie behind the content (z-index below every sheet) and are hidden on narrow screens and in calm density, so they never crowd a small or a quiet layout.
- Text set straight on the desk must be ink, ink-soft or muted (all at least 4.5:1 on the sage). Windows high contrast replaces the texture with the system canvas.

Related: [page](page.md), [paper](paper.md), [card](card.md), [tape](tape.md). [All components](INDEX.md)
