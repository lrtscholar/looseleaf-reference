import * as React from "react"
import { solidFill, wash } from "@/lib/ink/fills"
import { ellipsePoly, roundRectPoly } from "@/lib/ink/geom"
import { useInk } from "@/lib/ink/react"
import { defineRecipe } from "@/lib/ink/recipes"
import { box, check, focusRing, line, loop } from "@/lib/ink/shapes"
import type { Accent, Pt } from "@/lib/ink/types"
import { cn } from "@/lib/utils"

/** The case of a tape: shell, coloured label with room for a title, window, the foot where the heads go in. Drawn at any size in the shape 100 to 64. */
const shellRecipe = defineRecipe<{ tone: Accent; left: number }>({
  id: "ls-shell",
  kind: "card",
  layers: ["rest"],
  pad: 6,
  draw(ink, { w, h }, { tone, left }) {
    const u = w / 100,
      small = w < 110,
      pen = small ? "ink.fine" : "ink"
    ink.layer("rest", () => {
      solidFill(ink, roundRectPoly(0, 0, w, h, 4 * u), "slip")
      solidFill(ink, roundRectPoly(6 * u, 5 * u, 88 * u, 40 * u, 2 * u), tone, { alpha: 0.9 })
      const win = roundRectPoly(18 * u, 23 * u, 64 * u, 18 * u, 8 * u)
      solidFill(ink, win, "slip")
      // what is played goes from the left reel to the right one
      for (const [cx, k] of [
        [30, 1 - left / 20],
        [70, left / 20],
      ] as const) {
        const r = (6.4 + k * 5) * u
        wash(ink, ellipsePoly(cx * u, 32 * u, r, Math.min(r, 8.6 * u), 28), "ink", { alpha: 0.62 })
      }
      box(ink, 18 * u, 23 * u, 64 * u, 18 * u, { pen, corner: 8 * u })
      box(ink, 0, 0, w, h, { pen, corner: 4 * u })
      ink.stroke(
        [
          [22 * u, h],
          [27 * u, 52 * u],
          [73 * u, 51.6 * u],
          [78 * u, h],
        ] as Pt[],
        pen,
        { poly: true, start: "soft", end: "soft" },
      )
      if (!small)
        for (const [x, y] of [
          [5, 59],
          [95, 59],
        ])
          loop(ink, x * u, y * u, 1.4 * u, 1.4 * u, { pen: "ink.fine", clean: true })
    })
  },
})
const reelRecipe = defineRecipe<Record<string, never>>({
  id: "ls-reel",
  kind: "mark",
  layers: ["rest"],
  pad: 3,
  draw(ink, { w }) {
    const c = w / 2,
      r = c - 1,
      pen = w < 14 ? "ink.fine" : "ink"
    ink.layer("rest", () => {
      solidFill(ink, ellipsePoly(c, c, r, r, 24), "slip")
      loop(ink, c, c, r, r, { pen, clean: true })
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2
        line(ink, c + Math.cos(a) * r * 0.95, c + Math.sin(a) * r * 0.95, c + Math.cos(a) * r * 0.45, c + Math.sin(a) * r * 0.45, { pen })
      }
    })
  },
})
function Reel({ size, run, seed }: { size: number; run: boolean; seed: string }) {
  const { hostRef, hostProps, node } = useInk({ recipe: reelRecipe, params: {}, kind: "mark", size: [size, size], seed, still: true })
  return (
    <span ref={hostRef} {...hostProps} className="ls-reel absolute isolate" data-run={run || undefined} style={{ width: size, height: size }}>
      {node}
    </span>
  )
}
/** A tape. Its reels turn while it plays (in twelve steps, like a flip book), and the tape moves from the left one to the right. */
export function Cassette({
  tone,
  width = 300,
  played = 0,
  run = false,
  title,
  className,
  ...props
}: { tone: Accent; width?: number; played?: number; run?: boolean; title?: string } & Omit<React.ComponentProps<"div">, "title">) {
  const h = width * 0.64,
    u = width / 100,
    r = 11 * u
  const { hostRef, hostProps, node } = useInk({
    recipe: shellRecipe,
    params: { tone, left: Math.round(played * 20) },
    kind: "card",
    size: [width, h],
    seed: `tape-${tone}`,
    still: true,
  })
  return (
    <div aria-hidden data-slot="cassette" className={cn("relative shrink-0", className)} style={{ width, height: h }} {...props}>
      <style
        href="ls-tape"
        precedence="low"
      >{`@keyframes ls-turn{to{rotate:360deg}}.ls-reel[data-run]{animation:ls-turn 3.2s steps(12) infinite}@media(prefers-reduced-motion:reduce){.ls-reel{animation:none!important}}`}</style>
      <div ref={hostRef} {...hostProps} className="absolute inset-0 isolate">
        {node}
      </div>
      <span className="absolute" style={{ left: 30 * u - r / 2, top: 32 * u - r / 2 }}>
        <Reel size={r} run={run} seed="a" />
      </span>
      <span className="absolute" style={{ left: 70 * u - r / 2, top: 32 * u - r / 2 }}>
        <Reel size={r} run={run} seed="b" />
      </span>
      {title && width > 180 ? (
        <span
          className="absolute truncate bg-slip px-2 py-[0.28em] font-hand leading-none text-ink-you"
          style={{ left: 10 * u, right: 10 * u, top: 8.6 * u, fontSize: Math.min(17, 5.6 * u) }}
        >
          {title}
        </span>
      ) : null}
    </div>
  )
}

