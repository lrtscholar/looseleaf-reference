# Alert

A message on a slip of paper, drawn in felt tip. Default and destructive as upstream, plus info, success, warning and a sticky-note variant. Each tone has its own pattern in the margin as well as its own color, and a 16 px icon put first is circled in the tone's marker.

![Alert examples](../screens/components/alert.jpg)

## Must know

- **Set:** `variant`: info, success, warning, note, destructive
- **Watch:** Title is a div
- **Keep:** Each tone has its own pattern in the margin rail as well as its color, and the first icon is circled in the tone's marker. The sticky variant is taped on.

```tsx
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Icon } from "@/components/ui/icon"

export function Example() {
  return (
    <Alert variant="destructive">
      <Icon name="circle-alert" />
      <AlertTitle>Unable to process your payment.</AlertTitle>
      <AlertDescription>Please verify your billing information and try again.</AlertDescription>
    </Alert>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** A message that stays: payment failed, offline, trial ending, saved. Put it at the top of the card it concerns.
- **Not for:** Temporary news (sonner) or field errors (field).
- **Goes with:** card, field, button

## How it behaves

- Each tone has three marks, not only a color: a **thick marker bar** down the left edge, a **wax-seal style round badge** sitting over the bar, and an outline in the matching pencil. Body text in a danger alert is red pencil too.
- An alert does not animate or react to the pointer. In the billing example, fixing the problem swaps the red alert for a shorter green one in place and the card shrinks around it.

![Resolving an alert](../screens/interactions/alert-resolved.jpg)

Source: [`original/src/components/ui/alert.tsx`](../original/src/components/ui/alert.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/alert.json`

## Props

**`Alert`** A `role="alert"` grid: an optional icon in the first column, title and description in the second. The box, margin pattern and icon circle are the host's drawing; there is no border, background or radius of its own.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `"default" \| "destructive" \| "info" \| "success" \| "warning" \| "note"` | `"default"` | destructive = red felt box, red-pencil hatching in the margin, pale red wash. info = blue felt, double blue-pencil rule. success = green felt, strip of green marker. warning = ink box on a highlighter panel. note = a sticky note with a taped corner (a Paper). |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same box. Default: derived from useId(). |

**`AlertTitle`** One line of bold hand text (clamped to one line), in the second grid column.

**`AlertDescription`** Muted text, in the second grid column; paragraphs get relaxed leading.

## Examples to copy

- [Default and destructive](../original/src/docs/examples/alert/01-default.tsx): The two upstream variants. An icon put first is circled in the alert's marker; the destructive alert is told apart by red hatching in its margin, not by red alone.
- [Tones and patterns](../original/src/docs/examples/alert/02-tones.tsx): `info`, `success` and `warning` are additions. Each has its own pattern in the margin: a double blue pencil rule, a strip of green marker, a panel of highlighter. Without an icon there is no circle, and without a title the description is one plain line.
- [Sticky note](../original/src/docs/examples/alert/03-note.tsx): `variant=\"note\"` is a sticky note with a taped corner: a Paper, so the sheet turns a little and the text does not. Use it for asides that should not look like system messages.
- [In a billing card](../original/src/docs/examples/alert/04-billing.tsx): A real use: the alert leads the card's content, carries an action button of its own (a separate host, with its own ring and hover) and goes away once it is dealt with. It is a live region, so screen readers hear it when it appears.
- [Icon, title, description: any combination](../original/src/docs/examples/alert/50-icon-and-title.tsx): The shadcn demo. An alert needs no description (icon and a title on one line) and no title (icon and a sentence), and a success message can say everything in three parts. The icon is circled in the alert's own pen.
- [Session expired](../original/src/docs/examples/alert/51-session-expired.tsx): The smallest destructive alert: an icon, the word Error and one plain sentence. Below it, the same message with the way out built in. Alerts are live regions, so the second one is announced when it appears.

## Accessibility

- `role="alert"`: assertive live region, announced when it appears. For content that is on the page from the start, override with `role="status"` or `role="note"`.
- Tone is told by pattern and icon as well as color: hatching (destructive), a double rule (info), a marker strip (success), a highlighter panel (warning). Destructive text is red on a paper slip with the faintest red wash, 4.6:1 (the description is not dimmed as upstream's is).
- The box, the margin marks and the circle round the icon are aria-hidden and pointer-events: none. The icon is decorative unless you give it a `label`.
- Buttons and links inside an alert are their own hosts with their own focus rings.
- Calm density draws a single pencil loop and one rule in the tone's color; Windows high contrast replaces the drawing with a real border.

Related: [card](card.md), [button](button.md), [sticker](sticker.md), [paper](paper.md). [All components](INDEX.md)
