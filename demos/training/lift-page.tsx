import { EdgeFlag } from "@/components/extras/edge-flag"
import { Timeline, TimelineItem } from "@/components/extras/timeline"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChartContainer, LineChart, type ChartConfig } from "@/components/ui/chart"
import { Circled } from "@/components/ui/circled"
import { Icon } from "@/components/ui/icon"
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid"
import { Reveal } from "@/components/ui/reveal"
import { Tally } from "@/components/ui/tally"
import { best, kgText, short, TODAY, TONE, type Lift, type SetDone } from "./data"

const config = { kg: { label: "Heaviest set", color: "var(--chart-2)" } } satisfies ChartConfig

export function LiftPage({ lift, today, closed, onTrain }: { lift: Lift; today: SetDone[]; closed: boolean; onTrain: () => void }) {
  const b = best(lift, today)
  const all = [...(today.length ? [{ date: TODAY, sets: today, note: undefined }] : []), ...lift.history]
  const points = [...all].reverse().map((s) => ({ day: short(s.date), kg: Math.max(...s.sets.map((x) => x.kg)) }))
  const lo = Math.min(...points.map((x) => x.kg)), hi = Math.max(...points.map((x) => x.kg)), room = Math.max(2.5, (hi - lo) * 0.45)
  const left = lift.plan.sets - today.length
  return (
    <Reveal effect="drop" stagger={0.07} threshold={0.05} className="grid grid-cols-1 gap-7">
      <Card stock="kraft" fastener="clip" seed={`${lift.id}-top`} className="flex-row items-center gap-5 px-4 py-6">
        <Polaroid seed={lift.id} className="w-36 shrink-0">
          <PolaroidImage style={{ background: `color-mix(in srgb, var(--ll-${TONE[lift.group]}) 28%, var(--ll-photo))` }}><div className="grid size-full place-items-center"><Icon name={lift.icon} size={88} /></div></PolaroidImage>
          <PolaroidCaption className="min-h-8 text-xl">{lift.name}</PolaroidCaption>
        </Polaroid>
        <dl className="grid min-w-0 gap-3 text-ink [&_dt]:text-sm">
          <div><dt>Best</dt><dd className="ll-num pt-1 font-script text-3xl leading-none font-bold"><Circled tone="red" animate delay={450} className="ms-1 me-2">{kgText(lift, b.kg)}</Circled></dd></div>
          <div><dt>Written</dt><dd>{b.fresh ? "today" : short(b.date)}, for {b.reps}</dd></div>
          <div><dt>Card</dt><dd className="font-type">no. {String(lift.no).padStart(4, "0")}</dd></div>
        </dl>
      </Card>

      <Card className="relative gap-3 px-5 py-5">
        <EdgeFlag tone={TONE[lift.group]} top={18} />
        <h2 className="font-script text-2xl font-bold">Today</h2>
        <p className="text-[17px]">{left > 0 && !closed ? `${lift.plan.sets} sets of ${lift.plan.reps} at ${kgText(lift, lift.plan.kg)}${today.length ? `, ${left} to go` : ""}.` : today.length ? "Done for today." : "Not trained today."}</p>
        <p className="text-muted-foreground">{lift.cue}</p>
        {left > 0 && !closed ? <Button size="lg" className="mt-1 min-h-12 w-fit" onClick={onTrain}><Icon name="dumbbell" />{today.length ? "Next set" : "Start"}</Button> : null}
      </Card>

      <Card className="gap-3 px-4 py-5">
        <h2 className="px-1 font-script text-2xl font-bold">Heaviest set</h2>
        <ChartContainer config={config} className="aspect-auto h-52 w-full">
          <LineChart data={points} xKey="day" label={`Heaviest set of ${lift.name}`} yDomain={[Math.max(0, Math.floor((lo - room) / 5) * 5), Math.ceil((hi + room) / 5) * 5]} />
        </ChartContainer>
      </Card>

      <Card stock="index-card" id="history" className="gap-4 px-5 py-6">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-script text-2xl font-bold">History</h2>
          <p className="text-sm text-muted-foreground">kept since {lift.since}</p>
        </div>
        <Timeline>
          {all.map((s) => (
            <TimelineItem key={+s.date} state="done" title={<span className="ll-num">{kgText(lift, Math.max(...s.sets.map((x) => x.kg)))}</span>} time={s.date === TODAY ? "today" : short(s.date)}>
              <span className="flex flex-wrap items-center gap-x-4 gap-y-1 py-0.5">{s.sets.map((x, i) => <Tally key={i} count={x.reps} size="sm" tone={s.date === TODAY ? "blue" : "ink"} label={`${x.reps} reps`} />)}</span>
              {s.note}
            </TimelineItem>
          ))}
        </Timeline>
      </Card>
    </Reveal>
  )
}
