"use client"

/** Charts where every person or thing is its own dot or note. */
import * as React from "react"

import type { Accent } from "@/lib/ink/types"
import { bottomAxis, clip, linear, Plot, say, SIT, span, type ChartProps, type Hit, type Mark, type Measure, type Scene, type Tone, type Word } from "./kit"

/* ----------------------------------------------------------------- DotPlot */

export interface DotGroup { name: string; values: readonly number[]; tone?: Tone; /** One more dot, in blue, for the reader. */ you?: number }
export interface DotPlotProps extends ChartProps {
  data: readonly DotGroup[]
  tone?: Tone
  unit?: string
  /** Marks the middle value and the middle half. On by default. */
  summary?: boolean
  size?: number
  zero?: boolean
  youText?: string
}
export const quantile = (sorted: readonly number[], q: number) => { const k = (sorted.length - 1) * q, a = Math.floor(k); return sorted[a] + ((sorted[a + 1] ?? sorted[a]) - sorted[a]) * (k - a) }
/** Every answer is a dot that stands on the line, so nothing hides behind an average. A stroke marks the middle one, a pencil bar the middle half. */
export function DotPlot({ data, tone = "teal", unit = "", summary = true, size = 9, zero = false, youText = "you", format = say, ...rest }: DotPlotProps) {
  const stats = data.map((d) => { const v = [...d.values].sort((a, b) => a - b); return { v, mid: quantile(v, 0.5), lo: quantile(v, 0.25), hi: quantile(v, 0.75) } })
  const scene = (w: number, m: Measure): Scene => {
    const s = span(data.flatMap((d) => [...d.values, ...(d.you === undefined ? [] : [d.you])]), zero, w < 420 ? 4 : 6), x = linear(s.min, s.max, 10, w - 10), marks: Mark[] = [], words: Word[] = [], hits: Hit[] = []
    let y = 0
    data.forEach((d, g) => {
      const top = y, st = stats[g], n = st.v.length, r = Math.min(size / 2, Math.max(2, (w * 0.5) / n + 1.5)), put: [number, number][] = []
      for (const v of st.v) { let h = r + 1; const px = x(v); for (const near = put.filter((p) => Math.abs(p[0] - px) < r * 2).sort((a, b) => a[1] - b[1]); ; ) { const hit = near.find((p) => Math.hypot(p[0] - px, p[1] - h) < r * 2 - 0.01); if (!hit) break; h = hit[1] + Math.sqrt(Math.max(0, (r * 2) ** 2 - (hit[0] - px) ** 2)) } put.push([px, h]) }
      const tall = Math.max(...put.map((p) => p[1])) + r, name = top + 22, line = name + Math.max(34, tall + (d.you === undefined ? 10 : 34))
      marks.push({ t: "rule", x1: 0, y1: name, x2: w, y2: name, a: 0.35, z: 0 }, { t: "rule", x1: 0, y1: line, x2: w, y2: line, pen: "ink.fine", a: 0.8, z: 0 })
      const mid = `middle ${format(st.mid)}${unit ? ` ${unit}` : ""}`
      words.push({ text: clip(d.name, w - m(mid, 14) - 12, m), x: 0, y: name - SIT, bold: true }, { text: mid, x: w, y: name - SIT, anchor: "end", size: 14, tone: "muted" })
      put.forEach(([px, h]) => marks.push({ t: "dot", x: px, y: line - h, r: r - 0.4, tone: d.tone ?? tone, z: 1 }))
      if (summary && n > 2) marks.push({ t: "bar", x: x(st.lo), y: line + 4, w: Math.max(2, x(st.hi) - x(st.lo)), h: 5, tone: "pencil", a: 0.45, edge: "pencil.fine", r: 2, z: 2 }, { t: "rule", x1: x(st.mid), y1: line - 5, x2: x(st.mid), y2: line + 13, pen: "ink", a: 1, w: 1.5, z: 3 })
      if (d.you !== undefined) {
        const px = x(d.you), near = put.filter((p) => Math.abs(p[0] - px) < r * 3).map((p) => p[1]), h = Math.max(0, ...near) + (near.length ? r : 0) + r + 2, half = m(youText, 15, true) / 2, tx = Math.max(half, Math.min(w - half, px)), over = Math.max(h, ...put.filter((p) => Math.abs(p[0] - tx) < half + r).map((p) => p[1])) + r + 7
        marks.push({ t: "dot", x: px, y: line - h, r: r + 1, tone: "ink-you", z: 2 })
        if (over - h > r * 2 + 8) marks.push({ t: "rule", x1: px, y1: line - over + 3, x2: px, y2: line - h - r - 2, pen: "blue.fine", a: 1, z: 2 })
        words.push({ text: youText, x: tx, y: line - over, anchor: "middle", tone: "blue", bold: true, halo: true, late: true })
      }
      y = line + 20
      hits.push({ x: 0, y: top, w, h: y - top, cx: x(st.mid), cy: line - tall, title: `${d.name} (${n})`, rows: [{ name: "Middle", value: format(st.mid) }, { name: "Middle half", value: `${format(st.lo)} to ${format(st.hi)}` }, { name: "All", value: `${format(st.v[0])} to ${format(st.v[n - 1])}` }, ...(d.you === undefined ? [] : [{ name: "You", value: format(d.you) }])], behind: [{ t: "swipe", x: x(st.lo) - 1, y: line - tall - 3, w: x(st.hi) - x(st.lo) + 2, h: tall + 3, a: 0.5 }] })
    })
    const axis = bottomAxis(s.ticks, x, 4, y - 6, format, m)
    return { h: y + (unit ? 28 : 16), marks: [...axis.marks, ...marks], words: [...words, ...axis.words, ...(unit ? [{ text: unit, x: w, y: y + 26, anchor: "end" as const, size: 13, tone: "muted" as const }] : [])], hits }
  }
  return <Plot kind="dot plot" scene={scene} empty={!data.some((d) => d.values.length)} table={{ head: ["Group", "Count", "Lowest", "Middle", "Highest"], rows: data.map((d, i) => [d.name, d.values.length, format(stats[i].v[0]), format(stats[i].mid), format(stats[i].v.at(-1)!)]) }} {...rest} />
}

