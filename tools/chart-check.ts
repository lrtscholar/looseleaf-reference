// Is a chart drawn by hand still true? Draws bars, dots and lines of known size with the charts' own pen, reads the ink back, and reports how far it strays.
//   npx tsx tools/chart-check.ts       fails if an end of a bar, the middle of a dot or a line is more than 1.5 px from where the number puts it
import { Ink } from "@/lib/ink/builder"
import { paintMark, type Mark } from "@/components/extras/charts/kit"

/** Every point of every path in a picture. Curves count by their own points on the line. */
function points(svg: string): [number, number][] {
  const out: [number, number][] = []
  for (const [, d] of svg.matchAll(/ d="([^"]+)"/g)) {
    let x = 0, y = 0, sx = 0, sy = 0
    for (const [, c, rest] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
      const n = (rest.match(/-?(?:\d+\.\d*|\.\d+|\d+)/g) ?? []).map(Number), rel = c === c.toLowerCase(), size = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, S: 4, A: 7, Z: 0 }[c.toUpperCase()] ?? 2
      if (!size) { x = sx; y = sy; continue }
      for (let i = 0; i + size <= n.length; i += size) {
        const C = c.toUpperCase()
        if (C === "H") x = n[i] + (rel ? x : 0)
        else if (C === "V") y = n[i] + (rel ? y : 0)
        else { x = n[i + size - 2] + (rel ? x : 0); y = n[i + size - 1] + (rel ? y : 0) }
        if (C === "M" && i === 0) { sx = x; sy = y }
        out.push([x, y])
      }
    }
  }
  return out
}
const draw = (m: Mark, seed: number) => { const ink = new Ink(`check-${seed}`); paintMark(ink, m); return points(ink.toSvg({ w: 400, h: 300 }).svg) }
const report: Record<string, number[]> = {}
const note = (k: string, v: number) => (report[k] ??= []).push(Math.abs(v))
let s = 7
const rnd = (a: number, b: number) => { s = (s * 16807) % 2147483647; return a + (s / 2147483647) * (b - a) }
for (let i = 0; i < 300; i++) {
  const x = rnd(5, 60), y = rnd(5, 60), w = rnd(6, 300), h = rnd(8, 40)
  const half = 0.7 // half the width of the outline, which sits astride the true edge
  const b = draw({ t: "bar", x, y, w, h, tone: "teal" }, i), bx = b.map((p) => p[0]), by = b.map((p) => p[1])
  note("bar, where it ends", Math.max(...bx) - half - (x + w)); note("bar, where it starts", Math.min(...bx) + half - x); note("bar, its top", Math.min(...by) + half - y)
  const f = draw({ t: "bar", x, y, w, h, tone: "teal", edge: false }, i).map((p) => p[0])
  note("bar, width of the color", Math.max(...f) - Math.min(...f) - w)
  const r = rnd(3, 8), d = draw({ t: "dot", x, y, r, tone: "teal" }, i), mid = (k: 0 | 1) => (Math.max(...d.map((p) => p[k])) + Math.min(...d.map((p) => p[k]))) / 2
  note("dot, its middle", Math.hypot(mid(0) - x, mid(1) - y))
  const X = x + w, Y = rnd(5, 250), l = draw({ t: "line", pts: [[x, y], [X, Y]], tone: "teal", w: 1.6 }, i), len = Math.hypot(X - x, Y - y)
  const bins = new Map<number, number[]>() // the middle of the ink, in steps along the way
  for (const [a, c] of l) { const u = ((a - x) * (X - x) + (c - y) * (Y - y)) / len / 12; if (u > 0.5 && u < len / 12 - 0.5) bins.set(Math.floor(u), [...(bins.get(Math.floor(u)) ?? []), ((X - x) * (c - y) - (a - x) * (Y - y)) / len]) }
  for (const v of bins.values()) if (v.length > 5) note("line, its middle", (Math.max(...v) + Math.min(...v)) / 2)
}
let bad = false
for (const [k, v] of Object.entries(report)) {
  const limit = 1.5, max = Math.max(...v), mean = v.reduce((a, b) => a + b, 0) / v.length
  if (max > limit) bad = true
  console.log(`${max > limit ? "TOO FAR" : "ok     "} ${k}: ${mean.toFixed(2)} px on average, ${max.toFixed(2)} at most (of ${v.length})`)
}
process.exit(bad ? 1 : 0)
