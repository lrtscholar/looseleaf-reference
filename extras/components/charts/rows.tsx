"use client"

/** Charts made of rows. Every name stands on a ruled line, and the marks use that same line. */
import * as React from "react"

import { Doodle } from "@/components/ui/doodle"
import { Icon } from "@/components/ui/icon"
import { icons, resolveIconName } from "@/lib/ink/art/icons"
import { shares } from "@/lib/ink/charts/chart-scale"
import { bottomAxis, key, linear, Plot, rect, rowFrame, say, SIT, span, wrap, type ChartProps, type Hit, type Mark, type Scene, type Tone, type Word } from "./kit"

/* ------------------------------------------------------------------ DotRows */

export interface DotRow { name: string; value: number; /** Draws the way from here to `value`: before and after, lowest and highest. */ from?: number; tone?: Tone }
export interface DotRowsProps extends ChartProps {
  data: readonly DotRow[]
  tone?: Tone
  /** Words for the two ends when rows have a `from`, for example ["June", "December"]. */
  ends?: [string, string]
  /** Circles one value, with a few words: `{ at: "max", text: "most read" }`. */
  note?: { at: "max" | "min" | string; text?: string }
  sort?: "down" | "up"
  /** Start the line at zero. On for single values. Off for a `from`, where the way between is what counts. */
  zero?: boolean
}
/**
 * The ruled line itself is inked over as far as the value, and a dot ends it. With `from`, the line is inked between the two.
 * Use it instead of bars for more than six rows, and for before and after.
 */
export function DotRows({ data: given, tone = "ink-you", ends, note, sort, zero, format = say, onSelect, ...rest }: DotRowsProps) {
  const order = given.map((d, i) => ({ ...d, i }))
  if (sort) order.sort((a, b) => (sort === "down" ? b.value - a.value : a.value - b.value))
  const two = order.some((d) => d.from !== undefined)
  const scene = (w: number, m: (t: string, s?: number, b?: boolean) => number): Scene => {
    const head = two && ends ? key([{ name: ends[0], tone: "slip" }, { name: ends[1], tone }], w, m) : undefined
    if (head) head.marks = head.marks.map((k, i) => (k.t === "bar" ? { t: "dot", x: k.x + 6, y: k.y + 6, r: 5, tone, open: i === 0, part: "still" } : k))
    const wide = Math.max(...order.map((d) => m(format(d.value), 15, true))) + 18
    const f = rowFrame(w, order.map((d) => d.name), m, { end: wide + (two ? 8 : 0), top: head ? head.h : 2 })
    const s = span(order.flatMap((d) => [d.value, ...(d.from === undefined ? [] : [d.from])]), zero ?? !two), x = linear(s.min, s.max, f.x0 + (two ? wide : 6), f.x1)
    const axis = bottomAxis(s.ticks, x, head ? head.h : 2, f.bottom, format, m)
    const marks: Mark[] = [...f.rules, ...axis.marks, ...(head?.marks ?? [])], words: Word[] = [...axis.words, ...(head?.words ?? [])]
    const best = note ? (note.at === "max" || note.at === "min" ? order.reduce((b, d, i) => ((note.at === "max") === (d.value > order[b].value) && d.value !== order[b].value ? i : b), 0) : order.findIndex((d) => d.name === note.at)) : -1
    const hits: Hit[] = order.map((d, i) => {
      const y = f.line(i), a = x(d.from ?? Math.max(s.min, Math.min(s.max, 0))), b = x(d.value), c = d.tone ?? tone, left = d.from !== undefined && d.value < d.from
      marks.push({ t: "line", pts: [[a, y], [b, y]], tone: c, w: 2 })
      if (d.from !== undefined) {
        marks.push({ t: "dot", x: a, y, r: 5, tone: c, open: true, z: 2 })
        words.push({ text: format(d.from), x: a + (left ? 11 : -11), y: y - SIT - 2, anchor: left ? "start" : "end", size: 14, tone: "muted", halo: true })
      }
      marks.push({ t: "dot", x: b, y, r: 6, tone: c, z: 2 })
      const text = format(d.value), tw = m(text, 15, true), vx = left ? b - 12 : b + 12
      words.push(f.name(i), { text, x: vx, y: y - SIT - 2, anchor: left ? "end" : "start", bold: true, halo: true })
      if (i === best) {
        const cx = left ? vx - tw / 2 : vx + tw / 2
        marks.push({ t: "loop", x: cx, y: y - 8, rx: tw / 2 + 7, ry: 11, part: "note", z: 3 })
        if (note?.text) {
          const nw = m(note.text, 15, true), before = b - nw - 30 > f.x0 + 4 // to the left of the dot, over the line, where there is room
          words.push({ text: note.text, x: before ? b - 16 : Math.min(w, cx + tw / 2 + 12), y: y - 9, anchor: before ? "end" : cx + tw / 2 + 12 + nw > w ? "end" : "start", tone: "blue", bold: true, late: true, halo: true })
        }
      }
      return { ...f.row(i), cx: b, cy: y - 6, title: d.name, rows: d.from === undefined ? [{ value: format(d.value) }] : [{ name: ends?.[0] ?? "From", value: format(d.from) }, { name: ends?.[1] ?? "To", value: format(d.value) }, { name: "Change", value: `${d.value > d.from ? "+" : ""}${format(d.value - d.from)}` }], behind: [{ t: "swipe", x: 0, y: y - 19, w, h: 17 }] }
    })
    return { h: f.bottom + 24, marks, words, hits }
  }
  return <Plot kind={two ? "before and after chart" : "dot chart"} scene={scene} empty={!given.length} tooltip={two} onSelect={onSelect && ((i) => onSelect(order[i].i))}
    table={{ head: two ? ["Name", ends?.[0] ?? "From", ends?.[1] ?? "To"] : ["Name", "Value"], rows: order.map((d) => (two ? [d.name, d.from === undefined ? "" : format(d.from), format(d.value)] : [d.name, format(d.value)])) }} {...rest} />
}

