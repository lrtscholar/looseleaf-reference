"use client"

import * as React from "react"

import { useInk } from "@/lib/ink/react"
import { cn } from "@/lib/utils"
import { dayCellRecipe } from "./ink"

const same = (a: Date, b?: Date) => !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
const start = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

function Day({ date, today, selected, past, shut, dots, onSelect, locale }: { date: Date; today: boolean; selected: boolean; past: boolean; shut: boolean; dots: readonly string[]; onSelect?: (d: Date) => void; locale?: string }) {
  const { hostRef, hostProps, node } = useInk({ recipe: dayCellRecipe, params: { past: past || shut, today }, kind: "calendar", seed: `day-${date.getTime()}` })
  return (
    <li className="flex min-w-0 flex-1 flex-col items-center gap-0.5">
      <span aria-hidden className="font-hand text-sm text-muted-foreground">{date.toLocaleDateString(locale, { weekday: "narrow" })}</span>
      <button
        type="button"
        ref={hostRef}
        {...hostProps}
        aria-pressed={selected}
        aria-current={today ? "date" : undefined}
        aria-label={date.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" }) + (dots.length ? `, ${dots.length} planned` : "")}
        disabled={shut}
        onClick={() => onSelect?.(date)}
        className={cn("ll-num relative isolate size-11 max-w-full font-hand text-lg outline-none", (past || shut) && !selected && "text-pencil-text", (today || selected) && "font-bold", "forced-colors:aria-pressed:border-2")}
      >
        {node}
        {date.getDate()}
      </button>
      <span aria-hidden className="flex h-1.5 gap-1">
        {dots.slice(0, 3).map((c, i) => <i key={i} className="size-1.5 rounded-full" style={{ background: `var(--ll-${c})` }} />)}
      </span>
    </li>
  )
}

/**
 * One week in the calendar's own language: days gone by are hatched in pencil, today has a blue
 * felt underline, the chosen day is circled in marker. Past days can still be opened.
 * `closed` hatches days that cannot be chosen (shop closed, fully booked).
 */
function DayStrip({ from, days = 7, today = new Date(), value, onChange, events, closed, locale, className, ...props }: Omit<React.ComponentProps<"ol">, "onChange"> & { from: Date; days?: number; today?: Date; value?: Date; onChange?: (d: Date) => void; events?: (d: Date) => readonly string[]; closed?: (d: Date) => boolean; locale?: string }) {
  return (
    <ol data-slot="day-strip" className={cn("flex w-full gap-1", className)} {...props}>
      {Array.from({ length: days }, (_, i) => {
        const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i)
        return <Day key={i} date={d} today={same(d, today)} selected={same(d, value)} past={d < start(today)} shut={closed?.(d) ?? false} dots={events?.(d) ?? []} onSelect={onChange} locale={locale} />
      })}
    </ol>
  )
}

export { DayStrip }
