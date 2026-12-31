# Accordion

Ruled rows that open. Each row sits on a hand-pulled pencil rule; a hovered row gets a highlighter swipe, and an opened row turns its chevron over, writes a margin brace beside its text and lets the words soak in. Radix behavior and keyboard support are untouched.

![Accordion examples](../screens/components/accordion.jpg)

## Must know

- **Set:** `type="single" collapsible` or `type="multiple"`, `defaultValue`
- **Watch:** Each item needs a `value`
- **Keep:** An opened row turns its chevron over, writes a blue margin brace beside the answer, and the words soak in like ink. Keep the brace: it shows what belongs to the open row.

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function Example() {
  return (
    <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It follows the WAI-ARIA pattern.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it drawn by hand?</AccordionTrigger>
        <AccordionContent>Every line.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** FAQ, help screens, settings that open one section at a time, order details on a phone.
- **Not for:** Hiding the one thing the person came for; nesting accordions.
- **Goes with:** card, page (ruled), field, separator

## How it behaves

- **Hover a row**: a highlighter swipe the full width of the row wipes in left to right (300 ms). Its ends are uneven, like a real marker.
- **Click to open**, in order: the row grows (300 ms), the chevron turns with a small overshoot (300 ms settle), the text **soaks in** (520 ms: it starts pale and slightly blurred and dries to full ink), and a **blue pen bracket is drawn down the left margin** beside the open text (600 ms). The bracket finishes last, so it reads as someone marking the passage.
- **Click to close**: height collapses in 300 ms, the yellow leaves at once.
- Rows are divided by a single dark pencil rule. There are no boxes.
- **Disabled row**: gray text, no chevron reaction, no swipe.

![Hover](../screens/interactions/accordion-hover.jpg)
![Opening](../screens/interactions/accordion-states.jpg)

Timings used: sheet 300 ms.

Source: [`original/src/components/ui/accordion.tsx`](../original/src/components/ui/accordion.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/accordion.json`

## Props

**`Accordion`** The Radix Accordion root.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `type` (required) | `"single" \| "multiple"` |  | One open row at a time, or as many as you like. |
| `collapsible` | `boolean` | `false` | Single mode only: allow the open row to be closed again. |
| `value / defaultValue / onValueChange` | `string \| string[]` |  | Controlled and uncontrolled state (an array in multiple mode). |
| `bracket` | `"curly" \| "square" \| false` | `"curly"` | The mark drawn in the margin of an opened row. |
| `disabled / dir / orientation` | `boolean / "ltr" \| "rtl" / "vertical" \| "horizontal"` |  | As Radix. |

**`AccordionItem`** A row: `relative`, with a drawn rule at its foot (not on the last row). Its `value` ties trigger and content together.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `string` |  | Identifies the row. |
| `disabled` | `boolean` | `false` | The trigger is skipped by the arrow keys and cannot be opened. |

**`AccordionTrigger`** The row's button, inside the Radix header (an h3). Bold hand text, a chevron doodle that turns over when open, a highlighter swipe wiped in on hover and a blue ring on keyboard focus. It is 8 px wider than its text on each side so the swipe has room, and pulled back by the same amount.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `seed` | `string \| number` |  | Pins the hand. Default: derived from useId(). |

**`AccordionContent`** The panel (`role="region"`, labeled by its trigger). It slides open with a height animation that clips the text only while it moves (at rest nothing is clipped, so a focus ring inside stays whole), and soaks its text in. `className` reaches the box that holds your children, as upstream's does, so `grid gap-3` or `flex flex-col gap-4` space them (the brace's wrapper sits between; vertical padding classes such as `pb-0` stay on the outer div, where the brace's height is measured).

## Examples to copy

- [Questions](../original/src/docs/examples/accordion/01-faq.tsx): Ruled rows on a page. Opening one turns the chevron over, draws a margin brace beside the text (written top to bottom in blue pencil) and lets the words soak in. `type=\"single\" collapsible` opens one at a time and lets you close it again.
- [Several open, square bracket](../original/src/docs/examples/accordion/02-multiple.tsx): `type=\"multiple\"` keeps every row you open. `bracket=\"square\"` swaps the brace for a square bracket, and `bracket={false}` leaves the margin empty. Buttons inside a panel keep their focus rings: an open panel is not clipped.
- [Account settings](../original/src/docs/examples/accordion/03-settings.tsx): A controlled accordion in a card: the open row lives in state, a button opens the next one, and the fields inside keep their rings and hover lines.
- [Product details (long panels)](../original/src/docs/examples/accordion/50-product-details.tsx): The shadcn demo: one row open at a time, the first open on arrival, and panels that hold more than one paragraph. Give AccordionContent a flex column and `text-balance` and the paragraphs space themselves.

## Accessibility

- The WAI-ARIA accordion pattern from Radix: each trigger is a button with `aria-expanded` and `aria-controls` inside a heading; Enter and Space toggle; ArrowDown, ArrowUp, Home and End move between triggers.
- The panel is a `region` labeled by its trigger. Closed panels are removed from the accessibility tree.
- The chevron, the rules, the swipe and the brace are aria-hidden and pointer-events: none. State is told by aria-expanded and the turned chevron, not by color.
- Keyboard focus draws a blue felt ring round the row; hover-only decoration never carries meaning. Windows high contrast hides the drawings and uses the browser's own focus ring.
- Reduced motion (the OS setting or data-motion="reduced") opens rows at once and shows the brace finished.
- Right-to-left layouts mirror the brace and text indent; the chevron is symmetric.

Related: [collapsible](collapsible.md), [tabs](tabs.md), [card](card.md). [All components](INDEX.md)
