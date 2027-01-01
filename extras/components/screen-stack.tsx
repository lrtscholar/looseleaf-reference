"use client"

import * as React from "react"

import { Paper, type PaperProps } from "@/components/ui/paper"
import { cn } from "@/lib/utils"

/** One screen. `name` says which, `param` which thing on it. */
export type Screen = { name: string; param?: string }
type Sheet = Screen & { key: number; tab: string }
type Layer = Sheet & { leaving?: boolean }
/**
 * One step of the way: the tab you are in and the sheets that lie open, in every tab. `deep` counts the steps since this tab had none;
 * it is missing when you came from another tab. `over` is the tab you left to get here, while sheets lay open in it.
 */
type Step = { n: number; tab: string; sheets: Sheet[]; deep?: number; over?: string }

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
 * The screens that are open, as a pile, and the tab you are in. One for the whole app.
 *
 * `push` lays one on top. `swap` puts something else in the top one's place. `open` replaces the whole pile at once, for a link from a search or a message.
 * `back` undoes the last of these, `home` returns to the bare first screen. With `history` they are steps for the browser's or the phone's own Back and Forward.
 *
 * In an app with tabs give the first `tab` and change it with `setTab`: each tab keeps its own pile, and Back never closes a sheet
 * that lies hidden in another tab. It returns to that tab first.
 *
 * Work that would be lost: while there is some, set `nav.hold.current = () => setAsk(true)`. Every way back then calls that instead, the phone's own Back too.
 * `leave` goes back without asking, for the button that says so.
 */
