# Combining: what goes with what

## Layers, from the desk up

1. **Desk.** One.
2. **Main sheet** (`Page`) or two to four cards.
3. **Objects on the sheet:** receipt, sticky, ticket, polaroid. One to three per screen, each a different paper.
4. **Controls and text,** level and aligned.
5. **Marks:** circle, highlight, tally, arrow. They point at layer 4.
6. **Stickers, stamps, Stubby.** They cross an edge.

A card may lie on a page. A card inside a card inside a page is one sheet too many; use a separator or an `Item` list.

## Pairs that work

| Together | Why |
|---|---|
| `Checkbox` + `Strike` + `Tally` | tick, strike, count: one gesture, three marks |
| `Calendar` + `IndexCard` | the month and the chosen day's list |
| `BarChart` + annotation + `graph` card | the record explains itself |
| `Stepper` + `Receipt` + `Circled` | change a number, watch the sum |
| `Field` choice cards + `RadioGroup` | the picked card fills with highlighter |
| `Tabs` + `Table` + `Pagination` | tab joins the sheet the table lies on |
| `Folder` + `Item` | places, then things |
| `Bubble` + `TypingIndicator` + `MessageText` | the pencil writes, then the words soak in |
| `Dropzone` + `Attachment` + `Progress` | drop, trace, done |
| `Empty` + `Mascot` + `Button` | feeling, reason, way out |
| `Ticket` + `Stamp` | granted, then used |
| `Polaroid` + `Tape` + `Corkboard` | memories |
| `StickyNote` + `Corkboard` or `graph` column | tasks |
| `Command` + `Kbd` | search with keys shown |
| `Napkin` + `Handwritten` + `Doodle` | an idea, not a decision |
| `Quote` + `Signature` | a person said this |
| `Progress` + `Tally` | how far, and how many |

## Pairs that fight

- Graph paper under a dense table: two grids. Use plain or `calm`.
- Printed lines with words or controls that ignore them. Use [`OnLines`](paper.md#words-on-the-lines), or `<Card stock="index-card">`, which has the color and tooth without the lines.
- `Lettering` next to `Marquee` next to `Boil`: three things asking to be looked at.
- Washi of two patterns on one screen.
- A pinned card with a clip and tape. One fastener each.
- A sticker on a sticky on a polaroid. Two overlaps at most.
- Terracotta button beside a terracotta chart. Give the chart green or blue.

## Which of two

| Need | Use | Not |
|---|---|---|
| Choose 1 of 2 to 5, seen at once | `RadioGroup`, `ToggleGroup` | `Select` |
| Choose 1 of 6 to 15 | `Select` | radio |
| Choose from many | `Combobox`; on phones `NativeSelect` | long select |
| On or off now | `Switch` | checkbox |
| Agree, or many of many | `Checkbox` | switch |
| Exact number | `Stepper`, `Input` | slider |
| About so much | `Slider` | stepper |
| Ask before an irreversible act | `AlertDialog` | dialog |
| Edit in place | `Popover`; on phones `Drawer` | page |
| Side task, keep context | `Sheet` | dialog |
| Tell and move on | `toast` | alert |
| Tell and stay | `Alert` | toast |
| Rows of the same thing | `Item` | card grid |
| Rows to compare | `Table` | items |
| Progress under ten | `Tally`, `Timeline` | bar |
| Waiting, layout known | `Skeleton` | spinner |
| Status that changes | `Badge` | stamp |
| Status that is final | `Stamp` | badge |

## Rhythm

Space in steps of 2, 4, 6, 8, 10, 12, 14, 16, 18, 22, 26, 34 px (`--ll-space-*`). Inside a card 20 to 24; between cards 24 to 32, more when they are taped; phone gutters 12 to 16. Let one sheet be clearly the largest. Offset the others a little: columns of unequal height look laid down by hand, while a strict grid of identical cards looks printed.

## Charm dial

| | Paper | Fasteners | Marks | Mascot | Density |
|---|---|---|---|---|---|
| Money, health, legal, admin | plain, graph | none or one clip | functional only | empty states | calm or compact |
| Daily tools | card, index, one sticky | one or two | functional, one voice | empty, success | comfortable |
| Consumer, learning, family | all | two or three | free | often | comfortable |
| Landing, event, gift | all | three or four | free, lettering | hero | comfortable |
