# Ticket

A ticket with concave corners, a bite out of both edges where the stub tears off, and a row of holes along the tear. The holes are cut out of the paper, so the desk (and the shadow) show through. A body, a stub, spaced capitals in the typewriter font and a serial number in red.

![Ticket examples](../screens/components/ticket.jpg)

## Must know

- **Set:** `stub`, `stock`, `punched`
- **Watch:** At most 32rem wide: `mx-auto`, or `max-w-none`. Title is a div
- **Keep:** Bites and holes are cut out, so the desk shows through. Serial number in red.

```tsx
import { Ticket, TicketBody, TicketDescription, TicketNumber, TicketStub, TicketTitle } from "@/components/ui/ticket"

<Ticket role="group" aria-label="Ticket 0042">
  <TicketBody>
    <TicketTitle>Admit one</TicketTitle>
    <TicketDescription>Le Grand Jardin</TicketDescription>
  </TicketBody>
  <TicketStub><TicketNumber>No. 0042</TicketNumber></TicketStub>
</Ticket>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Events, boarding, plan or membership, admission, a call to action.
- **Not for:** Ordinary cards.
- **Goes with:** stamp, sticker, button

## How it behaves

- Kraft card with notched ends and a dashed tear line before the numbered stub.
- **Scanning replaces the button with "Used" in red and punches a hole through the card.** You can see the desk through it.
- This is the pattern for every "spent" state: change the object, do not only gray it out.

![Punched](../screens/interactions/ticket-punch.jpg)

Source: [`original/src/components/ui/ticket.tsx`](../original/src/components/ui/ticket.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/ticket.json`

## Props

**`Ticket`** A flex row. Its whole silhouette is one drawn sheet, tilted and shadowed as one; the content on it is real DOM. Until it is measured (or given `size`) it wears a plain card.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `stock` | `StockName` | `"kraft"` | What it is printed on: kraft, index-card (cream), sticky-yellow (a cinema ticket), sticky-pink ... |
| `stub` | `"end" \| "start" \| "none"` | `"end"` | Where the tear-off stub is. Mirrors in right-to-left layouts. |
| `stubWidth` | `number` | `88` | Width of the stub in px; the tear line sits that far from the edge. |
| `punched` | `boolean` | `false` | A hole punched through the body, at the end of the reading line beside the tear (the words start at the other side): the ticket has been used. |
| `tilt / seed / size` | `boolean \| number / string \| number / [w, h]` |  | A seeded turn under 1.2 degrees (or degrees, or false); pins the hand; the box in px for server-rendered drawings. |

**`TicketBody`** The part you keep: padded inside the printed frame, in the type font, its content centered vertically.

**`TicketStub`** The part the doorman tears off: an `aside` with `role="note"` (ancillary to the ticket, not a page landmark), `stubWidth` wide, content centered.

**`TicketTitle`** The big line, 24 px spaced capitals (ADMIT ONE).

**`TicketDescription`** The place and time, 14 px spaced capitals.

**`TicketNumber`** The serial number in red, tabular figures.

## Examples to copy

- [Admit one](../original/src/docs/examples/ticket/01-default.tsx): Concave corners, a bite out of both edges where the stub tears off, and a row of holes along the tear. The whole silhouette is drawn, holes and all.
- [Stocks, stubs, used](../original/src/docs/examples/ticket/02-stocks-and-stubs.tsx): Kraft, cream, cinema yellow and tram-ticket pink. The stub can be at the start, wider, or not there; a punched hole says it has been used.
- [Taped to the page](../original/src/docs/examples/ticket/03-clipped.tsx): A ticket is an ordinary positioned box: tape and stamps go on it with plain className. Its shadow follows the notches and the holes.
- [Your tickets](../original/src/docs/examples/ticket/04-event-tickets.tsx): A real list: tickets with an action, a status, and a punched hole once used. The state lives in your app; the ticket only shows it.

## Accessibility

- A ticket is a `div`. Give it `role="group"` and a label when several sit on a page. The stub is an `aside` with `role="note"`, so a page of tickets does not fill up with unnamed complementary landmarks.
- The drawn paper, notches, holes and frames are aria-hidden decoration; the ticket's information is text in the body and stub. Punched is shown by a hole and a data attribute: also say it in text ("Used") if it matters.
- Ink on every ticket stock is at least 9:1; the serial number is a red darkened with ink and reads at least 4.9:1 on kraft, yellow and pink. The tilt is zero in calm density; Windows high contrast replaces the drawing with an outline.

Related: [receipt](receipt.md), [label-tag](label-tag.md), [paper](paper.md), [stamp](stamp.md). [All components](INDEX.md)
