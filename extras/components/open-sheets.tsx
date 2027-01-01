"use client"

import * as React from "react"

import { Icon, type IconName } from "@/components/ui/icon"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

export type Side = "left" | "right"
/** One moment of the desk: one sheet, or two side by side, and the side that is in hand. */
type View = { left: string; right: string | null; on: Side }
type Step = { view: View; n: number }
const ID = "open-sheets"
// of two sheets the one in hand has its heading gone over in yellow
const LOOK = `[data-in-hand] h1{width:fit-content;background:linear-gradient(transparent 52%,color-mix(in srgb,var(--ll-hi) 80%,transparent) 52% 94%,transparent 94%)}`

/**
 * Everything that lies open in a desktop app, and the way you came. A sheet is one string, `talk:marit` or `code:signs`; tabs, tree, search and links all use it.
 *
 * `go(doc)` opens it in the side that is in hand, or takes it in hand if it lies there already. `{ beside: true }` opens it next to that.
 * `back` and `forward` are the browser's own, and they bring back both sides. What is scrolled stays scrolled.
 * The focus goes to the new sheet's heading, and on the way back to what was pressed: mark a link or a row with `data-go={doc}`.
 *
 * Put `{...desk.side("left")}` on the element around each side, and `{...desk.scroll(doc)}` on the part of a sheet that scrolls.
 */
