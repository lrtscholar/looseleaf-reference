import { useState, type ReactNode } from "react"
import { Card } from "@/components/ui/card"
import { DotPlot, DotRows, FlowRibbons, ForecastChart, GuessLine, JarChart, OpinionChart, PictoChart, QuadrantBoard, RulerChart, SlopeChart, SmallCharts, TapeTimeline, WaffleChart, WaterfallChart, type QuadrantNote, type TapeItem } from "@/components/extras/charts"
import { Picture, PictureStyle } from "@/components/pencil/picture"

// Only for this page: the lab has no public folder. In an app the pictures sit in public/pencil and need no `base`.
const files = import.meta.glob<string>("../../pencil/{drawn,pictures}/{apple,carrot,pear,coffee,*cup*}.webp", { eager: true, query: "?url", import: "default" })
const base = (f: string) => files[`../../pencil/${f}`] ?? ""
const PLAN: TapeItem[] = [
  { name: "Ask people to take part", start: "2027-01-04", end: "2027-01-15", kind: "washi-stripes", tone: "grape", done: true },
  { name: "Interviews", start: "2027-01-13", end: "2027-02-05", kind: "washi-dots", tone: "teal" },
  { name: "Halfway talk", start: "2027-01-29", tone: "tomato" },
  { name: "Read and sort the notes", start: "2027-01-25", end: "2027-02-19", kind: "washi-gingham", tone: "sky" },
  { name: "Write it up", start: "2027-02-15", end: "2027-03-12", kind: "washi-zigzag", tone: "tangerine" },
]
const NOTES: QuadrantNote[] = [{ name: "Fix the sign-in", x: 0.2, y: 0.85 }, { name: "New logo", x: 0.72, y: 0.2 }, { name: "Dark mode", x: 0.6, y: 0.62 }, { name: "Shorter form", x: 0.12, y: 0.6 }, { name: "Print labels", x: 0.3, y: 0.28 }]
const bell = (mid: number, wide: number, n: number, k: number) => Array.from({ length: n }, (_, i) => Math.round((mid + wide * 0.55 * Math.log((i + 0.5) / (n - i - 0.5)) + Math.sin(i * k) * wide * 0.15) * 2) / 2)

