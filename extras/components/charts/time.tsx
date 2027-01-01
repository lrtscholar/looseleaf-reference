"use client"

/** Charts about time: what changed, what is planned, what may come. */
import * as React from "react"

import { Button } from "@/components/ui/button"
import { monotoneCurve } from "@/lib/ink/charts/chart-scale"
import type { TapeKind } from "@/lib/ink/paper/props"
import type { Pt } from "@/lib/ink/types"
import { cn } from "@/lib/utils"
import { apart, clip, linear, Plot, rect, say, sideAxis, SIT, span, toneAt, type ChartProps, type Hit, type Mark, type Measure, type Scene, type Tone, type Word } from "./kit"

/* --------------------------------------------------------------- SlopeChart */

export interface SlopeLine { name: string; values: readonly number[]; tone?: Tone }
export interface SlopeChartProps extends ChartProps {
  /** The moments, left to right: ["2024", "2026"]. Two for a slope, more for places in a race. */
  columns: readonly string[]
  data: readonly SlopeLine[]
  /** These are drawn in color. All others are pencil, so the eye has somewhere to go. */
  highlight?: readonly string[]
  /** Draw places (1st, 2nd, 3rd) instead of amounts. The highest value is first, unless `"low"`. */
  rank?: boolean | "low"
  height?: number
}
/** From one moment to the next, a thread for each thing. Names stand at the ends of the threads, so no key is needed. */
export function SlopeChart({ columns, data, highlight, rank, height, format = say, ...rest }: SlopeChartProps) {
  const places = columns.map((_, c) => { const o = data.map((_, i) => i).sort((a, b) => (rank === "low" ? 1 : -1) * (data[a].values[c] - data[b].values[c])); return data.map((_, i) => o.indexOf(i) + 1) })
  const lit = (d: SlopeLine) => !highlight || highlight.includes(d.name)
  const tones = new Map<string, Tone>()
  data.filter(lit).forEach((d, i) => tones.set(d.name, d.tone ?? toneAt(i)))
  const scene = (w: number, m: Measure): Scene => {
    const h = height ?? Math.max(200, data.length * 30 + 50), top = 38, bot = h - 12, last = columns.length - 1, r = 11
    const text = (d: SlopeLine, c: number) => format(d.values[c])
    const nameW = Math.min(w * 0.34, Math.max(...data.map((d) => m(d.name, 15, true)))), numW = Math.max(...data.flatMap((d) => [m(text(d, 0)), m(text(d, last))]))
    const x0 = rank ? r + 2 : numW + 14, x1 = w - nameW - (rank ? r + 10 : numW + 22), x = linear(0, last, x0, x1)
    const y = rank ? linear(1, data.length, top + r, bot - r) : linear(Math.min(...data.flatMap((d) => d.values)), Math.max(...data.flatMap((d) => d.values)), bot - 8, top + 10)
    const at = (i: number, c: number) => (rank ? y(places[c][i]) : y(data[i].values[c]))
    const gap = Math.min(18, (bot - top) / Math.max(1, data.length)), ends = apart(data.map((_, i) => at(i, last)), gap, top + 4, bot), starts = apart(data.map((_, i) => at(i, 0)), gap, top + 4, bot)
    const marks: Mark[] = columns.map((_, c) => ({ t: "rule", x1: x(c), y1: top - 8, x2: x(c), y2: h - 2, a: 0.55, z: 0 })), words: Word[] = columns.map((t, c) => ({ text: t, x: x(c), y: 18, anchor: c === 0 ? "start" : "middle", tone: "muted", size: 14 }))
    words[0].x = 0
    const hits: Hit[] = data.map((d, i) => {
      const tone = tones.get(d.name) ?? "pencil", on = tones.has(d.name), pts = columns.map((_, c) => [x(c), at(i, c)] as Pt)
      const way = rank ? monotoneCurve(pts, 5) : pts
      marks.push({ t: "line", pts: way, tone, w: rank ? (on ? 3.4 : 2) : on ? 2 : 1.1, a: on ? 1 : 0.6, z: on ? 2 : 1 })
      pts.forEach(([px, py], c) => {
        marks.push({ t: "dot", x: px, y: py, r: rank ? r : 4.5, tone: on ? tone : "slip", open: !on, edge: on ? undefined : "pencil.fine", z: 3 })
        if (rank) words.push({ text: String(places[c][i]), x: px, y: py + 5, anchor: "middle", size: 13, bold: on, tone: on && tone === "ink-you" ? "paper" : "ink" })
      })
      const ly = ends[i], lx = x1 + (rank ? r + 7 : 10)
      if (!rank) {
        words.push({ text: text(d, 0), x: x0 - 9, y: starts[i] + 5, anchor: "end", size: 14, tone: on ? "ink" : "muted" }, { text: text(d, last), x: lx, y: ly + 5, size: 14, bold: on, tone: on ? "ink" : "muted" })
        if (Math.abs(ly - at(i, last)) > 5) marks.push({ t: "rule", x1: x1 + 4, y1: at(i, last), x2: lx - 1, y2: ly, a: 0.7 })
      }
      words.push({ text: clip(d.name, nameW + 4, m), x: lx + (rank ? 0 : numW + 8), y: ly + 5, bold: on, tone: on ? "ink" : "muted" })
      const thick = 11, band = [...way.map(([a, b]) => [a, b - thick] as Pt), ...[...way].reverse().map(([a, b]) => [a, b + thick] as Pt)]
      return { x: x0 - 40, y: Math.min(...band.map((p) => p[1])), w: w - x0 + 40, h: Math.max(...band.map((p) => p[1])) - Math.min(...band.map((p) => p[1])), poly: band, also: [{ x: x1 + 2, y: ly - 9, w: w - x1, h: 18 }], cx: x(last / 2), cy: (way[Math.floor(way.length / 2)][1] + way[Math.ceil((way.length - 1) / 2)][1]) / 2, title: d.name, rows: columns.map((t, c) => ({ name: t, value: rank ? `${ordinal(places[c][i])} (${text(d, c)})` : text(d, c) })), behind: [{ t: "line", pts: way, tone: "hi", w: 9, a: 0.85 }, { t: "swipe", x: lx - 4, y: ly - 9, w: w - lx + 6, h: 18 }] }
    })
    return { h, marks, words, hits }
  }
  return <Plot kind={rank ? "chart of places" : "slope chart"} scene={scene} empty={!data.length} table={{ head: ["Name", ...columns], rows: data.map((d, i) => [d.name, ...d.values.map((v, c) => (rank ? `${ordinal(places[c][i])}, ${format(v)}` : format(v)))]) }} {...rest} />
}
const ordinal = (n: number) => `${n}${n % 100 > 10 && n % 100 < 14 ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th")}`

