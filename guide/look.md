# The look: identity, laws, color, type

## The idea in one breath

A real notebook on a tidy desk. Cream paper under a lamp at the upper left, a dark felt-tip for the words, a blue one for you, a pencil for the small print, a red pencil for corrections, one terracotta marker for the thing to do, one yellow highlighter for the thing to look at. The charm is in the material; the interface underneath is ordinary, fast and accessible.

## Ten laws of the hand

| Law | In practice | Breaks when you |
|---|---|---|
| 1. Lines are ribbons with pressure | Use the drawn components | set `border: 1px solid` |
| 2. Straight lines are ruled | Boxes close, rules stay level | wobble everything like a cartoon |
| 3. No two things are alike | Leave `seed` alone, or give each item its own | copy one card's seed to all |
| 4. Fill and line are separate layers | Let color sit a hair off its outline | use background-color on a control |
| 5. Paper has tooth | Use a stock | use a flat cream `div` |
| 6. Shadows are umber and short | `shadow-*` tokens, rgb(58 44 30) | use a long gray blur |
| 7. Tilt paper, never text | Tilt lives on the sheet layer | `rotate` a whole card |
| 8. Handwriting on real baselines | Real text, `ll-ink-room` where script clips | set text as images |
| 9. Color is ink | Multiplied over paper, so grain shows | paint opaque neon |
| 10. Calm where it matters | Data level and quiet | decorate a table |

Eight working principles sit behind them: practical first; charm is a dial; things are redrawn, never scaled; states are drawn, not only colored; meaning never on color alone; the same seed gives the same hand; drawing has a cost budget; themes are tokens.

## Color

**Pens (carry meaning)**

| Token | Hex | Means | Class |
|---|---|---|---|
| ink | `#2a2420` | words and outlines | `text-ink` |
| ink-soft / ink-muted | `#4a423b` / `#4a433c` | quieter words, icons | `text-ink-soft`, `text-muted-foreground` |
| ink-you | `#2c4f9e` | you: links, typed text, focus, today | `text-ink-you` |
| pencil-text | `#5a554e` | meta, placeholder | `text-pencil-text` |
| pencil / pencil-mark | `#6b6660` / `#8e887f` | rules and boxes, not text | `border-pencil-mark` |
| red | `#c2412d` | error, danger | `text-red` |
| green | `#3b7a4b` | done, correct, up | `text-green` |
| marker | `#df6b3c` | the main action, on | `bg-marker` |
| orange-text | `#a4502a` | terracotta when it must be small text | `text-orange-text` |
| hi | `#f8dc4c` | selected, current, emphasis | `bg-hi` |

**Paper:** desk `#a8c8bb`, desk-deep `#93b4a7`, paper `#f8f5ee`, paper-shade `#ece6da`, slip `#fbf8f1`, card `#fbf6e9`, graph `#f4f7ef`, kraft `#dcc8a3`, check `#dfe9d8`, pad `#f8f2de`, photo `#fffdf6`. Stickies: yellow `#f7e38a`, green `#cfe6a8`, orange `#f7c08e`, pink `#f6b8b0`, blue `#bcd8f0`.

**Stationery accents (decoration, categories, charts):** tomato `#e8483a`, tangerine `#f59a2f`, lemon `#fbd63a`, grass `#5db85c`, teal `#2fb1a3`, sky `#4aa8e8`, grape `#8f6fd6`, bubblegum `#f38bb8`.

Rules that prevent most mistakes:

- Text placed straight on the desk uses ink, ink-soft or ink-muted only. Red, green and blue text needs paper behind it.
- Ink on tomato or grape is 3.95:1, so large text only.
- In a chart, give each series a pattern as well as a color. The component does this.
- `--chart-1` to `--chart-5` start with the marker. One series is terracotta, green or blue, whichever is not used for something else on the screen.
- To give an app its own accent, change `--ll-marker` (and check ink on it is at least 4.5:1). Keep the other pens, since people learn them. A fuller second theme is worked through in [the theming page](site-text/theming.txt).

All values: [tokens/tokens.css](../tokens/tokens.css), [tokens/tokens.json](../tokens/tokens.json).

## Type

| Role | Class | Use |
|---|---|---|
| Kevin Sans Script | `font-script` | titles, big figures, notes, sticky text |
| Kevin Sans Hand | `font-hand` | everything you read or press |
| Kevin Sans Type | `font-type` | stamps, kickers, serials, receipts |
| IBM Plex Mono | `font-mono` | code and nothing else |

| Step | Size / line | Notes |
|---|---|---|
| H1 | script 48 / 1.02 bold | hand rule under it |
| H2 | script 36 / 1.08 bold | hand rule |
| H3 | script 30 / 1.25 bold | card groups |
| H4 | hand 20 / 1.375 bold | |
| Lead | hand 20 / 1.55 | one per page |
| Body | hand 17 / 1.7 | on printed lines use `OnLines` |
| Small, meta | hand 14 | the floor for labels |
| Chart axes | hand 12 | the only exception |

- Script looks smaller than hand, so set it about 1.2 times larger for equal weight on the page.
- On phones: page title 26 to 30, card title 22 to 24, body 17, meta 14.
- Figures that line up use `ll-num`. Titles use `text-balance`.
- Two weights only: 400 and 700. No italics in the hand; use an underline or highlight.
- Sentence case everywhere. Capitals only in stamps and tickets.
- Line length 55 to 70 characters.

## Voice

Short, warm and exact. "Three letters are waiting." "Nothing sent yet." "Not saved. Try again." Say what happened, then what to do. No exclamation marks in errors, no jokes about money or lost work.
