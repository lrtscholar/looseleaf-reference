"use client"

import * as React from "react"

import { Paper, type PaperProps } from "@/components/ui/paper"
import { cn } from "@/lib/utils"

/** One screen. `name` says which, `param` which thing on it. */
export type Screen = { name: string; param?: string }
type Layer = Screen & { key: number; leaving?: boolean }

const CSS = `
@keyframes x-screen-in{from{transform:translateX(calc(var(--x-dir,1)*104%)) rotate(1.6deg)}72%{transform:translateX(calc(var(--x-dir,1)*-4px)) rotate(-.2deg)}to{transform:none}}
@keyframes x-screen-out{from{transform:translateX(var(--drag,0px))}to{transform:translateX(calc(var(--x-dir,1)*106%)) rotate(1.4deg)}}
[data-slot=screen]{transition:transform calc(var(--ll-dur-drop)*1.1) var(--ll-ease-out)}
[dir=rtl] [data-slot=screen]{--x-dir:-1}
[data-slot=screen][data-place=under]{transform:translateX(calc(var(--x-dir,1)*-14px))}
[data-slot=screen][data-arrive]{animation:x-screen-in calc(var(--ll-dur-drop)*1.15) var(--ll-ease-out) backwards}
[data-slot=screen][data-leaving]{animation:x-screen-out var(--ll-dur-sheet) ease-in both;pointer-events:none}
[data-slot=screen][data-dragging]{transition:none;transform:translateX(var(--drag,0px))}`

/**
 * The screens that are open, as a pile. `push` lays one on top, `back` takes it off, `home` takes them all off.
 * With `history` each screen is a step for the browser's or the phone's own Back.
 */
export function useScreens(first: Screen, { history: real = false }: { history?: boolean } = {}) {
  const [layers, setLayers] = React.useState<Layer[]>([{ ...first, key: 0 }])
  const n = React.useRef(0)
  const open = layers.filter((l) => !l.leaving)
  const depth = open.length - 1
  const drop = React.useCallback((count = 1) => setLayers((all) => {
    let left = count
    return [...all].reverse().map((l) => (!l.leaving && l.key !== all[0].key && left-- > 0 ? { ...l, leaving: true } : l)).reverse()
  }), [])
  React.useEffect(() => {
    if (!real) return
    const onPop = () => drop()
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [real, drop])
  const push = (name: string, param?: string) => {
    if (real) history.pushState({ ...history.state, screen: name }, "")
    const key = ++n.current
    setLayers((all) => [...all, { name, param, key }])
  }
  /** Something else in the same place, without going deeper: the next room, the next message. */
  const swap = (name: string, param?: string) => setLayers((all) => all.map((l) => (l.key === open[depth].key ? { ...l, name, param } : l)))
  const back = () => { if (depth) real ? history.back() : drop() }
  const home = () => { if (!depth) return; if (real) { history.go(-depth); drop(depth - 1) } else drop(depth) }
  const gone = (key: number) => setLayers((all) => all.filter((l) => l.key !== key))
  return { layers, top: open[depth], depth, push, swap, back, home, gone }
}
export type Screens = ReturnType<typeof useScreens>

/**
 * Opening something lays its sheet on the pile; the edges of the sheets below stay in sight at the left, so people see how deep they are.
 * Back is the arrow you put in the sheet, Escape, the browser's Back (with `history`) or a drag from the left edge, which the sheet follows.
 * Sheets below stay as they were: same scroll, same half-filled form. Give the stack a height.
 */
export function ScreenStack({ nav, children, stock = "paper", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { nav: Screens; stock?: PaperProps["stock"]; children: (screen: Screen, nav: Screens) => React.ReactNode }) {
  const root = React.useRef<HTMLDivElement>(null)
  const from = React.useRef<Map<number, HTMLElement>>(new Map())
  const before = React.useRef(nav.depth)
  // opening moves the focus to the new sheet, going back returns it to what was pressed
  React.useLayoutEffect(() => {
    const was = before.current
    before.current = nav.depth
    if (nav.depth > was) {
      from.current.set(nav.depth, document.activeElement as HTMLElement)
      root.current?.querySelector<HTMLElement>(`[data-depth="${nav.depth}"]`)?.focus({ preventScroll: true })
    } else if (nav.depth < was) from.current.get(nav.depth + 1)?.focus({ preventScroll: true })
  }, [nav.depth])
  const drag = React.useRef<{ x: number; t: number } | null>(null)
  let at = -1
  return (
    <div ref={root} data-slot="screen-stack" className={cn("relative h-full overflow-clip", className)} onKeyDown={(e) => { if (e.key === "Escape" && !e.defaultPrevented && nav.depth) nav.back() }} {...props}>
      <style href="x-screen" precedence="low">{CSS}</style>
      {nav.layers.map((l, i) => {
        if (!l.leaving) at++
        const depth = l.leaving ? i : at, top = !l.leaving && depth === nav.depth
        const inner = <div className="relative h-full overflow-x-clip overflow-y-auto overscroll-contain">{children(l, nav)}</div>
        const shared = { "data-slot": "screen", "data-depth": depth, "data-place": l.leaving ? undefined : top ? "top" : "under", "data-leaving": l.leaving || undefined, inert: !top, tabIndex: -1 }
        if (!i) return <div key={l.key} {...shared} className="absolute inset-0 outline-none">{inner}</div>
        return (
          <Paper
            key={l.key} {...shared} stock={stock} tilt={false} seed={`screen-${l.name}-${l.param}`} shadow="paper" data-arrive=""
            onAnimationEnd={(e) => { if (e.target !== e.currentTarget) return; e.currentTarget.removeAttribute("data-arrive"); if (e.animationName === "x-screen-out") nav.gone(l.key) }}
            className="absolute inset-y-0 end-0 outline-none" style={{ insetInlineStart: Math.min(depth, 3) * 7 }}
          >
            {inner}
            <span
              aria-hidden className="absolute inset-y-0 start-0 z-(--ll-z-raised) w-5 touch-pan-y"
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, t: e.timeStamp }; e.currentTarget.parentElement!.dataset.dragging = "" }}
              onPointerMove={(e) => { if (drag.current) e.currentTarget.parentElement!.style.setProperty("--drag", `${Math.max(0, e.clientX - drag.current.x)}px`) }}
              onPointerUp={(e) => {
                const sheet = e.currentTarget.parentElement!, d = drag.current
                drag.current = null; delete sheet.dataset.dragging
                if (!d) return
                const far = e.clientX - d.x, fast = far / Math.max(1, e.timeStamp - d.t)
                if (far > sheet.offsetWidth * 0.35 || (far > 30 && fast > 0.5)) nav.back()
                else sheet.style.removeProperty("--drag")
              }}
              onPointerCancel={(e) => { drag.current = null; delete e.currentTarget.parentElement!.dataset.dragging; e.currentTarget.parentElement!.style.removeProperty("--drag") }}
            />
          </Paper>
        )
      })}
    </div>
  )
}