const BARS = 56
const waveRecipe = defineRecipe<{ pen: "pencil" | "blue"; seed: number }>({
  id: "ls-wave",
  kind: "chart",
  layers: ["rest", "focus"],
  lazy: ["focus"],
  pad: 6,
  draw(ink, { w, h }, { pen, seed }, ctx) {
    ctx.lazy("focus", (f) => focusRing(f, -4, 0, w + 8, h, { r: 6 }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => {
      for (let i = 0; i < BARS; i++) {
        const t = i + seed * 7,
          a = Math.abs(Math.sin(t * 0.55) * 0.5 + Math.sin(t * 1.7) * 0.3 + Math.sin(t * 0.13) * 0.35),
          y = 3 + a * (h / 2 - 6),
          x = ((i + 0.5) / BARS) * w
        line(ink, x, h / 2 - y, x, h / 2 + y, { pen, opts: { width: 1.5 } })
      }
    })
  },
})
/** Where you are in it: the sound as pencil strokes, gone over in blue as far as it has played. Drag, press or use the arrow keys (15 seconds). Flags are the chapters. */
export function Wave({
  seconds,
  at,
  onSeek,
  seed,
  chapters,
}: {
  seconds: number
  at: number
  onSeek: (s: number) => void
  seed: number
  chapters: [number, string][]
}) {
  const el = React.useRef<HTMLDivElement>(null)
  const a = useInk({ recipe: waveRecipe, params: { pen: "pencil", seed }, kind: "chart", seed: `wave-${seed}` })
  const b = useInk({ recipe: waveRecipe, params: { pen: "blue", seed }, kind: "chart", seed: `wave-${seed}`, still: true })
  const to = (x: number) => {
    const r = el.current!.getBoundingClientRect()
    onSeek(Math.min(seconds - 1, Math.max(0, ((x - r.left) / r.width) * seconds)))
  }
  return (
    <div
      ref={(n) => {
        el.current = n
        a.hostRef(n)
      }}
      {...a.hostProps}
      role="slider"
      tabIndex={0}
      aria-label="Position"
      aria-valuemin={0}
      aria-valuemax={seconds}
      aria-valuenow={Math.round(at)}
      aria-valuetext={`${Math.floor(at / 60)} minutes ${Math.floor(at % 60)} seconds`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        to(e.clientX)
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) to(e.clientX)
      }}
      onKeyDown={(e) => {
        const d = { ArrowRight: 15, ArrowUp: 15, ArrowLeft: -15, ArrowDown: -15, PageUp: 60, PageDown: -60 }[e.key]
        if (d) {
          e.preventDefault()
          onSeek(Math.min(seconds - 1, Math.max(0, at + d)))
        }
      }}
      className="relative isolate h-16 w-full cursor-pointer touch-pan-y outline-none select-none"
    >
      {a.node}
      <div className="absolute inset-0" style={{ clipPath: `inset(-8px ${100 - (at / seconds) * 100}% -8px -8px)` }}>
        <div ref={b.hostRef} {...b.hostProps} className="absolute inset-0 isolate">
          {b.node}
        </div>
      </div>
      {chapters.slice(1).map(([m]) => (
        <span key={m} aria-hidden className="absolute -top-1.5 h-3 w-1.5 bg-tomato" style={{ left: `${((m * 60) / seconds) * 100}%` }} />
      ))}
    </div>
  )
}

const spineRecipe = defineRecipe<{ tone: Accent; heard: boolean }>({
  id: "ls-spine",
  kind: "button",
  layers: ["rest", "hover", "focus"],
  lazy: ["focus"],
  pad: 8,
  draw(ink, { w, h }, { tone, heard }, ctx) {
    ctx.lazy("focus", (f) => focusRing(f, -2, -2, w + 4, h + 4, { r: 5 }))
    if (ctx.lazyOnly) return
    ink.layer("rest", () => {
      solidFill(ink, roundRectPoly(0, 0, w, h, 2), "slip")
      solidFill(ink, roundRectPoly(1, 1, w - 2, 24, 2), tone)
      solidFill(ink, roundRectPoly(1, h - 13, w - 2, 12, 2), tone)
      box(ink, 0, 0, w, h, { pen: "ink", corner: 2 })
      line(ink, 0, 25, w, 25, { pen: "ink.fine" })
      if (heard) check(ink, w / 2 - 8, 3, 17, { pen: "ink" })
    })
    ink.layer("hover", () => wash(ink, roundRectPoly(1, 26, w - 2, h - 40, 2), "hi", { alpha: 0.5 }))
  },
})
/** The back of a tape's box, standing on a shelf. Pulled up when it is pointed at, and out when it is opened. */
export function Spine({ name, tone, heard, height, onClick }: { name: string; tone: Accent; heard: boolean; height: number; onClick: () => void }) {
  const { hostRef, hostProps, node } = useInk({
    recipe: spineRecipe,
    params: { tone, heard },
    kind: "button",
    size: [48, height],
    seed: `spine-${name}`,
  })
  return (
    <button
      ref={hostRef as React.Ref<HTMLButtonElement>}
      {...hostProps}
      type="button"
      aria-label={`${name}${heard ? ", all heard" : ""}`}
      onClick={onClick}
      className="relative isolate w-12 shrink-0 cursor-pointer outline-none transition-transform duration-(--ll-dur-pop) ease-settle hover:-translate-y-2 focus-visible:-translate-y-2 active:-translate-y-5"
      style={{ height }}
    >
      {node}
      <span
        aria-hidden
        className="absolute inset-x-0 top-8 flex h-[calc(100%-3.2rem)] items-center justify-start ps-2.5 font-hand text-[17px] whitespace-nowrap text-ink [writing-mode:vertical-rl]"
      >
        {name}
      </span>
    </button>
  )
}