function Box({ name, title, wide, children }: { name: string; title: string; wide?: boolean; children: ReactNode }) {
  return (
    <section data-chart={name} className={wide ? "min-w-0 lg:col-span-2" : "min-w-0"}>
      <h2 className="mb-2 font-mono text-sm">{name}</h2>
      <Card className="gap-3 px-5 py-5"><h3 className="font-script text-xl font-bold">{title}</h3>{children}</Card>
    </section>
  )
}
export default function Charts() {
  const [plan, setPlan] = useState(PLAN), [notes, setNotes] = useState(NOTES)
  return (
    <PictureStyle fixed="pencil" base={base}><div className="ll-desk min-h-screen overflow-x-clip p-4 sm:p-8"><div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-8 lg:grid-cols-2">
      <Box name="DotRows" title="Letters kept us reading"><DotRows label="Pages read by kind" data={[{ name: "Letters", value: 84 }, { name: "Essays", value: 61 }, { name: "Maps", value: 47 }, { name: "Recipes", value: 30 }, { name: "Receipts", value: 12 }]} note={{ at: "max", text: "most read" }} /></Box>
      <Box name="DotRows, before and after" title="Three of four walk more now"><DotRows label="Steps a day" ends={["June", "December"]} tone="teal" data={[{ name: "Ada", from: 4200, value: 7800 }, { name: "Ben", from: 5100, value: 6400 }, { name: "Cleo", from: 8200, value: 7100 }, { name: "Dev", from: 3000, value: 8600 }]} /></Box>
      <Box name="PictoChart" title="Cups this week"><PictoChart label="Cups this week" unit="cups" data={[{ name: "Ada", value: 11, icon: "cup" }, { name: "Ben", value: 6, icon: "cup" }, { name: "Cleo", value: 8.5, icon: "cup" }]} /></Box>
      <Box name="PictoChart, colored pencil" title="What the garden gave"><PictoChart label="Harvest" unit="kilos" per={2} data={[{ name: "Apples", value: 13, icon: (s) => <Picture name="apple" size={s} /> }, { name: "Carrots", value: 7, icon: (s) => <Picture name="carrot" size={s} /> }]} /></Box>
      <Box name="WaterfallChart" title="Where September went"><WaterfallChart label="September" data={[{ name: "Pay", value: 2400 }, { name: "Rent", value: -980 }, { name: "Food", value: -410 }, { name: "Sold the bike", value: 150 }, { name: "Trains", value: -120 }, { name: "Left over", total: true }]} /></Box>
      <Box name="RulerChart" title="Two goals met"><RulerChart label="Hours practised" unit="hours" data={[{ name: "Piano", value: 14, goal: 12 }, { name: "French", value: 7.5, goal: 10 }, { name: "Running", value: 9, goal: 8 }]} /></Box>
      <Box name="OpinionChart" title="They like the work, not the meetings" wide><OpinionChart label="Team survey" levels={["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]} data={[{ question: "I know what is expected of me at work", counts: [2, 5, 8, 30, 21] }, { question: "Our meetings are worth the time they take, including the ones that could have been a note on the kitchen table", counts: [14, 22, 12, 13, 5] }, { question: "I would recommend this team to a friend", counts: [3, 6, 14, 26, 17] }]} /></Box>
      <Box name="SlopeChart" title="The library overtook the café"><SlopeChart label="Where we work" columns={["2024", "2026"]} highlight={["Library"]} format={(v) => `${v}%`} data={[{ name: "Café", values: [44, 27] }, { name: "Library", values: [18, 41] }, { name: "Home", values: [26, 24] }, { name: "Train", values: [12, 8] }]} /></Box>
      <Box name="SlopeChart, places" title="Ada climbed all season"><SlopeChart label="Chess ladder" rank columns={["May", "June", "July", "Aug"]} highlight={["Ada", "Dev"]} data={[{ name: "Ada", values: [3, 9, 15, 24] }, { name: "Ben", values: [7, 11, 14, 16] }, { name: "Cleo", values: [5, 8, 16, 20] }, { name: "Dev", values: [8, 10, 12, 13] }]} /></Box>
      <Box name="ForecastChart" title="We may pass 500 by May"><ForecastChart label="Members" goal={{ value: 500, label: "the big room" }} data={[{ label: "Oct", value: 210 }, { label: "Nov", value: 248 }, { label: "Dec", value: 262 }, { label: "Jan", value: 318 }, { label: "Feb", value: 356, low: 335, high: 380 }, { label: "Mar", value: 395, low: 350, high: 445 }, { label: "Apr", value: 436, low: 362, high: 520 }, { label: "May", value: 478, low: 370, high: 600 }]} /></Box>
      <Box name="GuessLine" title="How did the winter go?"><GuessLine label="Visitors a day" given={4} max={100} data={[{ label: "Sep", value: 42 }, { label: "Oct", value: 48 }, { label: "Nov", value: 45 }, { label: "Dec", value: 60 }, { label: "Jan", value: 31 }, { label: "Feb", value: 35 }, { label: "Mar", value: 58 }, { label: "Apr", value: 81 }]} /></Box>
      <Box name="TapeTimeline" title="The study, week by week" wide><TapeTimeline label="Study plan" today="2027-01-20" data={plan} onMove={(i, start, end) => setPlan((p) => p.map((d, k) => (k === i ? { ...d, start, end } : d)))} /></Box>
      <Box name="WaffleChart" title="Sleep and work fill 60% of the day"><WaffleChart label="A day" data={[{ name: "Sleep", value: 7.5 }, { name: "Work", value: 7 }, { name: "Family", value: 4.5 }, { name: "Chores", value: 3 }, { name: "Reading", value: 2 }]} /></Box>
      <Box name="WaffleChart, one square each" title="Fourteen lessons done"><WaffleChart label="Course" squares={24} unit="lesson" data={[{ name: "Done", value: 14, tone: "green" }, { name: "Started", value: 2, tone: "hi", pattern: "hatch" }, { name: "To come", value: 8, tone: "slip" }]} /></Box>
      <Box name="JarChart" title="One jar is full"><JarChart label="Savings" data={[{ name: "Bike", value: 420, goal: 420 }, { name: "Italy", value: 760, goal: 1200 }, { name: "Piano", value: 90, goal: 900 }]} format={(v) => `$${v}`} /></Box>
      <Box name="FlowRibbons" title="Most letters end in the post"><FlowRibbons label="From idea to post" data={[{ from: "Morning", to: "Letters", value: 30 }, { from: "Morning", to: "Notes", value: 12 }, { from: "Evening", to: "Letters", value: 14 }, { from: "Evening", to: "Notes", value: 22 }, { from: "Letters", to: "Posted", value: 38 }, { from: "Letters", to: "Kept", value: 6 }, { from: "Notes", to: "Kept", value: 34 }]} /></Box>
      <Box name="DotPlot" title="Small teams answer faster"><DotPlot label="Days to answer" unit="days" zero data={[{ name: "Teams under 10", values: bell(4, 2, 34, 7).map((v) => Math.max(0.5, v)) }, { name: "Teams over 50", values: bell(9, 3.4, 41, 5).map((v) => Math.max(0.5, v)), tone: "tangerine", you: 6 }]} /></Box>
      <Box name="QuadrantBoard" title="What to do first"><QuadrantBoard label="Ideas" axes={[["little work", "a lot of work"], ["small gain", "big gain"]]} corners={["Do now", "Plan", "Fill a gap", "Leave"]} data={notes} onMove={(i, x, y) => setNotes((n) => n.map((d, k) => (k === i ? { ...d, x, y } : d)))} /></Box>
      <Box name="SmallCharts" title="Six habits on one scale" wide><SmallCharts label="Minutes a day" labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]} data={[["Reading", 20, 35, 30, 42, 15, 60, 75], ["Walking", 30, 28, 45, 20, 50, 80, 62], ["Piano", 0, 20, 20, 0, 25, 40, 30], ["Cooking", 35, 30, 40, 35, 20, 70, 65], ["Drawing", 10, 0, 15, 5, 0, 45, 50], ["Phone", 90, 84, 70, 95, 88, 60, 48]].map(([name, ...values], i) => ({ name: name as string, values: values as number[], tone: i === 5 ? "tomato" : undefined }))} /></Box>
      <Box name="States, waiting" title="Pages read"><DotRows label="Pages read" loading data={[]} /></Box>
      <Box name="States, empty" title="Pages read"><DotRows label="Pages read" emptyText="Nothing read yet. Your first page shows up here." data={[]} /></Box>
    </div></div></PictureStyle>
  )
}
