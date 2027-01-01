"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * A square drawing you can walk into: a house, a garden, a shop floor. Without `to` the whole drawing shows; with it the camera moves to that part,
 * `[left, top, width, height]` in percent, and the view gets a white edge like a photo. Changing `to` walks straight from one part to the next.
 * Put the pictures and a `Hotspot` for each part inside, placed in percent of the drawing. On a phone the view is cut to a strip, so that what belongs to the part shows below it.
 */
export function WalkIn({
  to,
  strip = 0.64,
  children,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  to?: readonly [number, number, number, number]
  /** Height of the view on a phone once walked in, as a part of its width. */
  strip?: number
}) {
  const box = React.useRef<HTMLDivElement>(null)
  const [{ w, wide }, setSize] = React.useState({ w: 358, wide: false })
  React.useLayoutEffect(() => {
    const see = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, wide: innerWidth >= 768 }))
    see.observe(box.current!)
    return () => see.disconnect()
  }, [])
  const h = to && !wide ? Math.round(w * strip) : w
  const [x, y, pw, ph] = (to ?? [0, 0, 100, 100]).map((n) => (n / 100) * w)
  const scale = to ? Math.min(w / pw, h / ph) * (wide ? 0.86 : 0.96) : 1
  // the camera stops at the edge of the drawing
  const hold = (t: number, view: number) => Math.min(0, Math.max(view - w * scale, t))
  const dx = hold(w / 2 - (x + pw / 2) * scale, w),
    dy = hold(h / 2 - (y + ph / 2) * scale, h)
  return (
    <div
      ref={box}
      data-slot="walk-in"
      className={cn("relative overflow-clip transition-[height] duration-(--ll-dur-drop) ease-(--ll-ease-out)", className)}
      style={{ ...style, height: h }}
      {...props}
    >
      <div
        className="absolute left-0 top-0 aspect-square w-full origin-top-left transition-transform duration-[calc(var(--ll-dur-drop)*1.3)] ease-(--ll-ease-out)"
        style={{ transform: `translate(${dx}px,${dy}px) scale(${scale})` }}
      >
        {children}
      </div>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 border-[7px] border-slip transition-opacity duration-(--ll-dur-drop)",
          to ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  )
}
