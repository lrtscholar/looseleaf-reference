import { hatch, solidFill, wash } from "@/lib/ink/fills"
import { ellipsePoly, roundRectPoly } from "@/lib/ink/geom"
import { defineRecipe } from "@/lib/ink/recipes"
import { reveal, revealId } from "@/lib/ink/recipes/draw-on-ink"
import { box, focusRing, line, loop } from "@/lib/ink/shapes"
import type { Accent, Pt } from "@/lib/ink/types"

export type PlateTone = Accent | "photo"
const HOLD = '<path d="M0 0"/>'

/** One end of a barbell, or the pin of a dip belt: shaft, knurling, collar, sleeve. The plates are elements of their own. */
export const shaftRecipe = defineRecipe<{ belt: boolean; collar: number }>({
  id: "rk-shaft", kind: "button", layers: ["rest", "focus"], lazy: ["focus"], pad: 12,
  draw(ink, { w, h }, { belt, collar }, ctx) {
    ctx.lazy("focus", (f) => focusRing(f, 0, 0, w, h, { r: 6 }))
    if (ctx.lazyOnly) return
    const y = h / 2, pen = ctx.calm ? "pencil.fine" : "ink"
    ink.layer("rest", () => {
      if (!belt) {
        hatch(ink, [4, y - 3.4, collar - 22, 6.8], { angle: -59, gap: 4.4, pen: "pencil", alpha: 0.7, over: 0, under: 0 })
        line(ink, -2, y - 4, collar - 7, y - 4.3, { pen })
        line(ink, -2, y + 4, collar - 7, y + 4.2, { pen })
      } else {
        // the last links of the belt's chain
        for (let i = 0; i < 4; i++) loop(ink, 5 + i * 9.4, y + (i % 2 ? 0.7 : -0.5), 6, i % 2 ? 3 : 4.4, { pen, clean: true })
      }
      const cap = roundRectPoly(collar - 8, y - 12, 8, 24, 2)
      solidFill(ink, cap, "photo")
      box(ink, collar - 8, y - 12, 8, 24, { pen, corner: 2 })
      solidFill(ink, roundRectPoly(collar, y - 6, w - collar - 8, 12, 3), "photo")
      box(ink, collar, y - 6, w - collar - 8, 12, { pen, corner: 3 })
    })
  },
})

/** A plate on the bar, seen from the side. */
export const plateRecipe = defineRecipe<{ tone: PlateTone }>({
  id: "rk-plate", kind: "card", layers: ["rest"], pad: 5,
  draw(ink, { w, h }, { tone }, ctx) {
    ink.layer("rest", () => {
      solidFill(ink, roundRectPoly(0, 0, w, h, 4), "photo")
      solidFill(ink, roundRectPoly(1.2, 1.4, w - 1.4, h - 1.6, 4), tone)
      box(ink, 0, 0, w, h, { pen: ctx.calm ? "pencil.fine" : "ink", corner: 4 })
    })
  },
})

/** A plate on the rack, seen from the front: a button. */
export const discRecipe = defineRecipe<{ tone: PlateTone; r: number }>({
  id: "rk-disc", kind: "button", layers: ["rest", "hover", "pressed", "focus"], lazy: ["focus"], pad: 10,
  draw(ink, { w, h }, { tone, r }, ctx) {
    const cx = w / 2, cy = h / 2, pen = ctx.calm ? "pencil.fine" : "ink"
    ctx.lazy("focus", (f) => focusRing(f, 0, 0, w, h, { shape: "ellipse" }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => {
      solidFill(ink, ellipsePoly(cx + 0.8, cy + 0.8, r - 1, r - 1, 32), tone)
      loop(ink, cx, cy, r, r, { pen, clean: true })
    })
    ink.layer("hover", () => { loop(ink, cx + 1.4, cy + 1.6, r + 1.6, r + 1.6, { pen, clean: true }) })
    ink.layer("pressed", () => wash(ink, ellipsePoly(cx, cy, r, r, 30), "ink", { alpha: 0.16 }))
  },
})

/** One repetition: a pencil ghost while it is asked for, a blue stroke once it is done. Every fifth goes across the four before it. */
export const repRecipe = defineRecipe<{ on: boolean; asked: boolean; across: boolean }>({
  id: "rk-rep", kind: "mark", layers: ["rest"], pad: 8,
  draw(ink, { w, h }, { on, asked, across }, ctx) {
    const j = ink.next("lean")
    const lean = j.range(-1.6, 1.6)
    const pts: Pt[] = across ? [[2, h * 0.76], [w * 0.5, h * 0.5 + lean * 0.5], [w - 2, h * 0.2]] : [[w / 2 + 1 + lean * 0.4, 5 + j.range(-1.5, 1.5)], [w / 2, h / 2], [w / 2 - 1 + lean, h - 5]]
    ink.layer("rest", () => {
      if (on) reveal(ink, { id: revealId(ctx.seed, "r"), lines: [{ pts, o: { start: "pool", end: "flick" } }], pen: "blue", box: { w, h }, revealWidth: 9 })
      else if (asked) {
        const [a, , b] = pts, n = across ? 9 : 5
        for (let i = 0; i < n; i++) {
          const t = i / n, u = t + 0.55 / n
          line(ink, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, { pen: "pencil" })
        }
      } else ink.raw(HOLD)
    })
  },
})

/** Holds the focus loop of the rep strokes and the ruled line they stand on. */
export const repRowRecipe = defineRecipe<Record<string, never>>({
  id: "rk-rep-row", kind: "slider", layers: ["rest", "focus"], lazy: ["focus"], pad: 10,
  draw(ink, { w, h }, _p, ctx) {
    ctx.lazy("focus", (f) => focusRing(f, 0, 0, w, h, { r: 5 }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => line(ink, 0, h - 1, w, h - 1.4, { pen: "pencil.fine" }))
  },
})
