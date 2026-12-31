# Label tag

A hang tag: cut card with clipped corners (or an arched top, or a luggage tag's clipped end), a hole with a reinforcing patch and a brass eyelet, and a loop of twine. The whole silhouette is one drawn sheet, so the string and the eyelet turn and cast their shadow with the card. As a link or a button it swings on its eyelet.

![Label tag examples](../screens/components/label-tag.jpg)

## Must know

- **Set:** `shape`: price, round, luggage; `twine`, `string`
- **Watch:** Title is a div. Twine sticks out above: leave room
- **Keep:** It hangs from a loop of twine through a brass eyelet and swings when hovered.

```tsx
import { LabelTag, LabelTagDescription, LabelTagPrice, LabelTagTitle } from "@/components/ui/label-tag"

<LabelTag twine="tomato">
  <LabelTagTitle>Sale</LabelTagTitle>
  <LabelTagDescription>while stocks last</LabelTagDescription>
  <LabelTagPrice>12.00</LabelTagPrice>
</LabelTag>

<LabelTag asChild shape="round"><a href="/new"><LabelTagTitle>New</LabelTagTitle></a></LabelTag>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Prices, gift tags, luggage or trip labels, categories in a shop.
- **Not for:** Dense tables of tags (badge).
- **Goes with:** card, badge, ribbon

## How it behaves

- A cut-corner price tag with a metal eyelet and a loop of colored twine.
- **Hover** turns the tag by under one degree (300 ms settle). It is felt more than seen. Tags that are not links do not move.

![Swing](../screens/interactions/label-tag-swing.jpg)

Drawn states: rest, hover. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/label-tag.tsx`](../original/src/components/ui/label-tag.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/label-tag.json`

## Props

**`LabelTag`** A `div` (or your own element with `asChild`) whose content sits on the card below the eyelet. Until it is measured (or given `size`) it wears a plain card; the drawing then replaces it.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `asChild` | `boolean` | `false` | Render your link or button as the tag. It swings 2.6 degrees about its eyelet on hover. |
| `stock` | `StockName` | `"kraft"` | What it is cut from: kraft, paper, index-card, sticky-yellow, sticky-pink ... |
| `shape` | `"price" \| "round" \| "luggage"` | `"price"` | Clipped top corners; an arched top; or a horizontal luggage tag hung from the start (mirrors in RTL). |
| `string` | `number` | `36` | How far the loop of twine hangs out, px. The tag gets that much margin on its hanging side (`mt-(--tag-string)`); override it with a margin class. |
| `twine` | `"natural" \| Accent` | `"natural"` | The color of the string. |
| `eyelet` | `"brass" \| "steel" \| "none"` | `"brass"` | The metal ring in the hole, or a bare hole. |
| `tilt / seed / size` | `boolean \| number / string \| number / [w, h]` |  | A seeded turn under 2 degrees (or degrees, or false); pins the hand; the box in px for server-rendered drawings. |

**`LabelTagTitle`** A script title, 26 px, leading none.

**`LabelTagDescription`** Small ink-soft text under the title.

**`LabelTagPrice`** A price in the type font, red, pushed to the foot of the tag.

## Examples to copy

- [A hang tag](../original/src/docs/examples/label-tag/01-default.tsx): A card with clipped corners, a hole with its patch and brass eyelet, and a loop of natural twine. Everything drawn is one sheet: it turns and casts one shadow.
- [Shapes, stocks, string](../original/src/docs/examples/label-tag/02-shapes-and-twine.tsx): Price tag, arched, and a luggage tag; kraft, white and colored card; natural or colored twine; a brass eyelet, a steel one, or a bare hole.
- [Tags that link](../original/src/docs/examples/label-tag/03-link-tags.tsx): `asChild` makes the tag a link (or a button). It keeps its native focus and keyboard behavior and swings on its eyelet when you hover it.
- [A shelf of price tags](../original/src/docs/examples/label-tag/04-price-tags.tsx): A real use: a product shelf on a kraft card, two tags to a row. Each tag is a labeled group with its price as text; the string hangs from the shelf edge.

## Accessibility

- A tag is a `div`: put text in it. As a link or button (`asChild`) it keeps its native role, focus and keyboard behavior; the drawing is aria-hidden decoration and the swing is a hover-only, reduced-motion-aware nicety (none in calm density).
- Information carried by the twine color or the eyelet must also be in text. Ink on kraft, paper and the sticky stocks is at least 9:1; the price is a red darkened with ink and reads at least 4.9:1 on all of them.
- The tilt is zero in calm density; Windows high contrast replaces the drawing with a real outline around the box (the string is not shown).

Related: [ticket](ticket.md), [paper](paper.md), [sticky-note](sticky-note.md), [bookmark](bookmark.md). [All components](INDEX.md)
