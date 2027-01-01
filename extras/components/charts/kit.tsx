"use client"

/**
 * The drawing board under every chart in this folder. A chart is one pure function, `scene(w, measure)`, that answers:
 * how tall am I, which marks are drawn, which words are written, and what can be pointed at.
 * `Plot` does the rest: size, ink, words on their baseline, tooltip, arrow keys, drag, the hidden table for screen readers.
 * To invent a chart type of your own, write a scene. See guide/charts.md, "Make your own type".
 */
import * as React from "react"

import { ChartSwatch } from "@/components/ui/chart"
import { Paper } from "@/components/ui/paper"
import { formatNumber, niceScale } from "@/lib/ink/charts/chart-scale"
import { SLOT_KEYS, type Dash, type MarkerShape, type Pattern } from "@/lib/ink/charts/chart-types"
import { flatFill, hatch, solidFill } from "@/lib/ink/fills"
import { densify, inside, roundRectPoly } from "@/lib/ink/geom"
import type { PaintKey } from "@/lib/ink/paint"
import { tape, type TapeKind } from "@/lib/ink/paper/props"
import { useInk, useMergedRef } from "@/lib/ink/react"
import { defineRecipe } from "@/lib/ink/recipes"
import { drawMarker, drawPolyline, patternFill } from "@/lib/ink/recipes/chart-ink/parts"
import { arrow, box, bracket, check, dashedBox, focusRing, line, loop } from "@/lib/ink/shapes"
import type { PenName, Pt } from "@/lib/ink/types"
import { cn } from "@/lib/utils"

/** Five colors that stay apart for color-blind readers too, in this order. Give a thing one and keep it. */
export const CHART_TONES = ["ink-you", "tangerine", "teal", "grape", "tomato"] as const satisfies readonly PaintKey[]
export type Tone = PaintKey
export const toneAt = (i: number): Tone => CHART_TONES[i % CHART_TONES.length]
/** From the sixth thing on the colors come round again, so these pencil patterns are laid over them. */
export const patternAt = (i: number): Pattern => (["solid", "hatch", "dots", "cross"] as const)[Math.floor(i / CHART_TONES.length) % 4]

/** Letters stand this far above their ruled line, at every size. The notebook and the index card do the same. */
export const SIT = 2.5
export const TEXT = 15

type Box4 = { x: number; y: number; w: number; h: number }
/** `z` draws later marks over earlier ones. `part: "note"` pops on after the rest has been drawn. */
export type Mark = { z?: number; part?: "wipe" | "note" | "still" | "pulse" } & (
  | { t: "rule"; x1: number; y1: number; x2: number; y2: number; pen?: PenName; w?: number; a?: number; dash?: boolean }
  | { t: "line"; pts: Pt[]; tone: Tone; w?: number; dash?: Dash; a?: number }
  | ({ t: "bar"; tone: Tone; pattern?: Pattern; a?: number; edge?: PenName | false; r?: number; /** Covers what lies under it. Marker is see-through without this. */ cover?: boolean } & Box4)
  | { t: "area"; pts: Pt[]; tone: Tone; a?: number; pattern?: Pattern }
  | { t: "hatch"; pts: Pt[]; pen?: PenName; gap?: number; a?: number; angle?: number }
  | { t: "dot"; x: number; y: number; r: number; tone: Tone; open?: boolean; shape?: MarkerShape; edge?: PenName }
  | ({ t: "swipe"; a?: number } & Box4)
  | { t: "loop"; x: number; y: number; rx: number; ry: number; pen?: PenName }
  | { t: "arrow"; x1: number; y1: number; x2: number; y2: number; pen?: PenName; curve?: number }
  | { t: "tick"; x: number; y: number; s: number; pen?: PenName }
  | { t: "brace"; x: number; y: number; h: number; dir?: 1 | -1; pen?: PenName }
  | ({ t: "dashbox"; pen?: PenName } & Box4)
  /** A word that belongs to a mark and can be covered by later ones. All others go in `words`, which lie on top. */
  | { t: "word"; text: string; x: number; y: number; size?: number }
  | ({ t: "tape"; tone: Tone; kind?: TapeKind } & Box4)
)

