import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { confetti } from "@/components/ui/confetti"
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Mascot } from "@/components/ui/mascot"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Reveal } from "@/components/ui/reveal"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { Underline } from "@/components/ui/underline"
import { Tally } from "@/components/ui/tally"
import { AddButton } from "@/components/extras/add-button"
import { AppBar } from "@/components/extras/app-bar"
import { CheckRow } from "@/components/extras/check-row"
import { DayStrip } from "@/components/extras/day-strip"
import { EdgeFlag } from "@/components/extras/edge-flag"
import { FreshNumber } from "@/components/extras/fresh-number"
import { HabitGrid, type HabitState } from "@/components/extras/habit-grid"
import { OnLines } from "@/components/extras/on-lines"
import { ProgressLoop } from "@/components/extras/progress-loop"
import { StatSlip } from "@/components/extras/stat-slip"
import { SyncNote } from "@/components/extras/sync-note"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { Picture } from "@/components/pencil/picture"

const TODAY = new Date(2026, 8, 17)
const AREAS = { Work: "tomato", Home: "sky", Garden: "grass" } as const
type Area = keyof typeof AREAS
type Task = { id: number; day: number; area: Area; text: string; detail?: string; done?: boolean }
const START: Task[] = [
  { id: 1, day: 17, area: "Work", text: "Send the invoice", detail: "Before noon, to Sam", done: true },
  { id: 2, day: 17, area: "Work", text: "Proof the sticker sheet" },
  { id: 3, day: 17, area: "Home", text: "Book the train", detail: "Friday, after four" },
  { id: 4, day: 18, area: "Garden", text: "Water the ferns" },
  { id: 5, day: 16, area: "Home", text: "Fix the tap", done: true },
]
const PLACES: { id: "today" | "habits" | "notes"; icon: string; name: string }[] = [{ id: "today", icon: "house", name: "Today" }, { id: "habits", icon: "calendar-check", name: "Habits" }, { id: "notes", icon: "book-open", name: "Notes" }]
const HABIT = Array.from("ddmddddpdddmdddddtfff", (c) => ({ d: "done", m: "missed", p: "part", t: "today", f: "future" })[c] as HabitState)

/** A planner built only from the guide: DayStrip, flagged cards, written ticks, tallies, a drawer form and a tab bar.
 * Motion: the title's mark is drawn and the cards drop in once; a finished task is ticked, struck and recounted; the last one
 * throws confetti; a new task is tossed in; the water goal is a loop the pen carries on round.
 * From `md` up the tab bar, app bar and round button give way to a sidebar, a heading on the desk and an ordinary button. */
