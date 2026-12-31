# Carousel

Embla's smooth, swipeable scroller with paper furniture: hand-drawn arrows outside the slides (dashed when there is nowhere to go) and, if you want it, a tally under them: one stroke per slide, groups of five with the fifth struck across the other four, the current slide in blue felt. Horizontal or vertical, any number of slides per view, autoplay only if you plug it in.

![Carousel examples](../screens/components/carousel.jpg)

## Must know

- **Set:** `opts`, `orientation`
- **Watch:** Arrows jump about 17 px when pressed (bug in the original). Slides are counted in tallies
- **Keep:** The position indicator is a tally: a stroke per slide, every fifth struck across, the current one in blue felt. Arrows go dashed at the ends.

```tsx
import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

export function Example() {
  return (
    <div className="mx-12 max-w-xs">
      <Carousel aria-label="Notes">
        <CarouselContent>
          {Array.from({ length: 7 }, (_, i) => (
            <CarouselItem key={i}>
              <Card>
                <CardContent className="grid aspect-square place-items-center font-script text-5xl">{i + 1}</CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
        <CarouselDots />
      </Carousel>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Photos, onboarding slides, a deck of cards, featured items.
- **Not for:** Anything a person must compare side by side; hiding key actions on slide 3.
- **Goes with:** polaroid, card, aspect-ratio, sticky-note

## How it behaves

- **Pagination can be tally marks**: four strokes and a slash make five. The current slide's stroke is a bold blue pen mark, the rest thin pencil. Hovering a stroke puts a dab of yellow behind it.
- Arrows are square white buttons (yellow on hover, dashed when there is no more).
- The autoplay button swaps "Pause" and "Play", and its yellow swipe re-wipes when the label changes.

**Bug in the original, worth fixing in a copy:** the arrows are centered with `-translate-y-1/2`, and the button's press state sets its own translate, so while the mouse is down the arrow **jumps about 17 px down** and springs back. Center them with `inset-y-0 my-auto` instead.

![Tally pagination](../screens/interactions/carousel-tally.jpg)

Drawn states: rest, hover, checked, focus. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/carousel.tsx`](../original/src/components/ui/carousel.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/carousel.json`

## Props

**`Carousel`** The `role="region"` (`aria-roledescription="carousel"`, give it a name) that owns the Embla instance and the keys, plus a screen-reader status ("Slide 2 of 5").

| Prop | Type | Default | What it does |
|---|---|---|---|
| `opts` | `EmblaOptionsType` |  | Embla options: `loop`, `align`, `startIndex`, `dragFree`, `slidesToScroll`, `direction: "rtl"` ... (`axis` follows `orientation`). |
| `plugins` | `EmblaPluginType[]` |  | Embla plugins. Autoplay is not on by default: install `embla-carousel-autoplay` and pass it here if you really want it (and give people a way to stop it). |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The axis the slides scroll along. |
| `setApi` | `(api: CarouselApi) => void` |  | Receive the Embla API to read the current slide, listen to `select`, or scroll from outside. |
| `seed` | `string \| number` |  | Pins the hand of the tally's strokes. Default: from useId(). |

**`CarouselContent`** Embla's window (`overflow: hidden`) and the track inside it. The window is padded across its axis and pulled back with a negative margin so a slide's shadow is not cut on the sides that do not slide. Size the track's gap with `-ms-*` here and `ps-*` on the items.

**`CarouselItem`** One slide (`role="group"`, `aria-roledescription="slide"`). `basis-full` by default; `basis-1/2`, `md:basis-1/3` ... show several.

**`CarouselPrevious`** Back one slide: a Button (outline, 32 px) with a hand-drawn arrow, outside the start edge. Dashed and inert on the first slide unless the carousel loops. Takes every Button prop.

**`CarouselNext`** Forward one slide, outside the end edge.

**`CarouselDots`** The tally: a `tablist` with a stroke per scroll snap. Each stroke is a `tab` (`aria-selected`, "Go to slide n") and the ink host of its own drawing; clicking goes to that slide. Draws nothing when there is only one slide. New in Looseleaf (shadcn has no indicator).

**`CarouselApi`** The type of the Embla API that `setApi` receives.

## Examples to copy

- [Default](../original/src/docs/examples/carousel/01-default.tsx): The shadcn demo: five cards and two arrows. Previous is dashed on the first slide; swipe or drag, click the arrows, or press Left and Right while focus is inside.
- [The tally, several at a time](../original/src/docs/examples/carousel/02-tally.tsx): CarouselDots keeps count like a tally: a stroke per slide, the fifth of each group struck across the four before it, the current one in blue felt (click any to go there). Seven slides, two per view on wide screens, and the API from setApi drives the caption.
- [Vertical](../original/src/docs/examples/carousel/03-vertical.tsx): orientation=\"vertical\": the slides scroll up and down, the arrows sit above and below with up and down arrows, and the keys are ArrowUp and ArrowDown. Give the track a fixed height and offset the gap with -mt on the content and pt on the items.
- [Photo stack (composed)](../original/src/docs/examples/carousel/04-photos.tsx): A real use: a trip's snapshots as taped-down polaroids. The line under the tally reads the current photo's date from the Embla API (the polaroid already carries its own caption); the tally counts them, and loops keep both arrows alive.
- [Sizes: several slides in view](../original/src/docs/examples/carousel/50-sizes.tsx): A slide is as wide as its `basis-*` class: `basis-1/2` shows two, `basis-1/3` three. Breakpoint variants change it with the screen (here half from md, a third from lg), and `align: \"start\"` lines the first slide up with the left edge instead of centring it.
- [Spacing between slides](../original/src/docs/examples/carousel/51-spacing.tsx): The gap is padding at the start of each item, pulled back by the same negative margin on the content, so the first slide still meets the edge. The default is `ps-4` with `-ms-4`; here it is `ps-1` with `-ms-1` for a tight row. Use the logical `ms`/`ps` (not `ml`/`pl`) so right-to-left pages work; vertical carousels use `pt` and `-mt`.
- [Autoplay (an Embla plugin)](../original/src/docs/examples/carousel/52-autoplay.tsx): Anything Embla understands goes in `plugins`; this small autoplay is written inline, so no extra package. It holds still while the pointer, focus or a finger is on the carousel, keeps a Pause through a resize, never starts for readers who asked for less motion, and has a real Pause button (WCAG 2.2.2).

## Accessibility

- The APG carousel pattern: a labeled region (`aria-roledescription="carousel"`), slides that are groups (`aria-roledescription="slide"`; give each an `aria-label` such as "3 of 7" when the position matters), and previous / next buttons with names. A polite live region says "Slide 2 of 5" as it changes.
- The arrow keys along the carousel's axis (Left and Right, mirrored in RTL; Up and Down when vertical) move it from anywhere inside it: on a button, a link or a slide. They are left alone while you are typing in a field (the caret's), when a widget inside a slide has already used the key (a radio group, tabs, a slider, a menu opened from a slide) and when a modifier is held (Alt+Left is the browser's Back). Your own `onKeyDown` on the Carousel runs first. Previous and next are ordinary buttons in the tab order.
- The tally is a tablist with one tab stop (the current stroke); when the arrow keys move the carousel while focus is on it, focus goes along to the new current stroke. Strokes stay together in their group of five when the row wraps, and the tally clips its own drawings so they add no scroll area to the page. Each stroke is 24 by 32 px, is named "Go to slide n" and is marked with `aria-selected`; the current one is also bolder, taller and blue, so it does not rely on color alone.
- Swipe and drag are Embla's. Nothing moves by itself. Reduced motion does not change Embla's scroll animation (configure `duration` in `opts` if you want it shorter).

Related: [tabs](tabs.md), [pagination](pagination.md), [polaroid](polaroid.md), [scroll-area](scroll-area.md). [All components](INDEX.md)