/** Words. `y` is the baseline, so a word sits on a ruled line with `y: line - SIT`. */
export type Word = { text: string; x: number; y: number; anchor?: "start" | "middle" | "end"; size?: number; tone?: "ink" | "muted" | "red" | "blue" | "green" | "paper"; bold?: boolean; halo?: boolean; late?: boolean }

/** Something that can be pointed at, walked to with the arrow keys, and chosen. */
export type Hit = Box4 & {
  /** Where the slip of paper points. */
  cx: number
  cy: number
  /** An exact shape inside the box, or several boxes that belong together. */
  poly?: Pt[]
  also?: Box4[]
  title: string
  rows?: { name?: string; value: string; tone?: Tone; pattern?: Pattern }[]
  /** Drawn while it is pointed at: `behind` the chart (a highlighter swipe) or over it (an outline). */
  behind?: Mark[]
  over?: Mark[]
}
export interface Scene { h: number; marks: Mark[]; words: Word[]; hits: Hit[] }
export type Measure = (text: string, size?: number, bold?: boolean) => number

const clean = { simple: true, wobble: 0.25, dry: 0 } as const

/** Draws one mark. Exported for tools/chart-check.ts. */
export function paintMark(ink: Parameters<typeof line>[0], m: Mark) {
  switch (m.t) {
    case "rule": {
      const pen = m.pen ?? "pencil.fine"
      if (!m.dash) return line(ink, m.x1, m.y1, m.x2, m.y2, { pen, opts: { ...clean, width: m.w ?? 0.9, alpha: m.a ?? 0.6 } })
      const n = Math.max(1, Math.round(Math.hypot(m.x2 - m.x1, m.y2 - m.y1) / 8)), dx = (m.x2 - m.x1) / n, dy = (m.y2 - m.y1) / n
      for (let i = 0; i < n; i++) line(ink, m.x1 + dx * i, m.y1 + dy * i, m.x1 + dx * (i + 0.6), m.y1 + dy * (i + 0.6), { pen, opts: { ...clean, width: m.w ?? 0.9, alpha: m.a ?? 0.8 } })
      return
    }
    case "line": return drawPolyline(ink, densify(m.pts, 3), m.dash ?? "solid", "ink", { color: m.tone, width: m.w ?? 1.2, alpha: m.a })
    case "bar": {
      if (m.w < 0.5 || m.h < 0.5) return
      const poly = roundRectPoly(m.x, m.y, m.w, m.h, Math.min(m.r ?? 2, m.w / 2, m.h / 2), 3)
      if (m.cover) ink.poly("under", poly, m.tone, 1)
      else solidFill(ink, poly, m.tone, { alpha: m.a ?? 0.92, rough: 0.05 })
      if (m.pattern) patternFill(ink, m.pattern, poly, { color: "ink", alpha: 0.5 })
      if (m.edge !== false) box(ink, m.x, m.y, m.w, m.h, { pen: m.edge ?? "ink.fine", corner: Math.min(2.5, m.w / 2, m.h / 2), opts: { ...clean, width: 1.05 } })
      return
    }
    case "area":
      flatFill(ink, m.pts, m.tone, m.a ?? 0.4)
      if (m.pattern) patternFill(ink, m.pattern, m.pts, { color: "ink", alpha: 0.4 })
      return
    case "hatch": return hatch(ink, m.pts, { angle: m.angle ?? -59, gap: m.gap ?? 6, pen: m.pen ?? "pencil", alpha: m.a ?? 0.6, over: 0, under: 0.5 })
    case "dot":
      if (m.shape && m.shape !== "circle") return drawMarker(ink, m.shape, m.x, m.y, m.r, { color: m.tone, rich: true, width: 1.6 })
      ink.poly("under", circle(m.x, m.y, m.r), "slip", 1) // covers the line that ends here
      if (!m.open) flatFill(ink, circle(m.x, m.y, m.r), m.tone, 0.96)
      return loop(ink, m.x, m.y, m.r, m.r, { pen: m.edge ?? "ink.fine", clean: true, opts: { ...clean, width: m.open ? 1.5 : 0.95, ...(m.open && !m.edge ? { color: m.tone } : {}) } })
    case "swipe": return solidFill(ink, roundRectPoly(m.x, m.y, m.w, m.h, Math.min(5, m.h / 2)), "hi", { alpha: m.a ?? 0.6, rough: 0.05 })
    case "loop": return loop(ink, m.x, m.y, m.rx, m.ry, { pen: m.pen ?? "blue", opts: { width: 1.1 } })
    case "arrow": return arrow(ink, m.x1, m.y1, m.x2, m.y2, { pen: m.pen ?? "blue.fine", curve: m.curve, head: "v", headLen: 6 })
    case "tick": return check(ink, m.x, m.y, m.s, { pen: m.pen ?? "greenfelt", opts: { width: 1.2 } })
    case "brace": return bracket(ink, m.x, m.y, m.h, { kind: "curly", dir: m.dir ?? 1, pen: m.pen ?? "blue.fine" })
    case "dashbox": return dashedBox(ink, m.x, m.y, m.w, m.h, { r: 3, pen: m.pen ?? "pencil", dash: 6, gap: 4 })
    case "word": return ink.text(m.x, m.y, m.text, { size: m.size ?? TEXT, font: "var(--font-script)" })
    case "tape": {
      if (m.w < 2) return
      const t = tape(`${Math.round(m.x)}-${Math.round(m.y)}-${m.tone}`, { length: m.w, height: m.h, kind: m.kind ?? "washi-dots", color: m.tone as never, ends: "scissor" })
      return ink.raw(`<g transform="translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})">${t.svg}</g>`, "top")
    }
  }
}
const circle = (x: number, y: number, r: number): Pt[] => Array.from({ length: 24 }, (_, i) => [x + Math.cos((i / 24) * Math.PI * 2) * r, y + Math.sin((i / 24) * Math.PI * 2) * r])

