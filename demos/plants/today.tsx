import { useState } from "react"
import { OnLines } from "@/components/extras/on-lines"
import { CheckRow } from "@/components/extras/check-row"
import { DayStrip } from "@/components/extras/day-strip"
import { EdgeFlag } from "@/components/extras/edge-flag"
import { FreshNumber } from "@/components/extras/fresh-number"
import { Timeline, TimelineItem } from "@/components/extras/timeline"
import { WriteOn } from "@/components/extras/write-on"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Icon } from "@/components/ui/icon"
import { Mascot } from "@/components/ui/mascot"
import { Reveal } from "@/components/ui/reveal"
import { Tally } from "@/components/ui/tally"
import { dateOf, dayOf, JOB_LIST, JOBS, rowsFor, TODAY, type Job, type Plant } from "./data"
import { GrowingPlant } from "./growing-plant"

export function Today({ plants, date, onDate, onTick, onOpen }: { plants: Plant[]; date: Date; onDate: (d: Date) => void; onTick: (p: Plant, job: Job, done: boolean, row: HTMLElement | null) => void; onOpen: (id: string) => void }) {
  const [touched, setTouched] = useState<string[]>([])
  const day = dayOf(date)
  const rows = rowsFor(plants, day)
  const done = rows.filter((r) => r.done).length
  const left = rows.length - done
  const jobs = JOB_LIST.filter((j) => rows.some((r) => r.job === j))

  return (
    <Reveal effect="drop" stagger={0.07} className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start">
      <Card className="px-2 py-3 md:col-span-2">
        <DayStrip from={dateOf(-3)} today={TODAY} value={date} onChange={onDate} locale="en-US" events={(d) => [...new Set(rowsFor(plants, dayOf(d)).map((r) => JOBS[r.job].tone))]} />
      </Card>
      {day === 0 && rows.length ? (
        <Card tape="corner" seed="grow" id="grow" className="flex-row items-center gap-4 px-4 py-3 md:col-span-2">
          <GrowingPlant leaves={done} bloom={left === 0} />
          <div className="grid min-w-0 gap-2" aria-live="polite">
            <h2 className="font-script text-2xl leading-tight font-bold">{left ? <><FreshNumber value={left} /> to do</> : <span className="inline-block animate-soak">All looked after</span>}</h2>
            <p className="text-muted-foreground">{left ? "A leaf for each job. It flowers when the list is done." : "It flowered. Nothing more to do until tomorrow."}</p>
            <p className="flex h-7 items-center text-muted-foreground">{done ? <Tally key={done} count={done} label={`${done} of ${rows.length} jobs done`} animate /> : "None done yet"}</p>
          </div>
        </Card>
      ) : null}
      {jobs.map((j) => (
        <Card key={`${day}-${j}`} id={`job-${j}`} stock="index-card" rules="index" seed={j} className="relative px-5 pt-0 pb-4">
          <EdgeFlag tone={JOBS[j].tone} top={14} />
          <OnLines>
          <h2 className="flex items-center gap-2.5 font-script text-[26px] font-bold"><Icon name={JOBS[j].icon} tone="doodle" accent={JOBS[j].tone} size={32} />{JOBS[j].name}</h2>
          {day === 0 ? (
            <div className="px-1">
              {rows.filter((r) => r.job === j).map((r) => {
                const key = `${j}-${r.plant.id}`
                return (
                  <CheckRow
                    key={key} checked={r.done} detail={`${r.plant.room}. ${r.how}`}
                    onCheckedChange={(c, row) => { setTouched((t) => [...t, key]); onTick(r.plant, j, c, row) }}
                    trailing={<>
                      {r.done && touched.includes(key) ? <WriteOn name={JOBS[j].icon} accent={JOBS[j].tone} size={34} pace={1.1} delay={0.45} aria-hidden /> : null}
                      <Button variant="ghost" size="icon" className="size-11" aria-label={`Open ${r.plant.name}'s page`} onClick={() => onOpen(r.plant.id)}><Icon name="chevron-right" /></Button>
                    </>}
                  >{r.plant.name}</CheckRow>
                )
              })}
            </div>
          ) : (
            <Timeline className="px-1 pt-2">
              {rows.filter((r) => r.job === j).map((r) => <TimelineItem key={r.plant.id} state={day < 0 ? "done" : "next"} title={r.plant.name}>{r.plant.room}</TimelineItem>)}
            </Timeline>
          )}
          </OnLines>
        </Card>
      ))}
      {!rows.length ? (
        <Card className="md:col-span-2"><Empty><EmptyHeader><Mascot pose="sleep" size={110} /><EmptyTitle><h2>{day < 0 ? "Nothing was due" : "A day off"}</h2></EmptyTitle><EmptyDescription>{day < 0 ? "Everyone was happy as they were." : "No plant needs you. Pick another day above."}</EmptyDescription></EmptyHeader></Empty></Card>
      ) : null}
    </Reveal>
  )
}
