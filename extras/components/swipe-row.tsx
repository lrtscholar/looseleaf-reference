"use client"

import * as React from "react"

import { Icon, type IconName } from "@/components/ui/icon"
import { Paper, type PaperProps } from "@/components/ui/paper"
import { cn } from "@/lib/utils"

export type SwipeAction = { label: string; icon: IconName; tone: "green" | "yellow" | "blue" | "red"; onAct: () => void }
const STOCK = { green: "sticky-green", yellow: "sticky-yellow", blue: "sticky-blue", red: "sticky-pink" } as const

/**
 * A row of card that slides aside. Under it lie coloured notes with what can be done: `start` shows when it is pulled towards the end, `end` when it is
 * pulled back. Pulled past half the width, the first note does its work at once. A swipe is a shortcut, never the only way: offer the same actions behind a visible "..." button.
 */
export function SwipeRow({
  start,
  end,
  children,
  className,
  stock = "index-card",
  ...props
}: Omit<PaperProps, "ref"> & { start?: SwipeAction; end?: SwipeAction[] }) {
  const [x, setX] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const box = React.useRef<HTMLDivElement>(null)
  const grab = React.useRef<{ x: number; y: number; from: number; on: boolean } | null>(null)
  const swiped = React.useRef(false)
  const way = React.useRef(0) // only the notes on the side it was pulled to are there, also while it slides back
  if (x) way.current = Math.sign(x)
  const side = (end?.length ?? 0) * 76
  const wide = () => box.current?.offsetWidth ?? 300
  const act = (a?: SwipeAction) => {
    setX(0)
    a?.onAct()
  }
  const note = (a: SwipeAction, far: boolean) => (
    <Paper key={a.label} stock={STOCK[a.tone]} tilt={false} shadow="none" className="min-w-19 flex-1">
      <button
        type="button"
        tabIndex={x ? 0 : -1}
        onClick={() => act(a)}
        className="flex size-full cursor-pointer flex-col items-center justify-center gap-0.5 font-hand text-sm text-ink outline-offset-[-4px] focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
      >
        <Icon name={a.icon} size={far ? 26 : 20} />
        {a.label}
      </button>
    </Paper>
  )
  return (
    <div
      ref={box}
      data-slot="swipe-row"
      data-open={x ? true : undefined}
      className="relative isolate overflow-clip"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setX(0)
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && x) {
          e.preventDefault()
          setX(0)
        }
      }}
    >
      {start && way.current > 0 ? (
        <div aria-hidden={x <= 0} className="absolute inset-y-0.5 start-0 flex" style={{ width: Math.max(76, x) }}>
          {note(start, x > wide() / 2)}
        </div>
      ) : null}
      {end?.length && way.current < 0 ? (
        <div aria-hidden={x >= 0} className="absolute inset-y-0.5 end-0 flex" style={{ width: Math.max(side, -x) }}>
          {end.map((a, i) => note(a, !i && -x > wide() / 2))}
        </div>
      ) : null}
      <Paper
        stock={stock}
        rules="none"
        tilt={false}
        shadow="slip"
        className={cn("relative touch-pan-y select-none", className)}
        {...props}
        style={{
          transform: `translateX(${x}px) rotate(${held ? x / 260 : 0}deg)`,
          transition: held ? "none" : "transform var(--ll-dur-sheet) var(--ll-ease-settle)",
          ...props.style,
        }}
        onPointerDown={(e) => {
          grab.current = { x: e.clientX, y: e.clientY, from: x, on: false }
          swiped.current = false
        }}
        onPointerMove={(e) => {
          const g = grab.current
          if (!g) return
          const dx = e.clientX - g.x
          if (!g.on) {
            if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - g.y)) return
            g.on = true
            swiped.current = true
            setHeld(true)
            e.currentTarget.setPointerCapture(e.pointerId)
          }
          const to = g.from + dx
          setX(to > 0 && !start ? to * 0.15 : to < 0 && !end?.length ? to * 0.15 : to)
        }}
        onPointerUp={() => {
          const on = grab.current?.on
          grab.current = null
          setHeld(false)
          if (!on) return
          if (x > wide() / 2) act(start)
          else if (-x > wide() / 2 && end) act(end[0])
          else setX(x > 48 && start ? 76 : x < -48 && end?.length ? -side : 0)
        }}
        onPointerCancel={() => {
          grab.current = null
          setHeld(false)
          setX(0)
        }}
        onClickCapture={(e) => {
          if (swiped.current || x) {
            e.preventDefault()
            e.stopPropagation()
            if (!swiped.current) setX(0)
            swiped.current = false
          }
        }}
      >
        {children}
      </Paper>
    </div>
  )
}