/** One recipe draws every scene. Marks are laid down in order of `z`, then in the order you gave them. */
export const sceneRecipe = defineRecipe<{ marks: Mark[]; ring: boolean }>({
  id: "x-chart-scene",
  kind: "chart",
  layers: ["rest", "focus"],
  lazy: ["focus"],
  pad: 12,
  draw(ink, { w, h }, { marks, ring }, ctx) {
    if (ring) ctx.lazy("focus", (f) => focusRing(f, -3, -3, w + 6, h + 6, { r: 5 }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => {
      ink.raw('<path d="M0 0"/>')
      const sorted = [...marks].sort((a, b) => (a.z ?? 1) - (b.z ?? 1))
      for (let i = 0; i < sorted.length; ) {
        const { z = 1, part = "wipe" } = sorted[i], from = i
        while (i < sorted.length && (sorted[i].z ?? 1) === z && (sorted[i].part ?? "wipe") === part) i++
        ink.part(part, () => sorted.slice(from, i).forEach((m) => paintMark(ink, m)), "top")
      }
    })
  },
})

const INK: Record<NonNullable<Word["tone"]>, string> = { ink: "var(--ll-ink)", muted: "var(--ll-pencil-text)", red: "var(--ll-red)", blue: "var(--ll-ink-you)", green: "var(--ll-green)", paper: "var(--ll-slip)" }

let pen: CanvasRenderingContext2D | null = null
function measurer(family: string): Measure {
  return (text, size = TEXT, bold) => {
    pen ??= document.createElement("canvas").getContext("2d")
    if (!pen) return text.length * size * 0.5
    pen.font = `${bold ? 700 : 400} ${size}px ${family}`
    return pen.measureText(text).width
  }
}

const REVEAL =
  "data-[reveal=on]:[&>svg_[data-part=wipe]]:animate-[ll-wipe_var(--ll-dur-draw)_var(--ll-ease-out)_both] data-[reveal=on]:[&>svg_[data-part=note]]:animate-[ll-pop_var(--ll-dur-pop)_var(--ll-ease-pop)_calc(var(--ll-dur-draw)*.9)_both] data-[reveal=on]:[&>svg_[data-part=note]]:[transform-box:fill-box] data-[reveal=on]:[&>svg_[data-part=note]]:origin-center [&>svg_[data-part=pulse]]:motion-safe:animate-pulse"

/** What every chart here takes. */
export interface ChartProps {
  /** The name of the chart, in words: what a screen reader says first. */
  label: string
  /** What the chart shows, in one sentence. Read out, and worth printing above the chart too. */
  description?: string
  format?: (value: number) => string
  onSelect?: (index: number) => void
  loading?: boolean
  emptyText?: string
  animate?: boolean
  seed?: string | number
  className?: string
}
export const say = (v: number) => formatNumber(v)

export interface PlotProps extends Omit<ChartProps, "format"> {
  /** What kind of chart it is, said after the name: "waterfall chart". */
  kind: string
  scene: (w: number, measure: Measure) => Scene
  table: { head: string[]; rows: (string | number)[][] }
  empty?: boolean
  /** Point at the nearest thing within this many pixels, for small dots. */
  near?: number
  /** Controlled pointing, to let several charts point at the same place. */
  active?: number | null
  onActive?: (index: number | null) => void
  /** Hold and move the thing pointed at. `done` is true when it is let go. */
  onDrag?: (index: number, dx: number, dy: number, done: boolean) => void
  /** "x" leaves up and down free for scrolling on a phone. */
  dragAxis?: "x" | "both"
  /** Draw on the chart with the pointer: called with the position while the pen is down. */
  onPen?: (x: number, y: number, phase: "down" | "move" | "up") => void
  /** Return true if the key was used. */
  onKey?: (key: string, active: number | null, shift: boolean) => boolean
  hint?: string
  tooltip?: boolean
  children?: (s: Scene, w: number) => React.ReactNode
}

const within = (b: Box4, x: number, y: number) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h
function find(hits: Hit[], x: number, y: number, near: number): number | null {
  let best: number | null = null, d = Infinity
  hits.forEach((h, i) => {
    const on = h.poly ? within(h, x, y) && inside(h.poly, x, y) : within(h, x, y) || h.also?.some((b) => within(b, x, y))
    const far = Math.hypot(h.cx - x, h.cy - y)
    if ((on || far <= near) && far < d) { best = i; d = far }
  })
  return best
}

function ghost(w: number): Scene {
  const marks: Mark[] = []
  for (let i = 0; i < 5; i++) {
    const y = 38 * (i + 1)
    marks.push({ t: "rule", x1: 0, y1: y, x2: w, y2: y, part: "still" }, { t: "hatch", part: "pulse", pts: rect(w * 0.28, y - 20, w * [0.5, 0.34, 0.6, 0.22, 0.42][i], 17), gap: 5 })
  }
  return { h: 200, marks, words: [], hits: [] }
}
export const rect = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]