/* ------------------------------------------------------------ ForecastChart */

export interface ForecastPoint { label: string; value: number; /** With these two the point is a guess: it lies between them. */ low?: number; high?: number }
export interface ForecastChartProps extends ChartProps {
  data: readonly ForecastPoint[]
  tone?: Tone
  height?: number
  zero?: boolean
  goal?: { value: number; label: string }
  words?: [known: string, guess: string]
}
/** What happened is in ink. What may happen is in pencil: a dashed line in a hatched cone that says how unsure it is. */
export function ForecastChart({ data, tone = "ink-you", height = 260, zero = true, goal, words: ends = ["what happened", "our guess"], format = say, ...rest }: ForecastChartProps) {
  const guess = (d: ForecastPoint) => d.low !== undefined && d.high !== undefined, first = data.findIndex(guess), now = first < 0 ? data.length - 1 : first - 1
  const scene = (w: number, m: Measure): Scene => {
    const s = span([...data.flatMap((d) => [d.value, d.low ?? d.value, d.high ?? d.value]), ...(goal ? [goal.value] : [])], zero), x0 = Math.max(...s.ticks.map((t) => m(format(t), 13))) + 14, top = 26, bot = height - 28
    const y = linear(s.min, s.max, bot, top), x = linear(0, Math.max(1, data.length - 1), x0 + 10, w - 14), axis = sideAxis(s.ticks, y, x0, w, format)
    const marks: Mark[] = [...axis.marks], words: Word[] = [...axis.words]
    const every = Math.ceil((Math.max(...data.map((d) => m(d.label, 13))) + 10) / (x(1) - x(0)))
    data.forEach((d, i) => { if ((data.length - 1 - i) % every === 0) words.push({ text: d.label, x: i === data.length - 1 ? w : x(i), y: height - 8, anchor: i === data.length - 1 ? "end" : "middle", size: 13, tone: "muted" }) })
    const known = data.slice(0, now + 1).map((d, i) => [x(i), y(d.value)] as Pt)
    if (known.length > 1) marks.push({ t: "line", pts: known, tone, w: 2, z: 2 })
    known.forEach(([a, b], i) => { if (known.length < 20 || i === known.length - 1) marks.push({ t: "dot", x: a, y: b, r: i === known.length - 1 ? 5 : 3.2, tone, z: 3 }) })
    if (first > 0) {
      const from = known[now], rest = data.slice(first), up: Pt[] = [from, ...rest.map((d, i) => [x(first + i), y(d.high!)] as Pt)], down: Pt[] = [from, ...rest.map((d, i) => [x(first + i), y(d.low!)] as Pt)]
      marks.push({ t: "hatch", pts: [...up, ...[...down].reverse()], gap: 6, a: 0.55 }, { t: "line", pts: up, tone: "pencil", w: 0.9 }, { t: "line", pts: down, tone: "pencil", w: 0.9 }, { t: "line", pts: [from, ...rest.map((d, i) => [x(first + i), y(d.value)] as Pt)], tone: "pencil", dash: "dashed", w: 1.7, z: 2 })
      marks.push({ t: "rule", x1: from[0], y1: top - 12, x2: from[0], y2: bot, dash: true, pen: "blue.fine", a: 0.9 })
      if (from[0] - m(ends[0], 14) > x0) words.push({ text: ends[0], x: from[0] - 8, y: 14, anchor: "end", size: 14 })
      words.push({ text: ends[1], x: Math.min(from[0] + 8, w - m(ends[1], 14)), y: 14, size: 14, tone: "muted" })
    }
    if (goal) { marks.push({ t: "rule", x1: x0, y1: y(goal.value), x2: w, y2: y(goal.value), pen: "redfelt.fine", dash: true, a: 1, z: 2 }); words.push({ text: goal.label, x: x0 + 8, y: y(goal.value) - 5, tone: "red", size: 14, halo: true }) }
    const step = x(1) - x(0)
    const hits: Hit[] = data.map((d, i) => ({ x: x(i) - step / 2, y: 0, w: step, h: height, cx: x(i), cy: y(d.high ?? d.value), title: d.label, rows: guess(d) ? [{ name: "Likely", value: format(d.value) }, { name: "Between", value: `${format(d.low!)} and ${format(d.high!)}` }] : [{ value: format(d.value) }], over: [...(guess(d) ? [{ t: "rule" as const, x1: x(i), y1: y(d.high!), x2: x(i), y2: y(d.low!), pen: "ink" as const, a: 1, w: 1 }] : [{ t: "rule" as const, x1: x(i), y1: y(d.value), x2: x(i), y2: bot, dash: true }]), { t: "loop", x: x(i), y: y(d.value), rx: 9, ry: 9, pen: "ink" }] }))
    return { h: height, marks, words, hits }
  }
  return <Plot kind="forecast chart" scene={scene} empty={!data.length} table={{ head: ["When", "Value", "Low", "High"], rows: data.map((d) => [d.label, `${format(d.value)}${guess(d) ? " (a guess)" : ""}`, d.low === undefined ? "" : format(d.low), d.high === undefined ? "" : format(d.high)]) }} {...rest} />
}

