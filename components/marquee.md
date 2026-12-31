# Marquee

A ticker written on a strip of washi tape. The text runs along it, fades at the ends, stops while you point at it or focus inside it, and has a pause button. With reduced motion it is a still strip with the text centered.

![Marquee examples](../screens/components/marquee.jpg)

## Must know

- **Set:** `speed`, `tape`, `controls`
- **Watch:** One per page, and never for something people must read
- **Keep:** The text runs on a strip of washi. Two strips in opposite directions are the logo-wall look.

```tsx
import { Marquee, MarqueeItem } from "@/components/ui/marquee"

export function Example() {
  return (
    <Marquee label="Shop news">
      <MarqueeItem>Fresh bread at seven</MarqueeItem>
      <MarqueeItem>Open late on Fridays</MarqueeItem>
    </Marquee>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Customer names, announcements, a menu of the day.
- **Not for:** Anything people must read or click fast.
- **Goes with:** tape, ribbon, sticker

## How it behaves

- The strip is **washi tape** with words on it, and they fade out at both ends.
- It stops while the pointer is on it, and there is always a visible pause button.

![Tape](../screens/interactions/marquee-pause.jpg)

Source: [`original/src/components/ui/marquee.tsx`](../original/src/components/ui/marquee.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/marquee.json`

## Props

**`Marquee`** The band: a strip of the engine's tape drawn to the width of the box, with the moving text in a clipped, edge-faded viewport. It repeats its content just enough times to fill the band and loops seamlessly with a CSS animation (keyframes come with the component).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `speed` | `number` | `60` | px per second. A short text is never slower than a 4 second loop. |
| `direction` | `"start" \| "end"` | `"start"` | Toward the start of the line (like a news ticker, mirrored in right-to-left) or away from it. |
| `tape / color` | `TapeKind / Accent` | `"washi-stripes"` | masking, washi-dots, washi-stripes, washi-zigzag, washi-gingham, kraft or clear; color is the print of a washi. `washi-dots` has white dots as big as small letters: keep it for short, large words and put customer names on `washi-gingham`, `washi-stripes` or `masking`. |
| `paused / defaultPaused / onPausedChange` | `boolean` |  | Controlled or uncontrolled pause. Hover and keyboard focus pause it as well. |
| `controls` | `boolean` | `true` | The pause button. Leave it on for any ticker that runs more than five seconds. |
| `label` | `string` | `"Ticker"` | Accessible name (role="marquee"). |

**`MarqueeItem`** One phrase, followed by a small hand-drawn star. Pass `separator` for your own glyph, or `false` for none.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `separator` | `ReactNode \| false` |  | What comes after the phrase. |

**`MarqueeControl`** The pause button, aria-pressed while paused, drawn as a ringed disc with two bars or a triangle. Marquee includes one; compose it yourself only to place it elsewhere.

## Examples to copy

- [Default](../original/src/docs/examples/marquee/01-default.tsx): Point at it and it stops; so does Tab. The round button pauses it for good.
- [Tapes and directions](../original/src/docs/examples/marquee/02-tapes.tsx): Any tape from the desk: masking, striped, gingham. direction=\"end\" runs it the other way, speed sets px per second. (washi-dots is for short, large words: its white dots are as big as small letters.)
- [Announcement bar](../original/src/docs/examples/marquee/03-announcement-bar.tsx): A real use: the strip above a site header, with links in it. Only the first copy can be tabbed to, and the ticker holds still while a link has focus.

## Accessibility

- Only the first copy of the text is exposed; every repeat is aria-hidden and inert, so a screen reader reads the ticker once and Tab does not visit links twice.
- It pauses on hover and while focus is inside it (WCAG 2.2.2), and the pause button has aria-pressed. The button is on by default; do not remove it for a ticker that moves for more than five seconds.
- Reduced motion (the OS setting or data-motion="reduced"): the animation is off, the repeats are hidden and the one copy is centered on the tape.
- Put the words that matter in the first copy in the DOM order you want them read; the ticker itself is role="marquee", which assistive technology treats as a non-live region.
- Ink on the default orange washi is 7:1 and on the dotted and gingham tapes above 6:1. The text is 24 px semibold script with a paper halo (a CSS text-shadow), so it holds on patterned tape; keep phrases short, and use `masking` when the words are long.
- A short phrase on a wide screen is repeated as often as it takes to fill the band (at most 48 copies, all but the first hidden and inert).

Related: [tape](tape.md), [typewriter](typewriter.md), [reveal](reveal.md), [boil](boil.md). [All components](INDEX.md)
