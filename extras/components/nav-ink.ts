/** Drawings for the pieces people move around with. See guide/navigation.md. */
import { blobFill, hatch, highlight, solidFill, wash } from "@/lib/ink/fills"
import { ellipsePoly, roundRectPoly } from "@/lib/ink/geom"
import { defineRecipe } from "@/lib/ink/recipes"
import { reveal } from "@/lib/ink/recipes/draw-on-ink"
import { num, pathTag, tok } from "@/lib/ink/recipes/paper-set-ink"
import { box, check, dashedBox, focusRing, line, loop, RULER } from "@/lib/ink/shapes"
import type { Accent, Pt } from "@/lib/ink/types"

const HOLD = '<path d="M0 0"/>'

/** A divider of a ring binder: coloured card that sticks out behind the page. The open one is the page's own paper and joins it. */
export const dividerRecipe = defineRecipe<{ tone: Accent; side: "end" | "start" }>({
  id: "x-divider", kind: "tab", layers: ["rest", "hover", "checked", "focus"], lazy: ["focus"], pad: 8,
  draw(ink, { w, h }, { tone, side }, ctx) {
    const flip = (side === "start") !== (ctx.dir === "rtl")
    const X = (x: number) => num(flip ? w - x : x), r = 7
    const shape = (x0: number, x1: number) => `M${X(x0)} 0H${X(x1 - r)}Q${X(x1)} 0 ${X(x1)} ${r}V${num(h - r)}Q${X(x1)} ${num(h)} ${X(x1 - r)} ${num(h)}H${X(x0)}`
    ctx.lazy("focus", (f) => focusRing(f, 3, 3, w - 6, h - 6, { r: 5 }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => ink.raw(
      pathTag(`${shape(-6, w - 3)}z`, { fill: tok("ink"), op: 0.16, transform: "translate(0 2)" }) +
      pathTag(`${shape(-6, w - 3)}z`, { fill: tok(tone), op: 0.9 }) +
      pathTag(shape(-6, w - 3), { stroke: tok("ink"), sw: 1, op: 0.75 }), "top"))
    ink.layer("hover", () => ink.raw(pathTag(`${shape(-6, w - 3)}z`, { fill: tok("photo"), op: 0.3 }), "top"))
    ink.layer("checked", () => ink.raw(
      pathTag(`${shape(-6, w)}z`, { fill: tok("paper") }) +
      pathTag(`M${X(w - 8)} ${r}V${num(h - r)}`, { stroke: tok(tone), sw: 5, op: 0.9 }) +
      pathTag(shape(0, w), { stroke: tok("ink"), sw: 1.5 }), "top"))
  },
})

/** The grip of a sheet that can be pulled up: two pencil strokes. */
export const gripRecipe = defineRecipe<Record<string, never>>({
  id: "x-grip", kind: "button", layers: ["rest", "hover", "focus"], lazy: ["focus"], pad: 8,
  draw(ink, { w, h }, _p, ctx) {
    const c = w / 2, y = h / 2
    ctx.lazy("focus", (f) => focusRing(f, c - 40, 3, 80, h - 6, { r: 6 }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => { line(ink, c - 22, y - 2.5, c + 22, y - 3, { pen: "pencil" }); line(ink, c - 20, y + 3, c + 21, y + 2.6, { pen: "pencil" }) })
    ink.layer("hover", () => { line(ink, c - 22, y - 2.5, c + 22, y - 3, { pen: "ink" }); line(ink, c - 20, y + 3, c + 21, y + 2.6, { pen: "ink" }) })
  },
})

/** Where the stops of a trail lie: a path that swings from side to side. */
export function trailPoints(count: number, w: number, step: number, top: number): Pt[] {
  const c = w / 2, amp = Math.min(w / 2 - 74, 104)
  return Array.from({ length: count }, (_, i): Pt => [c + Math.sin(i * 1.12 + 0.5) * amp, top + i * step])
}
/** The way between two stops: leaves downwards, arrives from above. */
function leg(a: Pt, b: Pt): Pt[] {
  const k = (b[1] - a[1]) * 0.55
  return Array.from({ length: 17 }, (_, i): Pt => { const t = i / 16, u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * a[0] + 3 * u * t * t * b[0] + t * t * t * b[0], u * u * u * a[1] + 3 * u * u * t * (a[1] + k) + 3 * u * t * t * (b[1] - k) + t * t * t * b[1]] })
}
/** The whole way in one drawing: walked in felt, still to come as pencil dashes. The leg just walked is uncovered by the pen. */
export const trailRecipe = defineRecipe<{ count: number; done: number; step: number; top: number; id: string }>({
  id: "x-trail", kind: "chart", layers: ["rest"], pad: 10,
  draw(ink, { w, h }, { count, done, step, top, id }) {
    const p = trailPoints(count, w, step, top)
    ink.layer("rest", () => {
      ink.raw(HOLD)
      for (let i = 0; i < count - 1; i++) {
        const pts = leg(p[i], p[i + 1])
        if (i < done - 1) ink.stroke(pts, "greenfelt", { start: "soft", end: "soft", width: 3.4 })
        else for (let k = 0; k < 16; k += 2) ink.stroke([pts[k], [(pts[k][0] + pts[k + 1][0]) / 2, (pts[k][1] + pts[k + 1][1]) / 2], pts[k + 1]], "pencil", { start: "soft", end: "soft", dry: 0, width: 1.7 })
      }
      if (done > 0 && done < count) reveal(ink, { id, lines: [{ pts: leg(p[done - 1], p[done]), o: { start: "soft", end: "soft" } }], pen: "greenfelt", box: { w, h }, width: 3.4, revealWidth: 16 })
    })
  },
})
export type StopState = "done" | "now" | "next" | "locked"
/** One stop: a round of card. Done has a green rim and a tick, now a marker ring, next a pencil rim, locked is dashed and hatched. */
export const stopRecipe = defineRecipe<{ state: StopState }>({
  id: "x-stop", kind: "button", layers: ["rest", "hover", "pressed", "focus"], lazy: ["focus"], pad: 14,
  draw(ink, { w, h }, { state }, ctx) {
    const c = w / 2, m = h / 2, r = Math.min(w, h) / 2 - 3
    ctx.lazy("focus", (f) => focusRing(f, -4, -4, w + 8, h + 8, { shape: "ellipse" }))
    if (ctx.lazyOnly) return
    const body = ellipsePoly(c, m, r, r, 40)
    ink.layer("rest", () => {
      ink.raw(`<ellipse cx="${num(c)}" cy="${num(m + 3)}" rx="${num(r)}" ry="${num(r)}" fill="${tok("ink")}" opacity=".14"/>`, "under")
      ink.poly("under", body, "slip", 1)
      if (state === "done") {
        wash(ink, body, "grass", { alpha: 0.2 }); loop(ink, c, m, r, r, { pen: "greenfelt", clean: true, opts: { width: 2 } })
        blobFill(ink, ellipsePoly(w - 11, 13, 12, 12, 20), "grass", { alpha: 1, mis: 1 }); loop(ink, w - 11, 13, 12, 12, { pen: "ink.fine", clean: true }); check(ink, w - 18, 3, 17, { pen: "ink", opts: { width: 1.3 } })
      } else if (state === "now") {
        wash(ink, body, "hi", { alpha: 0.55 }); loop(ink, c, m, r, r, { pen: "ink", clean: true })
        loop(ink, c, m, r + 6, r + 5, { pen: "terracotta", opts: { width: 0.42 } })
      } else if (state === "next") loop(ink, c, m, r, r, { pen: "pencil", clean: true, opts: { width: 1.4 } })
      else {
        hatch(ink, ellipsePoly(c, m, r - 4, r - 4, 30), { angle: -59, gap: 9, pen: "pencil", alpha: 0.4, over: 0, under: 1 })
        for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, b = a + 0.2; ink.stroke([a, (a + b) / 2, b].map((t): Pt => [c + Math.cos(t) * r, m + Math.sin(t) * r]), "pencil", { start: "soft", end: "soft", dry: 0 }) }
      }
    })
    ink.layer("hover", () => { if (state !== "locked") wash(ink, body, "hi", { alpha: 0.45 }) })
    ink.layer("pressed", () => wash(ink, body, "ink", { alpha: 0.1 }))
  },
})