export function useScreens(first: Screen, { history: real = false, tab: start = "" }: { history?: boolean; tab?: string } = {}) {
  const id = `screens:${first.name}`
  const [layers, setLayers] = React.useState<Layer[]>([])
  const [tab, showTab] = React.useState(start)
  const now = React.useRef<Step>({ n: 0, tab: start, sheets: [] })
  const past = React.useRef<Step[]>([])
  const scrolls = React.useRef(new Map<number, number>())
  const hold = React.useRef<(() => void) | null>(null)
  const sure = React.useRef(false)

  /** Makes everything look like this step: a sheet that is not in it leaves, a new one arrives. */
  const lay = React.useCallback((step: Step) => {
    now.current = step
    showTab(step.tab)
    setLayers((all) => {
      const want = new Map(step.sheets.map((s) => [s.key, s])),
        staying = new Set(all.filter((l) => !l.leaving).map((l) => l.key))
      return [
        ...all.map((l) => (l.leaving ? l : want.has(l.key) ? { ...l, ...want.get(l.key)! } : { ...l, leaving: true })),
        ...step.sheets.filter((s) => !staying.has(s.key)),
      ]
    })
  }, [])
  /** A new step, to come back from. */
  const go = (to: Omit<Step, "n">) => {
    const step = { ...to, n: now.current.n + 1 }
    if (real) history.pushState({ ...history.state, [id]: step }, "")
    else past.current.push(now.current)
    lay(step)
  }
  /** The same step, changed. */
  const change = (to: Partial<Step>) => {
    const step = { ...now.current, ...to }
    if (real) history.replaceState({ ...history.state, [id]: step }, "")
    lay(step)
  }
  const goBack = (steps: number) => {
    if (real) {
      sure.current = true
      return history.go(-steps)
    }
    const step = past.current.splice(-steps)[0]
    if (step) lay(step)
  }

  React.useEffect(() => {
    if (!real) return
    history.replaceState({ ...history.state, [id]: now.current }, "")
    const onPop = (e: PopStateEvent) => {
      const step = e.state?.[id] as Step | undefined,
        asked = sure.current
      sure.current = false
      if (!step) return
      const away = now.current.n - step.n
      if (away > 0 && hold.current && !asked) {
        history.go(away)
        return hold.current()
      }
      lay(step)
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [real, id, lay])

  // ScreenStack says when a sheet has slid away. This is for apps that draw the screens in their own way.
  React.useEffect(() => {
    if (!layers.some((l) => l.leaving)) return
    const t = setTimeout(() => setLayers((all) => all.filter((l) => !l.leaving)), 1500)
    return () => clearTimeout(t)
  }, [layers])

  const pile = (t: string) => now.current.sheets.filter((s) => s.tab === t)
  /** Where a step leads that lays something in tab `t`. */
  const into = (t: string, sheets: Sheet[]) => {
    const was = now.current,
      same = was.tab === t
    go({ tab: t, sheets, deep: !same ? undefined : !pile(t).length ? 1 : was.deep === undefined ? undefined : was.deep + 1 })
  }
  const sheet = (s: Screen, t: string): Sheet => ({ ...s, tab: t, key: newKey() })

  const push = (name: string, param?: string, inTab = now.current.tab) => into(inTab, [...now.current.sheets, sheet({ name, param }, inTab)])
  const open = (screens: Screen[], inTab = now.current.tab) =>
    into(inTab, [...now.current.sheets.filter((s) => s.tab !== inTab), ...screens.map((s) => sheet(s, inTab))])
  const swap = (name: string, param?: string) => {
    const top = pile(now.current.tab).at(-1)
    if (top) change({ sheets: now.current.sheets.map((s) => (s === top ? { ...s, name, param } : s)) })
  }
  const leave = () => {
    if (now.current.n) goBack(1)
  }
  const back = () => (hold.current ? hold.current() : leave())
  const home = () => {
    if (hold.current) return hold.current()
    const { tab: t, deep, sheets } = now.current
    if (!pile(t).length) return
    if (deep) goBack(deep)
    else go({ tab: t, sheets: sheets.filter((s) => s.tab !== t) })
  }
  const setTab = (to: string) => {
    const { tab: t, over, sheets } = now.current
    if (t === to) return
    if (over === to) goBack(1)
    else if (pile(t).length) go({ tab: to, sheets, over: t })
    else change({ tab: to, deep: undefined })
  }
  const gone = (key: number) => {
    scrolls.current.delete(key)
    setLayers((all) => all.filter((l) => l.key !== key || !l.leaving))
  }

  /** What lies open in one tab: `layers` with the first screen at the bottom, the `top` one, and the `depth`. */
  const of = (t: string) => {
    const all: Layer[] = [{ ...first, key: 0, tab: t }, ...layers.filter((l) => l.tab === t)],
      up = all.filter((l) => !l.leaving)
    return { layers: all, top: up[up.length - 1], depth: up.length - 1 }
  }
  return { ...of(tab), of, tab, setTab, push, open, swap, back, leave, home, hold, gone, scrolls: scrolls.current }
}
let lastKey = 0
const newKey = () => (lastKey = Math.max(lastKey + 1, Date.now()))
export type Screens = ReturnType<typeof useScreens>

/**
 * Opening something lays its sheet on the pile; the edges of the sheets below stay in sight at the left, so people see how deep they are.
 * Back is the arrow you put in the sheet, Escape, the browser's Back (with `history`) or a drag from the left edge, which the sheet follows.
 * Sheets below stay as they were: same scroll, same half-filled form. Give the stack a height.
 * It shows the pile of the current tab. Where a wide screen shows it beside other tabs, say which: `tab="book"`.
 */
export function ScreenStack({
  nav,
  tab,
  children,
  stock = "paper",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  nav: Screens
  tab?: string
  stock?: PaperProps["stock"]
  children: (screen: Screen, nav: Screens) => React.ReactNode
}) {
  const { layers, top: current, depth: deepest } = nav.of(tab ?? nav.tab)
  const root = React.useRef<HTMLDivElement>(null)
  const from = React.useRef(new Map<number, HTMLElement>())
  const before = React.useRef<number[] | null>(null)
  const keys = layers.filter((l) => !l.leaving).map((l) => l.key)

  // Opening moves the focus to the new sheet, going back returns it to what was pressed.
  React.useLayoutEffect(() => {
    const was = before.current,
      last = keys[keys.length - 1]
    before.current = keys
    const focus = (el?: HTMLElement | null) => el?.focus({ preventScroll: true })
    const sheet = () => root.current?.querySelector<HTMLElement>('[data-place="top"]')
    if (!was) {
      if (last && document.activeElement === document.body) focus(sheet())
      return
    }
    if (!was.includes(last)) {
      from.current.set(last, document.activeElement as HTMLElement)
      return focus(sheet())
    }
    const left = was.find((k) => !keys.includes(k))
    if (left === undefined) return
    const opener = from.current.get(left)
    focus(opener?.isConnected ? opener : sheet())
  }, [current.key])

  const drag = React.useRef<{ x: number; t: number } | null>(null)
  let at = -1
  return (
    <div
      ref={root}
      data-slot="screen-stack"
      className={cn("relative h-full overflow-clip", className)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && !e.defaultPrevented && deepest) {
          e.preventDefault()
          nav.back()
        }
      }}
      {...props}
    >
      <style href="x-screen" precedence="low">
        {CSS}
      </style>
      {layers.map((l, i) => {
        if (!l.leaving) at++
        const depth = l.leaving ? i : at,
          top = !l.leaving && depth === deepest
        const inner = (
          <Scroller at={nav.scrolls} id={l.key}>
            {children(l, nav)}
          </Scroller>
        )
        const shared = {
          "data-slot": "screen",
          "data-depth": depth,
          "data-place": l.leaving ? undefined : top ? "top" : "under",
          "data-leaving": l.leaving || undefined,
          inert: !top,
          tabIndex: -1,
        }
        if (!i)
          return (
            <div key={l.key} {...shared} className="absolute inset-0 outline-none">
              {inner}
            </div>
          )
        return (
          <Paper
            key={l.key}
            {...shared}
            stock={stock}
            tilt={false}
            seed={`screen-${l.name}-${l.param}`}
            shadow="paper"
            data-arrive=""
            onAnimationEnd={(e) => {
              if (e.target !== e.currentTarget) return
              e.currentTarget.removeAttribute("data-arrive")
              if (e.animationName === "x-screen-out") nav.gone(l.key)
            }}
            className="absolute inset-y-0 end-0 outline-none"
            style={{ insetInlineStart: Math.min(depth, 3) * 7 }}
          >
            {inner}
            <span
              aria-hidden
              className="absolute inset-y-0 start-0 z-(--ll-z-raised) w-5 touch-pan-y"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId)
                drag.current = { x: e.clientX, t: e.timeStamp }
                e.currentTarget.parentElement!.dataset.dragging = ""
              }}
              onPointerMove={(e) => {
                if (drag.current) e.currentTarget.parentElement!.style.setProperty("--drag", `${Math.max(0, e.clientX - drag.current.x)}px`)
              }}
              onPointerUp={(e) => {
                const sheet = e.currentTarget.parentElement!,
                  d = drag.current
                drag.current = null
                delete sheet.dataset.dragging
                if (!d) return
                const far = e.clientX - d.x,
                  fast = far / Math.max(1, e.timeStamp - d.t)
                if (far > sheet.offsetWidth * 0.35 || (far > 30 && fast > 0.5)) nav.back()
                else sheet.style.removeProperty("--drag")
              }}
              onPointerCancel={(e) => {
                const sheet = e.currentTarget.parentElement!
                drag.current = null
                delete sheet.dataset.dragging
                sheet.style.removeProperty("--drag")
              }}
            />
          </Paper>
        )
      })}
    </div>
  )
}

/** Remembers how far each sheet was scrolled, also while another tab is shown. */
function Scroller({ at, id, children }: { at: Map<number, number>; id: number; children: React.ReactNode }) {
  const box = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    box.current!.scrollTop = at.get(id) ?? 0
  }, [at, id])
  return (
    <div
      ref={box}
      onScroll={(e) => at.set(id, e.currentTarget.scrollTop)}
      className="relative h-full overflow-x-clip overflow-y-auto overscroll-contain"
    >
      {children}
    </div>
  )
}
