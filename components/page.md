# Page

The app's main paper column: a sheet on the desk with a header, content and a footer. It can be three-hole punched (the desk shows through the holes), torn from a pad, ringed with a coffee stain, and its title is underlined by the same hand that wrote it.

![Page examples](../screens/components/page.jpg)

## Must know

- **Set:** `width`: sm (32rem), md, lg, xl, full; `holes="start"`, `tape`, `torn`, `stain`
- **Watch:** `PageTitle as` sets the heading level, `h1` by default. Content stretches buttons: `className="w-fit"`. No underline: `underline="none"`, not `false`
- **Keep:** Punched holes show the desk through them, with gummed rings. Pick one binding detail: holes, torn top, tape or a coffee ring.

```tsx
import { Page, PageContent, PageDescription, PageFooter, PageHeader, PageTitle } from "@/components/ui/page"

export function Example() {
  return (
    <Page as="main" holes reinforced>
      <PageHeader>
        <PageTitle>Field notes</PageTitle>
        <PageDescription>A week of small observations.</PageDescription>
      </PageHeader>
      <PageContent>…</PageContent>
      <PageFooter>- 3 -</PageFooter>
    </Page>
  )
}

<Page torn stock="slip" width="sm"><PageTitle underline="highlight">Order pad</PageTitle>…</Page>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** The main column of an app, article, settings, reports. One per screen.
- **Not for:** Small widgets (card).
- **Goes with:** desk, typography, separator, tape

## How it behaves

- Loose-leaf paper: punched holes on the left, optional margin rule, page number written at the bottom.
- Its checklists behave like `checkbox`; unticking fades quickly, ticking draws.

Source: [`original/src/components/ui/page.tsx`](../original/src/components/ui/page.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/page.json`

## Props

**`Page`** A Paper laid out as a centered flex column (gap 6, px 6 / 10, py 8 / 10). It takes every Paper prop; the holes and the stain are ink behind the content, turned with the sheet. The holes' drawing is exactly the page's box (it adds no bleed of its own); but a page that fills the window is turned by up to 0.35 degrees and its far corners swing a few px past the window's edge, so give a full-width page a container with `overflow-x-clip` (and 8 px of side padding, which keeps its shadow) or lay it square with `tilt={false}`.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `as` | `"div" \| "main" \| "article" \| "section" \| "form"` | `"div"` | The element. Use `main` when the page is the app's main landmark. |
| `width` | `"sm" \| "md" \| "lg" \| "xl" \| "full"` | `"md"` | Column width: 32rem, 42rem, 56rem, 72rem or unbounded. Always centered. |
| `holes` | `"start" \| "top" \| "none" \| boolean` | `false` | Punched holes: three down the start edge (mirrored for right-to-left), or two across the top. `true` is `start`. The desk shows through them; the start padding grows to clear them. |
| `reinforced` | `boolean` | `false` | Gummed reinforcement rings round the holes. |
| `stain` | `boolean` | `false` | A coffee ring in the lower corner (multiply-printed, faint). |
| `torn` | `boolean \| "top" \| "bottom" \| "both"` |  | Shorthand for a torn edge. `edge` wins if both are given. |
| `stock` | `StockName` | `"paper"` | Any Paper stock: paper, slip, graph, dot-grid, kraft, parchment ... |
| `rules` | `RuleName` | `"none"` | Printed rules (ruled, graph, dots ...). Ruled paper's red margin mirrors in RTL. |
| `tilt` | `boolean \| number` | `true` | Seeded turn of the sheet (under 0.35 degrees for a page). The holes turn with it; text never does. |
| `tape / fastener` | `Paper props` |  | Tape it or clip it down, like any sheet. |
| `seed` | `string \| number` |  | Pins the hand: tilt, holes, stain. |

**`PageHeader`** A column for the title and description (gap 2).

**`PageTitle`** The title, a heading in the script font (41 px). A hand-drawn mark sits under it.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `as` | `"h1" \| "h2" \| "h3" \| "p" \| "div"` | `"h1"` | The element. |
| `underline` | `"single" \| "double" \| "wavy" \| "highlight" \| "none"` | `"single"` | A pen line, two, a wavy one, or a yellow highlighter swipe behind the lower half of the words. Calm density draws a hairline. |
| `seed` | `string \| number` |  | Pins the hand of the mark. |

**`PageDescription`** Muted text, at most a prose measure wide.

**`PageContent`** The body: a growing flex column (gap 4) that pushes the footer down.

**`PageFooter`** A row at the foot of the sheet (page number, actions), muted, 14 px.

## Examples to copy

- [A page](../original/src/docs/examples/page/01-default.tsx): Header, content and footer on a sheet of paper. The title is underlined by hand; the column is centered and as wide as you say.
- [Punched, ringed, stained](../original/src/docs/examples/page/02-punched.tsx): `holes` punches three holes down the start edge (or two across the top); the desk shows through. `reinforced` adds gummed rings, `stain` a coffee ring.
- [Torn from a pad](../original/src/docs/examples/page/03-torn-pad.tsx): `torn` is a shorthand for the edge. Pair it with a slip, a highlighted title and a tape strip.
- [A weekly review](../original/src/docs/examples/page/04-weekly-review.tsx): A real page: three-hole punched, a form on it, a sticker stuck to the corner. Everything on the sheet is ordinary, accessible DOM.

## Accessibility

- Page is a plain element (`div` by default): pass `as="main"` for the main landmark, or `as="article"` / `"section"` with a label when it means something.
- PageTitle is a real heading (`h1` by default); its mark, the holes, rings, stain, tape and fasteners are aria-hidden, pointer-events-none decoration.
- Ink on paper is 14:1 and the muted description 8.9:1. The tilt is zero in calm density, and Windows high contrast replaces the drawing with a real outline.
- The start padding grows with `holes` so text never reaches the punch; right-to-left pages get their holes and margin rules on the right.

Related: [paper](paper.md), [card](card.md), [notebook](notebook.md), [desk](desk.md). [All components](INDEX.md)