function Overlay({ marks, w, h, behind }: { marks: Mark[]; w: number; h: number; behind?: boolean }) {
  const { hostProps, node } = useInk({ recipe: sceneRecipe, params: { marks, ring: false }, kind: "chart", size: [w, h], still: true })
  return <div aria-hidden="true" {...hostProps} className={cn("pointer-events-none absolute inset-0 isolate", behind && "-z-10")}>{node}</div>
}

/** Turns a scene into a chart. Every chart in this folder is a Plot with a scene. */
export function Plot({ kind, scene, table, empty, near = 0, active: held, onActive, onDrag, dragAxis = "x", onPen, onKey, hint, tooltip = true, children, label, description, onSelect, loading, emptyText = "Nothing to draw yet", animate = true, seed, className }: PlotProps) {
  const outer = React.useRef<HTMLDivElement>(null), host = React.useRef<HTMLDivElement>(null)
  const [w, setW] = React.useState(0)
  const [fonts, setFonts] = React.useState(0)
  const [own, setOwn] = React.useState<number | null>(null)
  const [keyed, setKeyed] = React.useState(false)
  const active = held === undefined ? own : held
  const id = React.useId()
  const grip = React.useRef<{ i: number; x: number; y: number; moved: boolean } | null>(null)

  React.useLayoutEffect(() => {
    const el = outer.current
    if (!el) return
    const fit = () => setW(Math.floor(el.clientWidth / 4) * 4) // the ink engine draws in steps of 4, so this keeps one pixel one pixel
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    let on = true
    document.fonts?.ready.then(() => on && setFonts((n) => n + 1)) // the words are measured again once the real letters are there
    return () => { on = false; ro.disconnect() }
  }, [])

  const made = React.useMemo<Scene | null>(() => {
    if (!w || !outer.current) return null
    if (loading) return ghost(w)
    const m = measurer(getComputedStyle(outer.current).fontFamily)
    if (empty) return { h: 160, marks: [{ t: "dashbox", x: 2, y: 4, w: w - 4, h: 152 }], words: [{ text: emptyText, x: w / 2, y: 85, anchor: "middle", tone: "muted" }], hits: [] }
    const s = scene(w, m)
    return { ...s, h: Math.ceil(s.h / 2) * 2 }
  }, [w, fonts, loading, empty, emptyText, scene])

  const { hostRef, hostProps, node } = useInk({ recipe: sceneRecipe, params: { marks: made?.marks ?? [], ring: true }, kind: "chart", seed, size: [w || 4, made?.h ?? 4] })
  const ref = useMergedRef<HTMLDivElement>(hostRef as React.Ref<HTMLDivElement>, host)
  const [reveal, setReveal] = React.useState(animate)
  const drawn = !!made && !loading
  React.useEffect(() => {
    if (!reveal || !drawn) return
    const t = setTimeout(() => setReveal(false), 1500)
    return () => clearTimeout(t)
  }, [reveal, drawn])

  const live = made && made.hits.length > 0 && !loading
  const point = (i: number | null, byKey = false) => {
    setKeyed(byKey)
    if (i === active) return
    setOwn(i)
    onActive?.(i)
  }
  const at = (e: React.PointerEvent | React.MouseEvent): [number, number] => {
    const r = host.current!.getBoundingClientRect()
    return [(e.clientX - r.left) * (w / (r.width || w)), (e.clientY - r.top) * ((made?.h ?? 1) / (r.height || 1))]
  }
  const hit = live && active != null ? made.hits[active] : undefined
  const words = (list: Word[]) => list.map((t, i) => (
    <text key={i} x={t.x} y={t.y} textAnchor={t.anchor} fontSize={t.size ?? TEXT} fontWeight={t.bold ? 700 : undefined} fill={INK[t.tone ?? "ink"]} data-word=""
      {...(t.halo ? { stroke: "var(--ll-slip)", strokeWidth: 4, strokeOpacity: 0.85, strokeLinejoin: "round" as const, paintOrder: "stroke" } : {})}>{t.text}</text>
  ))

  return (
    <div ref={outer} data-slot="x-chart" data-kind={kind} className={cn("relative w-full min-w-0 font-script calm:font-hand", className)}>
      {made ? (
        <div
          ref={ref} {...hostProps} dir="ltr"
          role={live ? "application" : "img"} aria-roledescription={kind} aria-label={label} aria-describedby={id} aria-busy={loading || undefined}
          tabIndex={live ? 0 : undefined} data-reveal={reveal ? "on" : undefined}
          className={cn("relative isolate select-none forced-colors:hidden", REVEAL, onDrag && dragAxis === "both" ? "touch-pinch-zoom" : onPen ? "touch-none" : "touch-pan-y", hit && (onSelect || onDrag) && (onDrag ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"), onPen && "cursor-crosshair")}
          style={{ width: w, height: made.h }}
          onPointerDown={live ? (e) => {
            const [x, y] = at(e), i = find(made.hits, x, y, near)
            if (onPen) { e.currentTarget.setPointerCapture(e.pointerId); grip.current = { i: -1, x, y, moved: false }; onPen(x, y, "down") }
            else if (onDrag && i != null) { e.currentTarget.setPointerCapture(e.pointerId); grip.current = { i, x, y, moved: false } }
            point(i)
          } : undefined}
          onPointerMove={live ? (e) => {
            const [x, y] = at(e), g = grip.current
            if (g && onPen) return onPen(x, y, "move")
            if (g && onDrag) { if (g.moved || Math.hypot(x - g.x, y - g.y) > 3) { g.moved = true; onDrag(g.i, x - g.x, y - g.y, false) } return }
            point(find(made.hits, x, y, near))
          } : undefined}
          onPointerUp={live ? (e) => {
            const [x, y] = at(e), g = grip.current
            grip.current = null
            if (g && onPen) return onPen(x, y, "up")
            if (g?.moved && onDrag) return onDrag(g.i, x - g.x, y - g.y, true)
            const i = find(made.hits, x, y, near)
            if (i != null) onSelect?.(i)
          } : undefined}
          onPointerCancel={() => { const g = grip.current; grip.current = null; if (g?.moved) onDrag?.(g.i, 0, 0, true) }}
          onPointerLeave={live ? (e) => { if (e.pointerType !== "touch" && !grip.current) point(null) } : undefined}
          onFocus={live ? (e) => { if (active == null && e.currentTarget.matches(":focus-visible")) point(0, true) } : undefined}
          onBlur={live ? () => point(null) : undefined}
          onKeyDown={live ? (e) => {
            if (e.altKey || e.ctrlKey || e.metaKey) return
            if (onKey?.(e.key, active, e.shiftKey)) { e.preventDefault(); setKeyed(true); return }
            const n = made.hits.length, step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
            if (step) point(active == null ? 0 : (active + step + n) % n, true)
            else if (e.key === "Home") point(0, true)
            else if (e.key === "End") point(n - 1, true)
            else if (e.key === "Escape" && active != null) point(null)
            else if ((e.key === "Enter" || e.key === " ") && active != null && onSelect) onSelect(active)
            else return
            e.preventDefault()
          } : undefined}
        >
          {hit?.behind ? <Overlay marks={hit.behind} w={w} h={made.h} behind /> : null}
          {node}
          {hit?.over ? <Overlay marks={hit.over} w={w} h={made.h} /> : null}
          {children ? <div aria-hidden="true" className="pointer-events-none absolute inset-0">{children(made, w)}</div> : null}
          <svg aria-hidden="true" width={w} height={made.h} className="pointer-events-none absolute inset-0 overflow-visible" style={{ fontFamily: "inherit" }}>
            <g className={reveal ? "animate-in fade-in-0 duration-(--ll-dur-draw)" : undefined}>{words(made.words.filter((x) => !x.late))}</g>
            <g className={reveal ? "animate-in fade-in-0 delay-(--ll-dur-draw) duration-(--ll-dur-pop) fill-mode-both" : undefined}>{words(made.words.filter((x) => x.late))}</g>
          </svg>
          {hit && tooltip ? <Slip hit={hit} w={w} /> : null}
        </div>
      ) : <div style={{ height: 200 }} />}
      <div id={id} className="sr-only forced-colors:not-sr-only forced-colors:overflow-auto">
        {description ? <p>{description}</p> : null}
        {hint ? <p>{hint}</p> : null}
        {empty ? <p>{emptyText}</p> : (
          <table><caption>{label}</caption>
            <thead><tr>{table.head.map((t) => <th key={t} scope="col">{t}</th>)}</tr></thead>
            <tbody>{table.rows.map((r, i) => <tr key={i}>{r.map((c, k) => k ? <td key={k}>{c}</td> : <th key={k} scope="row">{c}</th>)}</tr>)}</tbody>
          </table>
        )}
      </div>
      <p role="status" className="sr-only">{keyed && hit ? `${hit.title}. ${(hit.rows ?? []).map((r) => [r.name, r.value].filter(Boolean).join(" ")).join(", ")}` : ""}</p>
    </div>
  )
}

/** The slip of paper that names what is pointed at. */
function Slip({ hit, w }: { hit: Hit; w: number }) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const tw = el.offsetWidth, th = el.offsetHeight, top = hit.cy - th - 14
    el.style.left = `${Math.max(0, Math.min(w - tw, hit.cx - tw / 2))}px`
    el.style.top = `${top < -72 ? hit.cy + 18 : top}px`
    el.style.visibility = "visible"
  })
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute z-20 w-max max-w-[min(18rem,90%)] transition-[left,top] duration-(--ll-dur-hover) ease-out motion-reduce:transition-none" style={{ visibility: "hidden" }}>
      <Paper stock="slip" tilt={false} shadow="slip" className="grid gap-0.5 px-3 py-2 text-sm leading-snug">
        <span className="font-bold">{hit.title}</span>
        {hit.rows?.map((r, i) => (
          <span key={i} className="flex items-center gap-2">
            {r.tone ? <Chip tone={r.tone} pattern={r.pattern} /> : null}
            {r.name ? <span className="me-auto text-pencil-text">{r.name}</span> : null}
            <span className="ll-num">{r.value}</span>
          </span>
        ))}
      </Paper>
    </div>
  )
}

