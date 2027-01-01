// Words on printed lines, in every kind of ruled sheet and with everything that usually pushes them off. Checked by tools/lines-check.mjs
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { ClipboardPaper } from "@/components/ui/clipboard"
import { Highlight } from "@/components/ui/highlight"
import { Icon } from "@/components/ui/icon"
import { IndexCard } from "@/components/ui/index-card"
import { Notebook } from "@/components/ui/notebook"
import { Paper } from "@/components/ui/paper"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Underline } from "@/components/ui/underline"
import { InkProvider } from "@/lib/ink/react"
import { CheckRow } from "@/components/extras/check-row"
import { OnLines } from "@/components/extras/on-lines"

const Letter = () => (
  <>
    <h2 className="font-script text-4xl font-bold">A walk by the river</h2>
    <p className="text-sm text-muted-foreground">Saturday, 4 hours, with Joy and the dog</p>
    <p className="mt-3">We take the <Highlight >early bus</Highlight> and get off at the old mill, where the path starts behind the <Underline>second gate</Underline>.</p>
    <p className="mt-2 text-xl">Bring boots, it is wet.</p>
  </>
)
const List = () => (
  <ul className="mt-2">
    {[["Boots", "by the door"], ["Flask of tea, and the small cups that fit inside one another", "kitchen"], ["Map", "Joy has it"]].map(([a, b], i) => (
      <li key={a} className="flex min-h-11 items-center gap-3"><Checkbox aria-label={a} defaultChecked={i === 0} /><span className="flex-1 text-[17px]">{a}</span><span className="text-sm text-muted-foreground">{b}</span></li>
    ))}
  </ul>
)

export default function Lines() {
  return (
    <div className="ll-desk grid min-h-dvh content-start items-start gap-8 p-8 font-hand sm:grid-cols-2 lg:grid-cols-3">
      <Paper rules="ruled" className="ps-14 pe-5 pb-5"><OnLines><Letter /><List /></OnLines></Paper>
      <Paper rules="ruled-hand" className="ps-14 pe-5 pb-5"><OnLines><Letter /><div className="mt-3 flex items-center gap-3"><Button>Count me in</Button><Badge>3 going</Badge><span>so far</span></div><p>Back before dark.</p></OnLines></Paper>
      <IndexCard className="max-w-none"><OnLines><h2 className="font-script text-[28px] font-bold">Onion soup</h2><p>Slice six onions, thin. Forty minutes in butter, on low, until they are brown.</p><p className="text-sm">Serves four</p><div className="my-2 h-[70px] bg-sky/40" /><p>Grate the cheese last.</p></OnLines></IndexCard>
      <Notebook className="pt-0"><OnLines><h2 className="font-script text-5xl font-bold">May</h2><List /><p className="text-[15px]">Small words sit on the same lines as large ones, also when they run on to a second and a third line.</p></OnLines></Notebook>
      <ClipboardPaper><OnLines><h3 className="text-xl font-bold">Visitors</h3><dl className="grid grid-cols-[1fr_auto] gap-x-4"><dt>Ada Moss</dt><dd className="text-sm">09:40</dd><dt>Sam Okafor</dt><dd className="text-sm">10:15</dd></dl></OnLines></ClipboardPaper>
      <Paper rules="pad" stock="pad" className="px-5 pb-5"><OnLines><h3 className="font-script text-3xl font-bold">Order 12</h3><p>Two flat whites</p><p className="text-sm">oat milk in one</p><p className="text-2xl">To take away</p></OnLines></Paper>
      <InkProvider density="calm"><Paper rules="ruled" className="px-5 pb-5"><OnLines><Letter /></OnLines></Paper></InkProvider>
      <Paper className="p-5">
        {[["Monday", "closed"], ["Tuesday", "10:00 to 17:00"], ["Saturday, in summer", "09:30 to 13:00"]].map(([a, b]) => <div key={a} className="x-on-rule"><span>{a}</span><span className="text-sm">{b}</span></div>)}
        <Table className="x-on-rules mt-4"><TableHeader><TableRow><TableHead>Invoice</TableHead><TableHead>Sum</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Paper, 200 sheets</TableCell><TableCell>24.00</TableCell></TableRow><TableRow><TableCell>Ink</TableCell><TableCell>8.50</TableCell></TableRow></TableBody></Table>
      </Paper>
      <Paper rules="ruled" className="ps-14 pe-5 pb-5"><OnLines><h2 className="font-script text-3xl font-bold">Shopping</h2>
        {["Lemons", "Feta"].map((t) => <CheckRow key={t} checked={false} detail="two, the good ones" trailing={<Button variant="ghost" size="icon" className="size-11" aria-label="Delete"><Icon name="trash-2" /></Button>}>{t}</CheckRow>)}
        <ol>{["Cook the onion slowly, in two spoons of oil, until it is sweet.", "Eat at once."].map((t, i) => <li key={t} className="grid grid-cols-[2rem_1fr]"><b>{i + 1}</b><p>{t}</p></li>)}</ol>
      </OnLines></Paper>
      <div className="rotate-6"><Paper rules="ruled" className="ps-14 pe-5 pb-5"><OnLines><Letter /></OnLines></Paper></div>
    </div>
  )
}
