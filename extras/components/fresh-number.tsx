"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * A figure that is written again when it changes: the old one goes at once, the new one soaks in like wet ink.
 * It does not count up, and it does not play on first load. Screen readers hear the new value if `live` is set.
 */
function FreshNumber({ value, live, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { value: React.ReactNode; live?: boolean }) {
  const first = React.useRef(value)
  const [changed, setChanged] = React.useState(false)
  React.useEffect(() => { if (value !== first.current) setChanged(true) }, [value])
  return (
    <span data-slot="fresh-number" aria-live={live ? "polite" : undefined} className={cn("ll-num inline-block", className)} {...props}>
      <span key={String(value)} className={cn("inline-block", (changed || value !== first.current) && "animate-soak")}>{value}</span>
    </span>
  )
}

export { FreshNumber }