/** A little colored box for keys and tooltips, in any tone. */
export function Chip({ tone, pattern = "solid" }: { tone: Tone; pattern?: Pattern }) {
  return <span className="inline-flex" style={{ "--ll-marker": `var(--ll-${tone})` } as React.CSSProperties}><ChartSwatch palette={SLOT_KEYS.indexOf("marker")} pattern={pattern} /></span>
}

/* ---------- helpers for writing a scene ---------- */

/** Words broken into lines that fit, each of which can sit on its own ruled line. */
export function wrap(text: string, width: number, m: Measure, size = TEXT, bold = false): string[] {
  const out: string[] = []
  let cur = ""
  for (const word of text.split(/\s+/)) {
    const next = cur ? `${cur} ${word}` : word
    if (cur && m(next, size, bold) > width) { out.push(cur); cur = word } else cur = next
  }
  return cur ? [...out, cur] : out
}
export const clip = (text: string, width: number, m: Measure, size = TEXT): string => {
  if (m(text, size) <= width) return text
  let t = text
  while (t.length > 1 && m(`${t}…`, size) > width) t = t.slice(0, -1)
  return `${t.trimEnd()}…`
}
export const linear = (d0: number, d1: number, r0: number, r1: number) => (v: number) => r0 + ((v - d0) / (d1 - d0 || 1)) * (r1 - r0)
export const span = (values: readonly number[], zero = true, count = 5) => {
  const v = values.filter(Number.isFinite)
  return niceScale(zero ? Math.min(0, ...v) : Math.min(...v), zero ? Math.max(0, ...v) : Math.max(...v), count)
}
/** Names down the left, each on a ruled line. When a name is too long for its column it gets a line of its own above its mark. */
export function rowFrame(w: number, names: readonly string[], m: Measure, o: { end?: number; pitch?: number; top?: number } = {}) {
  const pitch = o.pitch ?? 36, top = o.top ?? 2, longest = Math.max(0, ...names.map((n) => m(n)))
  const stacked = longest > w * 0.36
  const x0 = stacked ? 2 : Math.ceil(longest) + 16, x1 = w - (o.end ?? 10)
  const step = stacked ? pitch + 24 : pitch
  /** The ruled line of row i, and the line its name sits on. */
  const line = (i: number) => top + step * i + (stacked ? 24 + pitch : pitch)
  const name = (i: number): Word => ({ text: clip(names[i], stacked ? w - 4 : x0 - 12, m), x: 0, y: (stacked ? line(i) - pitch : line(i)) - SIT })
  const rules: Mark[] = names.flatMap((_, i) => [
    { t: "rule" as const, x1: 0, y1: line(i), x2: w, y2: line(i), a: 0.5, z: 0 },
    ...(stacked ? [{ t: "rule" as const, x1: 0, y1: line(i) - pitch, x2: w, y2: line(i) - pitch, a: 0.3, z: 0 }] : []),
  ])
  return { stacked, x0, x1, line, name, rules, step, bottom: names.length ? line(names.length - 1) : top, row: (i: number) => ({ x: 0, y: line(i) - step, w, h: step }) }
}
/** Numbers along the bottom with a faint line up from each. */
export function bottomAxis(ticks: readonly number[], x: (v: number) => number, y0: number, y1: number, format: (v: number) => string, m: Measure): { marks: Mark[]; words: Word[] } {
  const wide = Math.max(...ticks.map((t) => m(format(t), 13))) + 10, gap = ticks.length > 1 ? Math.abs(x(ticks[1]) - x(ticks[0])) : 99, every = Math.max(1, Math.ceil(wide / gap))
  const shown = ticks.filter((_, i) => i % every === 0)
  return { marks: shown.map((t) => ({ t: "rule", x1: x(t), y1: y0, x2: x(t), y2: y1 + 4, a: 0.28, z: 0 })), words: shown.map((t) => ({ text: format(t), x: x(t), y: y1 + 18, anchor: "middle", size: 13, tone: "muted" })) }
}
/** Numbers up the left side with a pencil line across from each. */
export function sideAxis(ticks: readonly number[], y: (v: number) => number, x0: number, x1: number, format: (v: number) => string): { marks: Mark[]; words: Word[] } {
  return { marks: ticks.map((t, i) => ({ t: "rule", x1: x0, y1: y(t), x2: x1, y2: y(t), a: i ? 0.3 : 0.9, z: 0, pen: i ? "pencil.fine" : "ink.fine" })), words: ticks.map((t) => ({ text: format(t), x: x0 - 8, y: y(t) + 4, anchor: "end", size: 13, tone: "muted" })) }
}
/** Pushes labels apart so none cover each other, keeping them as near as they can be to where they belong. */
export function apart(ys: readonly number[], gap: number, lo: number, hi: number): number[] {
  const order = ys.map((y, i) => [y, i] as const).sort((a, b) => a[0] - b[0]), out = [...ys]
  let prev = lo - gap
  for (const [y, i] of order) prev = out[i] = Math.max(y, prev + gap)
  let next = hi + gap
  for (const [, i] of [...order].reverse()) next = out[i] = Math.min(out[i], next - gap)
  return out
}
/** A row of colored boxes with names, for the top of a chart. */
export function key(items: readonly { name: string; tone: Tone; pattern?: Pattern; a?: number; open?: boolean }[], w: number, m: Measure, top = 0): { marks: Mark[]; words: Word[]; h: number } {
  const marks: Mark[] = [], words: Word[] = []
  let x = 0, y = top
  for (const it of items) {
    const need = 20 + m(it.name, 14) + 16
    if (x && x + need - 16 > w) { x = 0; y += 22 }
    marks.push({ t: "bar", x: x + 1, y: y + 4, w: 12, h: 12, tone: it.tone, pattern: it.pattern, a: it.a, part: "still" })
    words.push({ text: it.name, x: x + 20, y: y + 15, size: 14 })
    x += need
  }
  return { marks, words, h: y + 26 - top }
}
