# Reveal

Holds its children back until they scroll into view, then draws them on: a wipe along the line, wet ink drying, a sheet dropped on the desk, a stamp, a toss. Direct children can arrive one after another. Without script, and with reduced motion, everything is simply there.

![Reveal examples](../screens/components/reveal.jpg)

## Must know

- **Set:** `effect`: wipe, soak, drop, pop, toss; `stagger`
- **Watch:** Hidden until scrolled to: scroll before a screenshot
- **Keep:** Choose the arrival by material: ink soaks, sheets drop, notes toss, stamps thump. Stagger children.

```tsx
import { Reveal } from "@/components/ui/reveal"

export function Example() {
  return (
    <Reveal effect="soak" stagger={0.15}>
      <h2>Three things</h2>
      <p>One.</p>
      <p>Two.</p>
    </Reveal>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Marketing sections, first paint of a dashboard, a list arriving.
- **Not for:** Content people wait for; every element on a page.
- **Goes with:** lettering, card, list

## How it behaves

- Things arrive the first time they scroll into view: **wipe** (marker), **soak** (ink), **drop** (a sheet lands), **pop** (a stamp), **toss** (a note is thrown on the desk).
- Several items follow each other 80 ms apart.
- It never replays when you scroll back, and with reduced motion everything is simply there.

![Arriving](../screens/interactions/reveal-steps.jpg)

Source: [`original/src/components/ui/reveal.tsx`](../original/src/components/ui/reveal.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/reveal.json`

## Props

**`Reveal`** A wrapper element. It arms itself after mounting (the server sends everything visible), hides its content with opacity, and plays one of the theme's own keyframes when an IntersectionObserver says enough of it is on screen. It leaves data-state="hidden\|visible" on itself, so anything drawn inside can key on it with group-data-[state=visible]/reveal:…

| Prop | Type | Default | What it does |
|---|---|---|---|
| `effect` | `"wipe" \| "soak" \| "drop" \| "pop" \| "toss"` | `"wipe"` | wipe draws it on along the line (ll-wipe), soak dries it like wet ink (ll-soak), drop lays a sheet down (ll-drop), pop stamps it (ll-pop), toss throws it in (ll-toss). |
| `from` | `"start" \| "end"` | `"start"` | Which end a wipe starts from. The wipe follows the page direction by itself. |
| `delay` | `number` | `0` | Seconds to wait once it is in view. |
| `stagger` | `number` |  | Seconds between direct children (the first 16): they arrive one after another instead of as one block. |
| `threshold` | `number` | `0.25` | How much of it must be on screen, 0 to 1. |
| `once` | `boolean` | `true` | Play once, or every time it scrolls back into view. |
| `onReveal` | `() => void` |  | Called each time it is revealed. |
| `nib / nibColor` | `boolean / PaintKey` | `false / "tomato"` | A hand-drawn marker tip rides the leading edge of a wipe, as if it were writing the content (wipe without stagger only; a list, `as="ul"` or `"ol"`, has nowhere to put the tip and ignores it). The content is wrapped in one block (a span on a p or a span). |
| `as` | `"div" \| "section" \| "article" \| "aside" \| "figure" \| "ul" \| "ol" \| "li" \| "span" \| "p"` | `"div"` | The element to render. |

## Examples to copy

- [Default](../original/src/docs/examples/reveal/01-default.tsx): The heading is drawn on left to right as it comes into view, once, with a marker tip writing it (nib). Replay mounts it again; on a long page it waits until you scroll to it.
- [Five arrivals](../original/src/docs/examples/reveal/02-effects.tsx): wipe, soak, drop, pop and toss, each one of the theme's keyframes. They play when they are on screen; scroll away and back with once turned off.
- [A list that arrives line by line](../original/src/docs/examples/reveal/03-feature-list.tsx): A real use: stagger makes direct children arrive one after another, each drying like wet ink. A group-data variant lets a tick inside key on the reveal.

## Accessibility

- Hiding is opacity only: the content stays in the accessibility tree and in the tab order the whole time, so it is never withheld from assistive technology or from find-in-page.
- The server sends the content visible and unarmed; only after mounting (and only if motion is allowed and IntersectionObserver exists) does it hide and wait. Without script, in old browsers, and with reduced motion (the OS setting, data-motion="reduced" or an InkProvider with motion="reduced") nothing is ever hidden.
- Each effect uses one of the theme's --ll-dur-* tokens, so a reduced-motion context collapses the duration to zero.
- Do not wrap content people need at once (above the fold, error messages, focus targets). It is for things that arrive with a flourish as you read down a page.

Related: [boil](boil.md), [typewriter](typewriter.md), [marquee](marquee.md), [confetti](confetti.md). [All components](INDEX.md)
