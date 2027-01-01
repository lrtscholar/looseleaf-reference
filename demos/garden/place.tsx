import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Icon } from "@/components/ui/icon"
import { Paper } from "@/components/ui/paper"
import { CheckRow } from "@/components/extras/check-row"
import { NextPrev } from "@/components/extras/next-prev"
import { StepStrip } from "@/components/extras/step-strip"
import { Timeline, TimelineItem } from "@/components/extras/timeline"
import { cn } from "@/lib/utils"
import { dayName, PLACES, STEPS, TODAY, type Kind, type Place, type Who } from "./data"
import type { Plot } from "./store"

export const SAID: Record<Kind, string> = { watered: "Watered", picked: "Picked", sowed: "Sowed", note: "Note", done: "Done" }
export const Name = ({ who, inside }: { who: Who; inside?: boolean }) => (
  <span className={who === "You" ? "text-ink-you" : undefined}>{who === "You" && inside ? "you" : who}</span>
)

/** One place: what to do now, what grows there, what comes later, what was done. The way to the next one is always at the top. */
export function PlaceSheet({
  p,
  plot,
  fresh,
  go,
  openJob,
  onTick,
  title,
}: {
  p: Place
  plot: Plot
  fresh: string
  go: (id: string) => void
  openJob: () => void
  onTick: (p: Place, on: boolean, row: HTMLElement | null) => void
  title?: ReactNode
}) {
  const { s } = plot,
    past = s.entries.filter((e) => e.place === p.id),
    isDone = !!(p.task && s.done[p.task.id])
  return (
    <div
      data-place-sheet
      tabIndex={-1}
      role="region"
      aria-label={p.name}
      className="grid min-w-0 animate-in gap-5 outline-none fade-in-0 slide-in-from-bottom-4"
    >
      <NextPrev label="Places" items={PLACES} value={p.id} onChange={go} around />
      {title}
      {p.id === "shed" ? (
        <JobNote plot={plot} open={openJob} />
      ) : p.task ? (
        <Paper
          stock={isDone ? "sticky-green" : "sticky-yellow"}
          tilt={0.5}
          seed={p.id}
          className="px-4 py-2 transition-colors duration-(--ll-dur-sheet)"
        >
          <h2 className="sr-only">To do now</h2>
          <CheckRow checked={isDone} detail={isDone ? undefined : p.task.why} onCheckedChange={(on, row) => onTick(p, on, row)} className="min-h-14">
            <strong className="text-xl">{p.task.text}</strong>
          </CheckRow>
        </Paper>
      ) : (
        <Paper stock="slip" tilt={-0.3} className="flex min-h-13 items-center gap-3 px-4 py-2 text-[17px]">
          <Icon name="check" className="text-ink-green" />
          <span>Nothing to do here today.</span>
        </Paper>
      )}
      <Card tilt={-0.3} seed={`${p.id}-grows`} className="gap-2 px-5 py-4">
        <h2 className="font-script text-2xl font-bold">{p.bed ? "What grows here" : "What is here"}</h2>
        <p className="text-[17px] leading-snug">{p.about}</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-base">
          {p.facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-ink-soft">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Card>
      <Card stock="index-card" tilt={0.3} seed={`${p.id}-next`} className="gap-3 px-5 py-4">
        <h2 className="font-script text-2xl font-bold">What comes next</h2>
        <Timeline>
          {p.later.map((l) => (
            <TimelineItem key={l.text} state="next" title={<span className="text-ink">{l.text}</span>}>
              {l.when}
            </TimelineItem>
          ))}
        </Timeline>
        <h2 className="border-t border-dashed border-pencil-mark pt-3 font-script text-2xl font-bold">What was done</h2>
        {past.length ? (
          <Timeline>
            {past.map((e) => (
              <TimelineItem key={e.id} state="done" title={e.text} time={dayName(e.day)} className={cn(e.id === fresh && "animate-toss")}>
                {SAID[e.kind]}, <Name who={e.who} />
              </TimelineItem>
            ))}
          </Timeline>
        ) : (
          <p>Nothing yet this year.</p>
        )}
      </Card>
    </div>
  )
}

/** The way into the spring job, wherever it is shown: how far it is, who did the last step, go on. */
export function JobNote({ plot, open }: { plot: Plot; open: () => void }) {
  const { job } = plot.s,
    n = job.length,
    all = n === STEPS.length,
    last = job[n - 1]
  return (
    <Card tilt={0.3} tape="top" seed="job-note" className="gap-3 px-5 pt-6 pb-4">
      <h2 className="font-script text-2xl font-bold">Opening up in spring</h2>
      <StepStrip count={STEPS.length} at={n} label="Opening up in spring" />
      <p className="text-[17px] leading-snug">
        {all ? (
          <>All seven done. {last.day === TODAY ? "The plot is open." : null}</>
        ) : (
          <>
            <strong>
              {n} of {STEPS.length} done.
            </strong>{" "}
            Next: {STEPS[n].name.toLowerCase()}, about {STEPS[n].minutes} minutes.
          </>
        )}
      </p>
      <Button data-job-open variant="secondary" size="lg" className="min-h-11 w-fit" onClick={open}>
        {all ? "Look back" : n ? `Go on with step ${n + 1}` : "Start"}
        <Icon name="arrow-right" />
      </Button>
    </Card>
  )
}
