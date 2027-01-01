import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Desk } from "@/components/ui/desk"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Icon } from "@/components/ui/icon"
import { Underline } from "@/components/ui/underline"
import { AppBar } from "@/components/extras/app-bar"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { EQUIPMENT, MOVEMENTS, exercises, type Equipment, type Exercise, type Movement } from "@/components/pencil/exercises"
import { Picture, PictureStyle, PictureStyleSwitch } from "@/components/pencil/picture"

/** One picture stands for each movement: the one most people know. */
const FACE: Record<Movement, string> = { squat: "bodyweight-squat", hinge: "deadlift", lunge: "bodyweight-lunge", push: "push-up", press: "shoulder-press", row: "dumbbell-row", pulldown: "pull-up" }
/** What people look for, and the words in `muscles` that belong to it. */
const PARTS: [string, string[]][] = [
  ["Chest", ["chest", "upper chest"]], ["Back", ["back", "traps"]], ["Shoulders", ["shoulders", "rear shoulders"]], ["Biceps", ["biceps"]], ["Triceps", ["triceps"]], ["Forearms", ["forearms", "grip"]],
  ["Abs", ["abs", "core", "obliques"]], ["Glutes", ["glutes"]], ["Thighs", ["quads", "hamstrings"]], ["Calves", ["calves"]],
]
const TABS = [["lifts", "deadlift", "Big lifts"], ["muscles", "bicep-curl", "Muscles"], ["look", "palette", "Look"]] as const
const kit = Object.keys(EQUIPMENT) as Equipment[]
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

/** The steps, for a card or a drawer. What to mind has its word in red pencil. */
function Steps({ e }: { e: Exercise }) {
  return (
    <ol className="grid gap-3">
      {[["Start", e.start], ["Then", e.then]].map(([w, t]) => <li key={w} className="grid grid-cols-[3.5rem_1fr] gap-2"><b className="font-script text-xl leading-6">{w}</b><span>{t}</span></li>)}
      <li className="grid grid-cols-[3.5rem_1fr] gap-2"><b className="font-script text-xl leading-6 text-destructive">Mind</b><span>{e.mind}</span></li>
    </ol>
  )
}
const Works = ({ e }: { e: Exercise }) => <p className="flex flex-wrap gap-2">{e.muscles.map((m, i) => <Badge key={m} variant={i ? "outline" : "secondary"}>{cap(m)}</Badge>)}</p>

/**
 * How to do an exercise with what you have. Pick one of the seven big movements, then the equipment: the picture, the name and the steps change, the movement stays.
 * The words and the filing come from `pencil/components/exercises.ts`. Only the exercise in use moves; the others in a list stand still.
 */
