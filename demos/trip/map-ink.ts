import { hatch, solidFill, wash } from "@/lib/ink/fills"
import { spline } from "@/lib/ink/geom"
import { defineRecipe } from "@/lib/ink/recipes"
import { tok } from "@/lib/ink/recipes/paper-set-ink"
import { arrow, line, squiggle } from "@/lib/ink/shapes"
import type { Pt } from "@/lib/ink/types"

/** Everything is in percent of the sheet, so the same map fits a phone and a desk. */
const COAST: Pt[] = [[20, 12], [32, 9], [41, 15], [55, 13], [66, 20], [80, 21], [88, 31], [82, 42], [87, 53], [80, 64], [72, 69], [66, 79], [54, 76], [42, 79], [33, 70], [27, 58], [15, 52], [12, 40], [20, 31], [15, 21]]
const ISLET: Pt[] = [[86, 78], [93, 76], [96, 82], [90, 87], [84, 84]]
const HILL: Pt[] = [[37, 38], [42, 28], [49, 25], [57, 31], [60, 39], [50, 43]]
const ROAD: Pt[] = [[64, 79], [58, 73], [61, 66], [53, 63], [50, 57], [42, 56], [34, 52], [36, 44], [29, 38], [31, 30], [25, 25], [27, 18]]
const TRACK: Pt[] = [[61, 66], [69, 61], [66, 53], [73, 48], [70, 41], [77, 35]]

/** A map in pencil and felt: sea strokes, a washed island, contour lines, roads, and the day's way in marker with the stops in order. */
export const mapRecipe = defineRecipe<{ way: string }>({
  id: "trip-map", kind: "chart", layers: ["rest"], pad: 4,
  draw(ink, { w, h: all }, { way }) {
    const h = all - 120 // the sea goes on below, under the sheet
    const at = (pts: Pt[]) => pts.map(([x, y]): Pt => [(x / 100) * w, (y / 100) * h])
    const closed = (pts: Pt[]) => spline([...at(pts), at(pts)[0]], 5)
    ink.layer("rest", () => {
      ink.raw(`<path d="M-4 -4H${w + 4}V${all + 4}H-4z" fill="${tok("slip")}"/><path d="M-4 -4H${w + 4}V${all + 4}H-4z" fill="${tok("sky")}" opacity=".3"/>`, "under")
      const r = ink.next("sea")
      for (let i = 0; i < 34; i++) { const x = r.range(0.02, 0.9) * w, y = r.range(0.02, 0.97) * h; squiggle(ink, x, y, r.range(16, 34), { pen: "bluepencil.fine", h: 6 }) }
      for (const c of [COAST, ISLET]) {
        const p = closed(c)
        solidFill(ink, p, "slip"); wash(ink, p, "grass", { alpha: 0.3 })
        ink.stroke(p, "ink", { start: "soft", end: "soft", width: 1.25 })
      }
      for (const k of [1, 0.66, 0.34]) ink.stroke(closed(HILL.map(([x, y]): Pt => [48.5 + (x - 48.5) * k, 34 + (y - 34) * k])), "pencil", { start: "soft", end: "soft" })
      hatch(ink, at([[50, 27], [58, 32], [60, 39], [53, 41]]), { angle: -59, gap: 6, pen: "pencil", alpha: 0.4 })
      for (const t of [ROAD, TRACK]) ink.stroke(spline(at(t), 4), "pencil", { start: "soft", end: "soft", width: 2.2 })
      const stops = way.split(" ").filter(Boolean).map((s) => s.split(",").map(Number) as Pt)
      for (let i = 1; i < stops.length; i++) { const [a, b] = at([stops[i - 1], stops[i]]); const d = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.min(0.4, 24 / d); arrow(ink, a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, b[0] - (b[0] - a[0]) * k, b[1] - (b[1] - a[1]) * k, { pen: "redfelt", curve: 0.14 }) }
      const nx = w * 0.9, ny = h * 0.09
      arrow(ink, nx, ny + 20, nx, ny - 16, { pen: "ink", curve: 0 }); line(ink, nx - 9, ny + 4, nx + 9, ny + 3, { pen: "ink" })
      ink.text(nx, ny - 24, "N", { size: 15, anchor: "middle" })
      line(ink, w * 0.06, h * 0.93, w * 0.06 + 70, h * 0.93, { pen: "ink" }); ink.text(w * 0.06 + 78, h * 0.93 + 5, "2 km", { size: 14 })
    })
  },
})
