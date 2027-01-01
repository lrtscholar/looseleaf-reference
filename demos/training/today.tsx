import { useState } from "react"
import { DayStrip } from "@/components/extras/day-strip"
import { EdgeFlag } from "@/components/extras/edge-flag"
import { ProgressLoop } from "@/components/extras/progress-loop"
import { TallyUp } from "@/components/extras/tally-up"
import { Timeline, TimelineItem } from "@/components/extras/timeline"
import { WriteOn } from "@/components/extras/write-on"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Circled } from "@/components/ui/circled"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Highlight } from "@/components/ui/highlight"
import { Icon } from "@/components/ui/icon"
import { Mascot } from "@/components/ui/mascot"
import { Strike } from "@/components/ui/strike"
import { Tally } from "@/components/ui/tally"
import { cn } from "@/lib/utils"
import { BarLoader } from "./bar-loader"
import { back, best, daysTo, kgText, LIFTS, onDay, sessionOn, TODAY, TONE, TOTAL, type Lift, type Log, type SetDone } from "./data"
import { Arrive, clock, useLeft } from "./parts"

export interface Rest { end: number; total: number }
export interface TodayProps {
  log: Log; current?: string; rest?: Rest; date: Date
  onDate: (d: Date) => void; onPick: (id: string) => void; onOpen: (id: string) => void
  onLog: (id: string, s: SetDone) => void; onUndo: (id: string) => void
  onRest: (r?: Rest) => void; onFinish: () => void
}

function RestLoop({ rest, next, onRest }: { rest: Rest; next: string; onRest: TodayProps["onRest"] }) {
  const left = useLeft(rest.end), over = left === 0
  return (
    <div className="grid animate-toss grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 py-2" id="rest">
      <ProgressLoop value={1 - left / rest.total} size={132} label="Rest">
        {over ? <Icon name="check" size={44} className="mx-auto text-green" /> : <span className="ll-num font-script text-4xl font-bold">{clock(left)}</span>}
      </ProgressLoop>
      <div className="grid gap-1" role="status">
        <p className="font-script text-2xl leading-tight font-bold">{over ? "Rested" : "Rest"}</p>
        <p className="text-muted-foreground">{over ? "The bar is yours." : `${clock(rest.total)} between sets.`}</p>
        <p className="text-muted-foreground">Next: {next}</p>
      </div>
      <div className="col-span-2 flex gap-3">
        <Button size="lg" variant={over ? "default" : "outline"} className="min-h-12 flex-1" onClick={() => onRest()}>{over ? "Load the next set" : "Skip rest"}</Button>
        {over ? null : <Button size="lg" variant="ghost" className="min-h-12" onClick={() => onRest({ end: rest.end + 30_000, total: rest.total + 30 })}><Icon name="plus" />30 s</Button>}
      </div>
    </div>
  )
}

function Written({ lift, sets, fresh, onUndo }: { lift: Lift; sets: SetDone[]; fresh: boolean; onUndo: () => void }) {
  const top = best(lift, sets)
  const at = top.fresh ? sets.findIndex((s) => s.kg === top.kg && s.reps === top.reps) : -1
  return (
    <ol className="grid" aria-label="Sets done">
      {sets.map((s, i) => {
        const last = i === sets.length - 1, weight = <span className="ll-num">{kgText(lift, s.kg)}</span>
        return (
          <li key={i} className={cn("grid min-h-11 grid-cols-[3.4rem_1fr_auto_2.75rem] items-center gap-2 border-b border-pencil-mark/50", last && fresh && "animate-soak")}>
            <span className="text-muted-foreground">Set {i + 1}</span>
            <span className="font-bold whitespace-nowrap text-ink-you">{i === at ? <><Circled tone="red" animate={last && fresh} delay={400} className="ms-2 me-3">{weight}</Circled><span className="text-sm text-red">best yet</span></> : weight}</span>
            <Tally count={s.reps} size="sm" tone="blue" label={`${s.reps} reps`} />
            {last ? <Button variant="ghost" size="icon" className="size-11" aria-label={`Take back set ${i + 1}`} onClick={onUndo}><Icon name="undo-2" /></Button> : <Icon name="check" className="justify-self-center text-green" />}
          </li>
        )
      })}
    </ol>
  )
}

