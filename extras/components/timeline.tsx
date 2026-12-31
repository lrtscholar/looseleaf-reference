"use client"

import * as React from "react"

import { useInk } from "@/lib/ink/react"
import { cn } from "@/lib/utils"
import { stepMarkRecipe } from "./ink"

type StepState = "done" | "now" | "next"
const SAY: Record<StepState, string> = { done: "Done: ", now: "Now: ", next: "Next: " }

/** Steps down a pencil line: done is colored and ticked, now is a filled ring, next is dashed. Delivery, workouts, programs, history. */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol data-slot="timeline" className={cn("flex flex-col", className)} {...props} />
}

function TimelineItem({ state = "next", title, time, children, className, ...props }: Omit<React.ComponentProps<"li">, "title"> & { state?: StepState; title: React.ReactNode; time?: React.ReactNode }) {
  const { hostRef, hostProps, node } = useInk({ recipe: stepMarkRecipe, params: { state }, kind: "mark", size: [22, 22] })
  return (
    <li data-slot="timeline-item" data-step={state} aria-current={state === "now" ? "step" : undefined} className={cn("group/step relative flex gap-3.5 pb-5 last:pb-0", className)} {...props}>
      <span aria-hidden className={cn("absolute start-[10.5px] top-7 bottom-1 w-0 border-s-[1.5px] border-pencil-mark group-last/step:hidden", state === "next" && "border-dashed", state === "done" && "border-ink-soft")} />
      <span ref={hostRef} {...hostProps} className="relative isolate mt-0.5 size-[22px] shrink-0">{node}</span>
      <div className="min-w-0 flex-1 font-hand">
        <div className="flex items-baseline justify-between gap-3">
          <p className={cn("text-[17px] leading-snug", state === "now" && "font-bold", state === "next" && "text-muted-foreground")}><span className="sr-only">{SAY[state]}</span>{title}</p>
          {time ? <span className="ll-num shrink-0 text-sm text-muted-foreground">{time}</span> : null}
        </div>
        {children ? <div className="mt-0.5 text-[15px] text-muted-foreground">{children}</div> : null}
      </div>
    </li>
  )
}

export { Timeline, TimelineItem }
