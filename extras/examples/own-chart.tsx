import { Card } from "@/components/ui/card"
import { bottomAxis, linear, Plot, rowFrame, say, SIT, span, type ChartProps, type Measure, type Scene } from "@/components/extras/charts"

/** A chart type that did not exist: cold to warm, one strip of washi tape a day. */
function WarmStrips({ data, format = (v) => `${say(v)}°`, ...rest }: ChartProps & { data: { day: string; low: number; high: number }[] }) {
  const scene = (w: number, m: Measure): Scene => {
    const f = rowFrame(w, data.map((d) => d.day), m, { end: 44 }) // names on ruled lines; f.line(i) is the line of row i
    const s = span(data.flatMap((d) => [d.low, d.high]), false), x = linear(s.min, s.max, f.x0 + 30, f.x1)
    const axis = bottomAxis(s.ticks, x, 8, f.bottom, format, m)
    return {
      h: f.bottom + 28,
      marks: [...f.rules, ...axis.marks, ...data.map((d, i) => ({ t: "tape" as const, x: x(d.low), y: f.line(i) - 18, w: x(d.high) - x(d.low), h: 13, tone: "tangerine" as const }))],
      words: [...axis.words, ...data.flatMap((d, i) => [f.name(i), { text: format(d.low), x: x(d.low) - 6, y: f.line(i) - SIT, anchor: "end" as const, tone: "muted" as const }, { text: format(d.high), x: x(d.high) + 6, y: f.line(i) - SIT, bold: true }])],
      hits: data.map((d, i) => ({ ...f.row(i), cx: x(d.high), cy: f.line(i) - 20, title: d.day, rows: [{ value: `${format(d.low)} to ${format(d.high)}` }], behind: [{ t: "swipe" as const, x: 0, y: f.line(i) - 20, w, h: 18 }] })),
    }
  }
  return <Plot kind="temperature chart" scene={scene} empty={!data.length} table={{ head: ["Day", "Low", "High"], rows: data.map((d) => [d.day, d.low, d.high]) }} tooltip={false} {...rest} />
}

export default function OwnChart() {
  return (
    <div className="ll-desk min-h-screen p-4 sm:p-8"><Card className="mx-auto max-w-lg gap-3 px-5 py-5"><h1 className="font-script text-2xl font-bold">Wednesday is for the garden</h1>
      <WarmStrips label="Temperatures this week" data={[{ day: "Monday", low: 7, high: 13 }, { day: "Tuesday", low: 8, high: 16 }, { day: "Wednesday", low: 11, high: 21 }, { day: "Thursday", low: 9, high: 15 }, { day: "Friday", low: 4, high: 11 }]} />
    </Card></div>
  )
}
