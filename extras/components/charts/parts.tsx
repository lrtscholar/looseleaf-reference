"use client"

/** Charts about a whole and its parts, and about what flows from one thing to another. */

import { shares } from "@/lib/ink/charts/chart-scale"
import type { Pattern } from "@/lib/ink/charts/chart-types"
import type { Pt } from "@/lib/ink/types"
import { clip, linear, patternAt, Plot, rect, say, SIT, toneAt, type ChartProps, type Hit, type Mark, type Measure, type Scene, type Tone, type Word } from "./kit"

/* -------------------------------------------------------------- WaffleChart */

export interface WafflePart { name: string; value: number; tone?: Tone; pattern?: Pattern }
export interface WaffleChartProps extends ChartProps {
  data: readonly WafflePart[]
  /** 100 squares show percents. Give a small real total (24 lessons) to have one square for each. */
  squares?: number
  /** With real things: what one square is, "lesson". */
  unit?: string
}
/** Squares on graph paper, colored in. People can count them, which nobody can do with a pie. */
export function WaffleChart({ data, squares = 100, unit, format = say, ...rest }: WaffleChartProps) {
  const total = data.reduce((a, d) => a + Math.max(0, d.value), 0), exact = total === squares, pct = shares(data.map((d) => d.value)).map(parseFloat)
  const count = exact ? data.map((d) => d.value) : squares === 100 ? pct : spread(data.map((d) => d.value), squares)
  const figure = (i: number) => (unit ? format(data[i].value) : `${pct[i]}%`)
  const scene = (w: number, m: Measure): Scene => {
    const root = Math.ceil(Math.sqrt(squares)), cols = Array.from({ length: root }, (_, k) => root + k).find((c) => squares % c === 0) ?? root // a full rectangle where there is one
    const rows = Math.ceil(squares / cols), names = Math.max(...data.map((d) => m(d.name) + 62)), beside = w > 250 + names * 0.8
    const c = Math.floor(Math.min(beside ? Math.min(w * 0.5, w - names - 24) : w, 250) / cols), gw = c * cols, gh = c * rows, gx = beside ? 2 : (w - gw) / 2, owner = count.flatMap((n, i) => Array<number>(n).fill(i))
    const cell = (k: number) => ({ x: gx + (k % cols) * c, y: 2 + gh - (Math.floor(k / cols) + 1) * c, w: c, h: c }) // from the bottom up, like a jar being filled
    const look = (i: number) => ({ tone: data[i].tone ?? toneAt(i), pattern: data[i].pattern ?? patternAt(i) })
    const marks: Mark[] = [], words: Word[] = []
    for (let k = 0; k < squares; k++) { const b = cell(k), o = owner[k]; marks.push(o === undefined ? { t: "bar", ...b, x: b.x + 1, y: b.y + 1, w: c - 2, h: c - 2, tone: "slip", edge: "pencil.fine", r: 1 } : { t: "bar", x: b.x + 1, y: b.y + 1, w: c - 2, h: c - 2, r: 1, ...look(o) }) }
    const lx = beside ? gx + gw + 24 : 0, pitch = 30, ly = beside ? Math.max(2, (gh - pitch * data.length) / 2) : gh + 8
    const hits: Hit[] = data.map((d, i) => {
      const line = ly + pitch * (i + 1), mine = owner.flatMap((o, k) => (o === i ? [k] : [])), set = new Set(mine), edge: Mark[] = []
      marks.push({ t: "rule", x1: lx, y1: line, x2: w, y2: line, a: 0.45, z: 0 }, { t: "bar", x: lx + 1, y: line - 16, w: 12, h: 12, ...look(i), part: "still" })
      words.push({ text: clip(d.name, w - lx - 20 - m(figure(i), 15, true) - 8, m), x: lx + 20, y: line - SIT }, { text: figure(i), x: w, y: line - SIT, anchor: "end", bold: true })
      for (const k of mine) { const b = cell(k), x = k % cols; for (const [other, x1, y1, x2, y2] of [[x > 0 ? k - 1 : -1, b.x, b.y, b.x, b.y + c], [x < cols - 1 ? k + 1 : -1, b.x + c, b.y, b.x + c, b.y + c], [k - cols, b.x, b.y + c, b.x + c, b.y + c], [k + cols, b.x, b.y, b.x + c, b.y]] as const) if (!set.has(other)) edge.push({ t: "rule", x1, y1, x2, y2, pen: "ink", a: 1, w: 1.5 }) }
      const mid = mine.length ? cell(mine[mine.length - 1]) : { x: lx, y: line }
      return { x: lx, y: line - pitch + 4, w: w - lx, h: pitch, also: mine.map(cell), cx: mid.x + c / 2, cy: mid.y, title: d.name, rows: [{ value: `${unit ? Math.round((d.value / total) * 100) : pct[i]}%` }, ...(unit ? [{ value: `${format(d.value)} ${d.value === 1 ? unit : `${unit}s`}` }] : [])], over: edge, behind: [{ t: "swipe", x: lx - 3, y: line - 20, w: w - lx + 6, h: 18 }] }
    })
    return { h: Math.max(gh + 6, ly + pitch * data.length + 6), marks, words, hits }
  }
  return <Plot kind="waffle chart" near={0} scene={scene} empty={!total} table={{ head: ["Part", "Amount", "Share"], rows: data.map((d, i) => [d.name, format(d.value), `${unit ? Math.round((d.value / total) * 100) : pct[i]}%`]) }} {...rest} />
}
function spread(values: readonly number[], n: number): number[] {
  const t = values.reduce((a, b) => a + b, 0) || 1, raw = values.map((v) => (v / t) * n), out = raw.map(Math.floor)
  raw.map((r, i) => [r - out[i], i] as const).sort((a, b) => b[0] - a[0]).slice(0, n - out.reduce((a, b) => a + b, 0)).forEach(([, i]) => out[i]++)
  return out
}

