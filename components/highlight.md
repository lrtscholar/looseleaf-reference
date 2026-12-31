# Highlight

A highlighter swipe behind real words. The phrase stays text you can select and copy; the swipe follows it line by line when it wraps, in yellow or any stationery color, and can draw itself on as it scrolls into view.

![Highlight examples](../screens/components/highlight.jpg)

## Must know

- **Set:** `tone` (yellow, pink, green, blue...), `cover`, `animate`
- **Watch:** Uses its own tone names, not the pen names. Nothing draws itself without `animate`
- **Keep:** The swipe follows the words when they wrap and can draw on at scroll. The chisel ends stay visible.

```tsx
import { Highlight } from "@/components/ui/highlight"

export function Example() {
  return (
    <p>
      The good bits get <Highlight>a swipe of yellow</Highlight> so I can find them again.
    </p>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Search matches, key phrases, the current week, one word in a title.
- **Not for:** Whole paragraphs; more than one tone without a legend.
- **Goes with:** typography, annotate, table

## How it behaves

- Pass `animate` (off by default). The marker is then **wiped on from left to right** the first time it scrolls into view. On text that wraps, each line is its own swipe, 600 ms long, starting 380 ms after the one before.
- The swipe starts before the first letter, ends after the last, and does not cover the full height of the letters.

Source: [`original/src/components/ui/highlight.tsx`](../original/src/components/ui/highlight.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/highlight.json`

## Props

**`Highlight`** A <mark> (or your own element with asChild) that hosts the drawing. One aria-hidden swipe per line of the phrase, measured from the browser's own line boxes, so it starts and ends where the words do.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tone` | `"yellow" \| "pink" \| "green" \| "blue" \| "orange" \| "lilac" \| "teal"` | `"yellow"` | The marker. Yellow is the highlighter; the rest are the stationery accents as translucent markers. |
| `weight` | `"light" \| "regular" \| "heavy"` | `"regular"` | How fat the marker is held. |
| `cover` | `"full" \| "under"` | `"full"` | full covers the letters; under runs along the lower half of the line so the words stay clear above it. |
| `animate` | `boolean` | `false` | Hold the swipe back and draw it on, left to right, the first time the phrase scrolls into view. Reduced motion just shows it. |
| `show` | `boolean` | `true` | Show or hide the swipe. With animate, turning it on plays the draw-on. |
| `delay` | `number` |  | Milliseconds to wait before the first line draws on; each further line follows a beat later. |
| `seed` | `string \| number` |  | Pins the hand. Default: derived from useId(), so server and client draw the same swipe. |
| `asChild` | `boolean` | `false` | Render the swipe on your own child element (a link, a strong). |

## Examples to copy

- [Default](../original/src/docs/examples/highlight/01-default.tsx): A swipe behind a phrase. Select the text, copy it: it is still just words.
- [Tones and weights](../original/src/docs/examples/highlight/02-tones.tsx): Yellow is the highlighter. Pink, green, blue, orange, lilac and teal are the stationery accents held as translucent markers.
- [Wraps, and draws on](../original/src/docs/examples/highlight/03-wrapping.tsx): A phrase that runs onto three lines gets three swipes, one per line, that start and stop where the words do. Press replay to watch it being drawn.
- [Reading notes](../original/src/docs/examples/highlight/04-reading-notes.tsx): Highlights inside a card: the swipe sits on the paper, behind the words, and the card's tilt never touches the text.

## Accessibility

- The words are ordinary text: selectable, copyable, found by search, read in order. The swipe is aria-hidden and pointer-events-none, so it never takes a click or a selection.
- It is a <mark>, so assistive technology that announces highlighted text still does. Text on the swipe stays ink on a translucent tint (about 12:1 on the yellow).
- Before the first measure, without JavaScript and in Windows high contrast you get the browser's own <mark> background (system Mark colors in high contrast). With animate the swipe is only drawn once scripts run.
- Reduced motion (or data-motion="reduced") zeroes the draw-on: the swipe simply appears.

Related: [underline](underline.md), [circled](circled.md), [annotate](annotate.md), [strike](strike.md). [All components](INDEX.md)
