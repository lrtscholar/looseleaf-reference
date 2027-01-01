"use client"

import * as React from "react"
import { Tabs } from "radix-ui"

import { useInk } from "@/lib/ink/react"
import type { Accent } from "@/lib/ink/types"
import { cn } from "@/lib/utils"
import { dividerRecipe } from "./nav-ink"

export type Divider = { value: string; label: React.ReactNode; tone: Accent; name?: string }

const CSS = `
@keyframes x-leaf-over{from{transform:perspective(1400px) rotateY(0)}to{transform:perspective(1400px) rotateY(-104deg)}}
@keyframes x-leaf-back{from{transform:perspective(1400px) rotateY(-104deg)}to{transform:perspective(1400px) rotateY(0)}}
[data-slot=leaf]{transform-origin:0 50%}
[data-slot=leaf][data-turn=over]{position:absolute;inset:0;z-index:2;backface-visibility:hidden;animation:x-leaf-over calc(var(--ll-dur-toss)*1.1) ease-in both;pointer-events:none}
[data-slot=leaf][data-turn=under]{position:absolute;inset:0;pointer-events:none}
[data-slot=leaf][data-turn=back]{position:relative;z-index:2;backface-visibility:hidden;animation:x-leaf-back calc(var(--ll-dur-toss)*1.1) var(--ll-ease-out) backwards}`

function DividerTab({ value, label, tone, name, side }: Divider & { side: "end" | "start" }) {
  const { hostRef, hostProps, node } = useInk({ recipe: dividerRecipe, params: { tone, side }, kind: "tab", seed: `divider-${value}` })
  return (
    <Tabs.Trigger
      value={value}
      ref={hostRef as React.Ref<HTMLButtonElement>}
      {...hostProps}
      aria-label={name}
      className="relative isolate z-0 grid min-h-13 w-full cursor-pointer place-items-center text-center font-hand text-[15px] leading-tight text-ink outline-none data-[state=active]:z-[2] data-[state=active]:font-bold forced-colors:data-[state=active]:underline"
    >
      {node}
      <span className={cn("relative", side === "end" ? "pe-2" : "ps-2")}>{label}</span>
    </Tabs.Trigger>
  )
}

/**
 * The parts of one book, as card dividers down the edge of the page. The open one is the page's own paper. Changing turns the leaf
 * over its spine, forwards or back, and a sideways swipe on the page does the same. Three to seven parts, each named in five letters or less.
 * `children` draws one page; put its `Paper` or `Page` inside. Use TabBar for the places of an app, and this for the parts of one thing.
 */
export function DividerTabs({
  items,
  value,
  onValueChange,
  label,
  side = "end",
  children,
  className,
}: {
  items: Divider[]
  value: string
  onValueChange: (v: string) => void
  /** What these are the parts of, for screen readers. */
  label: string
  side?: "end" | "start"
  children: (value: string) => React.ReactNode
  className?: string
}) {
  const at = (v: string) => items.findIndex((i) => i.value === v)
  const [turn, setTurn] = React.useState<{ from: string; to: string; on: boolean }>({ from: value, to: value, on: false })
  if (turn.to !== value) setTurn({ from: turn.to, to: value, on: true })
  const forward = at(turn.to) > at(turn.from),
    start = React.useRef<[number, number] | null>(null)
  const leaves = turn.on && turn.from !== value ? [turn.from, value] : [value]
  const go = (d: number) => {
    const next = items[at(value) + d]
    if (next) onValueChange(next.value)
  }
  return (
    <Tabs.Root
      value={value}
      onValueChange={onValueChange}
      orientation="vertical"
      data-slot="divider-tabs"
      className={cn("flex items-stretch", side === "start" && "flex-row-reverse", className)}
    >
      <style href="x-leaf" precedence="low">
        {CSS}
      </style>
      <div
        className="relative z-[1] min-w-0 flex-1 touch-pan-y"
        onPointerDown={(e) => {
          start.current = (e.target as Element).closest("input,textarea,[role=slider]") ? null : [e.clientX, e.clientY]
        }}
        onPointerUp={(e) => {
          const s = start.current
          start.current = null
          if (!s) return
          const dx = e.clientX - s[0]
          if (Math.abs(dx) > 56 && Math.abs(dx) > 2 * Math.abs(e.clientY - s[1])) go(dx < 0 ? 1 : -1)
        }}
      >
        {leaves.map((v) => {
          const old = v !== value
          return (
            <div
              key={v}
              data-slot="leaf"
              inert={old}
              data-turn={leaves.length < 2 ? undefined : old ? (forward ? "over" : "under") : forward ? undefined : "back"}
              className="h-full"
              onAnimationEnd={(e) => {
                if (e.target === e.currentTarget) setTurn({ from: value, to: value, on: false })
              }}
            >
              {old ? (
                <div className="h-full">{children(v)}</div>
              ) : (
                <Tabs.Content value={v} className="h-full outline-none">
                  {children(v)}
                </Tabs.Content>
              )}
            </div>
          )
        })}
      </div>
      <Tabs.List aria-label={label} className={cn("flex w-14 shrink-0 flex-col gap-1.5 pt-5", side === "end" ? "-ms-px" : "-me-px")}>
        {items.map((i) => (
          <DividerTab key={i.value} {...i} side={side} />
        ))}
      </Tabs.List>
    </Tabs.Root>
  )
}