/* ----------------------------------------------------------------- JarChart */

export interface Jar { name: string; value: number; goal: number; tone?: Tone }
export interface JarChartProps extends ChartProps { data: readonly Jar[]; /** Width of one jar. */ size?: number }
/** Saving up: each jar fills to the height its share deserves. The glass has straight sides, so the height is true. */
export function JarChart({ data, size = 84, format = say, ...rest }: JarChartProps) {
  const scene = (w: number, m: Measure): Scene => {
    const cw = Math.max(size + 22, Math.min(w, 128)), per = Math.max(1, Math.min(data.length, Math.floor(w / cw))), slot = w / per, body = size * 1.15, rowH = body + 72, marks: Mark[] = [], words: Word[] = []
    const hits: Hit[] = data.map((d, i) => {
      const cx = slot * (i % per) + slot / 2, top = 24 + rowH * Math.floor(i / per), x0 = cx - size / 2, x1 = cx + size / 2, bot = top + body, part = Math.max(0, d.value / d.goal), lvl = bot - Math.min(1, part) * body, line = bot + 24, full = part >= 1
      if (part > 0) marks.push({ t: "area", pts: body2(x0 + 2, x1 - 2, Math.min(lvl, bot - 1), bot - 1.5), tone: d.tone ?? toneAt(i), a: 0.85 }, { t: "line", pts: [[x0 + 3, lvl], [x1 - 3, lvl]], tone: "ink", w: 1 })
      marks.push({ t: "line", pts: [[x0 + 9, top - 9], [x0, top + 1], [x0, bot - 8], [x0 + 7, bot], [x1 - 7, bot], [x1, bot - 8], [x1, top + 1], [x1 - 9, top - 9]], tone: "ink", w: 1.5, z: 2 }, { t: "bar", x: x0 + 6, y: top - 18, w: size - 12, h: 10, tone: "kraft", z: 2, r: 2 }, { t: "line", pts: [[x0 + 7, top + 10], [x0 + 7, top + body * 0.45]], tone: "photo", w: 2.4, a: 0.9, z: 3 })
      for (const q of [0.25, 0.5, 0.75]) marks.push({ t: "rule", x1: x1 - (q === 0.5 ? 13 : 8), y1: bot - q * body, x2: x1 - 2, y2: bot - q * body, pen: "ink.fine", a: 0.9, z: 3 })
      marks.push({ t: "rule", x1: cx - slot / 2 + 8, y1: line, x2: cx + slot / 2 - 8, y2: line, a: 0.5, z: 0 })
      const pct = `${Math.round(part * 100)}%`
      if (full) marks.push({ t: "tick", x: cx - 12, y: top + body * 0.36, s: 26, pen: "ink", part: "note", z: 4 })
      else words.push({ text: pct, x: cx, y: part > 0.45 ? lvl + 24 : lvl - 9, anchor: "middle", bold: true, size: 17, halo: part > 0.45 })
      words.push({ text: clip(d.name, slot - 16, m), x: cx, y: line - SIT, anchor: "middle" }, { text: clip(`${format(d.value)} of ${format(d.goal)}`, slot - 8, m, 13), x: cx, y: line + 17, anchor: "middle", size: 13, tone: "muted" })
      return { x: cx - slot / 2, y: top - 20, w: slot, h: rowH - 6, cx, cy: Math.min(lvl, bot - 20), title: d.name, rows: [{ value: `${format(d.value)} of ${format(d.goal)}` }, full ? { value: "Full!" } : { name: "To go", value: format(d.goal - d.value) }], behind: [{ t: "swipe", x: cx - m(d.name) / 2 - 6, y: line - 18, w: m(d.name) + 12, h: 17 }] }
    })
    return { h: 24 + rowH * Math.ceil(data.length / per), marks, words, hits }
  }
  return <Plot kind="jar chart" scene={scene} empty={!data.length} table={{ head: ["Jar", "Saved", "Goal", "Share"], rows: data.map((d) => [d.name, format(d.value), format(d.goal), `${Math.round((d.value / d.goal) * 100)}%`]) }} {...rest} />
}
const body2 = (x0: number, x1: number, y0: number, y1: number): Pt[] => (y1 - y0 < 9 ? rect(x0 + 3, y0, x1 - x0 - 6, y1 - y0) : [[x0, y0], [x1, y0], [x1, y1 - 7], [x1 - 6, y1], [x0 + 6, y1], [x0, y1 - 7]])

