import { useState } from "react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Icon, type IconName } from "@/components/ui/icon"
import { Reveal } from "@/components/ui/reveal"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Underline } from "@/components/ui/underline"
import { AppBar } from "@/components/extras/app-bar"
import { DotPlot, DotRows, FlowRibbons, GuessLine, OpinionChart, PictoChart, QuadrantBoard, TapeTimeline, type QuadrantNote, type TapeItem } from "@/components/extras/charts"
import { OnLines } from "@/components/extras/on-lines"
import { StatSlip } from "@/components/extras/stat-slip"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { Picture, PictureStyle } from "@/components/pencil/picture"

// In an app the files sit in public/pencil and no `base` is needed.
const files = import.meta.glob<string>("../../pencil/{drawn,pictures}/steaming-mug*.webp", { eager: true, query: "?url", import: "default" })
const base = (f: string) => files[`../../pencil/${f}`] ?? ""

type Tab = "overview" | "answers" | "plan" | "guess"
type Team = "all" | "studio" | "shop"
const TABS: { id: Tab; icon: IconName; name: string; title: string }[] = [
  { id: "overview", icon: "house", name: "Overview", title: "How we work" },
  { id: "answers", icon: "message-circle", name: "Answers", title: "Answers" },
  { id: "plan", icon: "calendar", name: "Plan", title: "The plan" },
  { id: "guess", icon: "pencil", name: "Guess", title: "Guess first" },
]
const LEVELS = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]
// counts, studio first and shop second, so that "Everyone" is their sum
const QUESTIONS: { question: string; studio: number[]; shop: number[] }[] = [
  { question: "I know what is expected of me this week", studio: [0, 2, 3, 15, 14], shop: [2, 3, 5, 15, 7] },
  { question: "Our meetings are worth the time they take", studio: [3, 8, 6, 11, 6], shop: [11, 12, 5, 3, 1] },
  { question: "I can work an hour without being interrupted", studio: [2, 6, 7, 13, 6], shop: [9, 12, 6, 4, 1] },
  { question: "I would recommend this team to a friend", studio: [1, 2, 4, 14, 13], shop: [2, 4, 9, 12, 5] },
]
// a title says what the chart shows, so it changes with the filter
const FOUND: Record<Team, [string, string]> = { all: ["Clear goals, poor meetings", "The shop sits in more meetings"], studio: ["The studio is mostly content", "Half the studio meets under 4 hours"], shop: ["The shop wants fewer meetings", "Half the shop meets over 6 hours"] }
const HOURS = {
  studio: [1, 1.5, 2, 2, 2.5, 2.5, 3, 3, 3, 3.5, 3.5, 3.5, 4, 4, 4, 4, 4.5, 4.5, 5, 5, 5.5, 6, 6, 7],
  shop: [2, 3, 3.5, 4, 4.5, 5, 5, 5.5, 6, 6, 6, 6.5, 6.5, 7, 7, 7, 7.5, 8, 8, 8.5, 9, 9.5, 10, 11.5],
}
const PLAN: TapeItem[] = [
  { name: "Ask everyone", start: "2027-01-04", end: "2027-01-15", kind: "washi-stripes", tone: "grape", done: true },
  { name: "Talk to eight people", start: "2027-01-13", end: "2027-02-05", kind: "washi-dots", tone: "teal" },
  { name: "Show the first results", start: "2027-01-29", tone: "tomato" },
  { name: "Try two changes", start: "2027-02-01", end: "2027-02-26", kind: "washi-gingham", tone: "sky" },
  { name: "Ask again", start: "2027-03-01", end: "2027-03-12", kind: "washi-zigzag", tone: "tangerine" },
]
const IDEAS: QuadrantNote[] = [{ name: "No-meeting Friday", x: 0.16, y: 0.84 }, { name: "Notes, not calls", x: 0.3, y: 0.62 }, { name: "Quiet room", x: 0.76, y: 0.74 }, { name: "New chairs", x: 0.66, y: 0.24 }, { name: "Shared calendar", x: 0.14, y: 0.3 }]

/** A small team survey, to show charts at work in an app: one filter that redraws two of them, tapes and notes to drag with an undo, a guess to draw.
 * One chart a card, its finding as the title. Motion: the title is underlined, cards drop in, each chart is drawn once when it comes into view.
 * From `md` up the tab bar and app bar give way to a sidebar and a heading on the desk. */
