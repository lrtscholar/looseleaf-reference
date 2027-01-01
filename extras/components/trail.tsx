"use client"

import * as React from "react"

import { useInk } from "@/lib/ink/react"
import { REVEAL_DASH } from "@/lib/ink/recipes/draw-on-ink"
import { cn } from "@/lib/utils"
import { stopRecipe, trailPoints, trailRecipe, type StopState } from "./nav-ink"

/** `detail` is a second, lighter line: "4 minutes", "done on Monday". */
export type Stop = { id: string; label: string; detail?: string; picture: React.ReactNode }
const SAY: Record<StopState, string> = { done: "Done", now: "Next up", next: "To come", locked: "Locked" }

function StopButton({ stop, state, size, onOpen }: { stop: Stop; state: StopState; size: number; onOpen: () => void }) {
  const { hostRef, hostProps, node } = useInk({ recipe: stopRecipe, params: { state }, kind: "button", size: [size, size], seed: `stop-${stop.id}` })
  return (
    <button
      ref={hostRef as React.Ref<HTMLButtonElement>}
      {...hostProps}
      type="button"
      aria-disabled={state === "locked" || undefined}
      aria-current={state === "now" ? "step" : undefined}
      aria-label={[stop.label, stop.detail, SAY[state]].filter(Boolean).join(". ")}
      onClick={onOpen}
      className={cn(
        "relative isolate grid cursor-pointer place-items-center outline-none active:translate-y-px",
        state === "locked" && "cursor-not-allowed",
      )}
      style={{ width: size, height: size }}
    >
      {node}
      <span className="relative">{stop.picture}</span>
    </button>
  )
}

/**
 * A course or a programme as a way to walk: each stop is a picture on a round of card. What is walked is a green felt line, what is to come are pencil dashes.
 * When `done` grows, the next stop scrolls into sight, the pen draws the leg to it and then rings it. `open` is how many stops after the current one can already be entered.
 */
export function Trail({
  stops,
  done,
  open = 1,
  step = 128,
  size = 92,
  onOpen,
  label,
  className,
}: {
  stops: Stop[]
  done: number
  open?: number
  step?: number
  size?: number
  onOpen: (stop: Stop, state: StopState, el: HTMLElement) => void
  label: string
  className?: string
}) {
  const top = size / 2 + 12,
    height = top + (stops.length - 1) * step + size / 2 + 12
  const box = React.useRef<HTMLOListElement>(null)
  const [w, setW] = React.useState(340)
  React.useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const see = new ResizeObserver(() => setW(el.clientWidth))
    see.observe(el)
    return () => see.disconnect()
  }, [])
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const was = React.useRef(done),
    grew = done > was.current
  const ink = useInk({
    recipe: trailRecipe,
    params: { count: stops.length, done, step, top, id: `x-tr-${uid}-${done}` },
    kind: "chart",
    size: [w, height],
    seed: `trail-${label}`,
    still: true,
  })
  const seen = React.useRef(done)
  React.useEffect(() => {
    const further = done > seen.current
    seen.current = done
    if (further)
      box.current
        ?.querySelector("[data-stop=now]")
        ?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  }, [done])
  const at = trailPoints(stops.length, w, step, top)
  return (
    <ol ref={box} data-slot="trail" aria-label={label} className={cn("relative w-full list-none", className)} style={{ height }}>
      <li
        aria-hidden
        role="presentation"
        ref={ink.hostRef}
        {...ink.hostProps}
        className={cn(
          "absolute inset-0 isolate",
          REVEAL_DASH,
          grew && "[&>svg_[data-part=reveal]]:animate-[ll-draw_calc(var(--ll-dur-draw)*1.4)_var(--ll-ease-out)_both]",
        )}
      >
        {ink.node}
      </li>
      {stops.map((s, i) => {
        const state: StopState = i < done ? "done" : i === done ? "now" : i <= done + open ? "next" : "locked"
        return (
          <li
            key={s.id}
            data-stop={state}
            className="absolute -translate-x-1/2 scroll-my-28 font-hand"
            style={{ left: at[i][0], top: at[i][1] - size / 2 }}
          >
            <span
              key={state}
              className={cn(grew && i === done && "animate-pop")}
              style={grew ? { animationDelay: "calc(var(--ll-dur-draw) * 1.2)" } : undefined}
            >
              <StopButton
                stop={s}
                state={state}
                size={size}
                onOpen={() => onOpen(s, state, box.current!.querySelectorAll<HTMLElement>("[data-stop] button")[i])}
              />
            </span>
            <span
              className={cn(
                "absolute top-1/2 w-max -translate-y-1/2 text-base leading-tight",
                at[i][0] > w / 2 ? "end-full me-3 text-end" : "start-full ms-3 text-start",
                state === "now" && "font-bold",
                state === "locked" && "text-ink-muted",
              )}
              style={{ maxWidth: Math.max(at[i][0], w - at[i][0]) - size / 2 - 16 }}
              aria-hidden
            >
              {s.label}
              {s.detail ? <span className="block text-sm font-normal text-ink-soft">{s.detail}</span> : null}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
