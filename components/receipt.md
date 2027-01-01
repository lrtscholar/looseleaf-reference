# Receipt

Thermal till paper: pinked (or perforated, or torn) at both ends, printed in the typewriter font, its lines a description list, its total circled in red felt tip by whoever checked it, ending in a barcode made from the number under it.

![Receipt examples](../screens/components/receipt.jpg)

## Must know

- **Set:** `ends`; `className="text-[15px]"` (lines are 13 px otherwise); `<ReceiptLine qty={2} price="6.20">name</ReceiptLine>`; `<ReceiptTotal circled>10.70</ReceiptTotal>`
- **Watch:** `price` is text, format it yourself. `circled` is there at once; to draw it: `<ReceiptTotal><Circled animate>10.70</Circled></ReceiptTotal>`. Not `label` and `amount` on a line
- **Keep:** The total is circled in red felt, both ends are pinked and a barcode is made from the number. A good way to show any computed summary.

```tsx
import { Receipt, ReceiptBarcode, ReceiptFooter, ReceiptHeader, ReceiptLine, ReceiptLines, ReceiptTotal } from "@/components/ui/receipt"

<Receipt as="article" aria-label="Receipt from Looseleaf Cafe">
  <ReceiptHeader><span>Looseleaf Cafe</span><span>25 sep 2026</span></ReceiptHeader>
  <ReceiptLines>
    <ReceiptLine qty={1} price="4.50">oat latte</ReceiptLine>
    <ReceiptLine qty={3} price="9.00">washi tape</ReceiptLine>
  </ReceiptLines>
  <ReceiptTotal circled>13.50</ReceiptTotal>
  <ReceiptBarcode value="0042 1187" />
  <ReceiptFooter>thank you - come again</ReceiptFooter>
</Receipt>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Order summary, expense, workout or day log, monthly statement, incident slip.
- **Not for:** Editable tables.
- **Goes with:** circled, stamp, stepper

## How it behaves

- Zigzag cut edge. Adding or removing a line makes the paper **longer or shorter**, and the total is recounted.
- When the total passes ten, it gets circled by hand.
- A minus button at zero turns to dashed pencil.

![Changing lines](../screens/interactions/receipt-lines.jpg)

Source: [`original/src/components/ui/receipt.tsx`](../original/src/components/ui/receipt.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/receipt.json`

## Props

**`Receipt`** A Paper on the `receipt` stock, a centered 18 rem column with the type font. It takes every Paper prop except `stock`, `rules` and `edge`.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `ends` | `"zig" \| "perf" \| "torn" \| "cut" \| "deckle" \| "crimp" \| "scallop"` | `"zig"` | The cut of both ends: the tear bar's sawtooth, a perforation, torn, or plain. |

**`ReceiptHeader`** The shop: its first child is the name in spaced capitals, the rest is address and date, centered.

**`ReceiptLines`** A `dl` between two dashed rules; put a `ReceiptLine` in it for each item.

**`ReceiptLine`** One item: a `div` holding a `dt` (the item; a long name wraps onto a second line, as a thermal printer would, and never hides behind an ellipsis) and a `dd` (the price, tabular figures, aligned to the end, on the first line).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `qty` | `number` |  | How many, printed before the item as `2 x`. |
| `price` (required) | `ReactNode` |  | The price. |

**`ReceiptTotal`** A `dl` of its own (label and amount, larger and bold).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` | `ReactNode` | `"TOTAL"` | The label. |
| `circled` | `boolean \| "red" \| "blue" \| "ink"` | `false` | Circle the amount in felt tip. `true` is red. Calm density draws a hairline loop. |
| `seed` | `string \| number` |  | Pins the hand of the loop. |

**`ReceiptDivider`** A dashed rule across the paper (`role="separator"`).

**`ReceiptBarcode`** Bars from `value` in a `figure` with the number printed under them. The same number always prints the same bars, on the server and in the browser.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `string` |  | The number. |
| `height` | `number` | `44` | Bar height in px. |

**`ReceiptFooter`** The thank-you line, muted, 12 px.

## Examples to copy

- [A receipt](../original/src/docs/examples/receipt/01-default.tsx): Pinked at both ends, typed, the lines a description list. The total is bigger; nothing else is.
- [Circled, barcoded, clipped](../original/src/docs/examples/receipt/02-circled-and-barcoded.tsx): The total circled in red felt tip, a barcode whose bars come from the number under it, and a paper clip to keep it with the invoice.
- [Four ways to cut it](../original/src/docs/examples/receipt/03-ends.tsx): `ends` is the cut of both ends: the tear bar's sawtooth, a perforation, a hand tear, or a plain guillotine.
- [An order summary](../original/src/docs/examples/receipt/04-order-summary.tsx): A real checkout: quantities you can change, a total that follows, and the barcode of the order number. The receipt is ordinary DOM; only the ink is drawn.

## Accessibility

- A receipt is a plain `div` by default, and a name on a `div` is ignored by screen readers: pass `as="article"` (it is a self-contained document) together with `aria-label`, as the examples do.
- The lines are a real description list, so a screen reader hears each item with its price. The total is a list of its own, with the same structure.
- The barcode is `role="img"` named `Barcode <number>`; the number is also printed as text. The circle round the total, the pinked ends, tape and clips are aria-hidden decoration: the amount is text either way.
- Ink on the receipt stock is 14:1; the footer is 8:1. The type font is set at 13 px on a 20 px line. Windows high contrast replaces the drawn ends with an outline.

Related: [paper](paper.md), [ticket](ticket.md), [card](card.md), [stamp](stamp.md). [All components](INDEX.md)
