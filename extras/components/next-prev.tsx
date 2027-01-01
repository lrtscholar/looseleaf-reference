"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

export type Neighbour = { id: string; name: string }

/**
 * From one thing straight to the next of its kind: bed to bed, letter to letter, without going back to the list.
 * Both buttons say where they lead, the middle says "3 of 6". A sideways swipe on the page below and the left and right arrow keys do the same, and the page comes in from that side.
 * Use it with `nav.swap`, so that Back still leads to the list. `around` goes on from the last to the first.
 */
export function NextPrev({
  label,
  items,
  value,
  onChange,
  around,
  children,
  className,
}: {
  /** What these are, for screen readers: "Beds". */
  label: string
  items: Neighbour[]
  value: string
  onChange: (id: string) => void
  around?: boolean
  /** The page of the current one. */
  children?: React.ReactNode
  className?: string
}) {
  const at = items.findIndex((i) => i.id === value),
    last = items.length - 1
  const beside = (d: 1 | -1) => items[at + d] ?? (around ? items[d > 0 ? 0 : last] : undefined)
  const [way, setWay] = React.useState<1 | -1 | 0>(0)
  const start = React.useRef<[number, number] | null>(null)
  const go = (d: 1 | -1) => {
    const to = beside(d)
    if (to) {
      setWay(d)
      onChange(to.id)
    }
  }
  const button = (d: 1 | -1) => {
    const to = beside(d)
    const arrow = <Icon name={d < 0 ? "arrow-left" : "arrow-right"} className="rtl:-scale-x-100" />
    return (
      <Button
        variant="outline"
        disabled={!to}
        onClick={() => go(d)}
        aria-label={to ? `${d < 0 ? "Previous" : "Next"}: ${to.name}` : d < 0 ? "This is the first" : "This is the last"}
        className={cn("min-h-11 min-w-0 px-2.5", d < 0 ? "justify-start" : "justify-end")}
      >
        {d < 0 ? arrow : null}
        <span className="truncate">{to?.name}</span>
        {d > 0 ? arrow : null}
      </Button>
    )
  }
  return (
    <div
      data-slot="next-prev"
      className={cn("min-w-0", className)}
      onKeyDown={(e) => {
        if (
          e.defaultPrevented ||
          e.altKey ||
          e.ctrlKey ||
          e.metaKey ||
          (e.target as Element).closest("input,textarea,select,[role=slider],[role=tablist],[role=radiogroup],[contenteditable]")
        )
          return
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
        if (d) {
          e.preventDefault()
          go((getComputedStyle(e.currentTarget).direction === "rtl" ? -d : d) as 1 | -1)
        }
      }}
    >
      <nav aria-label={label} className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        {button(-1)}
        <span aria-live="polite" className="text-center whitespace-nowrap">
          {at + 1} of {items.length}
        </span>
        {button(1)}
      </nav>
      {children ? (
        <div
          key={value}
          className={cn(
            "touch-pan-y",
            way > 0 && "animate-in fade-in-0 slide-in-from-right-10",
            way < 0 && "animate-in fade-in-0 slide-in-from-left-10",
          )}
          onPointerDown={(e) => {
            start.current = e.pointerType === "mouse" || (e.target as Element).closest("input,textarea,[role=slider]") ? null : [e.clientX, e.clientY]
          }}
          onPointerUp={(e) => {
            const s = start.current
            start.current = null
            if (!s) return
            const dx = e.clientX - s[0]
            if (Math.abs(dx) > 56 && Math.abs(dx) > 2 * Math.abs(e.clientY - s[1])) go(dx < 0 ? 1 : -1)
          }}
        >
          {children}
        </div>
      ) : null}
    </div>
  )
}
