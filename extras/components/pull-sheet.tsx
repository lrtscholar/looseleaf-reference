"use client"

import * as React from "react"

import { Paper, type PaperProps } from "@/components/ui/paper"
import { useInk } from "@/lib/ink/react"
import { cn } from "@/lib/utils"
import { gripRecipe } from "./nav-ink"

export type PullHeight = "peek" | "half" | "full"
const ORDER: PullHeight[] = ["peek", "half", "full"]
const SAY = { peek: "a strip", half: "half open", full: "open" }

/**
 * A torn sheet that lies over a map or a picture and is pulled up by hand: a strip, half, or nearly all of the screen. What lies
 * behind stays usable, which is the difference from Drawer. The grip is a button: press it for the next height, or use the arrow keys.
 * Put it in a `relative` box that has a height.
 */
export function PullSheet({
  height,
  onHeightChange,
  peek = 124,
  label,
  header,
  children,
  className,
  ...props
}: Omit<PaperProps, "ref" | "height"> & {
  height: PullHeight
  onHeightChange: (h: PullHeight) => void
  /** Pixels that stay in sight at the lowest height. */
  peek?: number
  label: string
  /** Stays at the top, can be dragged too. */
  header?: React.ReactNode
}) {
  const box = React.useRef<HTMLDivElement>(null)
  const [room, setRoom] = React.useState(0)
  React.useLayoutEffect(() => {
    const host = box.current?.parentElement
    if (!host) return
    const see = new ResizeObserver(() => setRoom(host.clientHeight))
    see.observe(host)
    return () => see.disconnect()
  }, [])
  const open = Math.max(peek, room - 76)
  const shown = (h: PullHeight) => (h === "peek" ? peek : h === "half" ? Math.max(peek, Math.round(room * 0.52)) : open)
  const [drag, setDrag] = React.useState<number | null>(null)
  const hold = React.useRef<{ y: number; from: number; t: number; moved: boolean } | null>(null)
  const now = drag ?? shown(height)
  const grip = useInk({ recipe: gripRecipe, params: {}, kind: "button" })
  const move = (d: number) => onHeightChange(ORDER[Math.min(2, Math.max(0, ORDER.indexOf(height) + d))])
  return (
    <div
      ref={box}
      data-slot="pull-sheet"
      data-height={height}
      className="absolute inset-x-0 bottom-0 z-(--ll-z-sticky)"
      style={{
        height: open,
        transform: `translateY(${open - now}px)`,
        transition: drag === null ? "transform var(--ll-dur-drop) var(--ll-ease-settle)" : "none",
        visibility: room ? undefined : "hidden",
      }}
    >
      <Paper
        as="section"
        aria-label={label}
        tilt={false}
        edge={{ top: "torn" }}
        size={[390, 600]}
        shadow="paper"
        className={cn("flex h-full flex-col pt-1", className)}
        {...props}
      >
        <div
          className="shrink-0 cursor-grab touch-none select-none active:cursor-grabbing"
          onPointerDown={(e) => {
            if ((e.target as Element).closest("a,button:not([data-grip]),input")) return
            e.currentTarget.setPointerCapture(e.pointerId)
            hold.current = { y: e.clientY, from: now, t: e.timeStamp, moved: false }
          }}
          onPointerMove={(e) => {
            const h = hold.current
            if (!h) return
            const d = h.y - e.clientY
            if (Math.abs(d) > 4) h.moved = true
            if (h.moved) setDrag(Math.min(open, Math.max(peek * 0.7, h.from + d)))
          }}
          onPointerUp={(e) => {
            const h = hold.current
            hold.current = null
            setDrag(null)
            if (!h) return
            if (!h.moved) {
              if ((e.target as Element).closest("[data-grip]") || document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-grip]"))
                onHeightChange(height === "full" ? "peek" : ORDER[ORDER.indexOf(height) + 1])
              return
            }
            const speed = (h.y - e.clientY) / Math.max(1, e.timeStamp - h.t)
            const near = ORDER.reduce((a, b) => (Math.abs(shown(b) - now) < Math.abs(shown(a) - now) ? b : a))
            if (near === height && Math.abs(speed) > 0.6) return move(Math.sign(speed)) // a short flick goes one further
            onHeightChange(near)
          }}
          onPointerCancel={() => {
            hold.current = null
            setDrag(null)
          }}
        >
          <button
            type="button"
            data-grip
            ref={grip.hostRef as React.Ref<HTMLButtonElement>}
            {...grip.hostProps}
            aria-expanded={height !== "peek"}
            aria-label={`${label}, ${SAY[height]}. Change its height`}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp") {
                e.preventDefault()
                move(1)
              } else if (e.key === "ArrowDown") {
                e.preventDefault()
                move(-1)
              } else if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onHeightChange(height === "full" ? "peek" : ORDER[ORDER.indexOf(height) + 1])
              }
            }}
            className="relative isolate block h-8 w-full cursor-[inherit] outline-none"
          >
            {grip.node}
          </button>
          {header}
        </div>
        <div
          inert={height === "peek"}
          className="min-h-0 flex-1 overflow-x-clip overflow-y-auto overscroll-contain"
          style={{ paddingBottom: open - shown(height) + 24 }}
        >
          {children}
        </div>
      </Paper>
    </div>
  )
}
