# Charts: which one, and how to make another

Hand-drawn is the pen, not the data. Every bar and dot here ends within 1.5 px of its true place, checked by [chart-check.ts](../tools/chart-check.ts). Open this page when a screen has figures; you need the table, then only the section of the chart you picked.

![A survey app on a phone and on a desktop, made of these charts](../screens/demos/charts.jpg)

The app in the picture is [demos/charts](../demos/charts/index.tsx). All types on one page: [examples/charts.tsx](../extras/examples/charts.tsx).

## Pick by the question

"Original" is [chart](../components/chart.md), from `@/components/ui/chart`. The others come from `@/components/extras/charts`.

| The reader asks | Use | Not when |
|---|---|---|
| How much is it? One figure | `StatSlip`, or a sentence | never draw a chart for one number |
| Which is biggest? | `DotRows`, original `BarChart` | the order is already known, as with weekdays: keep their order |
| How many, for a small count of things? | `PictoChart`, `Tally` | more than about 12 pictures a row |
| What changed for each, before and after? | `DotRows` with `from`; `SlopeChart` when the crossings are the story | over 8 lines in a slope |
| Who was first, and when did that change? | `SlopeChart rank` | the distance between places matters |
| How does it go over time? | original `LineChart`, `AreaChart`, `Sparkline` | |
| Which month or week was biggest? | original `BarChart`, in time order, the best one circled | over 24 bars: a line |
| The same, for 4 to 12 things? | `SmallCharts` | the things are parts of one whole |
| On which days or hours? | original `Heatmap` (`variant="calendar"` or `"grid"`) | the exact figure matters |
| What may happen next? | `ForecastChart` | you have no range for the guess. Then do not draw one |
| Did we reach it? | `RulerChart` (many, with goals), `ProgressLoop` (one), `JarChart` (saving up) | |
| What is it made of? | `WaffleChart`; original `DonutChart` for 2 to 5 parts | over 5 parts: `DotRows` |
| How did we get from this sum to that one? | `WaterfallChart`, or a `Receipt` with no chart | |
| Where does it go? | `FlowRibbons` | over about 12 ribbons, or under 320 px with three columns |
| What do people think? | `OpinionChart` | yes or no questions: `DotRows` |
| How different are people? Where am I? | `DotPlot` | over about 60 dots a row, or fewer than 5 people, who could be recognized |
| Do two things go together? | original `ScatterChart` | |
| What happens when? | `TapeTimeline` | times of day: a calendar |
| What first? | `QuadrantBoard` | the two scales are measured: `ScatterChart` |
| Will they remember it? | `GuessLine` | people came for the figure and are in a hurry |

## Rules for all of them