export default function Survey() {
  const [tab, setTab] = useState<Tab>("overview")
  const [team, setTeam] = useState<Team>("all")
  const [plan, setPlan] = useState(PLAN)
  const [ideas, setIdeas] = useState(IDEAS)
  const [seen, setSeen] = useState(false)
  const { title } = TABS.find((t) => t.id === tab)!
  const answers = QUESTIONS.map((q) => ({ question: q.question, counts: team === "all" ? q.studio.map((v, i) => v + q.shop[i]) : q[team] }))
  const best = [...ideas].filter((d) => d.x < 0.5 && d.y > 0.5).sort((a, b) => b.y - b.x - (a.y - a.x))[0]

  function move(i: number, start: string, end?: string) {
    const before = plan
    setPlan(plan.map((d, k) => (k === i ? { ...d, start, end: d.end && end } : d)))
    toast(`${plan[i].name} moved`, { action: { label: "Undo", onClick: () => setPlan(before) } })
  }

  return (
    <PictureStyle initial="pencil" base={base}>
    <SidebarProvider className="ll-desk min-h-dvh overflow-x-clip">
      <Sidebar>
        <SidebarHeader className="px-4 pt-6"><p className="font-script text-2xl font-bold">Team survey</p></SidebarHeader>
        <SidebarContent><SidebarGroup><SidebarGroupContent><SidebarMenu>
          {TABS.map((t) => <SidebarMenuItem key={t.id}><SidebarMenuButton isActive={tab === t.id} onClick={() => setTab(t.id)}><Icon name={t.icon} />{t.name}</SidebarMenuButton></SidebarMenuItem>)}
        </SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent>
      </Sidebar>
      <div className="min-w-0 flex-1 pb-28 md:pb-12">
        <header className="mx-auto hidden max-w-5xl px-8 pt-8 md:block"><h1 className="font-script text-5xl font-bold"><Underline key={title} animate>{title}</Underline></h1><p className="mt-2 text-ink-soft">66 people, January 2027</p></header>
        <AppBar className="md:hidden" title={<Underline key={title} animate>{title}</Underline>} subtitle="66 people, January 2027" />
        <main>
          <Reveal key={tab} effect="drop" stagger={0.07} className="mx-auto grid max-w-lg grid-cols-1 items-start gap-6 px-4 pt-5 md:max-w-5xl md:px-8 lg:grid-cols-2">
            {tab === "overview" ? [
              <div key="n" className="grid grid-cols-2 gap-4 lg:col-span-2 lg:grid-cols-4">
                <StatSlip label="Took part" value="66" unit="of 72" record note="Our best yet" />
                <StatSlip label="Would recommend us" value="67" unit="%" trend="up" note="4 more than last year" />
                <StatSlip label="Hours in meetings" value="5" unit="a week" trend="down" good note="2 fewer than last year" />
                <StatSlip label="Written comments" value="41" note="9 still to read" />
              </div>,
              <Card key="flow" className="gap-3 px-5 py-5"><h2 className="font-script text-2xl font-bold">Half the day goes to messages</h2>
                <FlowRibbons label="Where a day of 8 hours goes" format={(v) => `${v} h`} data={[{ from: "Morning", to: "Messages", value: 2 }, { from: "Morning", to: "Own work", value: 1.5 }, { from: "Morning", to: "Meetings", value: 0.5 }, { from: "Afternoon", to: "Messages", value: 2 }, { from: "Afternoon", to: "Own work", value: 1.5 }, { from: "Afternoon", to: "Meetings", value: 0.5 }]} /></Card>,
              <Card key="cups" className="gap-3 px-5 py-5"><h2 className="font-script text-2xl font-bold">The studio runs on coffee</h2>
                <PictoChart label="Cups a day" unit="cups" data={[["Studio", 9], ["Shop", 5], ["Office", 6.5]].map(([name, value]) => ({ name: name as string, value: value as number, icon: (s: number) => <Picture name="steaming-mug" size={s} /> }))} /></Card>,
              <Card key="year" className="gap-3 px-5 py-5 lg:col-span-2"><h2 className="font-script text-2xl font-bold">Three of four got better since last year</h2>
                <DotRows label="Share who agree, last year and now" ends={["2026", "2027"]} format={(v) => `${v}%`} data={[{ name: "Clear goals", from: 61, value: 77 }, { name: "Good meetings", from: 24, value: 32 }, { name: "Quiet time", from: 45, value: 36 }, { name: "Recommend us", from: 63, value: 67 }]} /></Card>,
            ] : tab === "answers" ? [
              <div key="who" className="lg:col-span-2"><ToggleGroup type="single" value={team} onValueChange={(v) => v && setTeam(v as Team)} aria-label="Whose answers" className="[&_button]:min-h-11 [&_button]:px-4"><ToggleGroupItem value="all">Everyone</ToggleGroupItem><ToggleGroupItem value="studio">Studio</ToggleGroupItem><ToggleGroupItem value="shop">Shop</ToggleGroupItem></ToggleGroup></div>,
              <Card key="opinion" className="gap-3 px-5 py-5"><div className="flex items-baseline justify-between gap-3"><h2 className="font-script text-2xl font-bold">{FOUND[team][0]}</h2><Badge variant="secondary">{team === "all" ? 66 : team === "studio" ? 34 : 32} people</Badge></div>
                <OpinionChart label="Four questions" levels={LEVELS} data={answers} /></Card>,
              <Card key="hours" className="gap-3 px-5 py-5"><h2 className="font-script text-2xl font-bold">{FOUND[team][1]}</h2>
                <DotPlot label="Hours in meetings last week" unit="hours" zero data={[...(team !== "shop" ? [{ name: "Studio", values: HOURS.studio, tone: "teal" as const, you: 4 }] : []), ...(team !== "studio" ? [{ name: "Shop", values: HOURS.shop, tone: "tangerine" as const }] : [])]} />
                <p className="text-sm text-muted-foreground">Each dot is one person. The thick pencil line is the middle half. 48 people filled this in.</p></Card>,
            ] : tab === "plan" ? [
              <Card key="tape" className="gap-3 px-5 py-5 lg:col-span-2"><h2 className="font-script text-2xl font-bold">We ask again in March</h2>
                <TapeTimeline label="Plan, January to March" today="2027-01-20" data={plan} onMove={move} />
                <p className="text-sm text-muted-foreground">Pull a tape to move it.</p></Card>,
              <Card key="ideas" className="gap-3 px-5 py-5"><h2 className="font-script text-2xl font-bold">What to try first</h2>
                <QuadrantBoard label="Ideas" axes={[["little work", "a lot of work"], ["small gain", "big gain"]]} corners={["Do now", "Plan", "Fill a gap", "Leave"]} data={ideas} onMove={(i, x, y) => setIdeas((n) => n.map((d, k) => (k === i ? { ...d, x, y } : d)))} /></Card>,
              <Card key="next" stock="index-card" rules="index" className="px-5 pt-0 pb-5"><OnLines>
                <h2 className="font-script text-[26px] font-bold">Next</h2>
                <p aria-live="polite">{best ? <>Start with <b>{best.name}</b>. It is little work for a big gain.</> : "Nothing in “Do now” yet. Pull a note there."}</p>
                <p className="text-ink-soft">The list follows the board: {ideas.filter((d) => d.x < 0.5 && d.y > 0.5).length} to do now, {ideas.filter((d) => d.x >= 0.5 && d.y > 0.5).length} to plan.</p>
              </OnLines><Button className="mt-4 min-h-11 w-fit" disabled={!best} onClick={() => best && toast.success(`${best.name} starts Monday`)}>Start it on Monday</Button></Card>,
            ] : [
              <Card key="guess" className="gap-3 px-5 py-5 lg:col-span-2"><h2 className="font-script text-2xl font-bold">How did meeting hours go after summer?</h2>
                <p>You see the first four months. Draw the rest with your pen, then look at what happened.</p>
                <GuessLine label="Hours in meetings, a person a week" given={4} max={12} onReveal={() => setSeen(true)} data={[["May", 7.1], ["Jun", 7.4], ["Jul", 6.2], ["Aug", 4.1], ["Sep", 8.3], ["Oct", 9.2], ["Nov", 7.8], ["Dec", 5]].map(([label, value]) => ({ label: label as string, value: value as number }))} /></Card>,
              ...(!seen ? [] : [<Card key="why" stock="index-card" rules="index" className="px-5 pt-0 pb-5 lg:col-span-2"><OnLines><h2 className="font-script text-[26px] font-bold">Why it fell</h2><p>In October we dropped the Monday round. By December every team had two free mornings.</p></OnLines></Card>]),
            ]}
          </Reveal>
        </main>
        <TabBar className="md:hidden">{TABS.map((t) => <TabBarItem key={t.id} asChild active={tab === t.id} icon={<Icon name={t.icon} />}><button type="button" onClick={() => setTab(t.id)}>{t.name}</button></TabBarItem>)}</TabBar>
        <Toaster position="top-center" />
      </div>
    </SidebarProvider>
    </PictureStyle>
  )
}
