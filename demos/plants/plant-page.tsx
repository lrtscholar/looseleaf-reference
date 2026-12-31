import { useState } from "react"
import { EdgeFlag } from "@/components/extras/edge-flag"
import { FreshNumber } from "@/components/extras/fresh-number"
import { Timeline, TimelineItem } from "@/components/extras/timeline"
import { WriteOn } from "@/components/extras/write-on"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Circled } from "@/components/ui/circled"
import { Icon } from "@/components/ui/icon"
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid"
import { Reveal } from "@/components/ui/reveal"
import { Stamp } from "@/components/ui/stamp"
import { Tally } from "@/components/ui/tally"
import { dueDay, JOB_LIST, JOBS, near, TODAY, type Job, type Plant } from "./data"
import { PlantPic } from "./plant-pic"

const every = (n: number) => (n >= 365 ? (n >= 730 ? `Every ${Math.round(n / 365)} years` : "Every year") : n === 1 ? "Every day" : n % 7 === 0 && n > 7 ? `Every ${n / 7} weeks` : n === 7 ? "Every week" : `Every ${n} days`)

export function PlantPage({ plant, onDone }: { plant: Plant; onDone: (job: Job) => void }) {
  const [just, setJust] = useState<Job>()
  const jobs = JOB_LIST.filter((j) => plant.care[j])
  const doneToday = (j: Job) => plant.log.some((e) => e.job === j && e.day === 0)
  const due = jobs.filter((j) => !doneToday(j) && dueDay(plant, j) === 0)
  const waters = plant.log.filter((e) => e.job === "water" && e.day > -TODAY.getDate()).length
  const act = (j: Job) => { setJust(j); onDone(j) }

  return (
    <Reveal effect="drop" stagger={0.07} className="grid grid-cols-1 gap-7 md:grid-cols-2 md:items-start">
      <Card stock="kraft" fastener="clip" seed={`${plant.id}-top`} className="flex-row items-center gap-5 px-4 py-5">
        <Polaroid seed={plant.id} className="w-36 shrink-0">
          <PolaroidImage style={{ background: "color-mix(in srgb, var(--ll-lemon) 45%, var(--ll-photo))" }} develop><div className="grid size-full place-items-center"><PlantPic look={plant.look} size={92} /></div></PolaroidImage>
          <PolaroidCaption className="min-h-8 text-xl">{plant.name}</PolaroidCaption>
        </Polaroid>
        <dl className="grid min-w-0 gap-3 text-ink [&_dt]:text-sm [&_dt]:text-ink">
          <div><dt>Lives in</dt><dd>{plant.room}</dd></div>
          <div><dt>Kept since</dt><dd>{plant.since}</dd></div>
          <div><dt>Card</dt><dd className="font-type">no. {String(plant.no).padStart(4, "0")}</dd></div>
        </dl>
      </Card>

      <Card stock="index-card" seed={`${plant.id}-care`} id="care" className="relative gap-3 px-5 py-5">
        <EdgeFlag tone={JOBS[due[0] ?? jobs[0]].tone} top={16} />
        <h2 className="font-script text-2xl font-bold">Care</h2>
        <ul className="grid gap-3.5">
          {jobs.map((j) => {
            const c = plant.care[j]!, now = due.includes(j)
            return (
              <li key={j} className="flex items-center gap-3">
                {just === j ? <WriteOn name={JOBS[j].icon} accent={JOBS[j].tone} size={34} aria-hidden className="shrink-0" /> : <Icon name={JOBS[j].icon} tone="doodle" accent={JOBS[j].tone} size={34} className="shrink-0" />}
                <div className="min-w-0 flex-1"><p className="text-[17px] leading-snug">{c.how}</p><p className="text-sm text-muted-foreground">{every(c.every)}</p></div>
                <p className="shrink-0 text-end">{now ? <Circled tone="blue" className="me-2">today</Circled> : <FreshNumber value={near(doneToday(j) ? c.every : dueDay(plant, j))} />}</p>
              </li>
            )
          })}
        </ul>
        {due.length ? (
          <div className="mt-2 flex flex-wrap gap-3">
            {due.map((j, i) => <Button key={j} size="lg" variant={i ? "outline" : "default"} className="min-h-11" onClick={() => act(j)}><Icon name={JOBS[j].icon} />{JOBS[j].name} {plant.name}</Button>)}
          </div>
        ) : just ? null : <p className="text-muted-foreground">Nothing due today.</p>}
        {just ? <div className="pointer-events-none absolute -end-2 -bottom-8 z-20"><div key={just} className="animate-pop"><Stamp text={JOBS[just].stamp} sub="MAY 7" ink="green" w={150} h={64} /></div></div> : null}
      </Card>

      <Card seed={`${plant.id}-log`} id="history" className="gap-4 px-5 py-6 md:col-span-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-script text-2xl font-bold">History</h2>
          <p className="flex items-center gap-2 text-muted-foreground">{waters ? "Watered in May" : "Not watered yet in May"} {waters ? <Tally key={waters} count={waters} tone="blue" animate={just === "water"} label={`${waters} times`} /> : null}</p>
        </div>
        {plant.log.length ? (
          <Timeline>
            {plant.log.slice(0, 9).map((e) => (
              <TimelineItem key={e.id} state="done" className={e.day === 0 && e.job === just ? "animate-toss" : undefined} title={<><Icon name={JOBS[e.job].icon} size={20} className="me-2 inline-block align-[-4px]" />{JOBS[e.job].did}</>} time={near(e.day)}>{e.note}</TimelineItem>
            ))}
          </Timeline>
        ) : <p className="text-muted-foreground">Nothing written yet. The first job you do goes here.</p>}
      </Card>
    </Reveal>
  )
}
