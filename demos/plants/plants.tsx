import { Card } from "@/components/ui/card"
import { Icon } from "@/components/ui/icon"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Reveal } from "@/components/ui/reveal"
import { Timeline, TimelineItem } from "@/components/extras/timeline"
import { dueDay, JOB_LIST, JOBS, near, ROOMS, type Plant } from "./data"
import { PlantPic } from "./plant-pic"

function next(p: Plant) {
  const [day, job] = JOB_LIST.filter((j) => p.care[j]).map((j) => [p.log.some((e) => e.job === j && e.day === 0) ? p.care[j]!.every : dueDay(p, j), j] as const).sort((a, b) => a[0] - b[0])[0]
  return `${JOBS[job].name} ${near(day)}`
}

export function Plants({ plants, added, onOpen }: { plants: Plant[]; added?: string; onOpen: (id: string) => void }) {
  const holds = [{ tape: "corner" }, {}, { fastener: "pin" }, {}] as const
  return (
    <Reveal effect="drop" stagger={0.07} className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start">
      {ROOMS.map((room, i) => {
        const here = plants.filter((p) => p.room === room)
        return here.length ? (
          <Card key={room} seed={room} {...holds[i]} className="gap-1 px-3 pt-5 pb-3">
            <h2 className="px-2 font-script text-2xl font-bold">{room}</h2>
            <ItemGroup ruled>
              {here.map((p) => (
                <Item key={p.id} size="sm" asChild className={p.id === added ? "animate-toss" : undefined}>
                  <button type="button" className="w-full px-2 text-start" onClick={() => onOpen(p.id)}>
                    <ItemMedia><PlantPic look={p.look} size={48} /></ItemMedia>
                    <ItemContent><ItemTitle className="text-[17px]">{p.name}</ItemTitle><ItemDescription>{p.kind}<br />{next(p)}</ItemDescription></ItemContent>
                    <ItemActions><Icon name="chevron-right" /></ItemActions>
                  </button>
                </Item>
              ))}
            </ItemGroup>
          </Card>
        ) : null
      })}
    </Reveal>
  )
}

export function Diary({ plants }: { plants: Plant[] }) {
  const days = [...new Set(plants.flatMap((p) => p.log.map((e) => e.day)))].filter((d) => d > -15).sort((a, b) => b - a)
  return (
    <Reveal effect="drop" className="grid grid-cols-1">
      <Card tilt={false} className="px-5 py-6">
        <Timeline>
          {days.map((d) => (
            <TimelineItem key={d} state="done" title={near(d)[0].toUpperCase() + near(d).slice(1)}>
              {plants.flatMap((p) => p.log.filter((e) => e.day === d).map((e) => <span key={e.id} className="flex items-center gap-2 py-0.5"><Icon name={JOBS[e.job].icon} size={20} />{JOBS[e.job].did} {p.name}</span>))}
            </TimelineItem>
          ))}
        </Timeline>
      </Card>
    </Reveal>
  )
}