/* ------------------------------------------------------------ QuadrantBoard */

export interface QuadrantNote { name: string; /** 0 to 1, from the left and from the bottom. */ x: number; y: number; tone?: Accent }
export interface QuadrantBoardProps extends Omit<ChartProps, "format"> {
  data: readonly QuadrantNote[]
  /** What runs across and what runs up, lowest first: [["little work", "a lot of work"], ["small gain", "big gain"]]. */
  axes: [[string, string], [string, string]]
  /** Names of the four corners: top left, top right, bottom left, bottom right. */
  corners?: [string, string, string, string]
  height?: number
  /** Lets people move notes, by hand or with Shift and the arrow keys. */
  onMove?: (index: number, x: number, y: number) => void
}
const STICKY: Accent[] = ["lemon", "sky", "bubblegum", "grass", "tangerine"]
/** Two questions, four corners, and notes you can push around: what to do first, who to ask, what to drop. */
export function QuadrantBoard({ data, axes, corners, height = 360, onMove, ...rest }: QuadrantBoardProps) {
  const [pull, setPull] = React.useState<{ i: number; dx: number; dy: number } | null>(null), board = React.useRef({ w: 1, h: 1 })
  const keep = (v: number) => Math.max(0, Math.min(1, v))
  const scene = (w: number, m: Measure): Scene => {
    const top = 24, bot = height - 24, x = linear(0, 1, 6, w - 6), y = linear(0, 1, bot, top), marks: Mark[] = [], words: Word[] = []
    board.current = { w: w - 12, h: bot - top }
    marks.push({ t: "arrow", x1: 2, y1: y(0.5), x2: w - 2, y2: y(0.5), pen: "ink", curve: 0, z: 0 }, { t: "arrow", x1: x(0.5), y1: bot + 2, x2: x(0.5), y2: top - 4, pen: "ink", curve: 0, z: 0 })
    words.push({ text: axes[1][1], x: x(0.5), y: 14, anchor: "middle", size: 14, tone: "muted" }, { text: axes[1][0], x: x(0.5), y: height - 6, anchor: "middle", size: 14, tone: "muted" }, { text: axes[0][0], x: 2, y: y(0.5) + 18, size: 14, tone: "muted" }, { text: axes[0][1], x: w - 2, y: y(0.5) + 18, anchor: "end", size: 14, tone: "muted" })
    corners?.forEach((t, i) => words.push({ text: t, x: i % 2 ? w - 2 : 2, y: i < 2 ? top + 16 : bot - 6, anchor: i % 2 ? "end" : "start", bold: true, size: 17 }))
    const hits: Hit[] = data.map((d, i) => {
      const held = pull?.i === i, px = x(keep(d.x + (held ? pull.dx : 0))), py = y(keep(d.y + (held ? pull.dy : 0))), name = clip(d.name, w * 0.42, m, 14), nw = m(name, 14) + 30, left = px + nw > w, nx = left ? px - nw + 8 : px - 8, z = held ? 99 : 2 + i * 2 // each note covers the ones before it
      marks.push({ t: "area", pts: [[nx + 2, py - 9], [nx + nw + 1, py - 9], [nx + nw + (held ? 5 : 2), py + (held ? 19 : 15)], [nx + 2, py + (held ? 18 : 15)]], tone: "ink", a: 0.16, z }, { t: "bar", x: nx, y: py - 13, w: nw, h: 26, tone: d.tone ?? STICKY[i % 5], cover: true, edge: false, r: 1, z: z + 1 }, { t: "dot", x: px, y: py, r: 3.6, tone: "red", z: z + 1 }, { t: "word", text: name, x: left ? nx + 8 : px + 10, y: py + 5, size: 14, z: z + 1 })
      const corner = corners?.[(d.y >= 0.5 ? 0 : 2) + (d.x >= 0.5 ? 1 : 0)]
      return { x: nx - 3, y: py - 20, w: nw + 6, h: 40, cx: px, cy: py - 12, title: d.name, rows: [...(corner ? [{ value: corner }] : []), { name: `${axes[0][0]} to ${axes[0][1]}`, value: `${Math.round(d.x * 100)}%` }, { name: `${axes[1][0]} to ${axes[1][1]}`, value: `${Math.round(d.y * 100)}%` }], over: [{ t: "dashbox", x: nx - 4, y: py - 17, w: nw + 8, h: 34, pen: "ink" }] }
    })
    return { h: height, marks, words, hits }
  }
  const put = (i: number, dx: number, dy: number) => onMove?.(i, keep(data[i].x + dx), keep(data[i].y + dy))
  return <Plot kind="two by two" dragAxis="both" scene={scene} empty={!data.length} tooltip={!pull} hint={onMove ? "Shift with an arrow key moves a note." : undefined}
    onDrag={onMove && ((i, dx, dy, done) => { const a = dx / board.current.w, b = -dy / board.current.h; if (done) { setPull(null); if (a || b) put(i, a, b) } else setPull({ i, dx: a, dy: b }) })}
    onKey={onMove && ((k, i, shift) => { const d = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, 0.05], ArrowDown: [0, -0.05] }[k]; if (!shift || i == null || !d) return false; put(i, d[0], d[1]); return true })}
    table={{ head: ["Note", `${axes[0][0]} to ${axes[0][1]}`, `${axes[1][0]} to ${axes[1][1]}`], rows: data.map((d) => [d.name, `${Math.round(d.x * 100)}%`, `${Math.round(d.y * 100)}%`]) }} {...rest} />
}
