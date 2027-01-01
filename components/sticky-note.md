# Sticky note

A square of colored paper with a gum band, turned a little more than a page. Five pads, any size, written in marker. It can curl a corner, hang from a pin or a strip of tape, and grow a tick box that is ticked with a felt pen.

![Sticky note examples](../screens/components/sticky-note.jpg)

## Must know

- **Set:** `color`, `done`, `onDoneChange`, `curl`, `fastener="pin"`
- **Watch:** Not `tone`. `done` strikes at once in black; to see it written, put `<Strike tone="red" animate show={done}>` around the words. Title is a div. Fills its column: give it a width. At least 160 px high: `min-h-0` for one line
- **Keep:** Color carries meaning by its first word. Done gets a green felt tick and a strike. Curl one corner; pin what is in progress.

```tsx
import { StickyNote, StickyNoteContent, StickyNoteFooter, StickyNoteTitle } from "@/components/ui/sticky-note"

<StickyNote color="pink" curl fastener="pin" done={done} onDoneChange={setDone}>
  <StickyNoteTitle>urgent</StickyNoteTitle>
  <StickyNoteContent>call mum before six</StickyNoteContent>
  <StickyNoteFooter>from Ada</StickyNoteFooter>
</StickyNote>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Tasks, tips, warnings, live notes, kanban.
- **Not for:** Long text, forms, every card.
- **Goes with:** corkboard, checkbox, tape

## How it behaves

- **Color carries meaning**: yellow to do, green done, orange careful, pink urgent, blue tip. Do not pick them at random.
- How it is held changes the shape: pinned notes curl at the bottom, taped ones lie flat under see-through tape.
- **Ticking the box** draws the tick, then strikes through **every written line separately**, by hand, not as one flat CSS line.

![Notes](../screens/interactions/sticky-note-done.jpg)

Drawn states: rest, checked. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/sticky-note.tsx`](../original/src/components/ui/sticky-note.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/sticky-note.json`

## Props

**`StickyNote`** A Paper on a sticky stock: 11 rem wide and at least 10 rem tall by default, padded under the gum band, set in the script font. Its sheet is CSS, so it resizes freely and a wall of them draws no SVG.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `color` | `"yellow" \| "green" \| "orange" \| "pink" \| "blue"` | `"yellow"` | Which pad it came off. |
| `done` | `boolean` |  | Passing it adds a pencil tick box in the top corner (mirrored in RTL). `true` writes the tick with a felt pen and strikes the content; a note that loads done does not replay the tick. Leave it out for a plain note. |
| `onDoneChange` | `(done: boolean) => void` |  | Makes the tick box a real control: a `role="checkbox"` button (32 px, over the drawn box) that asks for the opposite of `done` on click or Space. `done` stays yours (controlled). Without it the box only shows the state. |
| `doneLabel` | `string` | `"Done"` | What a screen reader says for a done note (visually hidden text before the content), and the name of the tick box when it is a control: make it say which note (`Design: done`) when a board has several. |
| `curl` | `boolean` | `false` | Lift the bottom-right corner (draws the sheet as SVG: use it for a few, not a hundred). |
| `fastener / tape / tapeKind` | `Paper props` |  | Hang it from a push-pin, a paper clip or a strip of tape. |
| `tilt / seed / shadow / edge` | `Paper props` |  | Stickies turn up to 1.6 degrees; seed pins the hand. A torn or deckled edge works too. |

**`StickyNoteTitle`** The first word says what the note is: 27 px bold script, leading none.

**`StickyNoteContent`** The body; it grows to push the footer down.

**`StickyNoteFooter`** Who wrote it, when: 14 px hand font in ink-soft, at the foot.

## Examples to copy

- [Five pads](../original/src/docs/examples/sticky-note/01-pads.tsx): Yellow, green, orange, pink and blue, each turned by its own seeded angle. The first word says what the note is.
- [Curled, pinned, taped](../original/src/docs/examples/sticky-note/02-held-up.tsx): `curl` lifts the bottom-right corner; `fastener` and `tape` hold a note up. Any size works: the text wraps and the sheet follows.
- [Done](../original/src/docs/examples/sticky-note/03-done.tsx): Pass `done` and the note gets a pencil tick box. Add `onDoneChange` and the box can be pressed: the tick is written with a felt pen and the text struck through. A note that loads done just shows it.
- [A team board](../original/src/docs/examples/sticky-note/04-board.tsx): A real board: notes you tick off as the week goes, laid on a card. Each note is a labeled group with its own checkbox; the tick is written when you press it.

## Accessibility

- A note is a plain `div`. Give it `role="note"` or `as`-like semantics through props when it means more (for instance `role="group"` with an `aria-label` in a board of notes).
- The gum band, curl, pin and tape are aria-hidden decoration. The tick box is drawing only unless you pass `onDoneChange`, and then it is a real checkbox (named by `doneLabel`, Space toggles, `aria-checked` follows `done`). A done note without it says "Done." to screen readers through hidden text; either way it is struck through, so meaning never rests on color or the drawing alone.
- Ink on every pad is at least 9:1; struck-through text switches to ink-soft (5.8:1 or better). Tilt is zero in calm density.
- Sticky text is real DOM and wraps at any size (`break-words`), so a note resized by its container never clips.

Related: [paper](paper.md), [tape](tape.md), [card](card.md), [index-card](index-card.md). [All components](INDEX.md)
