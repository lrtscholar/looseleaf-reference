# Tear-off

A coupon, ticket or raffle strip with a stub you tear off along a perforated line. Pull the stub and it swings off its far corner, tap it or press Enter and it comes away; the ticket keeps a torn edge. Calls onTear once.

![Tear-off examples](../screens/components/tear-off.jpg)

## Must know

- **Set:** `onTear`, `orientation`, `tornMessage`
- **Keep:** The stub swings on its far corner as you pull and leaves a torn edge behind.

```tsx
import { TearOff, TearOffBody, TearOffStub } from "@/components/ui/tear-off"

export function Example() {
  return (
    <TearOff onTear={() => redeem()}>
      <TearOffBody>Studio night. Friday, doors at 7.</TearOffBody>
      <TearOffStub>10% off your next visit</TearOffStub>
    </TearOff>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Coupons, redeem, one-time codes, raffle entry.
- **Not for:** Reversible actions.
- **Goes with:** ticket, confetti

## How it behaves

- **Rest**: a perforated line with a tiny pair of scissors and an arrow beside it.
- **Pull**: the stub tilts away from the ticket while the perforation still holds.
- **Past the limit**: the stub comes free and falls away; let go earlier and it swings back.
- **Afterwards**: the body moves back to the center and keeps a **ragged torn edge and a curled corner**. The torn state is permanent evidence, not just a missing part.

![Tearing](../screens/interactions/tear-off-pull.jpg)

Timings used: drop 340 ms.

Source: [`original/src/components/ui/tear-off.tsx`](../original/src/components/ui/tear-off.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/tear-off.json`

## Props

**`TearOff`** The ticket: an inline flex box holding the body and the stub. Keeps the state (attached or torn), announces the tear politely, and lays the stub beside the ticket or below it.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `onTear` | `() => void` |  | Called once when a person tears the stub off (drag, tap or keyboard). |
| `torn / defaultTorn / onTornChange` | `boolean` |  | Controlled or uncontrolled. Setting a controlled `torn` back to false puts a fresh stub on, dropping onto the ticket. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The stub is at the end of the line (start side in right-to-left) or below the ticket. |
| `disabled` | `boolean` | `false` | The stub cannot be pulled or torn. |
| `tornMessage` | `string` | `"Torn off."` | What the status line says when the stub comes off. |

**`TearOffBody`** The ticket you keep: a Paper whose edge along the seam is perforated, and torn afterwards. Takes every Paper prop except edge.

**`TearOffStub`** The stub: a Paper (index card by default) that is a button. The perforation bites are the paper's own perf edge; on top of it are printed dashes, a pair of scissors at the start of the line, and a curled pencil arrow that says which way to pull.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` | `string` |  | Accessible name. Default: the stub's own text. |
| `stock` | `StockName` | `"index-card"` | What it is made of. |

## Examples to copy

- [Default](../original/src/docs/examples/tear-off/01-default.tsx): Pull the stub away, tap it, or focus it and press Enter. The scissors have already started.
- [Stub below](../original/src/docs/examples/tear-off/02-vertical.tsx): orientation=\"vertical\" hangs the stub under the ticket, like the free coffee on a punch card. Kraft stock, and it is pulled down.
- [Coupon book](../original/src/docs/examples/tear-off/03-coupon-book.tsx): A real use: onTear redeems the coupon, and a controlled torn state lets the book be reset. The confetti stays inside the ticket.

## Accessibility

- The stub is role="button" named by its text (or `label`) and described by "Press Enter or Space to tear it off along the dotted line, or pull it away with a pointer". Enter and Space tear it; pointer dragging is an extra, never the only way.
- When it comes off the status line says "Torn off." politely, once; the stub then leaves the tab order and the accessibility tree.
- Pointer: pull at least half way (or all the way) to tear; a shorter pull springs back; a tap tears; a canceled pointer springs back.
- Focus: when the stub is torn off with the keyboard, focus moves to the ticket itself (it becomes programmatically focusable, with no ring), so Tab carries on from the ticket instead of restarting at the top of the page. Keys typed in something inside the stub never tear it.
- Reduced motion: the stub does not swing or fall, it is simply gone. Right-to-left layouts put the stub on the left and pull it that way.
- The perforation and the scissors are decoration (aria-hidden). Calm density leaves the scissors out and keeps the dashes.

Related: [paper](paper.md), [confetti](confetti.md), [flip-card](flip-card.md), [peel-corner](peel-corner.md). [All components](INDEX.md)
