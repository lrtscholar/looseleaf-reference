import * as React from "react"
import { CheckRow } from "@/components/extras/check-row"
import { StatSlip } from "@/components/extras/stat-slip"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { confetti } from "@/components/ui/confetti"
import { Icon } from "@/components/ui/icon"
import { Skeleton } from "@/components/ui/skeleton"
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note"
import { Tally } from "@/components/ui/tally"
import { BAKE, isLow, WEEK, type Order, type StockItem } from "./data"
import { useLoad } from "./hooks"
import { Arrive, Failed, Heading, Nothing } from "./parts"

let kept: string[] = []

export default function Overview({ orders, stock, want }: { orders: Order[]; stock: StockItem[]; want: string | null }) {
  const [state, retry] = useLoad("overview", want)
  const [prepped, setPrepped] = React.useState(kept)
  React.useEffect(() => { kept = prepped }, [prepped])
  const open = orders.filter((o) => !["Collected", "Cancelled"].includes(o.status))
  const low = stock.filter((s) => isLow(s) && !s.ordered)
  const head = <Heading rest="Good" word="morning" sub="Thursday 17 September" action={state === "ready" ? <Button asChild><a href="#/orders"><Icon name="receipt" />See today’s orders</a></Button> : undefined} />

  if (state === "loading") return (
    <>{head}
      <p role="status" className="sr-only">Loading the overview</p>
      <div className="grid gap-5 sm:grid-cols-3" aria-hidden>{[0, 1, 2].map((i) => <Card key={i} stock="graph" className="gap-3 px-4 py-4"><Skeleton className="h-4 w-28" /><Skeleton className="h-9 w-24" /><Skeleton className="h-4 w-40" /></Card>)}</div>
      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.5fr_1fr]" aria-hidden>
        <Card stock="graph" className="gap-5 px-6"><Skeleton className="h-6 w-52" /><div className="flex h-56 items-end gap-4">{[60, 95, 72, 40, 44, 52, 30].map((h, i) => <Skeleton key={i} className="flex-1" style={{ height: `${h}%` }} />)}</div></Card>
        <Card stock="index-card" className="gap-5 px-6"><Skeleton className="h-6 w-40" />{[0, 1, 2, 3, 4].map((i) => <div key={i} className="flex gap-3"><Skeleton className="size-5" /><Skeleton className="h-5 flex-1" /></div>)}</Card>
      </div>
    </>
  )
  if (state === "error") return <>{head}<Failed what="The overview" onRetry={retry} /></>
  if (state === "empty") return <>{head}<Card className="px-6"><Nothing pose="sleep" title="No sales yet today" action={<Button asChild className="min-h-11"><a href="#/orders">See orders</a></Button>}>The first sale rung up on the till will be written here.</Nothing></Card></>

  return (
    <>{head}
      <Arrive id="overview-stats" className="grid gap-5 sm:grid-cols-3">
        <StatSlip label="Sales so far today" value="$286" note="$31 more than last Thursday by now" trend="up" />
        <StatSlip label="Best seller this week" value="Croissant" note="312 sold, 40 more than sourdough" record />
        <StatSlip label="Orders still to go out" value={open.length} note={`${open.filter((o) => o.status === "Ready").length} are boxed and ready`} />
      </Arrive>
      <Arrive id="overview-main" className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.5fr_1fr]">
        <div className="grid gap-7">
          <Card stock="graph" tape="corner">
            <CardHeader><CardTitle><h2>Saturday carried the week</h2></CardTitle><CardDescription>Sales in dollars, last seven days. Thursday is only half done.</CardDescription></CardHeader>
            <CardContent><ChartContainer config={{ sales: { label: "Sales, $", color: "var(--chart-2)" } }} className="aspect-auto h-60 w-full"><BarChart data={WEEK} xKey="day" label="Sales in dollars by day" annotations={[{ at: "max", text: "best day!", pen: "blue" }]} /><ChartTooltip content={<ChartTooltipContent />} /></ChartContainer></CardContent>
          </Card>
          {low.length ? (
            <StickyNote color="yellow" fastener="pin" className="w-64 justify-self-center">
              <StickyNoteTitle><h2>Running low</h2></StickyNoteTitle>
              <StickyNoteContent>{low.map((s) => s.name).join(", ")}. <a className="text-ink-you underline underline-offset-4" href="#/stock">Order before noon</a></StickyNoteContent>
            </StickyNote>
          ) : null}
        </div>
        <Card stock="index-card" className="gap-3 px-6">
          <div className="flex items-start justify-between gap-3">
            <div><h2 className="font-script text-[27px] leading-tight font-bold">Bake tomorrow</h2><p className="text-sm text-muted-foreground">Friday. Tick a line when it is prepped.</p></div>
            <Icon name="loaf" size={44} tone="doodle" />
          </div>
          <div className="divide-y divide-dashed divide-pencil-mark">
            {BAKE.map((b) => (
              <CheckRow key={b.product} checked={prepped.includes(b.product)} detail={`${b.ordered} ordered, ${b.shop} for the shop. ${b.hint}`}
                trailing={<span className="ll-num font-script text-2xl font-bold"><span className="sr-only">Bake </span>{b.ordered + b.shop}</span>}
                onCheckedChange={(c, row) => {
                  const next = c ? [...prepped, b.product] : prepped.filter((x) => x !== b.product)
                  setPrepped(next)
                  if (c && next.length === BAKE.length) confetti({ origin: row })
                }}>{b.product}</CheckRow>
            ))}
          </div>
          <p className="flex min-h-7 items-center gap-3 text-ink-soft" role="status">
            {prepped.length === BAKE.length ? "All prepped. Lights off." : prepped.length ? <>Prepped <Tally key={prepped.length} count={prepped.length} label={`${prepped.length}`} /> <span>of {BAKE.length}</span></> : `None of ${BAKE.length} prepped yet`}
          </p>
        </Card>
      </Arrive>
    </>
  )
}
