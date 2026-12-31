import { useState, type ReactNode } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkline } from "@/components/ui/chart"
import { Icon } from "@/components/ui/icon"
import { AddButton } from "@/components/extras/add-button"
import { AppBar } from "@/components/extras/app-bar"
import { CheckRow } from "@/components/extras/check-row"
import { DayStrip } from "@/components/extras/day-strip"
import { EdgeFlag } from "@/components/extras/edge-flag"
import { HabitGrid, type HabitState } from "@/components/extras/habit-grid"
import { SlideSheet } from "@/components/extras/slide-sheet"
import { StatSlip } from "@/components/extras/stat-slip"
import { SyncNote } from "@/components/extras/sync-note"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { Timeline, TimelineItem } from "@/components/extras/timeline"

const HABIT: HabitState[] = "ddmdddd dpdddmd ddddtff".replace(/ /g, "").split("").map((c) => ({ d: "done", m: "missed", p: "part", t: "today", f: "future" })[c] as HabitState)

function Box({ name, children }: { name: string; children: ReactNode }) {
  return <section data-extra={name} className="flex flex-col gap-2"><h2 className="font-mono text-sm">{name}</h2>{children}</section>
}

export default function All() {
  const [day, setDay] = useState(new Date(2026, 8, 17))
  const [done, setDone] = useState<string[]>(["a"])
  const row = (id: string, t: string, d?: string) => <CheckRow key={id} checked={done.includes(id)} onCheckedChange={(c) => setDone((x) => (c ? [...x, id] : x.filter((y) => y !== id)))} detail={d}>{t}</CheckRow>
  return (
    <div className="ll-desk grid min-h-screen grid-cols-[390px_390px_390px] content-start gap-x-14 gap-y-10 p-8 pe-16">
      <Box name="AppBar">
        <AppBar sticky={false} leading={<Button variant="ghost" size="icon" aria-label="Back"><Icon name="arrow-left" /></Button>} title="Thursday" subtitle="17 September" actions={<Button variant="ghost" size="icon" aria-label="Search"><Icon name="search" /></Button>} />
      </Box>
      <Box name="TabBar">
        <TabBar fixed={false}>
          <TabBarItem href="#/x/all" active icon={<Icon name="house" />}>Today</TabBarItem>
          <TabBarItem href="#/x/all" icon={<Icon name="calendar" />}>Plan</TabBarItem>
          <TabBarItem href="#/x/all" icon={<Icon name="book-open" />} badge={<Badge variant="destructive" className="px-1 text-xs">3</Badge>}>Notes</TabBarItem>
          <TabBarItem href="#/x/all" icon={<Icon name="user" />}>You</TabBarItem>
        </TabBar>
      </Box>
      <Box name="AddButton"><div className="flex items-center gap-6"><AddButton label="Add a task" /><AddButton label="Add a task" data-hover="" /><AddButton label="Add a task" data-focus-visible="" /></div></Box>
      <Box name="DayStrip"><Card className="px-3 py-3"><DayStrip from={new Date(2026, 8, 13)} today={new Date(2026, 8, 16)} value={day} onChange={setDay} events={(d) => (d.getDate() % 3 === 0 ? ["tomato", "sky"] : d.getDate() === 17 ? ["grass"] : [])} locale="en-US" /></Card></Box>
      <Box name="HabitGrid"><Card className="flex-row items-center gap-5 px-5 py-4"><HabitGrid days={HABIT} /><HabitGrid days={HABIT} cols={7} cell={13} gap={3} tone="marker" /></Card></Box>
      <Box name="CheckRow"><Card stock="index-card" className="gap-0 px-5 py-3">{row("a", "Water the ferns")}{row("b", "Send the invoice", "Before noon, to Sam")}{row("c", "Book the train")}</Card></Box>
      <Box name="StatSlip"><div className="grid grid-cols-2 gap-4"><StatSlip label="Pages written" value="1,284" note="12% more than August" trend="up"><Sparkline data={[3, 5, 4, 8, 7, 11]} label="Rising" className="h-8 w-20" /></StatSlip><StatSlip label="Best streak" value="23" unit="days" record note="Your record" /></div></Box>
      <Box name="Timeline"><Card className="px-5 py-5"><Timeline><TimelineItem state="done" title="Order received" time="9:12" /><TimelineItem state="done" title="Packed in kraft" time="11:40" /><TimelineItem state="now" title="Out for delivery" time="14:05">Ada is four stops away.</TimelineItem><TimelineItem title="At your door" time="about 15:00" /></Timeline></Card></Box>
      <Box name="EdgeFlag"><div className="flex flex-col gap-6 pe-10">{([["tomato", "Work"], ["sky", "Home"], ["grass", undefined]] as const).map(([t, w], i) => <Card key={t} className="relative gap-1 px-5 py-4"><EdgeFlag tone={t} top={14}>{w}</EdgeFlag><CardHeader className="px-0"><CardTitle>{["Quarter plan", "Fix the tap", "Seed list"][i]}</CardTitle></CardHeader><CardContent className="px-0 text-sm text-muted-foreground">One color per category.</CardContent></Card>)}</div></Box>
      <Box name="SyncNote"><Card className="gap-2 px-5 py-4"><SyncNote state="saving" /><SyncNote state="saved" /><SyncNote state="offline" /><SyncNote state="error" onRetry={() => {}} /></Card></Box>
      <Box name="SlideSheet"><div className="w-[834px]"><SlideSheet kicker="Autumn plan" title="Three things we will finish" footer="Marigold Paper Co." page={4} tape="both"><ol className="grid gap-[1cqw]"><li>1. The sticker sheet</li><li>2. A calmer checkout</li><li>3. Postcards that arrive</li></ol></SlideSheet></div></Box>
    </div>
  )
}
