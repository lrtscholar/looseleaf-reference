# Plain HTML, and any framework that is not React

Copy the whole [kit/](../kit) folder beside your page. It needs no build step and nothing outside itself.

```html
<link rel="stylesheet" href="kit/looseleaf-lite.css">
<body class="ll"> <main> <section class="paper drop"> … </section> </main> </body>
```

[kit/demo.html](../kit/demo.html) uses every class below. Copy from it. Rule 2 of AGENTS.md ("use the real components") means this file and the drawings in the kit. All the other rules hold as they are: one desk, papers by meaning, one terracotta button, three functional flourishes, everything moves.

![The demo page](../screens/kit/demo.jpg)

| You want | Write |
|---|---|
| The desk | `class="ll"` on `body` |
| A sheet | `class="paper"`, plus one of `card`, `graph`, `ruled`, `index`, `kraft`, `sticky`, `receipt`, `ticket`, `bar`. Its tilt is automatic; `level` keeps it straight (tables), `style="--tilt:.4deg"` sets it |
| Tape, pin | `<img class="tape" src="kit/frames/tape-masking.svg" alt="">`, `class="tape right"`, `<img class="pin" src="kit/frames/pin.svg" alt="">` |
| A category flag | `<span class="flag" style="--flag:var(--ll-sky)"></span>` |
| Buttons | `btn`, and `main` (the one terracotta), `second`, `danger`. Works on links too |
| A field | `<div class="field"><label for="x">Name</label><span class="box"><input id="x"></span></div>`. Wrong: add `bad` to `.field` and a `<span class="error">`. The `!` comes with the frame |
| A checkbox, a radio | `<label class="check"><input type="checkbox"><i></i><span>Words</span></label>`; `check todo` strikes the words when ticked |
| A table | `class="table"`; `class="num"` for figures, `class="now"` on the row you mean |
| Marks | `<mark>`, `circled`, `strike`, `today`, `hatched`, `stamp` (color: `--stamp`), and `pen` with its small svg for a line that draws itself |
| Tabs | `tab-row` with `aria-current` or `aria-selected` |
| Big hero words | `class="riso"`, color with `--riso` |
| Icons, doodles, stickers | `<img src="kit/art/icons/calendar.svg" width="24" alt="">`. Names: [NAMES.md](../kit/art/NAMES.md) |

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
| `<svg class="busy">` | waiting, inside the button (`aria-disabled="true"` at the same time) |
| `loading` | hatching where something will be |

Hover, press and focus are built in. Reduced motion is handled: every time is multiplied by `--ll-motion`. In your own keyframes use the tokens too, `calc(var(--ll-dur-drop) * 1)`, never `340ms`.

To play something when it scrolls into view, hold it back and let go. Without scripts it is simply there:

```html
<script>
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add(e.target.dataset.in); seen.unobserve(e.target) } }), { threshold: .3 })
document.querySelectorAll("[data-in]").forEach((el) => seen.observe(el)) // <section class="paper" data-in="drop">
</script>
```

## Your own styles on top

Every selector in the file is wrapped in `:where()`, so one class of your own always wins. Colors, shadows and times are in [kit/tokens.css](../kit/tokens.css). Missing something? Copy the shape of the nearest class, keep the token colors, and give it its rest, hover, press, focus and unavailable look.

For Vue, Svelte or a server template: the same classes. Inside a web view of a phone app, too.
