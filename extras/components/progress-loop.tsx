"use client"

import * as React from "react"

import { useInk } from "@/lib/ink/react"
import { cn } from "@/lib/utils"
import { progressLoopRecipe } from "./ink"

/**
 * A goal as a circle someone goes round with a marker. When `value` changes the pen carries on from
 * where it was; nothing is redrawn. At 1 the loop closes and turns green, unless `tone` is set.
 */
function ProgressLoop({ value, size = 96, tone, label, children, className, style, ...props }: Omit<React.ComponentProps<"div">, "ref"> & {
  /** 0 to 1 */
  value: number
  size?: number
  tone?: "marker" | "green" | "blue"
  /** What the number is about, for screen readers. */
  label: string
}) {
  const v = Math.min(1, Math.max(0, value))
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const { hostRef, hostProps, node } = useInk({ recipe: progressLoopRecipe, params: { tone: tone ?? (v >= 1 ? "green" : "marker"), id: `x-pl-${uid}` }, kind: "progress", size: [size, size], seed: `loop-${label}` })
  return (
    <div
      ref={hostRef} {...hostProps} data-slot="progress-loop" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v * 100)}
      className={cn("relative isolate grid shrink-0 place-items-center [&>svg_[data-part=reveal]]:transition-[stroke-dashoffset] [&>svg_[data-part=reveal]]:duration-(--ll-dur-draw) [&>svg_[data-part=reveal]]:ease-out [&>svg_[data-part=reveal]]:[stroke-dasharray:1] [&>svg_[data-part=reveal]]:[stroke-dashoffset:calc(1-var(--v))]", className)}
      style={{ width: size, height: size, "--v": v, ...style } as React.CSSProperties}
      {...props}
    >
      {node}
      <div className="text-center">{children}</div>
    </div>
  )
}

export { ProgressLoop }
