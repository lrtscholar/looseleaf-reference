"use client"

import * as React from "react"

import { Card } from "@/components/ui/card"
import { Circled } from "@/components/ui/circled"
import type { PaperProps } from "@/components/ui/paper"
import { cn } from "@/lib/utils"

/** One number on a slip the color of graph paper (add `rules="graph"` to print the grid): what it is, the figure, how it moved in words. `record` circles the figure in red.
 * `trend` is the direction; `good` says whether that is welcome (up is, unless you say otherwise, and fewer refunds is too). */
function StatSlip({ label, value, unit, note, trend, good = trend === "up", record, children, className, ...props }: Omit<PaperProps, "ref"> & { label: string; value: React.ReactNode; unit?: string; note?: React.ReactNode; trend?: "up" | "down" | "flat"; good?: boolean; record?: boolean }) {
  const figure = <span className="ll-num font-script text-[2.4rem] leading-none font-bold">{value}</span>
  return (
    <Card stock="graph" className={cn("gap-1.5 px-4 py-3.5", className)} {...props}>
      <div className="flex items-start justify-between gap-2">
        <span className="font-hand text-sm text-muted-foreground">{label}</span>
      </div>
      <div className="flex items-end justify-between gap-3">
        <div className="flex items-baseline gap-1.5 py-1">
          {record ? <Circled tone="red" bleed={2} className="me-3">{figure}</Circled> : figure}
          {unit ? <span className="font-hand text-sm text-muted-foreground">{unit}</span> : null}
        </div>
        {children}
      </div>
      {note ? (
        <p className={cn("font-hand text-sm", !trend || trend === "flat" ? "text-muted-foreground" : good ? "text-green" : "text-red")}>
          {trend === "up" ? "↑ " : trend === "down" ? "↓ " : ""}{note}
        </p>
      ) : null}
    </Card>
  )
}

export { StatSlip }
