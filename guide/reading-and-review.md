# Long reading, margin comments, suggested changes

For notes, papers, documents, feedback on a text, and an assistant that edits. Everything here runs in the [writing demo](../demos/writing/index.tsx) ([picture](../screens/demos/writing.jpg)): copy [Comments.tsx](../demos/writing/Comments.tsx), [Assistant.tsx](../demos/writing/Assistant.tsx) and the reading sheet in [Reader.tsx](../demos/writing/Reader.tsx).

## Comfortable long reading

| | Value |
|---|---|
| Size and line | 18 px, line height 1.75. 17 px on a phone |
| Measure | `max-w-[62ch]`, on a sheet with 48 px or more of margin |
| Paper | one plain `Page`, `tilt={false}` below 1240 px. No rulings under long text, no texture stronger than `paper` |
| Headings | `font-script`, 26 px, one pencil rule at most |
| Marks | one highlighted phrase in a screenful. Links and your own notes in blue |
| Still | nothing moves while someone reads |

**A plain face is allowed here, and only here.** `font-hand` reads well for a page or two. For longer texts give people the choice, a small `ToggleGroup` "Hand / Plain" beside the title, remembered on the device. Plain means a bookish serif for the paragraphs: `"Source Serif 4", Georgia, serif`, letter-spacing 0. Headings, buttons, notes and marks stay in the hand. Set `font-family` on the paragraphs (a class such as `.face-plain p`); changing `--font-hand` does nothing, because Tailwind has written the value into the classes. Print and PDF over four pages: start with plain.

## Comments in the margin

![A comment resolved: ticked, struck, then laid on the pile](../screens/motion/resolve.jpg)

| Moment | How it looks |
|---|---|
| A place with a comment | pencil `Underline` and a small `message-square` icon in the line. It is a button, with the writer's name for screen readers |
| The comment | a `StickyNote` in **that person's** color (the same as their `Avatar`), level with its words. Never yellow for everyone: yellow is "chosen" |
| Chosen | the words are highlighted with `animate`, the note gets a pin and moves to its line. The others make room |
| Your answer | blue, soaks in under the comment. The form is a `Textarea` and two small buttons in the note |
| Resolved | ticked, struck, then filed (`x-file`) onto the pile, and `TallyUp` adds a stroke |
| The pile | one line in the bar above the margin: "Resolved", a tally, opens to read and reopen. It is **sticky**, because a note must be able to fly to something on the screen |
| All resolved | Stubby `celebrate`, once |
| On a phone | no margin: the count is in the `AppBar`, the notes are in a `Drawer`, the chosen one first |

Notes that would overlap: sort by the height of their words, push each below the one before, and let the chosen one have its exact line (`MarginNotes`, 25 lines).

## A change that is suggested, accepted or refused

![Accepted: the old words are struck in the text, the slip goes to the tally, the new words soak in and are underlined in green](../screens/motion/accept.jpg)

1. **One at a time**, on an index card beside the text: the old words struck in red, the new ones below at full size, one line of why, `Accept` (the one terracotta button) and `Refuse`. In the text the same words are highlighted.
2. **Accept:** red pencil goes through the words in the text. When it is through, and not before, the new words soak in, and a green line is drawn under them. The card is filed on the tally. A toast offers Undo.
3. **Refuse:** the card drops off the desk (`x-bin`). The text does not move.
4. **Then wait** about 1.5 s before the next card, so that people can read what changed.
5. Nothing is changed without a yes, and the card says so to screen readers ("Take out: … Write instead: …").

**How long is a strike?** 600 ms for the first line and 380 ms for each further line. Count the lines and wait, or the words vanish half struck:

```ts
const lines = el.querySelector("mark, s")?.getClientRects().length ?? 1
setTimeout(swapTheWords, reducedMotion ? 0 : 650 + 380 * (lines - 1))
```

The same pattern does for proofreading, a contract with changes, code review (use `CodeBlock diff`) and any answer of an assistant that would overwrite something.