export default function Phone() {
  const [tab, setTab] = useState<"today" | "habits">("today")
  const [day, setDay] = useState(TODAY)
  const [tasks, setTasks] = useState(START)
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const [area, setArea] = useState<Area>("Work")
  const [error, setError] = useState("")
  const [added, setAdded] = useState(0)
  const [glasses, setGlasses] = useState(5)
  const mine = tasks.filter((t) => t.day === day.getDate())
  const done = mine.filter((t) => t.done).length

  function add(e: FormEvent) {
    e.preventDefault()
    if (!text.trim()) return setError("Write what needs doing first.")
    const id = Date.now()
    setTasks((x) => [...x, { id, day: day.getDate(), area, text: text.trim() }])
    setAdded(id)
    setOpen(false); setText(""); setError("")
    toast.success("Task added", { description: `${area}, ${day.toLocaleDateString("en-US", { weekday: "long" })}` })
  }

  function tick(id: number, c: boolean, row: HTMLElement | null) {
    setTasks((x) => x.map((y) => (y.id === id ? { ...y, done: c } : y)))
    if (c && mine.every((t) => t.done || t.id === id)) confetti({ origin: row })
  }

  const go = (id: (typeof PLACES)[number]["id"]) => (id === "notes" ? toast("Notes are not part of this demo") : setTab(id))
  const title = tab === "today" ? (day.getDate() === 17 ? "Today" : day.toLocaleDateString("en-US", { weekday: "long" })) : "Habits"
  const date = day.toLocaleDateString("en-US", { month: "long", day: "numeric" })

  return (
    <SidebarProvider className="ll-desk min-h-dvh overflow-x-clip">
      <Sidebar>
        <SidebarHeader className="px-4 pt-6"><p className="font-script text-2xl font-bold">Daybook</p></SidebarHeader>
        <SidebarContent><SidebarGroup><SidebarGroupContent><SidebarMenu>
          {PLACES.map((p) => <SidebarMenuItem key={p.id}><SidebarMenuButton isActive={tab === p.id} onClick={() => go(p.id)}><Picture name={p.icon} size={26} coloured={tab === p.id} />{p.name}</SidebarMenuButton></SidebarMenuItem>)}
        </SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent>
      </Sidebar>
    <div className="min-w-0 flex-1 pb-28 md:pb-12">
      <header className="mx-auto hidden max-w-4xl items-end gap-4 px-8 pt-8 md:flex">
        <div className="me-auto"><h1 className="font-script text-5xl font-bold"><Underline key={title} animate>{title}</Underline></h1><p className="mt-2 text-ink-soft">{date}</p></div>
        {tab === "today" ? <Button onClick={() => setOpen(true)}><Icon name="plus" />Add a task</Button> : null}
      </header>
      <AppBar
        className="md:hidden"
        title={<Underline key={title} animate>{title}</Underline>}
        subtitle={date}
        actions={<Button variant="ghost" size="icon" className="size-11" aria-label="Search"><Picture name="search" size={26} /></Button>}
      />
      {tab === "today" ? (
        <main>
        <Reveal effect="drop" stagger={0.07} className="mx-auto grid max-w-lg grid-cols-1 gap-6 px-5 pt-5 md:max-w-4xl md:grid-cols-2 md:items-start md:px-8">
          <Card className="px-2 py-3 md:col-span-2"><DayStrip from={new Date(2026, 8, 14)} today={TODAY} value={day} onChange={setDay} locale="en-US" events={(d) => [...new Set(tasks.filter((t) => t.day === d.getDate()).map((t) => AREAS[t.area]))]} /></Card>
          {mine.length ? (
            <>
              <p className="flex items-center gap-3 px-1 text-ink md:col-span-2">Done so far {done ? <Tally count={done} label={`${done} of ${mine.length} tasks done`} key={done} animate /> : "none yet"} <span className="text-ink-muted">of <FreshNumber value={mine.length} /></span></p>
              {(Object.keys(AREAS) as Area[]).filter((a) => mine.some((t) => t.area === a)).map((a) => (
                <Card key={a} stock="index-card" rules="index" seed={a} className="relative px-5 pt-0 pb-4">
                  <EdgeFlag tone={AREAS[a]} top={12} />
                  <OnLines>
                  <h2 className="font-script text-[26px] font-bold">{a}</h2>
                    {mine.filter((t) => t.area === a).map((t) => (
                      <CheckRow key={t.id} checked={!!t.done} detail={t.detail} className={t.id === added ? "animate-toss" : undefined} onCheckedChange={(c, row) => tick(t.id, c, row)}>{t.text}</CheckRow>
                    ))}
                  </OnLines>
                </Card>
              ))}
            </>
          ) : (
            <Card><Empty><EmptyHeader><Mascot pose="sleep" size={110} /><EmptyTitle>Nothing planned</EmptyTitle><EmptyDescription>A quiet day. Add something with the round button.</EmptyDescription></EmptyHeader></Empty></Card>
          )}
          <SyncNote state="saved" className="justify-self-center md:col-span-2" />
        </Reveal>
        </main>
      ) : (
        <main>
        <Reveal effect="drop" stagger={0.07} className="mx-auto grid max-w-lg grid-cols-1 gap-6 px-5 pt-6 md:max-w-4xl md:grid-cols-2 md:items-start md:px-8">
          <Card className="gap-4 px-5 py-5">
            <div className="flex items-baseline justify-between"><h2 className="font-script text-2xl font-bold">Write 300 words</h2><Badge variant="secondary">3 weeks</Badge></div>
            <HabitGrid days={HABIT} cell={34} gap={8} />
            <p className="text-sm text-muted-foreground">Colored in means done. Hatched means missed. The blue box is today.</p>
          </Card>
          <div className="grid grid-cols-2 gap-4"><StatSlip label="Best streak" value="23" unit="days" record note="Your record" /><StatSlip label="This week" value="4" unit="of 7" note="One more than last week" trend="up" /></div>
          <Card stock="index-card" className="flex-row items-center gap-5 px-5 py-4">
            <ProgressLoop label="Water today" value={glasses / 8} size={92}><FreshNumber value={glasses} className="font-script text-3xl font-bold" /></ProgressLoop>
            <div className="grid gap-2"><h2 className="font-script text-2xl font-bold">Water</h2><p className="text-sm text-muted-foreground">{glasses < 8 ? `${8 - glasses} more to close the loop` : "The loop is closed"}</p>
              <Button variant="outline" className="min-h-11 w-fit" disabled={glasses >= 8} onClick={(e) => { const btn = e.currentTarget; setGlasses(glasses + 1); if (glasses === 7) confetti({ origin: btn }) }}>Add a glass</Button></div>
          </Card>
        </Reveal>
        </main>
      )}
      {tab === "today" ? <AddButton label="Add a task" className="fixed end-4 bottom-24 z-40 md:hidden" onClick={() => setOpen(true)} /> : null}
      <TabBar className="md:hidden">
        {PLACES.map((p) => <TabBarItem key={p.id} asChild active={tab === p.id} icon={<Picture name={p.icon} size={28} coloured={tab === p.id} />}><button type="button" onClick={() => go(p.id)}>{p.name}</button></TabBarItem>)}
      </TabBar>
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent>
          <form noValidate onSubmit={add} className="mx-auto w-full max-w-md">
            <DrawerHeader><DrawerTitle>New task</DrawerTitle><DrawerDescription>For {day.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</DrawerDescription></DrawerHeader>
            <FieldGroup className="px-4">
              <Field data-invalid={!!error || undefined}>
                <FieldLabel htmlFor="task">What needs doing?</FieldLabel>
                <Input id="task" className="h-11 text-base" value={text} onChange={(e) => { setText(e.target.value); setError("") }} aria-invalid={!!error || undefined} aria-describedby={error ? "task-error" : undefined} />
                {error ? <FieldError id="task-error">{error}</FieldError> : null}
              </Field>
              <Field>
                <FieldLabel htmlFor="area">Card</FieldLabel>
                <NativeSelect id="area" value={area} onChange={(e) => setArea(e.target.value as Area)}>{Object.keys(AREAS).map((a) => <NativeSelectOption key={a} value={a}>{a}</NativeSelectOption>)}</NativeSelect>
              </Field>
            </FieldGroup>
            <DrawerFooter><Button size="lg" className="min-h-11" type="submit">Add it</Button></DrawerFooter>
          </form>
        </DrawerContent>
      </Drawer>
      <Toaster position="top-center" />
    </div>
    </SidebarProvider>
  )
}
