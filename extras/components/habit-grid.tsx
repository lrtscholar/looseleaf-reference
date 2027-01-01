"use client"

import * as React from "react"

import type { Accent } from "@/lib/ink/types"
import { useInk } from "@/lib/ink/react"
import { cn } from "@/lib/utils"
import { habitGridRecipe, type HabitState } from "./ink"

const KEY: Record<HabitState, string> = { done: "d", part: "p", missed: "m", today: "t", future: "f", rest: "r" }

/**
 * Weeks of a habit as one small drawing: colored and ticked when done, half colored when partly
 * done, hatched in pencil when missed, dashed in blue for today, faint for what is to come,
 * a pencil dot for a planned day off (`rest`).
 * One SVG for the whole grid, so a list of twenty habits stays cheap.
 * A day that changes to done while you look is stamped on (`animate-pop`).
 */
function HabitGrid({ days, cols = 7, cell = 22, gap = 5, tone = "grass", label, className, style, ...props }: Omit<React.ComponentProps<"div">, "children"> & { days: readonly HabitState[]; cols?: number; cell?: number; gap?: number; tone?: Accent | "marker"; label?: string }) {
  const rows = Math.ceil(days.length / cols)
  const w = cols * cell + (cols - 1) * gap, h = rows * cell + (rows - 1) * gap
  const was = React.useRef(days)
  const fresh = days.flatMap((d, i) => (d === "done" && was.current[i] !== undefined && was.current[i] !== "done" ? [i] : []))
  const { hostRef, hostProps, node } = useInk({ recipe: habitGridRecipe, params: { cells: days.map((d, i) => fresh.includes(i) ? "-" : KEY[d]).join(""), cols, cell, gap, tone }, kind: "chart", size: [w, h], still: true })
  const done = days.filter((d) => d === "done").length
  const past = days.filter((d) => d !== "future" && d !== "today" && d !== "rest").length
  return (
    <div data-slot="habit-grid" role="img" aria-label={label ?? `Done ${done} of the last ${past} days`} ref={hostRef} {...hostProps} className={cn("relative isolate shrink-0", className)} style={{ width: w, height: h, ...style }} {...props}>
      {node}
      {fresh.map((i) => <HabitGrid key={i} aria-hidden days={["done"]} cols={1} cell={cell} tone={tone} className="absolute! animate-pop" style={{ left: (i % cols) * (cell + gap), top: Math.floor(i / cols) * (cell + gap) }} />)}
    </div>
  )
}

export { HabitGrid }
export type { HabitState }
