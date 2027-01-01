# Drawing a new piece in the same hand

First look for it: 123 components, 60 screens, 15 [extras](../extras/README.md). If it is missing, compose it from those. Draw only what composition cannot give you.

## How the ink works

A component is ordinary DOM with one `<svg>` behind it. A **recipe** is a pure function that draws that svg from a size and a seed, in layers. CSS shows and hides layers by state, so nothing is redrawn on hover.

```ts
// ink.ts
import { solidFill } from "@/lib/ink/fills"
import { roundRectPoly } from "@/lib/ink/geom"
import { defineRecipe } from "@/lib/ink/recipes"
import { box, focusRing } from "@/lib/ink/shapes"

export const chipRecipe = defineRecipe<{ tone: "hi" | "marker" }>({
  id: "my-chip", kind: "chip",
  layers: ["rest", "hover", "checked", "focus"], lazy: ["focus"], pad: 10,
  draw(ink, { w, h }, { tone }, ctx) {
    ctx.lazy("focus", (f) => focusRing(f, 0, 0, w, h, { r: 4 }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => box(ink, 0, 0, w, h, { pen: ctx.calm ? "pencil.fine" : "ink", corner: 4 }))
    ink.layer("checked", () => ink.part("fill", () => solidFill(ink, roundRectPoly(1, 1, w - 2, h - 2, 4), tone)))
  },
})
```

```tsx
const { hostRef, hostProps, node } = useInk({ recipe: chipRecipe, params: { tone: "hi" }, kind: "chip" })
return <button ref={hostRef} {...hostProps} aria-pressed={on} className="relative isolate h-9 px-3 font-hand">{node}{children}</button>
```

## Vocabulary

- **Pens:** `ink`, `blue`, `redfelt`, `greenfelt`, `focus` (felt); `pencil`, `red`, `green`, `orange`, `bluepencil`; `terracotta`, `hi`; `m_sky` and `f_sky` for a marker or felt in each accent. Add `.fine` or `.brush` to the first two groups.
- **Lines:** `line`, `box`, `loop`, `underline`, `strike`, `arrow`, `check`, `cross`, `bracket`, `tally`, `spiral`, `star`, `dashedBox`, `focusRing`, from `@/lib/ink/shapes`.
- **Fills:** `solidFill`, `blobFill`, `wash`, `hatch` (angle in degrees), `highlight`, `flatFill`, from `@/lib/ink/fills`.
- **Outlines to fill:** `roundRectPoly`, `ellipsePoly`, `pillPoly`, from `@/lib/ink/geom`.
- **The host is the switch.** Layers change only when the state attribute sits on the svg's **direct parent**, the element that gets `ref={hostRef}` and `{...hostProps}`. One extra `<span>` between the button and its svg, and "checked" never shows.
- **State switches:** `aria-pressed`, `aria-selected`, `data-state="active|on|checked|open"`, `data-selected`, `aria-invalid`, `disabled`, `aria-busy`. To force one for a picture: `data-hover`, `data-pressed`, `data-focus-visible`.

## Signatures you will need

```ts
line(ink, x1, y1, x2, y2, { pen })                 box(ink, x, y, w, h, { pen, corner })
loop(ink, cx, cy, rx, ry, { pen, clean: true })    dashedBox(ink, x, y, w, h, { r, pen, dash, gap })
solidFill(ink, polygon, "tomato", { alpha })       wash(ink, polygon, "marker", { alpha })
hatch(ink, [x, y, w, h], { angle: -59, gap: 4.4, pen: "pencil", alpha: 0.7, over: 0, under: 0 })
check(ink, x, y, size, { pen })                    ink.next("name").range(-1.6, 1.6)   // chance, the same each time
reveal(ink, { id: revealId(ctx.seed, "a"), lines: [{ pts, o: { start: "pool", end: "flick" } }], pen: "blue", box: { w, h }, revealWidth: 9 })
```

`kind` decides how much the hand shakes, not what it looks like. Use the nearest of: `button`, `card`, `chip`, `field`, `checkbox`, `slider`, `mark`, `chart`. Params are compared by value, so pass plain strings, numbers and booleans.

## Whole examples to copy

| You are making | Copy |
|---|---|
| A choice of several (radio) with an unavailable one and its own movement when chosen | [glaze-tiles.tsx](../demos/pottery/glaze-tiles.tsx): test tiles on a rail; the chosen one is dipped. Its host is the `RadioGroup.Item` itself |
| A link with an active state | [tab-bar.tsx](../extras/components/tab-bar.tsx) |
| A value | [progress-loop.tsx](../extras/components/progress-loop.tsx) |
| Many small marks in one svg | [habit-grid.tsx](../extras/components/habit-grid.tsx) |
| **A thing people drag or slide over** (a count, a rating, a ruler), with keyboard and screen reader | `RepStrokes` in [bar-loader.tsx](../demos/training/bar-loader.tsx): `role="slider"`, `setPointerCapture`, arrow keys, `touch-pan-y` |
| **Parts that are put on and taken off**, each with its own movement | `BarLoader` in the same file: each plate is an element with `data-state="in\|still\|out"`, removed on `animationend` |
| Something drawn from parts that grows | [growing-plant.tsx](../demos/plants/growing-plant.tsx) |

## Rules for a new recipe

1. Pure: no `Math.random`, no dates. Use `ink.next("name")` for chance.
2. Color by token name, never hex.
3. **Always draw something in `rest`.** An empty rest layer is dropped, and then every state shows at once. An invisible `ink.raw('<path d="M0 0"/>')` is enough.
4. `ink.poly` rounds corners off. For sharp paper shapes write a path with `ink.raw(pathTag(...))`, as [extras/components/ink.ts](../extras/components/ink.ts) does for flags.
5. The host is `relative isolate`, and no ancestor between it and its svg clips it. `pad` is the room the ink may bleed into.
6. Handle `ctx.calm`: hairline pencil, no jitter.
7. Give it a forced-colors fallback and a real role, name and keyboard path.
8. One svg for many marks (see `HabitGrid`), and `still: true` for anything that has no hover.

For a mark repeated many times, draw it once and use it as a CSS mask, as `calendar-ink.ts` does.

## Fitting a new idea into the world

How to turn an idea into a desk object, and how to draw icons, doodles and stickers: [draw-icons](draw-icons.md). How to make your drawing move: [animation, part 8](animation.md).
