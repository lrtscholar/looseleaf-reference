# Plain HTML, and any framework that is not React

Copy the whole [kit/](../kit) folder beside your page. It needs no build step and nothing outside itself.

```html
<link rel="stylesheet" href="kit/looseleaf-lite.css">
<script src="kit/looseleaf-lite.js" defer></script>   <!-- optional: tallies, undo, confetti, arriving on scroll -->
<body class="ll"> <main> <section class="paper drop"> … </section> </main> </body>
```

**What to read if you have no React:** AGENTS.md, [flourishes](flourishes.md), part 1 of [animation](animation.md), this page, then the page for your kind of thing ([websites](websites.md)), and [draw-icons](draw-icons.md) if you draw. Before the tools: `npm install` once in this repo. Skip components/QUICK.md and everything with props.

**Take the class names from [kit/demo.html](../kit/demo.html), and the shape of a whole page from the [street party](../demos/street-party/index.html)** ([css](../demos/street-party/party.css), [js](../demos/street-party/party.js)): a whole page with programme, list to tick and add to, prices, form with errors and confirmation, phone layout and its own drawings. [kit/demo.html](../kit/demo.html) shows every single class. Rule 2 of AGENTS.md ("use the real components") means this file and the drawings in the kit. All the other rules hold as they are: one desk, papers by meaning, one terracotta button, three functional flourishes, everything moves.

![The street party, wide and on a phone](../screens/demos/street-party.jpg)

| You want | Write |
|---|---|
| The desk | `class="ll"` on `body` |
| A sheet | `class="paper"`, plus one of `card`, `graph`, `ruled`, `index`, `pad`, `kraft`, `sticky`, `receipt`, `ticket`, `bar`. Its tilt is automatic; `level` keeps it straight (tables), `style="--tilt:.4deg"` sets it |
| Words on printed lines | `class="paper ruled"` (`index`, `pad`) and looseleaf-lite.js: every `p`, heading, `li` and `.check` row sits on them by itself. `LL.lines()` for sheets you add later. `margin` beside `ruled` adds the red line on the left. `class="rows on-rules"` for one-line rows (hours, contents) |
| Tape, pin | `<img class="tape" src="kit/frames/tape-masking.svg" alt="">`, `class="tape right"`, `<img class="pin" src="kit/frames/pin.svg" alt="">` |
| A category flag | `<span class="flag" style="--flag:var(--ll-sky)"></span>` |
| Buttons | `btn`, and `main` (the one terracotta), `second`, `danger`. Works on links too |
| A field | `<div class="field"><label for="x">Name</label><span class="box"><input id="x"></span></div>`. Several choices: `<fieldset class="choices">`, and `choices bad` when none is picked. Wrong: add `bad` to `.field` and a `<span class="error">`. The `!` comes with the frame |
| A checkbox, a radio | `<label class="check"><input type="checkbox"><i></i><span>Words</span></label>`; `check todo` strikes the words when ticked |
| Rows: a programme, a price list | `<ul class="rows"><li class="over">`: `over` is hatched, `now` is highlighted, `end` on the thing at the far side |
| A flag with a word | `<span class="flagged" style="--flag:var(--ll-grass)">Games</span>` |
| A count | `LL.tally(element, 7)`. Call it again with 8 and one stroke is added |
| A quantity, an icon button | `stepper` around two `tool` buttons and an `<output>`; `tool` alone is 44 px |
| A button that looks like a link | `class="link"` |
| A torn top edge (footer) | add `torn` to the paper |
| A table | `class="table"`; `class="num"` for figures, `class="now"` on the row you mean |
| Marks | `<mark>`, `circled`, `strike`, `today`, `hatched`, `stamp` (color: `--stamp`), and `pen` with its small svg for a line that draws itself |
| Tabs | `tab-row` with `aria-current` or `aria-selected` |
| Big hero words | `class="riso"`, color with `--riso` |
| Pictures for navigation, exercises, food, things | These start in the Blend look here too, with the switch: [pencil/GUIDE.md](../pencil/GUIDE.md), "No React?". Two files and a folder |
| Felt icons inside buttons, doodles, stickers | `<img src="kit/art/icons/calendar.svg" width="24" alt="">`. Names: [NAMES.md](../kit/art/NAMES.md) |

## Motion

Put the class on the thing that arrives. `style="--wait:.2s"` puts one after another.

| Class | For |
|---|---|
| `drop` | cards and sheets when the page opens |
| `toss` | notes and new rows, a form that turned into its answer |
| `pop` | stamps, stickers |
| `soak` | a figure or sentence that changed |
| `wipe` | headings, charts, a swipe of color |
| `pen` | the marked word in the title |
| `bin` | thrown away: remove it on `animationend` |
| `<svg class="busy">` | waiting, inside the button. `LL.busy(button, "Saving")` does it. It sets `aria-busy`, not `disabled`: dashed and gray means "not available" |
| `loading` | hatching where something will be |

Hover, press and focus are built in. Reduced motion is handled: every time is multiplied by `--ll-motion`. In your own keyframes use the tokens too, `calc(var(--ll-dur-drop) * 1)`, never `340ms`.

To play something when it scrolls into view: `<section class="paper" data-in="drop">`. Without scripts it is simply there.

## What looseleaf-lite.js adds

| Call | Does |
|---|---|
| `LL.tally(el, n)` | writes a count, adds only the new strokes. It also says the number to screen readers; if words beside it already do ("4 of 7 here"), put `aria-hidden="true"` on `el` |
| `LL.toast("Saved")`, `LL.toast("Trifle is off the list", { undo: putBack })` | a slip is tossed in |
| `LL.leave(li, () => li.remove())` | drops off the desk, then calls back. At once with reduced motion |
| `LL.confetti(row)` | a real finish, once |
| `LL.replay(el, "soak")` | plays a class again, for a figure that changed |
| `LL.busy(button, "Saving")`, `LL.busy(button)` | waiting, and back |
| `LL.pen(el)` | a pen line under the words |
| `LL.watch(root)` | `data-in` for what you added later |

**Not in the kit:** dialogs, menus, date pickers, charts, `WriteOn` (wipe the image instead), sticker peeling and page turning. Use the browser's own `<dialog class="paper">`, `<details>` and `<input type="date">` in a `.field`, or use React.

Names: `node <this repo>/tools/names.mjs cake` finds drawings, `names.mjs --check .` finds `<img>` paths that lead nowhere (a wrong one simply shows nothing).

## Your own styles on top

Resting looks are wrapped in `:where()`, so one class of your own wins. States (hover, checked, `bad`, disabled) and drawn frames are not: to change one, write the same selector again in your file. Colors, shadows and times are in [kit/tokens.css](../kit/tokens.css). Missing something? Copy the shape of the nearest class, keep the token colors, and give it its rest, hover, press, focus and unavailable look.

For Vue, Svelte or a server template: the same classes. Inside a web view of a phone app, too.