/* --------------------------------------------------------------- PictoChart */

export interface PictoRow { name: string; value: number; /** A Looseleaf icon or doodle by name, or your own picture: `(size) => <Picture name="apple" size={size} />`. */ icon: string | ((size: number) => React.ReactNode) }
export interface PictoChartProps extends ChartProps {
  data: readonly PictoRow[]
  /** How many things one picture stands for. Picked for you when left out. */
  per?: number
  /** What is counted: "cups". Goes into the key: "one picture is 5 cups". */
  unit?: string
  size?: number
}
/** Counts as rows of small pictures that stand on the ruled line. The last one is cut where the count ends. */
export function PictoChart({ data, per, unit = "", size = 28, format = say, animate = true, ...rest }: PictoChartProps) {
  const pick = (w: number, m: (t: string, s?: number, b?: boolean) => number) => {
    const end = Math.max(...data.map((d) => m(format(d.value), 15, true))) + 14
    const f = rowFrame(w, data.map((d) => d.name), m, { end, pitch: size + 14 })
    const fits = Math.max(1, Math.floor((f.x1 - f.x0) / (size + 3))), top = Math.max(...data.map((d) => d.value), 0)
    const each = per ?? [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 1e4, 1e5, 1e6].find((u) => top / u <= fits) ?? top / fits
    return { f, each, pitch: Math.min(size + 3, (f.x1 - f.x0) / Math.max(1, top / each)) }
  }
  const frame = React.useRef<ReturnType<typeof pick> | null>(null)
  const scene = (w: number, m: (t: string, s?: number, b?: boolean) => number): Scene => {
    const p = (frame.current = pick(w, m)), { f } = p
    const words: Word[] = data.flatMap((d, i) => [f.name(i), { text: format(d.value), x: w, y: f.line(i) - SIT, anchor: "end" as const, bold: true }])
    words.push({ text: `One picture is ${format(p.each)}${unit ? ` ${p.each === 1 ? unit.replace(/s$/, "") : unit}` : ""}`, x: f.x0, y: f.bottom + 20, size: 14, tone: "muted" })
    return { h: f.bottom + 28, marks: f.rules, words, hits: data.map((d, i) => ({ ...f.row(i), cx: f.x0 + Math.min(d.value / p.each, 3) * p.pitch, cy: f.line(i) - size, title: d.name, rows: [{ value: `${format(d.value)}${unit ? ` ${unit}` : ""}` }], behind: [{ t: "swipe", x: f.x0 - 4, y: f.line(i) - size * 0.72, w: (d.value / p.each) * p.pitch + 8, h: size * 0.66 }] })) }
  }
  return (
    <Plot kind="picture chart" scene={scene} empty={!data.length} animate={animate} table={{ head: ["Name", unit || "Count"], rows: data.map((d) => [d.name, format(d.value)]) }} {...rest}>
      {() => {
        const p = frame.current
        return p && data.map((d, i) => Array.from({ length: Math.ceil(d.value / p.each - 1e-9) }, (_, k) => {
          const part = Math.min(1, d.value / p.each - k)
          return (
            <span key={`${i}-${k}`} className={animate ? "absolute animate-pop" : "absolute"} style={{ left: p.f.x0 + k * p.pitch, top: p.f.line(i) - size + 1, width: size, height: size, animationDelay: `${i * 60 + k * 28}ms` }}>
              <span className="block" style={part < 0.999 ? { clipPath: `inset(-4px ${(1 - part) * 100}% -4px -4px)` } : undefined}>{typeof d.icon !== "string" ? d.icon(size) : d.icon in icons || resolveIconName(d.icon) in icons ? <Icon name={d.icon} size={size} tone="doodle" /> : <Doodle name={d.icon as never} size={size} />}</span>
            </span>
          )
        }))
      }}
    </Plot>
  )
}