export function Today(p: TodayProps) {
  const { log, current, rest, date } = p
  const [fresh, setFresh] = useState(false)
  const day = daysTo(date)
  const done = LIFTS.reduce((n, l) => n + (log[l.id]?.length ?? 0), 0)
  const lift = LIFTS.find((l) => l.id === current)
  const sets = lift ? log[lift.id] ?? [] : []
  const all = done >= TOTAL
  const last = sets.at(-1)

  return (
    <Arrive id="today" className="grid grid-cols-1 gap-6">
      <Card className="px-2 py-3">
        <DayStrip from={back(3)} today={TODAY} value={date} onChange={p.onDate} locale="en-GB" events={(d) => [...new Set(onDay(daysTo(d)).map((l) => TONE[l.group]))]} />
      </Card>

      {day !== 0 ? <OtherDay day={day} onOpen={p.onOpen} /> : <>
        {all || !lift ? (
          <Card key="over" tape="corner" className="animate-drop items-center gap-3 px-5 py-6 text-center">
            <Mascot pose="celebrate" size={120} />
            <h2 className="font-script text-3xl font-bold">That was the last set</h2>
            <p className="text-muted-foreground">Put the plates back, then close the day.</p>
            <Button size="lg" className="min-h-12 w-full text-lg" onClick={p.onFinish}>Finish workout</Button>
          </Card>
        ) : (
          <Card key={lift.id} id="current" fastener="pin" seed={`now-${lift.id}`} className={cn("relative gap-3 px-5 pt-7 pb-5", done > 0 && !sets.length && "animate-toss")}>
            <EdgeFlag tone={TONE[lift.group]} top={18} />
            <div className="flex items-center gap-3">
              <Icon name={lift.icon} tone="doodle" accent={TONE[lift.group]} size={44} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <h2 className="font-script text-2xl leading-tight font-bold">{lift.name}</h2>
                <p className="text-muted-foreground">Set {Math.min(sets.length + 1, lift.plan.sets)} of {lift.plan.sets}, for {lift.plan.reps} reps</p>
              </div>
              <Button variant="ghost" size="icon" className="size-11" aria-label={`Open the page of ${lift.name}`} onClick={() => p.onOpen(lift.id)}><Icon name="chevron-right" /></Button>
            </div>
            {sets.length ? <Written lift={lift} sets={sets} fresh={fresh} onUndo={() => { setFresh(false); p.onUndo(lift.id) }} /> : null}
            {rest ? <RestLoop rest={rest} next={`set ${sets.length + 1}, ${kgText(lift, last?.kg ?? lift.plan.kg)}`} onRest={p.onRest} />
              : <BarLoader key={`${lift.id}-${sets.length}`} kit={lift.kit} set={sets.length + 1} asked={lift.plan.reps} start={{ kg: last?.kg ?? lift.plan.kg, reps: 0 }} onLog={(s) => { setFresh(true); p.onLog(lift.id, s) }} />}
          </Card>
        )}

        <Card stock="index-card" id="list" className="gap-1 px-4 py-4">
          <div className="flex items-center justify-between gap-3 px-1 pb-1">
            <h2 className="font-script text-2xl font-bold">On the list</h2>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">{done ? <TallyUp count={done} size="sm" label={`${done} of ${TOTAL} sets done`} /> : "No sets yet"}<span aria-hidden={!!done}>of {TOTAL}</span></p>
          </div>
          <ul>
            {LIFTS.map((l) => {
              const n = log[l.id]?.length ?? 0, over = n >= l.plan.sets, now = l.id === current
              return (
                <li key={l.id}>
                  <button type="button" onClick={() => (over ? p.onOpen(l.id) : p.onPick(l.id))} aria-current={now ? "step" : undefined} className="flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-sm px-1 text-start outline-none focus-visible:ll-swipe">
                    {over ? <WriteOn name="check" size={28} tone="ui" className="shrink-0 text-green" aria-hidden /> : <Icon name={l.icon} tone="doodle" accent={TONE[l.group]} size={28} className="shrink-0" />}
                    <span className="min-w-0 flex-1 text-[17px] leading-snug">
                      {over ? <Strike animate className="text-muted-foreground">{l.name}</Strike> : now ? <Highlight tone="yellow">{l.name}</Highlight> : l.name}
                      <span className="block text-sm text-muted-foreground">{l.group}. {l.plan.sets} sets of {l.plan.reps}, {kgText(l, l.plan.kg)}</span>
                    </span>
                    {n ? <Tally count={n} size="sm" label={`${n} sets done`} /> : null}
                    {over ? <span className="sr-only">Done</span> : now ? <span className="text-sm">now</span> : <Icon name="chevron-right" className="shrink-0" />}
                  </button>
                </li>
              )
            })}
          </ul>
        </Card>

        {all || !done ? null : (
          <AlertDialog>
            <AlertDialogTrigger asChild><Button size="lg" variant="outline" className="min-h-12 w-full">Finish early</Button></AlertDialogTrigger>
            <AlertDialogContent size="sm">
              <AlertDialogHeader>
                <AlertDialogTitle>Stop here?</AlertDialogTitle>
                <AlertDialogDescription>{TOTAL - done} of {TOTAL} sets are still open. What you did is kept.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="min-h-11">Keep going</AlertDialogCancel>
                <AlertDialogAction className="min-h-11" onClick={p.onFinish}>Finish workout</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </>}
    </Arrive>
  )
}

function OtherDay({ day, onOpen }: { day: number; onOpen: (id: string) => void }) {
  const lifts = onDay(day)
  if (!lifts.length) return (
    <Card><Empty><EmptyHeader><Mascot pose="sleep" size={110} /><EmptyTitle><h2>{day < 0 ? "A day of rest" : "Rest day"}</h2></EmptyTitle><EmptyDescription>{day < 0 ? "Nothing was planned, nothing was missed." : "Muscle is made while you sleep."}</EmptyDescription></EmptyHeader></Empty></Card>
  )
  return (
    <Card stock="index-card" className="gap-4 px-5 py-5">
      <h2 className="font-script text-2xl font-bold">{day < 0 ? "What was done" : "What is planned"}</h2>
      <Timeline>
        {lifts.map((l) => {
          const s = sessionOn(l, day)
          return <TimelineItem key={l.id} state={day < 0 ? "done" : "next"} icon={<Icon name={l.icon} size={22} />} title={<button type="button" className="cursor-pointer text-ink-you underline underline-offset-4 outline-none focus-visible:ll-swipe" onClick={() => onOpen(l.id)}>{l.name}</button>} time={kgText(l, s?.sets[0].kg ?? l.plan.kg)}>{s ? `${s.sets.length} sets of ${s.sets[0].reps}` : `${l.plan.sets} sets of ${l.plan.reps}`}</TimelineItem>
        })}
      </Timeline>
    </Card>
  )
}