/** A place in a picture that can be pressed: nothing at rest, a yellow wash when pointed at, a marker ring when chosen. */
export const hotspotRecipe = defineRecipe<{ shape: "box" | "round" }>({
  id: "x-hotspot", kind: "button", layers: ["rest", "hover", "checked", "focus"], lazy: ["focus"], pad: 12,
  draw(ink, { w, h }, { shape }, ctx) {
    const round = shape === "round", body = round ? ellipsePoly(w / 2, h / 2, w / 2, h / 2, 36) : roundRectPoly(1, 1, w - 2, h - 2, 4)
    ctx.lazy("focus", (f) => focusRing(f, -2, -2, w + 4, h + 4, round ? { shape: "ellipse" } : { r: 6 }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => ink.raw(HOLD))
    ink.layer("hover", () => wash(ink, body, "hi", { alpha: 0.5 }))
    // cream under yellow under ink, so that it shows on paper and on a coloured picture
    ink.layer("checked", () => {
      const ring = round ? ellipsePoly(w / 2, h / 2, w / 2 + 2, h / 2 + 2, 36) : roundRectPoly(-2, -2, w + 4, h + 4, 6)
      const d = `M${ring.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L")}z`
      ink.raw(pathTag(d, { stroke: tok("slip"), sw: 9 }) + pathTag(d, { stroke: tok("hi"), sw: 6 }))
      if (round) loop(ink, w / 2, h / 2, w / 2 + 5, h / 2 + 5, { pen: "ink", opts: { width: 0.5 } })
      else box(ink, -5, -5, w + 10, h + 10, { pen: "ink", corner: 7, opts: { width: 0.5 } })
    })
  },
})

/** Steps of a form in one row: gone over with marker, the current one underlined in blue, the rest dashed. */
export const stepStripRecipe = defineRecipe<{ count: number; at: number }>({
  id: "x-step-strip", kind: "progress", layers: ["rest"], pad: 6,
  draw(ink, { w, h }, { count, at }, ctx) {
    const gap = 8, c = (w - gap * (count - 1)) / count
    ink.layer("rest", () => { for (let i = 0; i < count; i++) {
      const x = i * (c + gap)
      if (i < at) { ink.part("swipe", () => highlight(ink, x, 1, c, h - 3, { pen: "hi", k: 1 })); box(ink, x, 1, c, h - 3, { pen: "ink.fine", corner: 2.5 }) }
      else if (i === at) { solidFill(ink, roundRectPoly(x, 1, c, h - 3, 2.5), "slip"); box(ink, x, 1, c, h - 3, { pen: "ink", corner: 2.5 }); ink.lines([{ pts: [[x + 2, h + 2.5], [x + c - 2, h + 2.5]], o: RULER }], ctx.calm ? "bluepencil.fine" : "blue", { width: 1.7 }) }
      else dashedBox(ink, x, 1, c, h - 3, { r: 2.5, pen: "pencil.fine", dash: 5, gap: 4 })
    } })
  },
})
