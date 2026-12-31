import type { ReactNode } from "react"
import { AppBar } from "@/components/extras/app-bar"
import { HabitGrid } from "@/components/extras/habit-grid"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"

/** Phone: a strip of paper across the top. From `md` up: a heading on the desk. */
export function Heading({ title, subtitle, onBack }: { title: ReactNode; subtitle: ReactNode; onBack?: () => void }) {
  const back = onBack ? <Button variant="ghost" size="icon" className="size-11" aria-label="Back to the decks" onClick={onBack}><Icon name="arrow-left" /></Button> : null
  return (
    <>
      <AppBar className="md:hidden" leading={back} title={title} subtitle={subtitle} />
      <header className="mx-auto hidden w-full max-w-5xl items-center gap-4 px-8 pt-10 md:flex">
        {back}
        <div><h1 className="font-script text-5xl font-bold">{title}</h1><p className="mt-2 text-ink-soft">{subtitle}</p></div>
      </header>
    </>
  )
}

const DAYS = ["Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu"]

/** Seven days. Only today's cell changes, so only today's cell moves. */
export function StreakWeek({ doneToday, cell = 34 }: { doneToday: boolean; cell?: number }) {
  return (
    <div role="img" aria-label={`Practiced on each of the last six days. Today is ${doneToday ? "done" : "still open"}.`} className="flex justify-between gap-1">
      {DAYS.map((d, i) => {
        const today = i === 6, state = today && !doneToday ? "today" : "done"
        return (
          <div key={d} aria-hidden data-today={today || undefined} className="grid justify-items-center gap-1">
            <span key={state} className={today && doneToday ? "animate-pop" : undefined}><HabitGrid days={[state]} cols={1} cell={cell} /></span>
            <span className={today ? "text-sm font-bold text-ink" : "text-sm text-muted-foreground"}>{today ? "Today" : d}</span>
          </div>
        )
      })}
    </div>
  )
}
