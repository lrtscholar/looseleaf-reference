"use client"

import * as React from "react"

import { motionIsOff } from "@/hooks/use-live-motion"
import { doodles } from "@/lib/ink/art/doodles"
import { icons, resolveIconName } from "@/lib/ink/art/icons"
import type { ArtAccent, ArtDef } from "@/lib/ink/art/types"
import { drawSkeleton } from "@/lib/ink/art-draw"
import { useEnsureInkDefs, useInkContext } from "@/lib/ink/react"
import { cn } from "@/lib/utils"

const CSS = `@keyframes x-write{from{stroke-dashoffset:1.2}to{stroke-dashoffset:0}}
[data-slot=write-on][data-state=idle] [data-pen]{stroke-dashoffset:1.2}
[data-slot=write-on][data-state=idle] [data-fill]{clip-path:inset(-10% 100% -10% -4%)}
[data-slot=write-on][data-state=writing] [data-pen]{animation:x-write calc(var(--ll-dur-draw)*var(--d)) linear calc(var(--ll-dur-draw)*var(--t)) both}
[data-slot=write-on][data-state=writing] [data-fill]{animation:ll-wipe calc(var(--ll-dur-draw)*.6) var(--ll-ease-out) calc(var(--ll-dur-draw)*var(--t)) both}`

/**
 * Any icon or doodle, written stroke by stroke in the order it was drawn, then colored in.
 * It starts when it scrolls into view and plays once. Give it a new `key` to write it again.
 * `name` looks in the icons, then the doodles; `def` takes a drawing of your own.
 */
function WriteOn({ name, def, size = 64, tone = "doodle", accent, pace = 1.6, delay = 0, animate = true, seed, label, className, style, ...props }: Omit<React.ComponentProps<"svg">, "name" | "children" | "viewBox" | "ref"> & {
  name?: string
  def?: ArtDef
  size?: number
  tone?: "ui" | "doodle"
  accent?: ArtAccent
  /** Length of the whole drawing, in units of --ll-dur-draw (600 ms). */
  pace?: number
  /** Seconds before the pen touches down. */
  delay?: number
  animate?: boolean
  seed?: string | number
  label?: string
}) {
  useEnsureInkDefs()
  const uid = `x-wo-${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const root = React.useRef<SVGSVGElement>(null)
  const reduced = useInkContext().motion === "reduced"
  const [state, setState] = React.useState<"done" | "idle" | "writing">("done")
  const id = name ? resolveIconName(name) : ""
  const art = def ?? (icons as Record<string, ArtDef>)[id] ?? (name ? (doodles as Record<string, ArtDef>)[name] : undefined)

  React.useLayoutEffect(() => {
    const el = root.current
    if (!animate || !el || motionIsOff(el, reduced) || typeof IntersectionObserver === "undefined") return
    setState("idle")
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); setState("writing") } }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); setState("done") }
  }, [animate, reduced])

  const drawn = React.useMemo(() => {
    if (!art) return null
    const kind = art.grid === 24 ? ("icon" as const) : ("doodle" as const)
    const only = (fills: boolean): ArtDef => {
      const f = (l?: ArtDef["parts"]) => l?.filter((p) => (p[0] === "f" || p[0] === "c") === fills)
      return { ...art, parts: f(art.parts)!, small: f(art.small), micro: f(art.micro), hi: f(art.hi) }
    }
    const o = { kind, tone, accent }
    const s = seed ?? name ?? "write-on"
    return { ink: drawSkeleton(only(false), size, s, o), fill: drawSkeleton(only(true), size, s, o) }
  }, [art, size, tone, accent, seed, name])
  if (!drawn) return null

  const { ink, fill } = drawn
  const strokes = ink.silhouette.lines.map((d) => {
    // the engine writes one absolute M, then relative steps
    const n = (d.replace(/^M[^a-z]*/i, "").match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number)
    let len = 0
    for (let i = 0; i + 1 < n.length; i += 2) len += Math.hypot(n[i], n[i + 1])
    return { d, len: Math.max(len, ink.nib) }
  })
  const lift = size * 0.12
  const total = strokes.reduce((a, s) => a + s.len + lift, 0)
  let at = 0
  return (
    <svg ref={root} data-slot="write-on" data-ink="doodle" data-state={state} viewBox={`0 0 ${ink.w} ${ink.h}`} width={ink.w} height={ink.h} aria-hidden={label ? undefined : true} role={label ? "img" : undefined} aria-label={label} focusable="false" className={cn("shrink-0 overflow-visible", className)} style={style} {...props}>
      <style href="x-write-on" precedence="low">{CSS}</style>
      <g data-fill="" style={{ "--t": pace + delay / 0.6 } as React.CSSProperties} dangerouslySetInnerHTML={{ __html: fill.svg }} />
      {state === "done" ? null : (
        <mask id={uid} maskUnits="userSpaceOnUse" x={-12} y={-12} width={ink.w + 24} height={ink.h + 24}>
          {strokes.map((s, i) => {
            const t = (at / total) * pace + delay / 0.6
            at += s.len + lift
            return <path key={i} data-pen="" d={s.d} pathLength={1} fill="none" stroke="var(--ll-photo)" strokeWidth={ink.nib * 2.2} strokeLinecap="square" strokeLinejoin="round" strokeDasharray="1 2" style={{ "--t": t, "--d": (s.len / total) * pace } as React.CSSProperties} />
          })}
        </mask>
      )}
      <g mask={state === "done" ? undefined : `url(#${uid})`} dangerouslySetInnerHTML={{ __html: ink.svg }} />
    </svg>
  )
}

export { WriteOn }
