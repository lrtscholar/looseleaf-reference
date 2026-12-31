# Hover Card

A small polaroid that appears when you rest the pointer on a link or move keyboard focus to it: photo stock with a thick lower margin for handwriting, a degree or two of tilt, and tape if you like. A preview for sighted pointer users, never the only home of anything.

![Hover Card examples](../screens/components/hover-card.jpg)

Open:

![Hover Card open](../screens/open/hover-card.jpg)

## Must know

- **Set:** `HoverCardTrigger asChild`
- **Watch:** Never the only way to reach something: touch has no hover
- **Keep:** It is a small tilted polaroid with handwriting in the foot.

```tsx
import { HoverCard, HoverCardCaption, HoverCardContent, HoverCardMedia, HoverCardTrigger } from "@/components/ui/hover-card"
import { Button } from "@/components/ui/button"
import { Doodle } from "@/components/ui/doodle"

export function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link" asChild>
          <a href="https://kevintngo.github.io/looseleaf">@looseleaf</a>
        </Button>
      </HoverCardTrigger>
      <HoverCardContent tape="top">
        <HoverCardMedia>
          <Doodle name="flower" size={88} />
        </HoverCardMedia>
        <HoverCardCaption>@looseleaf</HoverCardCaption>
        <p className="px-1 text-sm text-muted-foreground">shadcn/ui, drawn by hand.</p>
      </HoverCardContent>
    </HoverCard>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** A person, a link, a citation preview on desktop.
- **Not for:** Anything only reachable by hover.
- **Goes with:** avatar, polaroid, badge

## How it behaves

- The link's pen underline gets thicker while the card is open, so you can see what the card belongs to.
- The card is a small sheet that drops in below after a short wait.

![Open](../screens/interactions/hover-card-open.jpg)

Timings used: pop 180 ms.

Source: [`original/src/components/ui/hover-card.tsx`](../original/src/components/ui/hover-card.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/hover-card.json`

## Props

**`HoverCard`** The root (Radix HoverCard): `openDelay` (700 ms), `closeDelay` (300 ms), `open`, `defaultOpen`, `onOpenChange`.

**`HoverCardTrigger`** The link or element that shows it on hover and on keyboard focus. Use `asChild` on an `<a>`.

**`HoverCardContent`** The polaroid: a Paper on photo stock that is also the Radix hover card content (a CSS sheet, no SVG). It takes every Radix Content prop and these.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `sideOffset` | `number` | `8` | Gap between the trigger and the card (upstream's default is 4: a polaroid needs room for its shadow and tape). The card is also capped to the viewport width. |
| `collisionPadding` | `number \| Partial<Record<Side, number>>` | `8` | Room kept between the card and the viewport edge when it has to shift to fit (upstream's default is 0). |
| `stock` | `StockName` | `"photo"` | What it is printed on. |
| `tape` | `"corner" \| "top" \| "both" \| false` | `false` | Tape across the top edge or corners. |
| `edge` | `EdgeSpec` | `"cut"` | Cut (pure CSS), torn, deckle, ... |
| `tilt` | `boolean \| number` | `true` | Seeded tilt of the sheet (photo stock turns up to 1.5 degrees); text stays upright. |
| `seed` | `string \| number` |  | Pins the hand. |

**`HoverCardMedia`** Looseleaf addition: the picture window, a recess with a pencil frame shaded along its top and left. Put an image, a Doodle or a Sticker in it.

**`HoverCardCaption`** Looseleaf addition: handwriting on the wide lower margin (script font).

## Examples to copy

- [Profile](../original/src/docs/examples/hover-card/01-profile.tsx): The shadcn demo as a polaroid: hover the link (or tab to it) and a small photo with handwriting on its margin lands next to it.
- [Taped, with a sticker](../original/src/docs/examples/hover-card/02-taped-sticker.tsx): The window holds any art: here a die-cut sticker, and the polaroid is taped down by a strip of washi across the top.
- [Delays and sides](../original/src/docs/examples/hover-card/03-delays-and-sides.tsx): openDelay and closeDelay tune how eager the card is (the default 700 / 300 ms is deliberate: a card that pops up on every pass of the pointer is noise). `side` and `align` are Radix's: left and right cards start level with their link, so none rises above the page.
- [Mentions in prose](../original/src/docs/examples/hover-card/04-mentions.tsx): The real use: names in a paragraph that unfold into a card. Every mention is a real link that works without the card (touch, keyboard, no JS), and the card is a bonus for the pointer.
- [Plain content](../original/src/docs/examples/hover-card/50-demo.tsx): shadcn's `hover-card-demo`, written the way the original is: HoverCardContent with a width and ordinary children (an avatar, a name, a sentence and a date), none of the polaroid parts. The window is still a small photo-stock sheet, and it still only opens for a pointer.

## Accessibility

- Radix HoverCard opens on pointer hover and on keyboard focus of the trigger, closes on blur and on Escape, and lets the pointer travel from the trigger into the card. It is not announced to screen readers as a dialog: treat it as a preview of information that is also available by following the link.
- Touch: hover cards never open on a tap (Radix ignores touch pointers). The trigger must work on its own as a link; use a Popover when the content needs to be reachable on a phone.
- The recess frame and tape are aria-hidden decoration. Give the media an accessible name if it carries meaning.
- Portalled content repeats the InkProvider's `data-density`, `data-motion` and `data-theme`; with reduced motion it appears without the zoom.

Related: [popover](popover.md), [tooltip](tooltip.md), [card](card.md), [paper](paper.md). [All components](INDEX.md)
