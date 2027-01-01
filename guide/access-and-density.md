# Access, density, direction

## Density

| | comfortable | compact | calm |
|---|---|---|---|
| Button height | 36 | 32 | 28 |
| Ink | felt-tip | felt-tip | hairline pencil |
| Tilt, tape, jitter, boil | yes | yes | none |
| Use for | consumer, daily tools | dense tools | tables, admin, money, health, long forms |

Set it on the app (`<InkProvider density="calm">`) or on one region (`data-density="calm"`). A calm table inside a comfortable page is normal. Classes have variants: `compact:` and `calm:`. Calm still has paper, color and functional flourishes. On touch screens keep targets at 44 px in any density.

## Access

Built in, so do not undo it:

- Radix keyboard behavior, roles and names. Drawings are `aria-hidden`.
- Every text pair passes 4.5:1 on its paper. Red text is for paper, not for the darker `paper-shade`.
- Focus is a drawn blue loop. Never remove outlines without it.
- Reduced motion sets every duration to 0, and Windows high contrast swaps ink for real borders.

Yours to do:

- Say in words what a mark says: `Done:`, `3 planned`, `Category: Home`. `Tally` and `Rating` do it by themselves; a circle around a number does not.
- Name icon buttons. A tooltip is not a name on touch.
- Doodles, stickers and Stubby have no alt text unless they are the only content.
- Headings in order, one `h1`.
- Every drag has a button or key.
- Do not use script or hand under 14 px. Offer a plain face for long reading: which one, where and how is in [reading-and-review](reading-and-review.md).
- Announce results: `role="status"` for saved, `role="alert"` for failure.

## Right to left

Wrap in `<DirectionProvider dir="rtl">`. Use `ps-`, `pe-`, `start-`, `end-` classes, never `pl-` or `left-`. Flags, tails, brackets and pen strokes turn round by themselves.

## Dark mode

The original has no dark theme, and says so. The paper is a light material. If an app must have one, dim the desk (`--ll-desk`) and keep the paper, as a lamp in a dark room does. Do not invert the paper.