1. **The title is the finding**, the `label` is the subject. "The shop sits in more meetings", label "Hours in meetings last week". When a filter changes the finding, change the title.
2. **One chart a card, one marked thing a chart**: one circle, one note or one colored line.
3. **Words stand on the ruled line.** Names, questions and figures sit 2.5 px above it, as on [ruled paper](paper.md#words-on-the-lines). The charts do it themselves. So put them on plain or `graph` paper, never on `ruled`: two sets of lines fight.
4. **Color order** `ink-you, tangerine, teal, grape, tomato` (`CHART_TONES`). Neighbors in that order stay apart for color-blind readers. Give a person or thing one color and keep it on every screen. Tangerine and teal are pale on paper, which is why every shape has an ink outline and its figure is printed.
5. **Blue is the reader** (`you` in `DotPlot`, the drawn line in `GuessLine`) as soon as the reader is in the chart. Then give the others another `tone`. Red is for bad news: do not let it fall to a harmless fifth series.
6. **Terracotta stays with the button.**
7. Percents are rounded so that the parts make 100. Totals are rounded from the counts, so 39% and 27% can add up to 67%.
8. In tables and ledgers set `data-density="calm"` around the chart; the pen gets steadier.

Every chart takes `label` (required), `description`, `format`, `onSelect(index)`, `loading`, `emptyText`, `animate` and `className`. They fill the width they get and choose their own height: no fixed box.

## What they do under the hand

| | |
|---|---|
| Waiting, empty | `loading` draws pencil hatching on empty lines; no data shows `emptyText` in a dashed box |
| Arriving | drawn from left to right once, notes pop on after. With reduced motion it is simply there |
| Pointing, touching | a highlighter swipe or an outline, and a slip of paper with the figures |
| Keys | Tab to the chart, arrows from thing to thing, Home, End, Enter to choose, Escape to leave. Each is read out |
| Moving | `TapeTimeline` and `QuadrantBoard` with `onMove`: drag, or Shift and the arrows. Save it, and give an undo in a toast |
| Drawing | `GuessLine`: pull the pen across, or left and right to a point and up and down to draw |
| Screen readers | a hidden table with every figure; with forced colors that table is shown instead |

![A chart being drawn, frame by frame](../screens/charts/film.jpg)

## The fifteen

### DotRows
![](../screens/charts/dotrows.jpg)
![](../screens/charts/dotrows-before-and-after.jpg)

```tsx
<DotRows label="Pages read by kind" data={[{ name: "Letters", value: 84 }, { name: "Essays", value: 61 }]} note={{ at: "max", text: "most read" }} />
<DotRows label="Steps a day" ends={["June", "December"]} data={[{ name: "Ada", from: 4200, value: 7800 }]} />
```
Lighter than bars and easier with long names, which move to a line of their own on a phone. With `from` the scale need not start at zero, because the distance is the message. `sort="down"` for a ranking.

### PictoChart
![](../screens/charts/pictochart.jpg)
![](../screens/charts/pictochart-colored-pencil.jpg)

```tsx
<PictoChart label="Cups this week" unit="cups" data={[{ name: "Ada", value: 11, icon: "cup" }]} />
<PictoChart label="Harvest" unit="kilos" per={2} data={[{ name: "Apples", value: 13, icon: (s) => <Picture name="apple" size={s} /> }]} />
```
The best home for the [colored-pencil pictures](../pencil/GUIDE.md) in data. One picture is a count, never a size: do not draw a bigger apple for more apples. Keep the names in words, because a picture instead of a name slows people down.

### WaterfallChart
![](../screens/charts/waterfallchart.jpg)

```tsx
<WaterfallChart label="September" data={[{ name: "Pay", value: 2400 }, { name: "Rent", value: -980 }, { name: "Left over", total: true }]} />
```
Keep the order in which it happened, and put the small ones together as "Other".

### RulerChart
![](../screens/charts/rulerchart.jpg)

```tsx
<RulerChart label="Hours practised" unit="hours" data={[{ name: "Piano", value: 14, goal: 12 }]} />   {/* goalIs="under" for a budget */}
```
All rows must share a unit. The flag is the goal and a tick says it is met.

### OpinionChart
![](../screens/charts/opinionchart.jpg)

```tsx
<OpinionChart label="Team survey" levels={["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]} data={[{ question: "I know what is expected of me", counts: [2, 5, 8, 30, 21] }]} />
```
Give counts, not percents, and print how many people answered beside the title. The question is written out in full on ruled lines: people judge an answer by its words.

### SlopeChart
![](../screens/charts/slopechart.jpg)
![](../screens/charts/slopechart-places.jpg)

```tsx
<SlopeChart label="Where we work" columns={["2024", "2026"]} highlight={["Library"]} data={[{ name: "Café", values: [44, 27] }, { name: "Library", values: [18, 41] }]} />
<SlopeChart rank label="Chess ladder" columns={["May", "June", "July"]} highlight={["Ada"]} data={...} />
```
Highlight one or two; the rest is pencil.

### ForecastChart
![](../screens/charts/forecastchart.jpg)

```tsx
<ForecastChart label="Members" goal={{ value: 500, label: "the big room" }} data={[{ label: "Jan", value: 318 }, { label: "Feb", value: 356, low: 335, high: 380 }]} />
```
Ink has happened, pencil can still be rubbed out. Say under the chart what the range means ("8 of 10 times it ends inside").

### GuessLine
![](../screens/charts/guessline.jpg)

```tsx
<GuessLine label="Visitors a day" given={4} max={100} data={[...]} onReveal={(guess) => {}} verdict={(off) => `Off by ${Math.round(off)} a day.`} />
```
For lessons, reports and onboarding. Never use it to make someone feel stupid: the verdict is a fact, not a grade. Its "Show me" is terracotta, so it is the screen's one main action.

### SmallCharts
![](../screens/charts/smallcharts.jpg)

```tsx
<SmallCharts label="Minutes a day" labels={["Mon", "Tue", "Wed"]} data={[{ name: "Reading", values: [20, 35, 30] }]} />
```
All share one scale, and pointing at Tuesday in one shows Tuesday in all.

### TapeTimeline
![](../screens/charts/tapetimeline.jpg)

```tsx
<TapeTimeline label="Study plan" today="2027-01-20" data={[{ name: "Interviews", start: "2027-01-13", end: "2027-02-05", kind: "washi-dots", tone: "teal" }, { name: "Halfway talk", start: "2027-01-29" }]} onMove={(i, start, end) => {}} />
```
One washi pattern for each kind of work, so the color is not the only key: `washi-dots` and the other `washi-` kinds take `tone`; `masking` keeps its own cream and hardly shows on paper, so leave it out. Dates are written for `locale` ("en" gives Mar 9, `en-GB` 9 Mar). Past days are hatched and today is the blue line, as in the calendar.

### WaffleChart
![](../screens/charts/wafflechart.jpg)
![](../screens/charts/wafflechart-one-square-each.jpg)

```tsx
<WaffleChart label="A day" data={[{ name: "Sleep", value: 7.5 }, { name: "Work", value: 7 }]} />          {/* 100 squares, one is 1% */}
<WaffleChart label="Course" squares={24} unit="lesson" data={[{ name: "Done", value: 14, tone: "green" }, { name: "To come", value: 10, tone: "slip" }]} />
```
The second way is the stronger one: a square is a real lesson.

### JarChart
![](../screens/charts/jarchart.jpg)

```tsx
<JarChart label="Savings" data={[{ name: "Bike", value: 420, goal: 420 }]} format={(v) => `$${v}`} />
```
Up to four. The sides are straight so that the height is the share; do not draw round bottles or piggy banks, where half full is not half.

### FlowRibbons
![](../screens/charts/flowribbons.jpg)

```tsx
<FlowRibbons label="From idea to post" data={[{ from: "Morning", to: "Letters", value: 30 }, { from: "Letters", to: "Posted", value: 38 }]} />
```
What goes into a place and out of it should be the same amount. The data may not go round in a circle.

### DotPlot
![](../screens/charts/dotplot.jpg)

```tsx
<DotPlot label="Days to answer" unit="days" data={[{ name: "Small teams", values: [2, 3, 3, 4], you: 6 }]} />
```
Every dot is a person. The stroke is the middle one, the pencil bar the middle half: say so once under the chart.

### QuadrantBoard
![](../screens/charts/quadrantboard.jpg)

```tsx
<QuadrantBoard label="Ideas" axes={[["little work", "a lot of work"], ["small gain", "big gain"]]} corners={["Do now", "Plan", "Fill a gap", "Leave"]} data={notes} onMove={(i, x, y) => {}} />
```
Up to about ten notes. The place of a note is the head of its pin. Let something follow from it, as the "Next" card in the demo does.

## Make your own type

A chart is one function that says which marks lie where. `Plot` does the rest: width, ink, tooltip, keys, hidden table, loading, empty. This one did not exist ([run it](../extras/examples/own-chart.tsx)):

![Cold to warm, a strip of tape a day](../screens/charts/own-chart.jpg)

```tsx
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
```

| Marks (`t`) | For |
|---|---|
| `bar`, `area`, `line`, `dot`, `tape` | data. Flat color, steady edges |
| `hatch` | taken away, past, unsure, missing |
| `rule`, `dashbox` | ruled lines, axes, empty places |
| `swipe`, `loop`, `arrow`, `tick`, `brace` | the reader's marks: pointed at, circled, noted, met |

`z` puts later marks on top. `part: "note"` comes on last. `SIT` is the 2.5 px between letters and line. Helpers: `rowFrame`, `bottomAxis`, `sideAxis`, `linear`, `span`, `wrap`, `clip`, `apart` (keeps labels off each other), `key`.

Before you draw, ask what in Looseleaf already *means* this: a ruler measures, tape lasts, a jar fills, pencil can be rubbed out. Then:

1. Encode by **place or length** from a common line. Not by area, angle or number of scribbles.
2. Print the figure beside the mark.
3. Keep data steady and let only notes be loose. Real texture goes inside a shape, never on its edge.
4. Name things beside them. A color key is the second choice.
5. Add it to `tools/chart-check.ts`, and run `npx tsx --tsconfig tsconfig.json tools/chart-check.ts`.

## Why these, and what was left out

Chosen by going through the nine questions in the Financial Times' [Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md) and filling those the original had no answer for: ranking, deviation, distribution, flow, part of a whole that can be counted.

| What was found | What we did with it |
|---|---|
| [Wood and others, 2012](https://tobias.isenberg.cc/p/Wood2012SRI): sketchy drawing makes people worse at comparing areas, and clearly sketchy graphics seem more engaging and invite notes | No areas to compare. Edges true, roughness in the fill and in the notes |
| [Haroz, Kosara and Franconeri, 2015](https://eagereyes.org/blog/2015/isotype-visualization): rows of small pictures are remembered better and read no slower than bars, for small counts. Pictures as decoration, or in place of labels, hurt | `PictoChart`, with words for names and nothing behind it |
| [Kay and others, 2016](https://idl.uw.edu/papers/when-ish-is-my-bus): countable dots gave steadier estimates than a smooth curve (about 1.15 times less spread) | `DotPlot` and `WaffleChart` have things you can count |

Left out on purpose: treemaps and packed bubbles (areas), two scales in one chart (the crossing is an accident), 3-D, and more round charts.