export function useOpenSheets(
  start: string,
  { open: first = [start], keep }: { open?: string[]; /** One that cannot be closed. */ keep?: string } = {},
) {
  const [{ view, n }, setNow] = React.useState<Step>({ view: { left: start, right: null, on: "left" }, n: 0 })
  const [last, setLast] = React.useState(0)
  const [open, setOpen] = React.useState(first)
  const now = React.useRef<Step>({ view, n })
  const wish = React.useRef<{ find: string; nth?: number; side: Side } | null>(null)
  const pressed = React.useRef(new Map<number, number>()) // which of several links to the same sheet, per step
  const scrolls = React.useRef(new Map<string, number>())
  const recent = React.useRef<string[]>([])
  const doc = view[view.on]!

  const lay = React.useCallback((step: Step) => {
    now.current = step
    setNow(step)
    const { left, right } = step.view
    setOpen((o) => [...o, ...[left, right].filter((d): d is string => !!d && !o.includes(d))])
  }, [])
  const write = (step: Step, how: "pushState" | "replaceState") => history[how]({ ...history.state, [ID]: step }, "")

  React.useEffect(() => {
    write(now.current, "replaceState")
    const onPop = (e: PopStateEvent) => {
      const step = e.state?.[ID] as Step | undefined
      if (!step) return
      const was = now.current.view
      wish.current = { find: `[data-go="${CSS.escape(was[was.on]!)}"]`, nth: pressed.current.get(step.n), side: step.view.on }
      lay(step)
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [lay])
  React.useEffect(() => {
    recent.current = [doc, ...recent.current.filter((d) => d !== doc)]
  }, [doc])

  // the focus goes along
  React.useEffect(() => {
    const w = wish.current
    wish.current = null
    if (!w) return
    const side = document.querySelector<HTMLElement>(`[data-side="${w.side}"]`) ?? document.querySelector<HTMLElement>("[data-side]")
    const to = (w.find ? side?.querySelectorAll<HTMLElement>(w.find)[w.nth ?? 0] : null) ?? side?.querySelector<HTMLElement>("h1")
    if (!to) return
    if (!to.hasAttribute("tabindex") && to.tagName === "H1") {
      to.tabIndex = -1
      to.style.outline = "none"
    }
    to.focus({ preventScroll: !w.find })
  }, [view])

  const show = (to: View, { find = "", quiet }: { find?: string; quiet?: boolean } = {}) => {
    const was = now.current
    if (!quiet) wish.current = { find, side: to.on }
    // taking the other side in hand is not a step to come back from
    const only = to.left === was.view.left && to.right === was.view.right
    const link = document.activeElement?.closest<HTMLElement>("[data-side] [data-go]")
    if (link && !only)
      pressed.current.set(was.n, [...link.closest("[data-side]")!.querySelectorAll(`[data-go="${CSS.escape(link.dataset.go!)}"]`)].indexOf(link))
    const step = { view: { ...to }, n: was.n + (only ? 0 : 1) }
    write(step, only ? "replaceState" : "pushState")
    if (!only) setLast(step.n)
    lay(step)
  }

  /** `find` is a selector inside the new sheet that gets the focus in place of its heading. `quiet` leaves the focus where it is, for tabs. */
  const go = (d: string, o: { beside?: boolean; find?: string; quiet?: boolean } = {}) => {
    const v = now.current.view
    if (v.left === d) return show({ ...v, on: "left" }, o)
    if (v.right === d) return show({ ...v, on: "right" }, o)
    const side: Side = o.beside ? (v.on === "left" ? "right" : "left") : v.on
    show({ ...v, [side]: d, on: side }, o)
  }
  /** The other sheet goes back to being a tab. */
  const putAway = (side: Side) => {
    const v = now.current.view
    if (v.right) show({ left: side === "left" ? v.right : v.left, right: null, on: "left" })
  }
  /** One sheet or two: lays the one you had before beside it, or puts the other away. */
  const beside = () => {
    const v = now.current.view
    if (v.right) return putAway(v.on === "left" ? "right" : "left")
    const other = recent.current.find((d) => d !== v.left && open.includes(d)) ?? open.find((d) => d !== v.left)
    if (other) show({ left: v.left, right: other, on: "right" })
  }
  const take = (side: Side) => {
    const v = now.current.view
    if (v.on !== side && v[side]) show({ ...v, on: side }, { quiet: true })
  }
  const other = () => {
    const v = now.current.view
    if (v.right) show({ ...v, on: v.on === "left" ? "right" : "left" })
  }
  const close = (d: string) => {
    if (d === keep || open.length < 2) return
    const v = now.current.view,
      rest = open.filter((x) => x !== d)
    if (v.right && (v.left === d || v.right === d)) putAway(v.left === d ? "left" : "right")
    else if (v.left === d) show({ left: rest[Math.max(0, open.indexOf(d) - 1)], right: null, on: "left" })
    setOpen(rest)
  }
  return {
    view,
    doc,
    open,
    keep,
    recent: recent.current,
    canBack: n > 0,
    canForward: n < last,
    go,
    close,
    beside,
    putAway,
    other,
    back: () => {
      if (now.current.n) history.back()
    },
    forward: () => history.forward(),
    side: (side: Side) => ({
      "data-side": side,
      "data-in-hand": (view.right && view.on === side) || undefined,
      onFocusCapture: () => take(side),
      onPointerDownCapture: () => take(side),
    }),
    scroll: (d: string) => ({
      ref: (el: HTMLElement | null) => {
        if (el && el.dataset.at !== d) {
          el.dataset.at = d
          el.scrollTop = scrolls.current.get(d) ?? 0
        }
      },
      onScroll: (e: React.UIEvent<HTMLElement>) => {
        scrolls.current.set(d, e.currentTarget.scrollTop)
      },
    }),
  }
}
export type OpenSheets = ReturnType<typeof useOpenSheets>

/**
 * A tab for each sheet that lies open. The one in hand is yellow, and with two sheets so is its heading; the one beside it is underlined in blue.
 * Arrow keys walk, Delete or a middle click closes, and so does the cross for the mouse. Many tabs scroll sideways and the current one stays in sight.
 */
export function SheetTabs({
  desk,
  name,
  icon,
  label = "Lying open",
  controls,
  className,
}: {
  desk: OpenSheets
  name: (doc: string) => string
  icon?: (doc: string) => IconName
  label?: string
  /** The id of the element that holds the sheets. */
  controls: string
  className?: string
}) {
  const { view, doc, open } = desk,
    also = view.on === "left" ? view.right : view.left
  const row = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    row.current?.querySelector("[data-state=active]")?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [doc, open.length])
  const close = (d: string) => {
    const had = row.current?.contains(document.activeElement)
    desk.close(d)
    if (had) requestAnimationFrame(() => row.current?.querySelector<HTMLElement>("[data-state=active]")?.focus())
  }
  return (
    <Tabs value={doc} onValueChange={(d) => desk.go(d, { quiet: true })} className={cn("min-w-0", className)}>
      <style href="x-open-sheets" precedence="low">
        {LOOK}
      </style>
      <div ref={row} className="relative z-[2] -mb-[3px] overflow-x-auto overflow-y-clip pt-1 [scrollbar-width:none]">
        <TabsList aria-label={label} className="ps-4">
          {open.map((d) => {
            const fixed = d === desk.keep || open.length < 2
            return (
              <div key={d} role="presentation" className="relative max-w-52 shrink-0 animate-in fade-in-0 slide-in-from-bottom-2">
                <TabsTrigger
                  value={d}
                  aria-controls={controls}
                  title={name(d)}
                  className={cn("w-full ps-3", fixed ? "pe-3" : "pe-9")}
                  onAuxClick={(e) => {
                    if (e.button === 1) close(d)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Delete") {
                      e.preventDefault()
                      close(d)
                    }
                  }}
                >
                  {icon ? <Icon name={icon(d)} /> : null}
                  <span className={cn("truncate", d === also && "underline decoration-(--ll-ink-you) decoration-2 underline-offset-4")}>
                    {name(d)}
                  </span>
                </TabsTrigger>
                {/* for the mouse only: the keyboard has Delete, and a tablist may hold nothing but tabs */}
                {fixed ? null : (
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden
                    title={`Close ${name(d)}`}
                    onClick={() => close(d)}
                    className="absolute end-1.5 top-2 z-10 grid size-6 cursor-pointer place-items-center hover:bg-hi"
                  >
                    <Icon name="x" size={14} />
                  </button>
                )}
              </div>
            )
          })}
        </TabsList>
      </div>
    </Tabs>
  )
}
