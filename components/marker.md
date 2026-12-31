# Marker

The pencil line between two days of a conversation, the red one where you stopped reading, and the quiet note that someone joined. A separator, a border or a plain line of small print.

![Marker examples](../screens/components/marker.jpg)

## Must know

- **Set:** `variant="separator"`, `tone="new"`
- **Watch:** This is a divider in a chat, not a pen
- **Keep:** The unread line is a red pencil rule with a highlighted label in the middle.

```tsx
import { Icon } from "@/components/ui/icon"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"

export function Example() {
  return (
    <>
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Marker variant="separator" tone="new">
        <MarkerIcon><Icon name="asterisk" /></MarkerIcon>
        <MarkerContent>New messages</MarkerContent>
      </Marker>
    </>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Date breaks in chat, "New messages", someone joined.
- **Not for:** Section headings in documents (separator).
- **Goes with:** message-scroller, bubble

## How it behaves

- Chat dividers. "New messages" is written in **red with a red asterisk and highlighter**. Click it and it turns to plain gray "Read".
- A working step shows the drawing spinner with its text slowly fading in and out. When a step is reverted, the new line is tossed in (440 ms).

![Marking as read](../screens/interactions/marker-read.jpg)

Source: [`original/src/components/ui/marker.tsx`](../original/src/components/ui/marker.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/marker.json`

## Props

**`Marker`** A flex row. `separator` pulls a pencil line on each side of the words; `border` pulls one under them; `default` is small print. The lines are aria-hidden drawings, so they never affect layout or the reading order.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `"default" \| "separator" \| "border"` | `"default"` | Where the line goes. |
| `tone` | `"default" \| "new"` | `"default"` | `new` pulls the lines in red pencil, sets the words bold on a highlighter swipe and reddens a MarkerIcon: the unread marker. |
| `rule` | `"line" \| "wavy"` | `"line"` | How a `border` marker's line is drawn. |
| `asChild` | `boolean` | `false` | Render your own element (a button that jumps to the first unread message, say). |
| `seed` | `string \| number` |  | Pins the hand of the lines. |

**`MarkerIcon`** A 16 px slot for an Icon (aria-hidden). Red inside a `tone="new"` marker.

**`MarkerContent`** The words. In a separator they are set in the script font at 20 px, like a date written in the margin.

## Examples to copy

- [Day separators](../original/src/docs/examples/marker/01-separators.tsx): A ruled pencil line on each side of the day, written in the script font. The lines run level and stop just short of the words.
- [Where you stopped reading](../original/src/docs/examples/marker/02-unread.tsx): tone=\"new\" pulls the lines in red pencil and lays a highlighter swipe under the words, with a red asterisk in the margin. As a button it jumps to the first unread message.
- [Borders and events](../original/src/docs/examples/marker/03-borders-and-events.tsx): A border marker heads a section with one line under it (pencil or a red wavy one). The default variant is small print with an icon: someone joined, a call started.
- [In a conversation](../original/src/docs/examples/marker/50-demo.tsx): shadcn's `marker-demo`: a note with an icon, a running status with a spinner (`role=\"status\"`, pulsing), a labeled separator and another note. The original's `shimmer` utility is not shipped, so the pulse here is Tailwind's `motion-safe:animate-pulse`.
- [Variants](../original/src/docs/examples/marker/51-variants.tsx): shadcn's `marker-variants`: `default` is a line of small print, `separator` writes its words between two pencil lines, `border` draws one line under the row.
- [Status](../original/src/docs/examples/marker/52-status.tsx): shadcn's `marker-status`: `role=\"status\"` makes a marker a live region, so a screen reader hears \"Compacting conversation\" when it appears. A Spinner in MarkerIcon shows that something is running.
- [Shimmer](../original/src/docs/examples/marker/53-shimmer.tsx): shadcn's `marker-shimmer`: a status line that breathes while it is streaming. shadcn ships a `shimmer` utility for this; Looseleaf does not have one yet, so the example uses `motion-safe:animate-pulse`, which stops for readers who ask for less motion.
- [Separator](../original/src/docs/examples/marker/54-separator.tsx): shadcn's `marker-separator`: a labeled divider for a date or a turn of the conversation. The words are ordinary content (no `role=\"separator\"`), so they are read out.
- [Border](../original/src/docs/examples/marker/55-border.tsx): shadcn's `marker-border`: a row with an icon that keeps the default alignment and closes with a line under it, to set it off from the row below.
- [With icon](../original/src/docs/examples/marker/56-icon.tsx): shadcn's `marker-icon`: MarkerIcon in front of the words in a plain marker, in a separator (the icon sits in the middle with the lines on both sides), and stacked above the words with `flex-col`. `book-open-check` is not drawn yet, so the last one uses `book-open`.
- [Links and buttons](../original/src/docs/examples/marker/57-link-button.tsx): shadcn's `marker-link-button`: `asChild` makes the marker a real `<a>` or `<button>`, so it is focusable and announced as one. The button here says so with a toast. `rotate-ccw` is not drawn yet; the revert button wears `undo-2`.

## Accessibility

- Markers are plain divs (as upstream). Inside a `role="log"` transcript a separator is announced as its words: 'Today', 'New messages'.
- Nothing is conveyed by the drawing alone: the unread state is the words, and color is backed by the asterisk and the highlighter swipe.
- Use `asChild` with a `button` to make 'New messages' a control; the drawn focus ring is the button's own.
- Difference from upstream: `markerVariants` gives the layout only. The lines of `separator` and `border` are drawn parts of `Marker` (a pseudo-element cannot hold a drawing), so applying the variants to your own element draws no line.
- Ink lines are 3:1 or more against paper; the words are muted text at 8.9:1 (ink on the highlighter swipe 12:1).

Related: [message](message.md), [bubble](bubble.md), [message-scroller](message-scroller.md), [separator](separator.md). [All components](INDEX.md)
