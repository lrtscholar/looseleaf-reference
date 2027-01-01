import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Desk } from "@/components/ui/desk"
import { Icon } from "@/components/ui/icon"
import { Underline } from "@/components/ui/underline"
import { AppBar } from "@/components/extras/app-bar"
import { CheckRow } from "@/components/extras/check-row"
import { ProgressLoop } from "@/components/extras/progress-loop"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { Picture, PictureStyle, PictureStyleSwitch } from "@/components/pencil/picture"
import "@/components/pencil/pencil.css"

// In an app the files sit in public/pencil and no `base` is needed.
const files = import.meta.glob<string>(["../../pencil/drawn/*.webp", "../../pencil/pictures/{yoga,sneaker,water,thermos,lunch-box,stopwatch,medal,banana,hot-air-balloon}*.webp"], { eager: true, query: "?url", import: "default" })
const base = (f: string) => files[`../../pencil/${f}`] ?? ""

const SETS = [
  { id: "squat", name: "Barbell squat", detail: "3 sets of 8, 60 kg" },
  { id: "push-up", name: "Push-ups", detail: "3 sets of 12" },
  { id: "dumbbell-row", name: "One-arm row", detail: "3 sets of 10 each side, 18 kg" },
  { id: "plank", name: "Plank", detail: "2 holds of 45 seconds" },
]
const TABS = [["home", "Today"], ["calendar", "Plan"], ["chart", "Progress"], ["user", "You"]] as const
const LINKS = [["running", "Cardio", "9 routines"], ["yoga-tree", "Balance", "6 routines"], ["forward-fold", "Stretching", "11 routines"], ["meditate", "Breathing", "4 routines"]] as const

/** Pencil pictures where there is room for a picture (tabs, exercises, link cards), felt icons inside controls. One switch turns them all back. */
export default function Workout() {
  const [tab, setTab] = useState<string>("home")
  const [done, setDone] = useState<string[]>([])
  const now = SETS.find((s) => !done.includes(s.id))
  return (
    <PictureStyle initial="pencil" base={base}>
      <Desk className="min-h-dvh overflow-x-clip pb-28">
        <AppBar title={<Underline animate>{TABS.find((t) => t[0] === tab)![1]}</Underline>} actions={<Button variant="ghost" size="icon-lg" aria-label="Search"><Icon name="search" /></Button>} />
        <main className="mx-auto flex max-w-xl flex-col gap-6 px-4 pt-5">
          {tab === "user" ? (
            <Card className="gap-4 p-5"><h2 className="font-script text-3xl">Pictures</h2><p>How pictures are drawn in the whole app. Change it back whenever you like.</p><PictureStyleSwitch sample="squat" /></Card>
          ) : tab !== "home" ? (
            <Card className="items-center gap-2 p-8 text-center"><Picture name={tab === "chart" ? "trophy" : "calendar"} size={96} drop /><h2 className="font-script text-3xl">Nothing here yet</h2><p>Finish a workout and it shows up.</p></Card>
          ) : (
            <>
              <Card className="gap-3 p-5">
                <div className="flex items-center gap-4">
                  {now ? <Picture key={now.id} name={now.id} size={128} play drop label={`${now.name}, shown moving`} /> : <Picture name="trophy" size={128} drop label="A trophy" />}
                  <div className="min-w-0 flex-1"><Badge variant="secondary">{now ? `Exercise ${done.length + 1} of ${SETS.length}` : "Finished"}</Badge><h2 className="mt-1 font-script text-3xl leading-tight">{now?.name ?? "All done today"}</h2><p className="text-ink-soft">{now?.detail ?? "Rest tomorrow, pull day on Friday."}</p></div>
                </div>
                {now ? <Button size="lg" onClick={() => setDone([...done, now.id])}><Icon name="check" />Done</Button> : <Button size="lg" variant="outline" onClick={() => setDone([])}>Start again</Button>}
              </Card>
              <Card stock="index-card" className="p-5">
                <div className="flex items-center justify-between"><h2 className="font-script text-2xl">Strength day</h2><ProgressLoop value={done.length / SETS.length} size={52} label={`${done.length} of ${SETS.length} done`} /></div>
                {SETS.map((s) => <CheckRow key={s.id} checked={done.includes(s.id)} detail={s.detail} onCheckedChange={(c) => setDone(c ? [...done, s.id] : done.filter((d) => d !== s.id))} trailing={<Picture name={s.id} size={44} coloured={done.includes(s.id)} />}>{s.name}</CheckRow>)}
              </Card>
              <section aria-labelledby="more"><h2 id="more" className="mb-3 font-script text-2xl">Something else</h2>
                <div className="grid grid-cols-2 gap-4">{LINKS.map(([id, name, n], i) => <a key={id} href={`#/d/workout`} className="text-ink no-underline"><Card tilt={i % 2 ? 0.6 : -0.5} className="items-center gap-1 p-4 text-center"><Picture name={id} size={80} /><span className="font-bold">{name}</span><span className="text-sm text-ink-soft">{n}</span></Card></a>)}</div>
              </section>
            </>
          )}
        </main>
      </Desk>
      <TabBar>{TABS.map(([id, name]) => <TabBarItem key={id} href="#/d/workout" active={tab === id} onClick={() => setTab(id)} icon={<Picture name={id} size={30} coloured={tab === id} />}>{name}</TabBarItem>)}</TabBar>
    </PictureStyle>
  )
}
