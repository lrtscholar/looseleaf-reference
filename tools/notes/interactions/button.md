# button

| State | What you see |
|---|---|
| Rest | Hand-drawn ink outline, fill printed slightly off register |
| Hover (120 ms) | A second line appears at the bottom and right, like a shadow drawn with the same pen; the outline turns under 1deg; the fill shifts |
| Press (90 ms) | The button moves toward that line, the line disappears, the fill darkens |
| Outline variant | Hover washes yellow, press blushes terracotta |
| Ghost variant | A yellow marker swipe is wiped in from left to right behind the label (300 ms) |
| Disabled | Dashed pencil outline, gray label. Never just faded |
| Focus | Blue pen loop, drawn on |

- Only one filled terracotta button belongs in a view. The rest are outline or ghost.
- The shadow is **a line, never a blur**. Paper has soft shadows; ink does not.

![Keyboard focus](button-focus.jpg)

![States](button-states.jpg)
