# Bubble

A chat bubble drawn like a person draws one: a single felt-tip stroke round a pillowy box, a solid fill (blue for what you send, gray or highlighter for the rest) and a tail on the sender's side. Also a folded note or a sticky note.

![Bubble examples](../screens/components/bubble.jpg)

## Must know

- **Set:** `variant="default"` is you (blue), `secondary` is them; `align="end"` for you; `tail`
- **Watch:** Keep blue for the person using the app
- **Keep:** One pillowy felt stroke with a tail at the sender's side: blue for you, cream for them. Also comes as a folded note or a sticky with a curled corner. Reactions sit on the bubble's edge.

```tsx
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble"

export function Example() {
  return (
    <BubbleGroup>
      <Bubble variant="muted">
        <BubbleContent>Can you add tags to my notes?</BubbleContent>
      </Bubble>
      <Bubble variant="default" align="end">
        <BubbleContent>Yes, small ones.</BubbleContent>
        <BubbleReactions>+1</BubbleReactions>
      </Bubble>
    </BubbleGroup>
  )
}

<Bubble shape="note"><BubbleContent paper={{ tilt: -1.5 }}>meet me at four</BubbleContent></Bubble>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Chat, comments, support, AI replies, testimonials as speech.
- **Not for:** Long documents; use page or card.
- **Goes with:** message, message-scroller, typing-indicator, avatar

## How it behaves

- No two bubbles share a shape: corners, tail and even line weight vary by seed, and the outline overshoots where the pen closed the loop.
- Sent messages are filled blue felt with white text and a flicked tail. Received ones are beige paper.
- **Suggestion bubbles are buttons**: hover adds the drop line along the bottom and right, press removes it. The fill does not turn yellow, unlike a button.

![Suggestion](../screens/interactions/bubble-suggestion.jpg)

Drawn states: rest, hover, focus. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/bubble.tsx`](../original/src/components/ui/bubble.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/bubble.json`

## Props

**`BubbleGroup`** A column of bubbles (gap 2). Only the last bubble of a group keeps its tail.

**`Bubble`** The row of one message body: aligns itself, carries the variant and the shape, and shares them with its content.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `"default" \| "secondary" \| "muted" \| "tinted" \| "outline" \| "ghost" \| "destructive"` | `"default"` | The ink: marker, highlighter, paper shade, a marker wash, paper and a line, nothing at all (prose), or red pencil hatching. |
| `align` | `"start" \| "end"` | `"start" (or the enclosing Message)` | Which end of the row it sits on; the tail follows, and flips in right-to-left. |
| `shape` | `"cloud" \| "note" \| "sticky"` | `"cloud"` | A hand-drawn speech bubble, a folded slip of paper, or a sticky note (note and sticky are a Paper). |
| `pen` | `"ink" \| "you"` | `"ink"` | `you` writes the outline in blue felt and the words in the script font: the person typing. |
| `tail` | `boolean` | `true` | Draw the tail flick. Inside a BubbleGroup the earlier bubbles hide it by themselves. |

**`BubbleContent`** The body, and the element that is drawn. Text is real DOM text; the outline and fill are an aria-hidden svg behind it. `asChild` turns a bubble into a button or link (hover drop-lines, a drawn focus ring).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `asChild` | `boolean` | `false` | Render the child element (a button or an anchor) as the bubble. |
| `paper` | `Partial<PaperProps>` |  | For `note` and `sticky`: tape, fastener, curl, tilt or edge of the sheet. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same bubble. |

**`BubbleReactions`** A sticker chip that sits on the edge of a bubble: white vinyl, a cut line, a warm shadow. Put emoji, counts or small buttons inside.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `side` | `"top" \| "bottom"` | `"bottom"` | Which edge of the bubble it overlaps. |
| `align` | `"start" \| "end"` | `"end"` | Which corner. |

## Examples to copy

- [Variants](../original/src/docs/examples/bubble/01-variants.tsx): Marker, highlighter, paper shade, a marker wash, paper and a line, red pencil hatching, and nothing at all. The tail sits on the sender's side.
- [A conversation](../original/src/docs/examples/bubble/02-conversation.tsx): Bubbles inside Messages: the tail follows the sender, the earlier bubbles of a run lose theirs, a reaction chip sits on the edge, and the header and footer are hand notes.
- [Notes, stickies and your own hand](../original/src/docs/examples/bubble/03-shapes.tsx): A bubble does not have to be a cloud. A note is a slip of paper folded twice, a sticky is a sticky note, and `pen=\"you\"` writes in blue felt and the script font.
- [Bubbles as buttons](../original/src/docs/examples/bubble/04-suggestions.tsx): asChild turns a bubble into a real button: it wobbles on hover (drop-lines), draws a blue ring on keyboard focus, and can be pressed. Good for suggested replies.

## Accessibility

- A bubble is a plain div (as upstream); the drawing is an aria-hidden svg with pointer-events none, so it never affects selection, find-in-page or screen readers.
- Ink on the marker fill is 4.6:1 (the drawn fill is darker), on the highlighter and paper variants 8:1 or more. Muted text on paper is 8.9:1.
- An interactive bubble is a real `button` or `a` through asChild; it gets the drawn focus ring on :focus-visible and the hover drop-lines, and keeps native keyboard behavior.
- The tail follows the reading direction (it is on the right in right-to-left) and is a separate part, so it can be hidden without redrawing.
- Density `calm` draws hairline pencil outlines with a flat wash (the tail included); forced colors replace the drawing with a real outline.
- Difference from upstream: the body is drawn, so `bg-*`, `border-*` and `rounded-*` classes on `BubbleContent` (or `*:data-[slot=bubble-content]:bg-*` on `Bubble`) paint a plain CSS box behind the ink instead of restyling it. Choose the look with `variant`, `pen` and `shape`.

Related: [message](message.md), [message-scroller](message-scroller.md), [marker](marker.md), [attachment](attachment.md), [prompt-input](prompt-input.md), [typing-indicator](typing-indicator.md). [All components](INDEX.md)