/* ------------------------------------------------------------- FlowRibbons */

export interface Flow { from: string; to: string; value: number }
export interface FlowRibbonsProps extends ChartProps {
  data: readonly Flow[]
  /** A color for a name. Others get the next one; ribbons take the color of where they come from. */
  tones?: Record<string, Tone>
  height?: number
}
/** Ribbons of marker from where things start to where they end. The width of a ribbon is its amount. */
export function FlowRibbons({ data, tones = {}, height = 280, format = say, ...rest }: FlowRibbonsProps) {
  const names = [...new Set(data.flatMap((d) => [d.from, d.to]))], depth = new Map(names.map((n) => [n, 0]))
  for (let k = 0; k < names.length; k++) for (const d of data) if (depth.get(d.to)! <= depth.get(d.from)! && k < names.length - 1) depth.set(d.to, depth.get(d.from)! + 1)
  const last = Math.max(0, ...depth.values()), sum = (n: string, k: "from" | "to") => data.reduce((a, d) => a + (d[k] === n ? d.value : 0), 0), size = (n: string) => Math.max(sum(n, "from"), sum(n, "to"))
  const starts = names.filter((n) => sum(n, "from")), tone = new Map<string, Tone>(names.map((n) => [n, tones[n] ?? (sum(n, "from") ? toneAt(starts.indexOf(n)) : "pencil")])) // places where things only end are graphite
  const scene = (w: number, m: Measure): Scene => {
    const cols = Array.from({ length: last + 1 }, (_, c) => names.filter((n) => depth.get(n) === c)), gap = 26, top = 20, px = Math.min(...cols.map((c) => (height - top - 4 - gap * (c.length - 1)) / c.reduce((a, n) => a + size(n), 0))), nw = 11
    const x = linear(0, Math.max(1, last), 1, w - nw - 1), pos = new Map<string, { x: number; y: number; h: number; out: number; in: number }>()
    cols.forEach((c, k) => {
      const mid = (n: string) => { const ins = data.filter((d) => d.to === n); return ins.reduce((a, d) => a + (pos.get(d.from)!.y + pos.get(d.from)!.h / 2) * d.value, 0) / (sum(n, "to") || 1) }
      const list = k ? [...c].sort((a, b) => mid(a) - mid(b)) : c, tall = list.reduce((a, n) => a + size(n) * px, 0) + gap * (list.length - 1)
      let y = top + (height - top - 4 - tall) / 2
      for (const n of list) { pos.set(n, { x: x(k), y, h: size(n) * px, out: 0, in: 0 }); y += size(n) * px + gap }
    })
    const marks: Mark[] = [], words: Word[] = [], hits: Hit[] = []
    const band = (d: Flow): Pt[] => {
      const a = pos.get(d.from)!, b = pos.get(d.to)!, t = d.value * px, y0 = a.y + a.out, y1 = b.y + b.in, xa = a.x + nw, xb = b.x
      a.out += t; b.in += t
      const edge = (add: number) => Array.from({ length: 25 }, (_, i) => { const u = i / 24, e = u * u * (3 - 2 * u); return [xa + (xb - xa) * u, y0 + (y1 - y0) * e + add] as Pt })
      return [...edge(0), ...edge(t).reverse()]
    }
    for (const d of [...data].sort((a, b) => pos.get(a.to)!.y - pos.get(b.to)!.y)) { // at the start and at the end, ribbons lie in the order they go to, so few cross
      const pts = band(d), ys = pts.map((p) => p[1]), c = tone.get(d.from)!, mid = pts[12], low = pts[37]
      marks.push({ t: "area", pts, tone: c, a: 0.42 }, { t: "line", pts: pts.slice(0, 25), tone: c, w: 0.8 }, { t: "line", pts: pts.slice(25), tone: c, w: 0.8 })
      hits.push({ x: pts[0][0], y: Math.min(...ys), w: pts[24][0] - pts[0][0], h: Math.max(...ys) - Math.min(...ys), poly: pts, cx: mid[0], cy: (mid[1] + low[1]) / 2, title: `${d.from} to ${d.to}`, rows: [{ value: format(d.value) }, { name: `of ${d.from}`, value: `${Math.round((d.value / size(d.from)) * 100)}%` }], over: [{ t: "area", pts, tone: c, a: 0.5 }, { t: "line", pts: [...pts, pts[0]], tone: "ink", w: 1.1 }] })
    }
    for (const n of names) {
      const p = pos.get(n)!, k = depth.get(n)!, text = `${n}  ${format(size(n))}`, end = k === last && last > 0
      marks.push({ t: "bar", x: p.x, y: p.y, w: nw, h: p.h, tone: tone.get(n)!, r: 1, z: 3 })
      words.push({ text: clip(text, w / (last + 1) + (last > 1 ? 10 : 40), m), x: end ? p.x + nw : p.x, y: p.y - 5, anchor: end ? "end" : "start", halo: true, size: 14 })
    }
    return { h: height, marks, words, hits }
  }
  return <Plot kind="flow chart" scene={scene} empty={!data.length} table={{ head: ["From", "To", "Amount"], rows: data.map((d) => [d.from, d.to, format(d.value)]) }} {...rest} />
}
