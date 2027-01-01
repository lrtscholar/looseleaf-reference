"use client"

import { useInk } from "@/lib/ink/react"
import { cn } from "@/lib/utils"
import { stepStripRecipe } from "./nav-ink"

/** How far someone is in a form with one question per screen: boxes gone over in yellow, the current one underlined in blue, the rest dashed. Say it in words too ("3 of 7"). */
export function StepStrip({ count, at, label, className }: { count: number; at: number; label: string; className?: string }) {
  const { hostRef, hostProps, node } = useInk({ recipe: stepStripRecipe, params: { count, at }, kind: "progress", seed: "step-strip", still: true })
  return (
    <div
      ref={hostRef}
      {...hostProps}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={count}
      aria-valuenow={at}
      aria-valuetext={`Step ${Math.min(at + 1, count)} of ${count}`}
      data-slot="step-strip"
      className={cn("relative isolate h-3.5 w-full", className)}
    >
      {node}
    </div>
  )
}
