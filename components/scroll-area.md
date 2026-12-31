# Scroll Area

A scroll container whose bar is a pencil "scroll mark": a graphite pull sliding down a faint gutter, gone over once more when a hand is on it. It fades in on hover or scroll, works in both directions, and is Radix underneath.

![Scroll Area examples](../screens/components/scroll-area.jpg)

## Must know

- **Set:** `orientation`, `className="h-72"`
- **Watch:** Needs a height
- **Keep:** The bar is a graphite pull that darkens when your hand is on it.

```tsx
import { ScrollArea } from "@/components/ui/scroll-area"

export function Example() {
  return (
    <ScrollArea className="h-72 w-48" bleed>
      <div className="p-4">{/* long content */}</div>
    </ScrollArea>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Panels, menus, logs with a visible edge.
- **Not for:** The page itself.
- **Goes with:** sidebar, table, card

## How it behaves

- The scrollbar is a pencil stroke. In the chat example, sending scrolls to the newest line and Send goes back to dashed.

![Compose](../screens/interactions/scroll-area-compose.jpg)

Source: [`original/src/components/ui/scroll-area.tsx`](../original/src/components/ui/scroll-area.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/scroll-area.json`

## Props

**`ScrollArea`** The Radix Scroll Area root with its viewport, a vertical mark and the corner. The root clips (that is how scrolling works): use `bleed` when children draw beyond their own box.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `orientation` | `"vertical" \| "horizontal" \| "both"` | `"vertical"` | Which marks to mount. Upstream always mounts the vertical one and lets you add `<ScrollBar orientation="horizontal" />` as a child; that still works. With `vertical` the content wrapper Radix adds is an ordinary block (Radix makes it `display: table`, as wide as the widest unbreakable line, so a `truncate` title in a list of cards pushed the cards out of the box); `horizontal` and `both` keep the table so a row of max-content width overflows and scrolls. A sideways row inside a `vertical` area needs a width of its own (`w-max`). |
| `bleed` | `boolean` | `false` | Pad the viewport by 12 px so a child's focus ring, shadow or ink bleed is not cut at the edge of the scroll area. |
| `type` | `"auto" \| "always" \| "scroll" \| "hover"` | `"hover"` | When the mark shows (Radix): on hover or scroll, whenever there is overflow, only while scrolling, or always. |
| `scrollHideDelay` | `number` | `600` | How long the mark lingers after the pointer leaves (ms). |

**`ScrollBar`** The gutter and its thumb, each its own small drawing. The thumb's length follows the content; a thumb over 44 px gets two short cross-strokes at its middle.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Which edge it lives on. |
| `seed` | `string \| number` |  | Pins the hand. Default: derived from useId(). |

## Examples to copy

- [Tags](../original/src/docs/examples/scroll-area/01-tags.tsx): Shadcn's list, with a pencil scroll mark instead of a bar. The mark fades in when the pointer is over the area or it scrolls, and the thumb is a graphite pull that slides down a faint gutter.
- [Horizontal strip](../original/src/docs/examples/scroll-area/02-horizontal.tsx): `orientation=\"horizontal\"` shows only the horizontal mark. `bleed` pads the viewport by 12 px so the notes' shadows and any focus ring are not cut at the edge of the strip.
- [Both directions](../original/src/docs/examples/scroll-area/03-both.tsx): `orientation=\"both\"` shows both marks (here `type=\"always\"`, so they stay in view); the corner where they meet stays empty. A scroll container with nothing focusable inside is reachable by keyboard in current browsers; the viewport draws a blue ring inside its edge when it has focus.
- [Message log](../original/src/docs/examples/scroll-area/04-messages.tsx): A real screen: a fixed-height log inside a card, with the newest line kept in view, `bleed` so the edge buttons keep their rings, and an input below. The scroll mark shows while the log is being scrolled.
- [Demo](../original/src/docs/examples/scroll-area/50-demo.tsx): Official `scroll-area-demo`: fifty version tags with a Separator between each. The box is a dashed pencil edge rather than `rounded-md border`, and the scroll mark is a graphite pull in a faint gutter. Scroll with the wheel, drag the mark, or focus the list and use the arrow keys.
- [Horizontal demo](../original/src/docs/examples/scroll-area/51-horizontal-demo.tsx): Official `scroll-area-horizontal-demo`: a strip of figures that scrolls sideways under an explicit `ScrollBar orientation=\"horizontal\"`. shadcn shows three stock photographs; here they are polaroids of drawn scenes, so nothing is fetched. `bleed` gives the viewport 12 px so the photos' shadows are not cut at the edge.

## Accessibility

- Native scrolling: wheel, touch, keyboard (arrows, Space, PageUp/PageDown, Home/End) and scrollbar-less devices all work; the mark is an overlay for pointers and never the only way to scroll.
- A scroll region with nothing focusable in it is reachable by keyboard in current browsers; the viewport draws a blue ring inside its edge when focused. If yours is not, give the content `tabIndex={0}` and a name.
- The gutter and thumb are aria-hidden drawings; the thumb can be dragged and the gutter clicked, as in Radix.
- Windows high contrast draws the thumb in the system text color. Reduced motion removes the fade.
- Right-to-left content puts the vertical mark on the left: pass `dir="rtl"` to the root, as Radix asks.

Related: [table](table.md), [resizable](resizable.md), [card](card.md), [tabs](tabs.md). [All components](INDEX.md)
