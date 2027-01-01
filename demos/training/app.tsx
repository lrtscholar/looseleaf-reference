import { useState } from "react"
import { AppBar } from "@/components/extras/app-bar"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { Picture } from "@/components/pencil/picture"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Underline } from "@/components/ui/underline"
import { daysTo, LIFTS, long, TODAY, type Log, type SetDone } from "./data"
import { Finished } from "./finished"
import { LiftPage } from "./lift-page"
import { Lifts } from "./lifts"
import { clock, useLeft } from "./parts"
import { Progress } from "./progress"
import { Today, type Rest } from "./today"

const PLACES = [{ id: "today", icon: "house", name: "Today" }, { id: "progress", icon: "chart-column", name: "Progress" }, { id: "lifts", icon: "dumbbell", name: "Lifts" }] as const
type Place = (typeof PLACES)[number]["id"]

function RestChip({ rest, onClick }: { rest: Rest; onClick: () => void }) {
  const left = useLeft(rest.end)
  return <Button variant="ghost" className="ll-num min-h-11" onClick={onClick} aria-label="Back to the rest timer"><Icon name="timer" />{left ? clock(left) : "Rested"}</Button>
}

export function App() {
  const [place, setPlace] = useState<Place>("today")
  const [openId, setOpenId] = useState<string>()
  const [date, setDate] = useState(TODAY)
  const [log, setLog] = useState<Log>({})
  const [current, setCurrent] = useState<string | undefined>(LIFTS[0].id)
  const [rest, setRest] = useState<Rest>()
  const [finished, setFinished] = useState<false | "now" | "earlier">(false)
  const [began] = useState(() => Date.now() - 54 * 60_000) // made up: the workout began 54 minutes ago
  const [minutes, setMinutes] = useState(0)
  const lift = LIFTS.find((l) => l.id === openId)

  function go(to: Place) { setOpenId(undefined); setPlace(to); if (finished) setFinished("earlier"); scrollTo(0, 0) }
  function open(id: string) { setOpenId(id); if (finished) setFinished("earlier"); scrollTo(0, 0) }
  function write(id: string, s: SetDone) {
    const next = { ...log, [id]: [...(log[id] ?? []), s] }
    const l = LIFTS.find((x) => x.id === id)!
    setLog(next)
    if (next[id].length < l.plan.sets) { setRest({ end: Date.now() + l.rest * 1000, total: l.rest }); return }
    setRest(undefined)
    const i = LIFTS.indexOf(l)
    setCurrent([...LIFTS.slice(i + 1), ...LIFTS.slice(0, i)].find((x) => (next[x.id]?.length ?? 0) < x.plan.sets)?.id)
    scrollTo({ top: 0, behavior: "smooth" })
  }
  function undo(id: string) { setLog((all) => ({ ...all, [id]: all[id].slice(0, -1) })); setRest(undefined) }
  function pick(id: string) { setCurrent(id); setRest(undefined); setDate(TODAY); go("today") }
  function finish() { setMinutes(Math.max(1, Math.round((Date.now() - began) / 60000))); setRest(undefined); setFinished("now"); scrollTo(0, 0) }

  const day = daysTo(date)
  const title = lift?.name ?? (place === "progress" ? "Progress" : place === "lifts" ? "Lifts" : finished ? "Well lifted" : day === 0 ? "Today" : date.toLocaleDateString("en-GB", { weekday: "long" }))
  const subtitle = lift ? `${lift.group}, since ${lift.since}` : place === "progress" ? "The last eight weeks" : place === "lifts" ? `${LIFTS.length} cards in the box` : long(date)

  return (
    <div className="ll-desk min-h-dvh overflow-x-clip pb-32">
      <AppBar
        leading={lift ? <Button variant="ghost" size="icon" className="size-11" aria-label="Back" onClick={() => go(place)}><Icon name="arrow-left" /></Button> : undefined}
        title={<Underline key={title} animate>{title}</Underline>} subtitle={subtitle}
        actions={rest && (place !== "today" || lift || day !== 0) ? <RestChip rest={rest} onClick={() => { setDate(TODAY); go("today") }} /> : undefined}
      />
      <main className="mx-auto max-w-lg px-5 pt-6">
        {lift ? <LiftPage key={lift.id} lift={lift} today={log[lift.id] ?? []} closed={!!finished} onTrain={() => pick(lift.id)} />
          : place === "progress" ? <Progress log={log} finished={!!finished} onOpen={open} />
          : place === "lifts" ? <Lifts log={log} onOpen={open} />
          : finished ? <Finished log={log} play={finished === "now"} minutes={minutes} onRecords={() => go("progress")} onReopen={() => setFinished(false)} />
          : <Today log={log} current={current} rest={rest} date={date} onDate={setDate} onPick={pick} onOpen={open} onLog={write} onUndo={undo} onRest={setRest} onFinish={finish} />}
      </main>
      <TabBar>
        {PLACES.map((p) => <TabBarItem key={p.id} asChild active={place === p.id} icon={<Picture name={p.icon} size={28} coloured={place === p.id} />}><button type="button" onClick={() => go(p.id)}>{p.name}</button></TabBarItem>)}
      </TabBar>
    </div>
  )
}