/* ------------------------------------------------------------ WaterfallChart */

export interface WaterfallStep { name: string; /** What is added, or taken away when below zero. Leave it out on a total. */ value?: number; /** A sum so far. It is worked out. */ total?: boolean }
export interface WaterfallChartProps extends ChartProps {
  /** In order. Plus and minus amounts, and `{ name: "Left over", total: true }` where a sum belongs. */
  data: readonly WaterfallStep[]
}
/** How a start becomes an end: a receipt with a drawing beside each line. Green adds, hatched red takes away, graphite is the sum. */
export function WaterfallChart({ data, format = say, ...rest }: WaterfallChartProps) {
  let run = 0
  const steps = data.map(({ value = 0, ...d }) => { const from = d.total ? 0 : run; if (!d.total) run += value; return { ...d, value, from, to: run } })
  const signed = (d: (typeof steps)[number]) => (d.total ? format(d.to) : `${d.value > 0 ? "+" : d.value < 0 ? "−" : ""}${format(Math.abs(d.value))}`)
  const scene = (w: number, m: (t: string, s?: number, b?: boolean) => number): Scene => {
    const f = rowFrame(w, steps.map((d) => d.name), m, { end: Math.max(...steps.map((d) => m(signed(d), 15, true))) + 16 })
    const s = span(steps.flatMap((d) => [d.from, d.to])), x = linear(s.min, s.max, f.x0, f.x1), marks: Mark[] = [...f.rules], words: Word[] = []
    if (s.min < 0) marks.push({ t: "rule", x1: x(0), y1: 2, x2: x(0), y2: f.bottom, a: 0.8, z: 0 })
    const hits: Hit[] = steps.map((d, i) => {
      const y = f.line(i), h = 19, a = Math.min(x(d.from), x(d.to)), bw = Math.abs(x(d.to) - x(d.from)), last = i === steps.length - 1, text = signed(d)
      if (d.total) marks.push({ t: "bar", x: a, y: y - h, w: bw, h, tone: "pencil" })
      else if (d.value >= 0) marks.push({ t: "bar", x: a, y: y - h, w: Math.max(1, bw), h, tone: "green" })
      else marks.push({ t: "bar", x: a, y: y - h, w: Math.max(1, bw), h, tone: "slip", edge: "redfelt.fine" }, { t: "hatch", pts: rect(a, y - h, bw, h), pen: "red", gap: 5, a: 0.95 })
      if (!last) marks.push({ t: "rule", x1: x(d.to), y1: y, x2: x(d.to), y2: f.line(i + 1) - h, dash: true, pen: "pencil", z: 2 })
      words.push({ ...f.name(i), bold: d.total }, { text, x: w, y: y - SIT, anchor: "end", bold: d.total, tone: d.total ? "ink" : d.value < 0 ? "red" : "green" })
      if (d.total && last) { const tw = m(text, 15, true); marks.push({ t: "rule", x1: w - tw - 2, y1: y + 3.5, x2: w, y2: y + 3.5, pen: "ink.fine", w: 1.1, a: 1, part: "note" }, { t: "rule", x1: w - tw - 2, y1: y + 6.5, x2: w, y2: y + 6.5, pen: "ink.fine", w: 1.1, a: 1, part: "note" }) }
      return { ...f.row(i), cx: (x(d.from) + x(d.to)) / 2, cy: y - h, title: d.name, rows: d.total ? [{ value: format(d.to) }] : [{ value: signed(d) }, { name: "Leaves", value: format(d.to) }], behind: [{ t: "swipe", x: 0, y: y - h + 1, w, h: h - 2 }] }
    })
    return { h: f.bottom + 12, marks, words, hits }
  }
  return <Plot kind="step by step chart" scene={scene} empty={!data.length} table={{ head: ["Step", "Amount", "Leaves"], rows: steps.map((d) => [d.name, signed(d), format(d.to)]) }} {...rest} />
}

