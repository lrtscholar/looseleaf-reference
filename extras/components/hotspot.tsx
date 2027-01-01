"use client"

import * as React from "react"

import { useInk, useMergedRef } from "@/lib/ink/react"
import { cn } from "@/lib/utils"
import { hotspotRecipe } from "./nav-ink"

/**
 * A place in a drawing, map or photo that leads somewhere. Give `at` in percent of the picture: [left, top, width, height].
 * It is at least 44 px, yellow when pointed at, framed in yellow when `chosen`, which shows on a coloured picture too. Put the name beside it in words: `children`, or a list under the picture.
 */
export function Hotspot({
  at,
  label,
  chosen,
  shape = "box",
  className,
  style,
  children,
  ref,
  ...props
}: React.ComponentProps<"button"> & { at: [number, number, number, number]; label: string; chosen?: boolean; shape?: "box" | "round" }) {
  const { hostRef, hostProps, node } = useInk({ recipe: hotspotRecipe, params: { shape }, kind: "button", seed: `spot-${label}` })
  return (
    <button
      type="button"
      data-slot="hotspot"
      ref={useMergedRef<HTMLButtonElement>(hostRef, ref)}
      {...hostProps}
      aria-label={label}
      aria-pressed={chosen}
      className={cn("absolute isolate min-h-11 min-w-11 cursor-pointer font-hand text-ink outline-none", className)}
      style={{ left: `${at[0]}%`, top: `${at[1]}%`, width: `${at[2]}%`, height: `${at[3]}%`, ...style }}
      {...props}
    >
      {node}
      {children}
    </button>
  )
}
