# Interaction and motion

Found by operating the running site at a tenth of its speed, then checked against the source. Component pages carry their own notes under "How it behaves".

Every control draws from the same small vocabulary, so an app only feels like Looseleaf if all of it is there.

| Trigger | What visibly changes, in order | Timing |
|---|---|---|
| **Hover** a filled or outlined control | 1. The outline turns -0.9deg. 2. The fill slides 0.35 of its misregistration, so it sits differently inside the outline. 3. A second **drop line** is drawn along the bottom and right edges, about 4 px out. | rotate and fill 120 ms settle, drop line fades in 150 ms |
| **Hover** an outline (white) control | As above, and the paper fill washes to **pale highlighter yellow** | same |
| **Hover** a ghost control | No drop line. A **highlighter swipe** wipes in left to right behind the label | 300 ms wipe |
| **Press** | The drop line vanishes, the outline straightens, the fill darkens and the whole control sinks 1 px. A white button blushes **pale terracotta**. | 90 ms |
| **Release** | The hover state comes back with the settle overshoot | 120 ms |
| **Check, select, turn on** | The mark arrives at scale 0.9 and -3deg, then snaps to size and straight. A tick is then *drawn* along its path. | 180 ms pop, tick 300 ms |
| **Uncheck** | It leaves twice as fast as it arrived, with no overshoot | 90 ms |
| **Keyboard focus** | A **blue felt-tip loop**, drawn outside the control. Mouse clicks on a button do not show it. Text fields show it either way. | 150 ms |
| **Disabled** | The solid outline becomes **dashed pencil**, the fill turns pencil gray or beige. No hover, no press. | - |
| **Invalid** | The outline is redrawn in **red pencil** with a red squiggle under the field and red text | 150 ms |

Rules to copy:

- **Hover adds a line, never a blur.** There is no glow, no soft elevation and no color fade alone. Lift is a second pen stroke.
- **Entering is slower than leaving**: in 120 to 180 ms with a slight overshoot, out 90 ms flat.
- **Yellow means "your pointer is here"**, terracotta means "pressed or chosen", blue means "you" (typed text, focus, today), gray pencil means "not available".
- Text never tilts. Only the drawn outline and the paper do.

Easings: settle `cubic-bezier(.2,.9,.25,1.12)`, pop `cubic-bezier(.2,.9,.3,1.15)`, dialog `cubic-bezier(.2,.85,.25,1.08)`. All durations multiply by `--ll-motion`, which is 0 under reduced motion.

![Button states](../screens/interactions/button-states.jpg)

**Gotcha seen in the site's own examples:** submitting an empty required checkbox or radio shows the *browser's* native validation bubble, a white system popup that breaks the look. In apps, use `noValidate` on the form and show the Looseleaf field error instead.

![States](../screens/boards/states.jpg)

## Timings

| Token | ms | For |
|---|---|---|
| `--ll-dur-press` | 90 | press, and every exit |
| `--ll-dur-hover` | 120 | hover |
| `--ll-dur-fade` | 150 | fades, focus loop |
| `--ll-dur-pop` | 180 | marks, menus, popovers |
| `--ll-dur-sheet` | 300 | dialogs, accordions, sheets, ghost swipe |
| `--ll-dur-drop` | 340 | paper landing |
| `--ll-dur-toss` | 440 | toasts |
| `--ll-dur-soak` | 520 | words drying |
| `--ll-dur-boil` | 480 | one cycle of the three-frame shiver |
| `--ll-dur-draw` | 600 | a line writing itself |

Ready classes: `animate-soak`, `animate-drop`, `animate-pop`, `animate-sheet-drop`, `animate-toss`, `animate-peel`, `animate-wipe`, `animate-boil`. They follow `--ll-motion`, so reduced motion needs no extra work.

## Choose motion by material

| Material | Arrives by | Leaves by | Component |
|---|---|---|---|
| Sheet of paper | dropping, slightly crooked, then straight | fade, 95% size | `Dialog`, `Reveal` |
| Bound page | sliding from its edge | sliding back | `Sheet`, `Drawer` |
| Slip or menu | popping from its trigger | quick fade | `Popover`, `Select`, menus |
| Loose note | being tossed on the desk | swept aside | `Sonner` |
| Felt pen | drawing along its path | vanishing | `Checkbox`, `Annotate`, `Circled` |
| Highlighter | a wipe from the left | fade | rows, `Highlight` |
| Wet ink | soaking in, word by word | none | `MessageText` |
| Rubber stamp | a thump: large to exact size | none | `StampButton` |
| Card with a back | lifting and turning in 3-D | the same | `FlipCard` |
| Paper scraps | a burst that falls | falling out | `Confetti` |

## Sequences that feel right

- **Tick a task:** box fills (90), tick draws (300), pencil strikes the words (about 300, after a 260 ms delay), text turns graphite, the count changes. If it was the last one, confetti leaves from that row: `onCheckedChange={(c, row) => c && isLast && confetti({ origin: row })}`.
- **Save a form:** the button shows a scribbling spinner in place, a slip is tossed in from the corner, the page does not jump. On an error, focus goes to the first red field.
- **Delete:** the dialog with hazard tape, then a toast with Undo. Prefer Undo to a question when it can be undone.
- **Open a record on a phone:** the row is highlighted, the new sheet slides in, the back arrow returns to the same scroll position.
- **Send a message:** the plane flies, your blue bubble pops in, the tiny pencil starts writing, words soak in.
- **Arrive on a page:** the title draws its underline, then cards drop in with about 60 ms between them. Once only.

## Touch

Phones have no hover. Everything that hover reveals needs a visible form: a caption for a tooltip, a button for a context menu. Press is the feedback, so keep it (sink and blush). Dragging always has a button that does the same.

## Limits

Only live things may keep moving: a spinner, a writing pencil, a waiting sketch, a marquee with its pause button, or one boiling doodle. Nothing bounces twice. Nothing slides sideways in a list. Text never rotates, scales or wobbles.