/* --------------------------------------------------------------- RulerChart */

export interface RulerRow { name: string; value: number; goal?: number; tone?: Tone }
export interface RulerChartProps extends ChartProps {
  data: readonly RulerRow[]
  tone?: Tone
  unit?: string
  /** Reaching the goal is good (the usual), or staying under it is: a budget. */
  goalIs?: "reach" | "under"
  max?: number
}
/** Bars measured against one real ruler. A red flag marks the goal, and a goal that was met is ticked. */
export function RulerChart({ data, tone = "tangerine", unit = "", goalIs = "reach", max, format = say, ...rest }: RulerChartProps) {
  const met = (d: RulerRow) => d.goal !== undefined && (goalIs === "reach" ? d.value >= d.goal : d.value <= d.goal)
  const scene = (w: number, m: (t: string, s?: number, b?: boolean) => number): Scene => {
    const f = rowFrame(w, data.map((d) => d.name), m, { end: 44, pitch: 40, top: 0 }), s = span([...data.flatMap((d) => [d.value, d.goal ?? 0]), max ?? 0]), top = max ?? s.max
    const x = linear(0, top, f.x0 + 4, f.x1), marks: Mark[] = [...f.rules], words: Word[] = [], ry = f.bottom + 6, rh = 30
    marks.push({ t: "bar", x: f.x0 - 4, y: ry, w: Math.min(w, f.x1 + 18) - f.x0 + 4, h: rh, tone: "kraft", r: 3, part: "still" })
    const big = s.ticks.filter((t) => t <= top), gap = x(big[1] ?? top) - x(0), fine = gap > 46 ? 10 : gap > 24 ? 5 : 2, every = Math.ceil((Math.max(...big.map((t) => m(format(t), 12))) + 8) / gap)
    big.forEach((t, k) => {
      for (let j = 0; j < (t < top ? fine : 1); j++) { const tx = x(t + (j * s.step) / fine); if (tx <= x(top) + 0.5) marks.push({ t: "rule", x1: tx, y1: ry + 1, x2: tx, y2: ry + (j === 0 ? 11 : j * 2 === fine ? 8 : 5), pen: "ink.fine", w: 0.8, a: 0.9, part: "still", z: 2 }) }
      if (k % every === 0) words.push({ text: format(t), x: x(t), y: ry + 24, anchor: "middle", size: 12 })
    })
    const hits: Hit[] = data.map((d, i) => {
      const y = f.line(i), b = x(Math.min(d.value, top)), h = 18, ok = met(d), text = format(d.value)
      marks.push({ t: "bar", x: x(0), y: y - h, w: Math.max(1, b - x(0)), h, tone: d.tone ?? tone })
      const g = d.goal === undefined ? undefined : x(d.goal), clash = g !== undefined && g > b - 2 && g < b + m(text, 15, true) + 14
      words.push(f.name(i), { text, x: clash ? g + 8 : b + 7, y: y - SIT, bold: true, halo: true })
      if (g !== undefined) marks.push({ t: "rule", x1: g, y1: y + 2, x2: g, y2: y - h - 11, pen: "redfelt", a: 1, w: 0.9, z: 3 }, { t: "area", pts: [[g, y - h - 11], [g + 10, y - h - 7.5], [g, y - h - 4]], tone: "red", a: 0.95, z: 3 })
      if (ok) marks.push({ t: "tick", x: (clash ? g + 8 : b + 7) + m(text, 15, true) + 5, y: y - 17, s: 15, part: "note", z: 3 })
      return { ...f.row(i), cx: b, cy: y - h, title: d.name, rows: [{ value: `${text} ${unit}`.trim() }, ...(d.goal === undefined ? [] : [{ name: goalIs === "reach" ? "Goal" : "Limit", value: format(d.goal) }, ...(ok ? [] : [{ name: goalIs === "reach" ? "To go" : "Over by", value: format(Math.abs(d.goal - d.value)) }])])], over: [{ t: "rule", x1: b, y1: y, x2: b, y2: ry + 11, dash: true, pen: "blue", a: 1, w: 1 }], behind: [{ t: "swipe", x: 0, y: y - h + 1, w, h: h - 2 }] }
    })
    if (unit) words.push({ text: unit, x: f.stacked ? w : f.x0 - 12, y: f.stacked ? ry + rh + 16 : ry + 20, anchor: "end", size: 13, tone: "muted" })
    return { h: ry + rh + (unit && f.stacked ? 20 : 4), marks, words, hits }
  }
  return <Plot kind="ruler chart" scene={scene} empty={!data.length} table={{ head: ["Name", unit || "Value", goalIs === "reach" ? "Goal" : "Limit", "Met"], rows: data.map((d) => [d.name, format(d.value), d.goal === undefined ? "" : format(d.goal), d.goal === undefined ? "" : met(d) ? "yes" : "no"]) }} {...rest} />
}

