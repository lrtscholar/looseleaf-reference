import { EdgeFlag } from "@/components/extras/edge-flag"
import { HabitGrid, type HabitState } from "@/components/extras/habit-grid"
import { StatSlip } from "@/components/extras/stat-slip"
import { Card } from "@/components/ui/card"
import { BarChart, ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Circled } from "@/components/ui/circled"
import { Icon } from "@/components/ui/icon"
import { Tally } from "@/components/ui/tally"
import { best, kgText, LIFTS, moved, onDay, short, TONE, TOTAL, WEEKS, whole, type Log } from "./data"
import { Arrive } from "./parts"

const config = { kg: { label: "Kilos moved", color: "var(--chart-2)" } } satisfies ChartConfig

export function Progress({ log, finished, onOpen }: { log: Log; finished: boolean; onOpen: (id: string) => void }) {
  const today = LIFTS.reduce((n, l) => n + moved(l, log[l.id] ?? []), 0)
  const weeks = today ? [...WEEKS.slice(1), { week: "14 May", kg: Math.round(today) }] : WEEKS
  const rows = LIFTS.map((l) => ({ l, b: best(l, log[l.id]) })).sort((a, b) => +b.b.date - +a.b.date)
  const newest = rows[0]
  // Five weeks, Monday to Sunday, ending with this one.
  const days: HabitState[] = Array.from({ length: 35 }, (_, i) => { const d = i - 31; return d === 0 ? (finished ? "done" : "today") : d > 0 ? "future" : onDay(d).length ? (d === -14 ? "missed" : "done") : "rest" })
  const visits = days.filter((d) => d === "done").length
  const sets = LIFTS.reduce((n, l) => n + (log[l.id]?.length ?? 0), 0)

  return (
    <Arrive id="progress" className="grid grid-cols-1 gap-6">
      <div className="grid grid-cols-2 items-start gap-4">
        <StatSlip label="Last week" value={(WEEKS[7].kg / 1000).toFixed(1)} unit="tonnes" note={`${whole(WEEKS[7].kg - WEEKS[6].kg)} kg more`} trend="up" rules="graph" />
        <Card className="gap-2 px-4 py-3.5">
          <h2 className="text-sm text-muted-foreground">Visits in 5 weeks</h2>
          <p className="flex h-10 items-center"><Tally count={visits} label={`${visits} visits`} /></p>
          <p className="text-sm text-muted-foreground">{sets ? `${sets} of ${TOTAL} sets today` : "Today is still open"}</p>
        </Card>
      </div>

      <Card tape="corner" id="records" className="relative gap-1 px-4 py-5">
        <h2 className="px-1 font-script text-2xl font-bold">Personal records</h2>
        <ul>
          {rows.map(({ l, b }) => (
            <li key={l.id} className="border-b border-pencil-mark/50 last:border-0">
              <button type="button" onClick={() => onOpen(l.id)} className="flex min-h-16 w-full cursor-pointer items-center gap-3 px-1 text-start outline-none focus-visible:ll-swipe">
                <Icon name={l.icon} tone="doodle" accent={TONE[l.group]} size={36} className="shrink-0" />
                <span className="min-w-0 flex-1 text-[17px] leading-snug">{l.name}<span className="block text-sm text-muted-foreground">{b.fresh ? "today" : short(b.date)}, {b.reps} reps</span></span>
                <span className="ll-num shrink-0 font-script text-2xl font-bold">{l === newest.l ? <Circled tone="red" animate delay={500} className="me-2">{kgText(l, b.kg)}</Circled> : kgText(l, b.kg)}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="px-1 pt-1 text-sm text-muted-foreground">Circled: the newest one.</p>
      </Card>

      <Card className="gap-3 px-4 py-5">
        <h2 className="px-1 font-script text-2xl font-bold">Kilos moved each week</h2>
        <ChartContainer config={config} className="aspect-auto h-56 w-full">
          <BarChart data={weeks} xKey="week" label="Kilos moved each week" yFormatter={(v: number) => (v ? `${v / 1000}k` : "0")} showValues={false} annotations={[{ at: "max", text: "heaviest!", pen: "red" }]} />
        </ChartContainer>
      </Card>

      <Card stock="index-card" className="relative gap-3 px-5 py-5">
        <EdgeFlag tone="grass" top={16} />
        <h2 className="font-script text-2xl font-bold">Days in the gym</h2>
        <HabitGrid days={days} cell={34} gap={8} className="mx-auto" label={`${visits} visits in five weeks, one missed`} />
        <p className="text-sm text-muted-foreground">Monday to Sunday. Ticked: trained. Hatched: missed. Blue: today.</p>
      </Card>
    </Arrive>
  )
}
