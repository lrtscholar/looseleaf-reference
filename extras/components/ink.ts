/**
 * Drawings for the extra pieces. Each is a normal Looseleaf recipe: pure, seeded, layered.
 * Copy the whole `extras/components` folder into your app (for example `components/extras`).
 */
import { blobFill, hatch, highlight, solidFill, wash } from "@/lib/ink/fills"
import { ellipsePoly, roundRectPoly } from "@/lib/ink/geom"
import { defineRecipe } from "@/lib/ink/recipes"
import { reveal } from "@/lib/ink/recipes/draw-on-ink"
import { num, pathTag, tok } from "@/lib/ink/recipes/paper-set-ink"
import { box, check, dashedBox, focusRing, line, loop, RULER, underline } from "@/lib/ink/shapes"
import type { Accent, Pt } from "@/lib/ink/types"

/** An empty `rest` layer is dropped, and with no rest layer the engine shows every state. This keeps it. */
const HOLD = '<path d="M0 0"/>'

/** One destination of a phone tab bar: highlighter block behind the icon, blue felt bar on the paper's edge. */
export const tabBarItemRecipe = defineRecipe<Record<string, never>>({
  id: "x-tab-bar-item",
  kind: "tab",
  layers: ["rest", "checked", "focus"],
  lazy: ["focus"],
  pad: 10,
  draw(ink, { w, h }, _p, ctx) {
    ctx.lazy("focus", (f) => focusRing(f, 3, 4, w - 6, h - 8, { r: 5 }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => ink.raw(HOLD))
    ink.layer("checked", () => {
      const sw = Math.min(56, w - 12)
      ink.part("swipe", () => highlight(ink, (w - sw) / 2, 6, sw, 27, { pen: "hi", k: 0.95, opts: { alpha: ctx.calm ? 0.7 : 0.92 } }))
      ink.lines([{ pts: [[(w - sw) / 2 + 4, 0.5], [(w + sw) / 2 - 4, 0.5]], o: RULER }], ctx.calm ? "bluepencil.fine" : "blue", { width: 1.7 })
    })
  },
})

/** Pencil rule under an app bar. */
export const barRuleRecipe = defineRecipe<Record<string, never>>({
  id: "x-bar-rule",
  kind: "rule",
  layers: ["rest"],
  pad: 4,
  draw(ink, { w }, _p, ctx) {
    ink.layer("rest", () => line(ink, 0, 1, w, 1, { pen: ctx.calm ? "pencil.fine" : "pencil" }))
  },
})

/** Round marker button for the one main action of a phone screen. */
export const addButtonRecipe = defineRecipe<Record<string, never>>({
  id: "x-add-button",
  kind: "button",
  layers: ["rest", "hover", "pressed", "focus"],
  lazy: ["focus"],
  pad: 14,
  draw(ink, { w, h }, _p, ctx) {
    const cx = w / 2, cy = h / 2, r = Math.min(w, h) / 2 - 1.5
    const body = ellipsePoly(cx, cy, r, r, 34)
    ctx.lazy("focus", (f) => focusRing(f, 0, 0, w, h, { shape: "ellipse" }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => {
      ink.part("fill", () => blobFill(ink, body, "marker", { alpha: 0.96, mis: 2 }))
      loop(ink, cx, cy, r, r, { pen: "ink", clean: true, opts: { width: 1.15 } })
    })
    ink.layer("hover", () => wash(ink, body, "ink", { alpha: 0.1 }))
    ink.layer("pressed", () => wash(ink, body, "ink", { alpha: 0.18 }))
  },
})

export type DayMark = "past" | "today" | "selected" | "none"

/** The calendar's four day marks, for one cell of any size. */
export const dayCellRecipe = defineRecipe<{ past: boolean; today: boolean }>({
  id: "x-day-cell",
  kind: "calendar",
  layers: ["rest", "hover", "checked", "focus"],
  lazy: ["focus"],
  pad: 8,
  draw(ink, { w, h }, { past, today }, ctx) {
    const cx = w / 2, cy = h / 2
    const r = Math.min(w, h) / 2 - 1
    ctx.lazy("focus", (f) => focusRing(f, 1, 1, w - 2, h - 2, { r: 5 }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => {
      ink.raw(HOLD)
      if (past) hatch(ink, [4, 4, w - 8, h - 8], { angle: -59, gap: 6.5, pen: "pencil", alpha: 0.62, over: 0.6, under: 1 })
      if (today) underline(ink, w * 0.2, h * 0.84, w * 0.6, { pen: "blue", opts: { width: 1.7 } })
    })
    ink.layer("hover", () => { if (!past) wash(ink, roundRectPoly(2, 2, w - 4, h - 4, 5), "hi", { alpha: 0.4 }) })
    ink.layer("checked", () => {
      wash(ink, ellipsePoly(cx, cy, r * 0.94, r * 0.94, 26), "marker", { alpha: 0.24 })
      loop(ink, cx, cy, r, r * 0.97, { pen: "terracotta", opts: { width: 0.32 } })
    })
  },
})

export type HabitState = "done" | "part" | "missed" | "today" | "future" | "rest"

/** A whole habit grid as one drawing: marker for done, half for partly, pencil hatch for missed, dashes for today. */
export const habitGridRecipe = defineRecipe<{ cells: string; cols: number; cell: number; gap: number; tone: Accent | "marker" }>({
  id: "x-habit-grid",
  kind: "chart",
  layers: ["rest"],
  pad: 6,
  draw(ink, _b, { cells, cols, cell, gap, tone }) {
    ink.layer("rest", () => {
      ;[...cells].forEach((c, i) => {
        const x = (i % cols) * (cell + gap), y = Math.floor(i / cols) * (cell + gap)
        const body = roundRectPoly(x, y, cell, cell, 2.5, 3)
        if (c === "d") {
          solidFill(ink, body, tone, { alpha: 0.92 })
          box(ink, x, y, cell, cell, { pen: "ink.fine", corner: 2.5, opts: { simple: true, width: 1 } })
          if (cell >= 18) check(ink, x + cell * 0.2, y + cell * 0.14, cell * 0.7, { pen: "ink", opts: { width: 1.2 } })
        } else if (c === "p") {
          solidFill(ink, [[x, y + cell], [x + cell, y + cell], [x + cell, y]] as Pt[], tone, { alpha: 0.85 })
          box(ink, x, y, cell, cell, { pen: "ink.fine", corner: 2.5, opts: { simple: true, width: 1 } })
        } else if (c === "m") {
          hatch(ink, [x + 1, y + 1, cell - 2, cell - 2], { angle: -59, gap: Math.max(3.4, cell / 5), pen: "pencil", alpha: 0.7, over: 0, under: 0.6 })
          box(ink, x, y, cell, cell, { pen: "pencil.fine", corner: 2.5, opts: { simple: true, alpha: 0.6 } })
        } else if (c === "t") {
          dashedBox(ink, x, y, cell, cell, { r: 2.5, pen: "blue.fine", dash: 4, gap: 3, opts: { width: 1.4 } })
        } else if (c === "r") {
          // a day off on purpose: a pencil dot, neither done nor missed
          loop(ink, x + cell / 2, y + cell / 2, Math.max(1.2, cell * 0.07), Math.max(1.2, cell * 0.07), { pen: "pencil" })
          box(ink, x, y, cell, cell, { pen: "pencil.fine", corner: 2.5, opts: { simple: true, alpha: 0.32 } })
        } else if (c === "f") {
          box(ink, x, y, cell, cell, { pen: "pencil.fine", corner: 2.5, opts: { simple: true, alpha: 0.32 } })
        }
      })
    })
  },
})

/** The mark of one step of a timeline: done is filled and ticked, now is circled in marker, next is dashed. */
export const stepMarkRecipe = defineRecipe<{ state: "done" | "now" | "next" }>({
  id: "x-step-mark",
  kind: "mark",
  layers: ["rest"],
  pad: 8,
  draw(ink, { w, h }, { state }) {
    const c = w / 2, r = Math.min(w, h) / 2 - 1
    ink.layer("rest", () => {
      if (state === "done") {
        blobFill(ink, ellipsePoly(c, h / 2, r, r, 24), "grass", { alpha: 0.9, mis: 1 })
        loop(ink, c, h / 2, r, r, { pen: "ink.fine", clean: true })
        check(ink, w * 0.24, h * 0.14, w * 0.72, { pen: "ink", opts: { width: 1.3 } })
      } else if (state === "now") {
        wash(ink, ellipsePoly(c, h / 2, r * 0.55, r * 0.55, 20), "marker", { alpha: 0.95 })
        loop(ink, c, h / 2, r, r, { pen: "ink" })
      } else {
        ink.poly("under", ellipsePoly(c, h / 2, r, r, 24), "slip", 1)
        const n = 9
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2, b = a + 0.42
          ink.stroke([[c + r * Math.cos(a), h / 2 + r * Math.sin(a)], [c + r * Math.cos((a + b) / 2) * 1.02, h / 2 + r * Math.sin((a + b) / 2) * 1.02], [c + r * Math.cos(b), h / 2 + r * Math.sin(b)]], "pencil", { start: "soft", end: "soft", dry: 0 })
        }
      }
    })
  },
})

/** Index flag stuck over a sheet's edge. Same cut as IndexCard's flag, with room for a word. */
export const edgeFlagRecipe = defineRecipe<{ tone: Accent; side: "end" | "start" }>({
  id: "x-edge-flag",
  kind: "prop",
  layers: ["rest", "hover", "focus"],
  lazy: ["focus"],
  pad: 8,
  draw(ink, { w, h }, { tone, side }, ctx) {
    const flip = (side === "start") !== (ctx.dir === "rtl")
    const X = (x: number) => num(flip ? w - x : x)
    const d = `M${X(0)} 0H${X(w - 3)}L${X(w)} ${num(h / 2)}L${X(w - 3)} ${num(h)}H${X(0)}z`
    ctx.lazy("focus", (f) => focusRing(f, 0, 0, w, h, { r: 3 }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => {
      ink.raw(
        pathTag(d, { fill: tok("ink"), op: 0.18, transform: "translate(.8 2)" }) +
          pathTag(d, { fill: tok(tone), op: 0.94 }) +
          pathTag(`M${X(0)} 0H${X(9)}V${num(h)}H${X(0)}z`, { fill: tok("photo"), op: 0.18 }) +
          pathTag(`M${X(9)} 0V${num(h)}`, { stroke: tok("ink"), sw: 0.6, op: 0.28 }) +
          pathTag(`M${X(1)} 1H${X(w - 3)}`, { stroke: tok("photo"), sw: 0.9, op: 0.75 }) +
          pathTag(d, { stroke: tok("ink"), sw: 0.6, op: 0.28 }),
        "top",
      )
      ink.grow([-4, -4, w + 4, h + 6])
    })
    ink.layer("hover", () => ink.raw(pathTag(d, { fill: tok("photo"), op: 0.22 }), "top"))
  },
})

/** A pencil track and a marker loop over it. The loop is uncovered along its own path (see ProgressLoop). */
export const progressLoopRecipe = defineRecipe<{ tone: "marker" | "green" | "blue"; id: string }>({
  id: "x-progress-loop",
  kind: "progress",
  layers: ["rest"],
  pad: 12,
  draw(ink, { w, h }, { tone, id }, ctx) {
    const W = Math.max(5, Math.min(w, h) * 0.09)
    const r = Math.min(w, h) / 2 - W * 0.7
    const rng = ink.next("wobble")
    const a = rng.range(0, 6), k = r * 0.014
    const pts: Pt[] = Array.from({ length: 73 }, (_, i) => {
      const t = (i / 72) * Math.PI * 2
      const rr = r + (ctx.calm ? 0 : Math.sin(t * 2 + a) * k + Math.sin(t * 3 + a) * k * 0.6)
      return [w / 2 + Math.sin(t) * rr, h / 2 - Math.cos(t) * rr]
    })
    ink.layer("rest", () => {
      loop(ink, w / 2, h / 2, r - W / 2, r - W / 2, { pen: "pencil.fine", clean: true, opts: { alpha: 0.7 } })
      loop(ink, w / 2, h / 2, r + W / 2, r + W / 2, { pen: "pencil.fine", clean: true, opts: { alpha: 0.7 } })
      const pen = tone === "green" ? "greenfelt" : tone === "blue" ? "blue" : "terracotta"
      reveal(ink, { id, lines: [{ pts, o: { start: "soft", end: "soft" } }], pen, box: { w, h }, width: W / (pen === "terracotta" ? 9 : 1.8), revealWidth: W * 2 })
    })
  },
})
