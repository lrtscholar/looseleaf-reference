import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Mascot } from "@/components/ui/mascot"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Toaster } from "@/components/ui/sonner"
import { Tally } from "@/components/ui/tally"
import { AddButton } from "@extras/components/add-button"
import { AppBar } from "@extras/components/app-bar"
import { CheckRow } from "@extras/components/check-row"
import { DayStrip } from "@extras/components/day-strip"
import { EdgeFlag } from "@extras/components/edge-flag"
import { HabitGrid, type HabitState } from "@extras/components/habit-grid"
import { StatSlip } from "@extras/components/stat-slip"
import { SyncNote } from "@extras/components/sync-note"
import { TabBar, TabBarItem } from "@extras/components/tab-bar"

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
const HABIT = Array.from("ddmddddpdddmdddddtfff", (c) => ({ d: "done", m: "missed", p: "part", t: "today", f: "future" })[c] as HabitState)

/** A planner built only from the guide: DayStrip, flagged cards, written ticks, tallies, a drawer form and a tab bar. */
export default function Phone() {
  const [tab, setTab] = useState<"today" | "habits">("today")
  const [day, setDay] = useState(TODAY)
  const [tasks, setTasks] = useState(START)
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const [area, setArea] = useState<Area>("Work")
  const [error, setError] = useState("")
  const mine = tasks.filter((t) => t.day === day.getDate())
  const done = mine.filter((t) => t.done).length

  function add(e: FormEvent) {
    e.preventDefault()
    if (!text.trim()) return setError("Write what needs doing first.")
    setTasks((x) => [...x, { id: Date.now(), day: day.getDate(), area, text: text.trim() }])
    setOpen(false); setText(""); setError("")
    toast.success("Task added", { description: `${area}, ${day.toLocaleDateString("en-US", { weekday: "long" })}` })
  }

  return (
    <div className="ll-desk min-h-dvh overflow-x-clip pb-28">
      <AppBar
        title={tab === "today" ? (day.getDate() === 17 ? "Today" : day.toLocaleDateString("en-US", { weekday: "long" })) : "Habits"}
        subtitle={day.toLocaleDateString("en-US", { month: "long", day: "numeric" })}
        actions={<Button variant="ghost" size="icon" className="size-11" aria-label="Search"><Icon name="search" /></Button>}
      />
      {tab === "today" ? (
        <main className="mx-auto grid max-w-lg gap-6 px-4 pt-5">
          <Card className="px-2 py-3"><DayStrip from={new Date(2026, 8, 14)} today={TODAY} value={day} onChange={setDay} locale="en-US" events={(d) => [...new Set(tasks.filter((t) => t.day === d.getDate()).map((t) => AREAS[t.area]))]} /></Card>
          {mine.length ? (
            <>
              <p className="flex items-center gap-3 px-1 text-ink">Done so far {done ? <Tally count={done} label={`${done} of ${mine.length} tasks done`} /> : "none yet"} <span className="text-ink-muted">of {mine.length}</span></p>
              {(Object.keys(AREAS) as Area[]).filter((a) => mine.some((t) => t.area === a)).map((a) => (
                <Card key={a} stock="index-card" seed={a} className="relative me-3 gap-1 px-4 py-4">
                  <EdgeFlag tone={AREAS[a]} top={12} />
                  <h2 className="px-1 font-script text-2xl font-bold">{a}</h2>
                  <div className="px-1">
                    {mine.filter((t) => t.area === a).map((t) => (
                      <CheckRow key={t.id} checked={!!t.done} detail={t.detail} onCheckedChange={(c) => setTasks((x) => x.map((y) => (y.id === t.id ? { ...y, done: c } : y)))}>{t.text}</CheckRow>
                    ))}
                  </div>
                </Card>
              ))}
            </>
          ) : (
            <Card><Empty><EmptyHeader><Mascot pose="sleep" size={110} /><EmptyTitle>Nothing planned</EmptyTitle><EmptyDescription>A quiet day. Add something with the round button.</EmptyDescription></EmptyHeader></Empty></Card>
          )}
          <SyncNote state="saved" className="justify-self-center" />
        </main>
      ) : (
        <main className="mx-auto grid max-w-lg gap-6 px-4 pt-6">
          <Card className="gap-4 px-5 py-5">
            <div className="flex items-baseline justify-between"><h2 className="font-script text-2xl font-bold">Write 300 words</h2><Badge variant="secondary">3 weeks</Badge></div>
            <HabitGrid days={HABIT} cell={34} gap={8} />
            <p className="text-sm text-muted-foreground">Colored in means done. Hatched means missed. The blue box is today.</p>
          </Card>
          <div className="grid grid-cols-2 gap-4"><StatSlip label="Best streak" value="23" unit="days" record note="Your record" /><StatSlip label="This week" value="4" unit="of 7" note="One more than last week" trend="up" /></div>
        </main>
      )}
      {tab === "today" ? <AddButton label="Add a task" className="fixed end-4 bottom-24 z-40" onClick={() => setOpen(true)} /> : null}
      <TabBar>
        <TabBarItem asChild active={tab === "today"} icon={<Icon name="house" />}><button type="button" onClick={() => setTab("today")}>Today</button></TabBarItem>
        <TabBarItem asChild active={tab === "habits"} icon={<Icon name="calendar-check" />}><button type="button" onClick={() => setTab("habits")}>Habits</button></TabBarItem>
        <TabBarItem asChild icon={<Icon name="book-open" />}><button type="button" onClick={() => toast("Notes are not part of this demo")}>Notes</button></TabBarItem>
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
  )
}