/* ------------------------------------------------------------- OpinionChart */

export interface OpinionRow { question: string; /** How many gave each answer, in the order of `levels`. */ counts: readonly number[] }
export interface OpinionChartProps extends ChartProps {
  data: readonly OpinionRow[]
  /** From most against to most for. Three, five or seven, with the neutral one in the middle; or an even number with none. */
  levels: readonly string[]
  /** The two sides, lowest first. */
  tones?: [Tone, Tone]
}
/** Answers on a scale. Every question is written on ruled lines, and its strip hangs from the middle: against to the left, for to the right. */
export function OpinionChart({ data, levels, tones = ["tangerine", "ink-you"], format = (v) => `${v}%`, ...rest }: OpinionChartProps) {
  const n = levels.length, mid = n % 2 ? (n - 1) / 2 : -1, half = Math.floor(n / 2)
  const look = (k: number) => (k === mid ? { tone: "slip" as Tone, a: 1 } : { tone: tones[k < n / 2 ? 0 : 1], a: [0.92, 0.5, 0.25][k < half ? k : n - 1 - k] ?? 0.25 })
  const rows = data.map((d) => { const pct = shares(d.counts).map(parseFloat); return { ...d, pct, left: pct.slice(0, half).reduce((a, b) => a + b, 0), right: pct.slice(n - half).reduce((a, b) => a + b, 0) } })
  // all figures in three short rows, mild before strong, since a taller slip would hide the next question
  const sides = (pct: number[]) => [{ name: "For", value: pct.slice(n - half).map(format).join(" + ") }, ...(mid < 0 ? [] : [{ name: levels[mid], value: format(pct[mid]) }]), { name: "Against", value: pct.slice(0, half).reverse().map(format).join(" + ") }]
  const side = (c: readonly number[], from: number, to: number) => format(Math.round((c.slice(from, to).reduce((a, b) => a + b, 0) / (c.reduce((a, b) => a + b, 0) || 1)) * 100)) // from the counts: a sum of rounded parts can be one off
  const scene = (w: number, m: (t: string, s?: number, b?: boolean) => number): Scene => {
    const k = key(levels.map((name, i) => ({ name, ...look(i) })), w, m), marks: Mark[] = [...k.marks], words: Word[] = [...k.words]
    const reachL = Math.max(1, ...rows.map((r) => r.left + (mid < 0 ? 0 : r.pct[mid] / 2))), reachR = Math.max(1, ...rows.map((r) => r.right + (mid < 0 ? 0 : r.pct[mid] / 2)))
    const pad = 44, px = (w - pad * 2) / (reachL + reachR), cx = pad + reachL * px
    let y = k.h + 2
    const hits: Hit[] = rows.map((r) => {
      const top = y
      for (const text of wrap(r.question, w, m)) { y += 25; marks.push({ t: "rule", x1: 0, y1: y, x2: w, y2: y, a: 0.45, z: 0 }); words.push({ text, x: 0, y: y - SIT }) }
      const by = y + 8, h = 22
      let x = cx - (r.left + (mid < 0 ? 0 : r.pct[mid] / 2)) * px
      const x0 = x
      r.pct.forEach((p, i) => {
        const bw = p * px, l = look(i)
        if (!p) return
        marks.push({ t: "bar", x, y: by, w: bw, h, r: 1, ...l })
        if (i === mid) marks.push({ t: "hatch", pts: rect(x + 1, by + 1, bw - 2, h - 2), gap: 6, a: 0.7 })
        if (bw > m(format(p), 13) + 10) words.push({ text: format(p), x: x + bw / 2, y: by + 16, anchor: "middle", size: 13, tone: l.a > 0.9 && l.tone === "ink-you" ? "paper" : "ink", halo: i === mid })
        x += bw
      })
      words.push({ text: side(r.counts, 0, half), x: x0 - 7, y: by + 16, anchor: "end", bold: true, size: 14 }, { text: side(r.counts, n - half, n), x: x + 7, y: by + 16, bold: true, size: 14 })
      const cut = mid >= 0 && r.pct[mid] > 0 // the middle line stops at a neutral part, so that it does not cross its figure
      marks.push({ t: "rule", x1: cx, y1: by - 6, x2: cx, y2: cut ? by : by + h + 6, pen: "ink.fine", a: 1, w: 1, z: 2 })
      if (cut) marks.push({ t: "rule", x1: cx, y1: by + h, x2: cx, y2: by + h + 6, pen: "ink.fine", a: 1, w: 1, z: 2 })
      y = by + h + 10
      return { x: 0, y: top, w, h: y - top, cx, cy: by, title: r.question, rows: sides(r.pct), over: [{ t: "brace", x: 2, y: by, h, pen: "blue" }] }
    })
    return { h: y, marks, words, hits }
  }
  return <Plot kind="opinion chart" scene={scene} empty={!data.length} table={{ head: ["Question", ...levels], rows: rows.map((r) => [r.question, ...r.pct.map(format)]) }} {...rest} />
}
