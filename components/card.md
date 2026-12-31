# Card

A card is a sheet of paper: header, title, description, action, content and footer with shadcn's spacing, on any stock and edge. Dividers are drawn pencil rules, and a card can be taped, pinned or clipped to the desk.

![Card examples](../screens/components/card.jpg)

## Must know

- **Set:** `stock`, `tape`, `fastener`, `tilt={false}` for tables
- **Watch:** Title is a div. `stock="graph"` prints no grid until you add `rules="graph"`. It is a flex column: wrap inline marks in a `<p>`
- **Keep:** Change the stock before you add decoration: graph for numbers, check for money, index-card for lists, kraft for packaging. Then tape, pin or clip one of them.

```tsx
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function Example() {
  return (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Choose what lands in your inbox.</CardDescription>
        <CardAction><Button variant="link" size="sm">Reset</Button></CardAction>
      </CardHeader>
      <CardContent>…</CardContent>
      <CardFooter className="border-t"><Button>Save</Button></CardFooter>
    </Card>
  )
}

<Card stock="index-card" edge="torn" tape="both">…</Card>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** The default container for one subject: a stat, a form, a product, a setting group.
- **Not for:** Wrapping every row in a card; cards inside cards inside cards.
- **Goes with:** paper stocks, tape, badge, button, separator

## How it behaves

- The sheet itself never reacts to the pointer. No lift, no shadow change. Only the controls on it do.
- **Link button** ("Reset"): on hover a second, **thicker blue pen stroke wipes in under** the first underline (300 ms).
- **Underline field on colored stock**: no box, just a pencil line that turns to a blue pen line when focused.
- Header and footer are separated by a hand-ruled pencil line, sometimes dashed.
- Cards tilt a fraction of a degree but their text stays level.

![States](../screens/interactions/card-link-switch.jpg)

Source: [`original/src/components/ui/card.tsx`](../original/src/components/ui/card.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/card.json`

## Props

**`Card`** A Paper with shadcn's card layout (a flex column, gap 6, py 6). It takes every Paper prop; its default stock is `card` (paper color, a small shadow).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `stock` | `StockName` | `"card"` | Paper, slip, index-card, graph, dot-grid, check, ledger, pad, kraft, napkin, sticky-*, photo, parchment, receipt. |
| `edge` | `EdgeSpec` | `"cut"` | Cut (pure CSS), torn, deckle, crimp, zig, perf, scallop, or one kind per side. |
| `tilt` | `boolean \| number` | `true` | Seeded tilt of the sheet; text stays upright. |
| `rules` | `RuleName` | `"none"` | Printed rules: ruled, index, graph, dots, ledger, pad. Off by default (unlike Paper, which prints its stock's own rules) because arbitrary content does not sit on ruled lines. |
| `tape` | `"corner" \| "top" \| "both" \| false` |  | Tape strips at the corners or the top edge. |
| `fastener` | `"clip" \| "pin" \| "staple" \| "binder-clip" \| false` |  | Hold the card down with a drawn prop. |
| `seed` | `string \| number` |  | Pins the hand. |

**`CardHeader`** A container query grid (`@container/card-header`): title and description on the left, an optional CardAction on the right. `border-b` asks for a drawn divider and adds the usual bottom padding.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `rule` | `"pencil" \| "dashed" \| "wavy"` | `"pencil"` | How the divider under a header with `border-b` is drawn: a pencil line that rises to the right, dashes like a ledger, or a wavy underline. |

**`CardTitle`** The title in the script font at 27 px, leading none, semibold.

**`CardDescription`** Muted text in the hand font, 14 px.

**`CardAction`** Placed top right of the header grid, spanning both rows.

**`CardContent`** The body, px 6.

**`CardFooter`** A flex row. `border-t` draws a divider above it and adds the top padding.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `rule` | `"pencil" \| "dashed" \| "wavy"` | `"pencil"` | How the divider above a footer with `border-t` is drawn. |

## Examples to copy

- [Settings card](../original/src/docs/examples/card/01-settings.tsx): The whole family: a title and description, an action tucked into the header, content, and a footer with a pencil rule above it.
- [Stat cards](../original/src/docs/examples/card/02-stat.tsx): Index cards for one number each. The figures are set in the script font with tabular numerals; the trend says up or down in words, not only in color.
- [Guest book](../original/src/docs/examples/card/03-form.tsx): A form on a guest check: green ledger paper, a perforated top, a dashed footer. The fields are ordinary labeled inputs; the sheet only changes the paper they are written on.
- [Article card](../original/src/docs/examples/card/04-article.tsx): A card taped at the corners with a torn bottom edge, for something you would pin above your desk.
- [On every stock](../original/src/docs/examples/card/05-stocks.tsx): A card is a sheet of paper, so it takes any stock, edge and printed rules: graph paper, a dot grid, kraft, an index card with a torn top.
- [Pinned, clipped, stapled](../original/src/docs/examples/card/06-fasteners.tsx): The `fastener` slot holds a card down. Calm density hides every prop, so a dense dashboard keeps its plain sheets.
- [Login](../original/src/docs/examples/card/50-login.tsx): The shadcn demo: a title, a description, a link tucked into CardAction, a form of two labeled fields with a \"forgot\" link beside the second label, and a footer of two full-width buttons. Nothing is drawn but the paper, the fields and the buttons.
- [Create a project](../original/src/docs/examples/card/51-create-project.tsx): The shadcn demo: a card around a small form. A text field, a Select (its list opens in `position=\"popper\"` so it lines up with the trigger) and a footer with the two answers pushed apart. Deploy reports what it would do.

## Accessibility

- A Card is a plain div, as upstream: give it a role or an element (`as="article"`, `role="group"` with a label) when it means something more.
- The sheet, dividers, tape and fasteners are aria-hidden decoration; nothing in them is focusable or takes pointer events.
- Ink on paper is 14:1; muted descriptions 8.9:1. Text stays upright while the sheet turns, and the tilt is zero in calm density.
- Calm density also draws a plain cut edge with a hairline shadow and hides tape and fasteners.

Related: [paper](paper.md), [tape](tape.md), [button](button.md), [separator](separator.md). [All components](INDEX.md)