export default function Moves() {
  const [tab, setTab] = useState<string>("lifts")
  const [move, setMove] = useState<Movement>("squat")
  const [tool, setTool] = useState<Equipment>("barbell")
  const [nth, setNth] = useState(0)
  const [part, setPart] = useState("Chest")
  const [open, setOpen] = useState<string | null>(null)
  const [shown, setShown] = useState<Exercise>(exercises[0]) // stays while the drawer closes
  const all = exercises.filter((e) => e.movement === move)
  const has = (t: Equipment) => all.some((e) => e.equipment === t)
  const now = has(tool) ? tool : all[0].equipment // this movement has none with it: show the first, remember the wish
  const same = all.filter((e) => e.equipment === now)
  const e = same[nth % same.length]
  const words = PARTS.find((p) => p[0] === part)![1]
  const list = exercises.filter((x) => words.includes(x.muscles[0])).concat(exercises.filter((x) => !words.includes(x.muscles[0]) && x.muscles.slice(1, 2).some((m) => words.includes(m))))
  return (
    <PictureStyle>
      <Desk className="min-h-dvh overflow-x-clip pb-28">
        <AppBar title={<Underline animate key={tab}>{TABS.find((t) => t[0] === tab)![2]}</Underline>} />
        <main className="mx-auto grid max-w-4xl gap-6 px-4 pt-5">
          {tab === "lifts" && (
            <div className="grid items-start gap-6 md:grid-cols-[17rem_1fr]">
              <Card className="p-3" role="group" aria-label="Movement">
                <div className="grid grid-cols-4 gap-1 md:grid-cols-2">
                  {(Object.keys(MOVEMENTS) as Movement[]).map((m) => (
                    <button key={m} aria-pressed={m === move} onClick={() => { setMove(m); setNth(0) }} className="grid min-h-24 cursor-pointer content-start justify-items-center gap-1 rounded-md p-1 text-center text-sm leading-tight outline-offset-2 focus-visible:outline-3 focus-visible:outline-ink">
                      <Picture name={FACE[m]} size={64} coloured={m === move} />
                      <span className={m === move ? "font-bold" : "text-ink-soft"}>{m === move ? <Underline animate>{MOVEMENTS[m]}</Underline> : MOVEMENTS[m]}</span>
                    </button>
                  ))}
                </div>
              </Card>
              <Card className="gap-4 p-5">
                <div className="grid justify-items-center"><Picture key={e.name} name={e.name} size={248} play drop label={`${e.label}, shown moving`} /></div>
                <div className="flex items-end justify-between gap-3" aria-live="polite">
                  <div className="grid gap-2"><h2 className="font-script text-3xl leading-tight font-bold">{e.label}</h2><Works e={e} /></div>
                  {same.length > 1 && <Button variant="outline" className="min-h-11 shrink-0" onClick={() => setNth((nth + 1) % same.length)} aria-label={`Another one with ${EQUIPMENT[now].toLowerCase()}, ${(nth % same.length) + 1} of ${same.length}`}><Icon name="rotate-cw" />{(nth % same.length) + 1} of {same.length}</Button>}
                </div>
                <div role="group" aria-label="What you have" className="flex flex-wrap gap-2">
                  {kit.filter((t) => t !== "kettlebell" || has(t)).map((t) => <Button key={t} variant={t === now ? "default" : "outline"} aria-pressed={t === now} disabled={!has(t)} className="min-h-11" onClick={() => { setTool(t); setNth(0) }}>{EQUIPMENT[t]}</Button>)}
                </div>
                <Steps e={e} />
              </Card>
            </div>
          )}
          {tab === "muscles" && (
            <>
              <div role="group" aria-label="Muscle" className="flex flex-wrap gap-2">{PARTS.map(([p]) => <Button key={p} variant={p === part ? "default" : "outline"} aria-pressed={p === part} className="min-h-11" onClick={() => setPart(p)}>{p}</Button>)}</div>
              <ul className="grid gap-3 md:grid-cols-2" aria-label={part}>
                {list.map((x, i) => (
                  <li key={x.name}>
                    <Card tilt={i % 2 ? 0.3 : -0.3} className="p-0">
                      <button onClick={() => { setShown(x); setOpen(x.name) }} className="grid w-full cursor-pointer grid-cols-[96px_1fr_auto] items-center gap-3 p-3 text-start outline-offset-2 focus-visible:outline-3 focus-visible:outline-ink">
                        <Picture name={x.name} size={96} /><span><b className="block text-lg leading-tight">{x.label}</b><span className="text-ink-soft">{EQUIPMENT[x.equipment]}{words.includes(x.muscles[0]) ? "" : `, mostly ${x.muscles[0]}`}</span></span><Icon name="chevron-right" />
                      </button>
                    </Card>
                  </li>
                ))}
              </ul>
            </>
          )}
          {tab === "look" && <Card className="max-w-xl gap-4 p-5"><h2 className="font-script text-3xl">Pictures</h2><p>How the people are drawn. Change it back whenever you like.</p><div className="grid justify-items-center"><Picture name="goblet-squat" size={200} play /></div><PictureStyleSwitch /></Card>}
        </main>
      </Desk>
      <Drawer open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DrawerContent>
          <div className="mx-auto grid w-full max-w-md gap-4 overflow-y-auto px-5 pb-8">
            <DrawerHeader className="px-0 pb-0"><DrawerTitle>{shown.label}</DrawerTitle><DrawerDescription>{EQUIPMENT[shown.equipment]}</DrawerDescription></DrawerHeader>
            <div className="grid justify-items-center"><Picture key={shown.name} name={shown.name} size={220} play={!!open} label={`${shown.label}, shown moving`} /></div>
            <Works e={shown} /><Steps e={shown} />
          </div>
        </DrawerContent>
      </Drawer>
      <TabBar>{TABS.map(([id, pic, name]) => <TabBarItem key={id} href="#/d/moves" active={tab === id} onClick={() => setTab(id)} icon={<Picture name={pic} size={32} coloured={tab === id} />}>{name}</TabBarItem>)}</TabBar>
    </PictureStyle>
  )
}
