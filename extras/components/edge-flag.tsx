"use client"

import * as React from "react"

import type { Accent } from "@/lib/ink/types"
import { useInk, useMergedRef } from "@/lib/ink/react"
import { cn } from "@/lib/utils"
import { edgeFlagRecipe } from "./ink"

/**
 * The colored flag IndexCard has, for any sheet, with an optional word. Put it inside a
 * `relative` Paper, Card or Page; it hangs `out` pixels over the edge. One color per category,
 * everywhere in the app, and always say the category in words somewhere.
 */
function EdgeFlag({ tone, top = 24, out, side = "end", children, className, style, ref, ...props }: React.ComponentProps<"span"> & { tone: Accent; top?: number; out?: number; side?: "start" | "end" }) {
  const { hostRef, hostProps, node } = useInk({ recipe: edgeFlagRecipe, params: { tone, side }, kind: "prop" })
  const hang = out ?? (children ? 34 : 15)
  return (
    <span
      data-slot="edge-flag"
      ref={useMergedRef<HTMLSpanElement>(hostRef, ref)}
      {...hostProps}
      className={cn("absolute isolate z-10 flex items-center justify-center font-hand text-sm font-bold text-ink", children ? "h-7 px-3" : "h-10 w-6", className)}
      style={{ top, [side === "end" ? "insetInlineEnd" : "insetInlineStart"]: -hang, ...style }}
      {...props}
    >
      {node}
      {children}
    </span>
  )
}

export { EdgeFlag }