/* ------------------------------------------------------------- TapeTimeline */

export interface TapeItem { name: string; /** "2027-01-04", both days included. Leave `end` out for a single moment. */ start: string; end?: string; tone?: Tone; kind?: TapeKind; done?: boolean }
export interface TapeTimelineProps extends ChartProps {
  data: readonly TapeItem[]
  /** Days before it are hatched, and a blue line stands on it. */
  today?: string
  from?: string
  to?: string
  locale?: string
  /** Lets people slide a strip along, or move it with Shift and the arrow keys. */
  onMove?: (index: number, start: string, end: string | undefined) => void
}
const DAY = 864e5
const day = (s: string) => Math.round(Date.parse(`${s.slice(0, 10)}T00:00:00Z`) / DAY), iso = (d: number) => new Date(d * DAY).toISOString().slice(0, 10)
/** A plan made of strips of tape, each under its own ruled line with the name on it. */
export function TapeTimeline({ data, today, from, to, locale = "en", onMove, seed, ...rest }: TapeTimelineProps) {
  const [pull, setPull] = React.useState<{ i: number; days: number } | null>(null)
  const scale = React.useRef(1)
  const d0 = from ? day(from) : Math.min(...data.map((d) => day(d.start)), today ? day(today) : Infinity) - 1, d1 = to ? day(to) + 1 : Math.max(...data.map((d) => day(d.end ?? d.start)), today ? day(today) : -Infinity) + 2
  const date = (d: number, o: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" }) => new Date(d * DAY).toLocaleDateString(locale, { ...o, timeZone: "UTC" })
  const scene = (w: number, m: Measure): Scene => {
    const x = linear(d0, d1, 0, w), px = (scale.current = w / (d1 - d0)), top = 28, pitch = 46, bottom = top + pitch * data.length + 4, marks: Mark[] = [], words: Word[] = []
    const wide = m("28 Sept", 13) + 14, step = [1, 2, 7, 14, 28, 56, 91, 182, 364].find((n) => n * px >= wide) ?? 728, mondays = step >= 7 ? ((4 - d0) % 7 + 7) % 7 : 0 // weeks begin on a Monday
    for (let d = d0 + mondays; d <= d1; d += step) { marks.push({ t: "rule", x1: x(d), y1: top - 6, x2: x(d), y2: bottom, a: 0.35, z: 0 }); if (x(d) + m(date(d), 13) < w) words.push({ text: date(d), x: x(d) + 1, y: 14, size: 13, tone: "muted" }) }
    if (today) {
      const t = x(day(today)), past = Math.max(0, Math.min(w, t))
      if (past > 2) marks.push({ t: "hatch", pts: rect(0, top, past, bottom - top), gap: 9, a: 0.28, z: 0, part: "still" })
      if (t >= 0 && t <= w) { marks.push({ t: "rule", x1: t, y1: top - 8, x2: t, y2: bottom + 2, pen: "blue", a: 1, w: 1, z: 3 }); words.push({ text: "today", x: Math.max(18, Math.min(w - 18, t)), y: bottom + 16, anchor: "middle", size: 13, tone: "blue", bold: true }) }
    }
    const hits: Hit[] = data.map((d, i) => {
      const shift = pull?.i === i ? pull.days : 0, s = day(d.start) + shift, e = day(d.end ?? d.start) + shift, a = x(s), b = x(e + 1), line = top + pitch * i + 24, tone = d.tone ?? toneAt(i)
      const name = clip(d.name, w - 24, m), nw = m(name) + (d.done ? 20 : 0), nx = Math.max(0, Math.min(Math.max(0, a), w - nw - 2))
      marks.push({ t: "rule", x1: 0, y1: line, x2: w, y2: line, a: 0.4, z: 0 })
      if (d.end) marks.push({ t: "tape", x: a, y: line + 3, w: b - a, h: 15, tone, kind: d.kind, z: 2 })
      else marks.push({ t: "dot", x: (a + b) / 2, y: line + 10, r: 7, tone, shape: "diamond", z: 2 }, { t: "dot", x: (a + b) / 2, y: line + 10, r: 2.4, tone, z: 2 })
      if (d.done) marks.push({ t: "tick", x: nx + nw - 15, y: line - 17, s: 14, z: 3 })
      words.push({ text: name, x: nx, y: line - SIT, halo: true, tone: d.done ? "muted" : "ink" })
      const days = e - s + 1
      return { x: Math.min(a, nx) - 4, y: line - 20, w: Math.max(b, nx + nw) - Math.min(a, nx) + 8, h: 42, cx: (Math.max(0, a) + Math.min(w, b)) / 2, cy: line, title: d.name, rows: d.end ? [{ name: "From", value: date(s) }, { name: "To", value: date(e) }, { value: `${days} ${days === 1 ? "day" : "days"}${d.done ? ", done" : ""}` }] : [{ value: date(s) }], behind: [{ t: "swipe", x: nx - 4, y: line - 18, w: nw + 8, h: 17 }] }
    })
    return { h: bottom + (today ? 20 : 2), marks, words, hits }
  }
  const move = (i: number, days: number) => { const d = data[i]; if (days) onMove?.(i, iso(day(d.start) + days), d.end && iso(day(d.end) + days)) }
  return <Plot kind="timeline" scene={scene} empty={!data.length} seed={seed} hint={onMove ? "Shift with the left or right arrow key moves a strip by one day." : undefined}
    onDrag={onMove && ((i, dx, _dy, done) => { const days = Math.round(dx / scale.current); if (done) { setPull(null); move(i, days) } else setPull({ i, days }) })}
    onKey={onMove && ((k, i, shift) => (shift && i != null && (k === "ArrowLeft" || k === "ArrowRight") ? (move(i, k === "ArrowLeft" ? -1 : 1), true) : false))}
    table={{ head: ["Name", "From", "To", "Done"], rows: data.map((d) => [d.name, date(day(d.start)), d.end ? date(day(d.end)) : "", d.done ? "yes" : "no"]) }} {...rest} />
}

/* ---------------------------------------------------------------- GuessLine */

export interface GuessLineProps extends ChartProps {
  data: readonly { label: string; value: number }[]
  /** How many points are shown before people draw the rest. */
  given: number
  height?: number
  max?: number
  onReveal?: (guess: number[]) => void
  /** Words under the chart once the truth is out. Gets how far off the guess was, on average. */
  verdict?: (off: number) => string
}
/** People draw what they think happened, in blue because blue is you. Then the ink shows what did. */
export function GuessLine({ data, given, height = 260, max, onReveal, format = say, verdict, className, ...rest }: GuessLineProps) {
  const [mine, setMine] = React.useState<(number | null)[]>(() => data.map(() => null)), [shown, setShown] = React.useState(false)
  const geo = React.useRef({ i: (_x: number): number => 0, v: (_y: number): number => 0 }), lastAt = React.useRef<number | null>(null)
  const open = data.length - given, drawn = mine.filter((v) => v !== null).length, s = span([...data.map((d) => d.value), max ?? 0]), top = max ?? s.max
  const scene = (w: number, m: Measure): Scene => {
    const x0 = Math.max(...s.ticks.map((t) => m(format(t), 13))) + 14, bot = height - 28, y = linear(s.min, top, bot, 16), x = linear(0, data.length - 1, x0 + 12, w - 54), axis = sideAxis(s.ticks.filter((t) => t <= top), y, x0, w, format)
    geo.current = { i: (px) => Math.max(given, Math.min(data.length - 1, Math.round(((px - x0 - 12) / (w - 66 - x0)) * (data.length - 1)))), v: (py) => Math.max(s.min, Math.min(top, s.min + ((bot - py) / (bot - 16)) * (top - s.min))) }
    const marks: Mark[] = [...axis.marks], words: Word[] = [...axis.words], every = Math.ceil((Math.max(...data.map((d) => m(d.label, 13))) + 8) / (x(1) - x(0)))
    data.forEach((d, i) => { if (i % every === 0) words.push({ text: d.label, x: x(i), y: height - 8, anchor: "middle", size: 13, tone: "muted" }) })
    const truth = data.map((d, i) => [x(i), y(d.value)] as Pt), known = truth.slice(0, given), from = known[given - 1]
    marks.push({ t: "line", pts: known, tone: "ink", w: 1.9, z: 2, part: "still" }, { t: "dot", x: from[0], y: from[1], r: 4.5, tone: "ink", z: 3, part: "still" })
    const guess: Pt[] = [from, ...mine.flatMap((v, i) => (v === null ? [] : [[x(i), y(v)] as Pt]))]
    if (guess.length > 1) marks.push({ t: "line", pts: guess, tone: "ink-you", w: 2.2, z: 2, part: "still" })
    if (!shown && drawn < open) marks.push({ t: "dashbox", x: from[0] + 8, y: 12, w: w - from[0] - 50, h: bot - 14, pen: "blue.fine", part: "still" })
    if (!shown && !drawn) words.push({ text: "draw the rest here", x: (from[0] + w) / 2 - 16, y: height / 2 - 6, anchor: "middle", tone: "blue", halo: true })
    const end = mine[data.length - 1]
    if (end !== null && end !== undefined) { // the names stand at the ends of the lines, and step aside for each other
      const t = truth[data.length - 1][1], u = y(end), gap = shown ? Math.max(0, 17 - Math.abs(t - u)) / 2 : 0, up = u <= t ? -1 : 1
      words.push({ text: "you", x: x(data.length - 1) + 9, y: u + 5 + up * gap, size: 14, tone: "blue", bold: true })
      if (shown) words.push({ text: "in fact", x: x(data.length - 1) + 9, y: t + 5 - up * gap, size: 14, bold: true })
    }
    const hits: Hit[] = data.slice(given).map((d, k) => {
      const i = given + k, v = mine[i], gap = x(1) - x(0)
      return { x: x(i) - gap / 2, y: 0, w: gap, h: height, cx: x(i), cy: y(v ?? (top + s.min) / 2), title: d.label, rows: [{ name: "You", value: v === null ? "not drawn yet" : format(Math.round(v * 10) / 10) }, ...(shown ? [{ name: "In fact", value: format(d.value) }] : [])], over: [{ t: "loop", x: x(i), y: y(v ?? (top + s.min) / 2), rx: 8, ry: 8, pen: "blue" }] }
    })
    return { h: height, marks, words, hits }
  }
  const put = (i: number, v: number) => setMine((old) => { const next = [...old], j = lastAt.current, w = j === null || next[j] === null ? null : next[j]!; next[i] = v; if (j !== null && w !== null) for (let k = Math.min(i, j) + 1; k < Math.max(i, j); k++) next[k] = w + ((v - w) * (k - j)) / (i - j); return next })
  const off = shown ? mine.reduce<number>((a, v, i) => a + (v === null ? 0 : Math.abs(v - data[i].value)), 0) / open : 0
  return (
    <div className={cn("grid gap-3", className)}>
      <div className="relative">
        <Plot kind="chart you draw on" scene={scene} empty={!data.length} animate={false} hint="Use left and right to pick a point, and up and down to draw it higher or lower."
          onPen={shown ? undefined : (px, py, phase) => { if (phase === "up") { lastAt.current = null; return } const i = geo.current.i(px); put(i, geo.current.v(py)); lastAt.current = i }}
          onKey={shown ? undefined : (k, a) => { if (a == null || (k !== "ArrowUp" && k !== "ArrowDown")) return false; const i = given + a, v = mine[i] ?? mine[i - 1] ?? data[given - 1].value; lastAt.current = null; put(i, Math.max(s.min, Math.min(top, v + (k === "ArrowUp" ? 1 : -1) * (s.step / 5)))); return true }}
          table={{ head: ["When", "Value", "You drew"], rows: data.map((d, i) => [d.label, i < given || shown ? format(d.value) : "hidden until you are done", mine[i] === null ? "" : format(Math.round(mine[i]! * 10) / 10)]) }} {...rest} />
        {shown ? <Truth data={data} given={given} s={[s.min, top]} ticks={s.ticks} height={height} format={format} /> : null}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {shown ? <Button variant="outline" onClick={() => { setShown(false); setMine(data.map(() => null)) }}>Try again</Button>
          : <Button disabled={drawn < open} onClick={() => { setShown(true); onReveal?.(mine.slice(given) as number[]) }}>Show me</Button>}
        <p role="status" className="font-hand">{shown ? (verdict?.(off) ?? `You were off by ${format(Math.round(off * 10) / 10)} on average.`) : drawn < open ? `${open - drawn} ${open - drawn === 1 ? "point" : "points"} left to draw` : "Ready?"}</p>
      </div>
    </div>
  )
}
/** The true line, inked over the guess from left to right. */
function Truth({ data, given, s, ticks, height, format }: { data: GuessLineProps["data"]; given: number; s: [number, number]; ticks: number[]; height: number; format: (v: number) => string }) {
  const scene = (w: number, m: Measure): Scene => {
    const x0 = Math.max(...ticks.map((t) => m(format(t), 13))) + 14, y = linear(s[0], s[1], height - 28, 16), x = linear(0, data.length - 1, x0 + 12, w - 54), pts = data.slice(given - 1).map((d, i) => [x(given - 1 + i), y(d.value)] as Pt)
    return { h: height, words: [], hits: [], marks: [{ t: "line", pts, tone: "ink", w: 1.9 }, ...pts.slice(1).map(([a, b]): Mark => ({ t: "dot", x: a, y: b, r: 3.4, tone: "ink", z: 2 }))] }
  }
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0"><Plot kind="answer" label="" scene={scene} table={{ head: [], rows: [] }} /></div>
}

/* -------------------------------------------------------------- SmallCharts */

export interface SmallChartsProps extends Omit<ChartProps, "onSelect"> {
  data: readonly { name: string; values: readonly number[]; tone?: Tone }[]
  /** One label for each value, shared by all. */
  labels: readonly string[]
  tone?: Tone
  min?: number
  height?: number
  onSelect?: (index: number, name: string) => void
}
/** The same small chart many times, all on one scale. Point at a day in one and you see that day in every one. */
export function SmallCharts({ data, labels, tone = "ink-you", min = 150, height = 84, format = say, label, description, onSelect, className, ...rest }: SmallChartsProps) {
  const [at, setAt] = React.useState<number | null>(null), [cols, setCols] = React.useState(1)
  const fit = React.useCallback((el: HTMLDivElement | null) => {
    if (!el) return
    const ro = new ResizeObserver(() => { const most = Math.max(1, Math.min(data.length, Math.floor((el.clientWidth + 24) / (min + 24)))), holes = (c: number) => (c - (data.length % c)) % c; setCols([most, most - 1, most - 2].filter((c) => c > 0).reduce((a, c) => (holes(c) < holes(a) ? c : a), most)) })
    ro.observe(el)
    return () => ro.disconnect()
  }, [data.length, min])
  const s = span(data.flatMap((d) => d.values), true, 3)
  return (
    <div ref={fit} role="group" aria-label={label} className={cn("grid gap-x-6 gap-y-4", className)} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {description ? <p className="sr-only">{description}</p> : null}
      {data.map((d, i) => {
        const best = d.values.indexOf(Math.max(...d.values))
        const scene = (w: number, m: Measure): Scene => {
          const line = 22, bot = line + height, x = linear(0, labels.length - 1, 5, w - 5), y = linear(s.min, s.max, bot - 2, line + 12), pts = d.values.map((v, k) => [x(k), y(v)] as Pt), c = d.tone ?? tone, k = at ?? d.values.length - 1, fig = format(d.values[k])
          return {
            h: bot + 20,
            marks: [{ t: "rule", x1: 0, y1: line, x2: w, y2: line, a: 0.5, z: 0 }, { t: "rule", x1: 0, y1: y(Math.max(0, s.min)), x2: w, y2: y(Math.max(0, s.min)), pen: "ink.fine", a: 0.8, z: 0 }, { t: "area", pts: [[pts[0][0], y(Math.max(0, s.min))], ...pts, [pts[pts.length - 1][0], y(Math.max(0, s.min))]], tone: c, a: 0.18 }, { t: "line", pts, tone: c, w: 1.6, z: 2 }, { t: "dot", x: pts[best][0], y: pts[best][1], r: 3.2, tone: c, z: 3 }],
            words: [{ text: clip(d.name, w - m(fig, 15, true) - 10, m), x: 0, y: line - SIT }, { text: fig, x: w, y: line - SIT, anchor: "end", bold: true }, { text: at == null ? labels[0] : labels[at], x: at == null ? 0 : Math.max(m(labels[at], 12) / 2, Math.min(w - m(labels[at], 12) / 2, x(at))), y: bot + 15, size: 12, tone: "muted", anchor: at == null ? "start" : "middle" }, ...(at == null ? [{ text: labels[labels.length - 1], x: w, y: bot + 15, size: 12, tone: "muted" as const, anchor: "end" as const }] : [])],
            hits: d.values.map((v, k2) => ({ x: x(k2) - w / labels.length / 2, y: 0, w: w / labels.length, h: bot + 20, cx: pts[k2][0], cy: pts[k2][1], title: `${d.name}, ${labels[k2]}`, rows: [{ value: format(v) }], over: [{ t: "rule", x1: pts[k2][0], y1: line + 2, x2: pts[k2][0], y2: bot, dash: true }, { t: "dot", x: pts[k2][0], y: pts[k2][1], r: 4.5, tone: c, z: 2 }] })),
          }
        }
        return <Plot key={d.name} kind="small line chart" label={d.name} scene={scene} active={at} onActive={setAt} tooltip={false} onSelect={onSelect && (() => onSelect(i, d.name))} table={{ head: ["When", "Value"], rows: labels.map((t, k) => [t, format(d.values[k])]) }} {...rest} />
      })}
    </div>
  )
}
