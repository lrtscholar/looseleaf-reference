import { useRef, useState } from "react"
import { toast } from "sonner"
import { AddButton } from "@/components/extras/add-button"
import { AppBar } from "@/components/extras/app-bar"
import { SyncNote } from "@/components/extras/sync-note"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { Picture } from "@/components/pencil/picture"
import { Button } from "@/components/ui/button"
import { confetti } from "@/components/ui/confetti"
import { Icon } from "@/components/ui/icon"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"
import { Underline } from "@/components/ui/underline"
import { AddPlant } from "./add-plant"
import { dateOf, dayOf, long, rowsFor, START, TODAY, type Job, type Plant } from "./data"
import { PlantPage } from "./plant-page"
import { Diary, Plants } from "./plants"
import { Today } from "./today"

const PLACES = [{ id: "today", icon: "house", name: "Today" }, { id: "plants", icon: "leaf", name: "Plants" }, { id: "diary", icon: "book-open", name: "Diary" }] as const
type Place = (typeof PLACES)[number]["id"]

export function App() {
  const [place, setPlace] = useState<Place>("today")
  const [openId, setOpenId] = useState<string>()
  const [date, setDate] = useState(TODAY)
  const [plants, setPlants] = useState(START)
  const [adding, setAdding] = useState(false)
  const [added, setAdded] = useState<string>()
  const [saving, setSaving] = useState(false)
  const timer = useRef<number>(undefined)
  const plant = plants.find((p) => p.id === openId)
  const day = dayOf(date)

  function save() {
    setSaving(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setSaving(false), 900)
  }
  function mark(id: string, job: Job, done: boolean) {
    setPlants((all) => all.map((p) => (p.id !== id ? p : { ...p, log: done ? [{ id: `${id}-${job}-0`, day: 0, job }, ...p.log] : p.log.filter((e) => !(e.job === job && e.day === 0)) })))
    save()
  }
  function tick(p: Plant, job: Job, done: boolean, row: HTMLElement | null) {
    mark(p.id, job, done)
    if (done && rowsFor(plants, 0).every((r) => r.done || (r.plant.id === p.id && r.job === job))) confetti({ origin: row })
  }
  function go(to: Place) { setOpenId(undefined); setPlace(to); scrollTo(0, 0) }
  function open(id: string) { setOpenId(id); scrollTo(0, 0) }
  function add(p: Omit<Plant, "id" | "no" | "since" | "log">) {
    const id = `p${Date.now()}`
    setPlants((all) => [...all, { ...p, id, no: all.length + 1, since: "May 2026", log: [] }])
    setAdded(id); setAdding(false); go("plants"); save()
    toast.success(`${p.name} has a place`, { description: `${p.room}. First water is on today's list.` })
  }

  const title = plant?.name ?? (place === "today" ? (day === 0 ? "Today" : date.toLocaleDateString("en-US", { weekday: "long" })) : place === "plants" ? "Plants" : "Diary")
  const subtitle = plant ? plant.kind : place === "today" ? long(dateOf(day)) : place === "plants" ? `${plants.length} on the windowsills` : "What was done, and when"
  const heading = <Underline key={title} animate>{title}</Underline>
  const back = <Button variant="ghost" size="icon" className="size-11" aria-label="Back" onClick={() => go(place)}><Icon name="arrow-left" /></Button>
  // Only on Plants: over Today's rows the round button would cover their own buttons.
  const canAdd = !plant && place === "plants"

  return (
    <SidebarProvider className="ll-desk min-h-dvh overflow-x-clip">
      <Sidebar>
        <SidebarHeader className="px-4 pt-6"><p className="font-script text-2xl font-bold">Windowsill</p></SidebarHeader>
        <SidebarContent><SidebarGroup><SidebarGroupContent><SidebarMenu>
          {PLACES.map((p) => <SidebarMenuItem key={p.id}><SidebarMenuButton isActive={place === p.id} onClick={() => go(p.id)}><Picture name={p.icon} size={26} coloured={place === p.id} />{p.name}</SidebarMenuButton></SidebarMenuItem>)}
        </SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent>
      </Sidebar>
      <div className="min-w-0 flex-1 pb-32 md:pb-12">
        <header className="mx-auto hidden max-w-4xl items-end gap-3 px-8 pt-8 md:flex">
          {plant ? back : null}
          <div className="me-auto"><h1 className="font-script text-5xl font-bold">{heading}</h1><p className="mt-2 text-ink-soft">{subtitle}</p></div>
          {canAdd ? <Button size="lg" onClick={() => setAdding(true)}><Icon name="plus" />Add a plant</Button> : null}
        </header>
        <AppBar className="md:hidden" leading={plant ? back : undefined} title={heading} subtitle={subtitle} actions={<SyncNote state={saving ? "saving" : "saved"} className="pe-1" />} />
        <main className="mx-auto max-w-lg px-5 pt-6 md:max-w-4xl md:px-8">
          {plant ? <PlantPage key={plant.id} plant={plant} onDone={(job) => mark(plant.id, job, true)} />
            : place === "today" ? <Today plants={plants} date={date} onDate={setDate} onTick={tick} onOpen={open} />
            : place === "plants" ? <Plants plants={plants} added={added} onOpen={open} />
            : <Diary plants={plants} />}
          <SyncNote state={saving ? "saving" : "saved"} className="mt-6 hidden md:inline-flex" />
        </main>
        {canAdd ? <AddButton label="Add a plant" className="fixed end-4 bottom-24 z-40 md:hidden" onClick={() => setAdding(true)} /> : null}
        <TabBar className="md:hidden">
          {PLACES.map((p) => <TabBarItem key={p.id} asChild active={place === p.id} icon={<Picture name={p.icon} size={28} coloured={place === p.id} />}><button type="button" onClick={() => go(p.id)}>{p.name}</button></TabBarItem>)}
        </TabBar>
        <AddPlant open={adding} onOpenChange={setAdding} onAdd={add} />
      </div>
    </SidebarProvider>
  )
}
