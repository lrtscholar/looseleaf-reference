import * as React from "react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Circled } from "@/components/ui/circled"
import { Icon } from "@/components/ui/icon"
import { Progress } from "@/components/ui/progress"
import { Receipt, ReceiptHeader, ReceiptLine, ReceiptLines, ReceiptTotal } from "@/components/ui/receipt"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Stamp } from "@/components/ui/stamp"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { isLow, money, type StockItem } from "./data"
import { useLoad, wait } from "./hooks"
import { Arrive, Failed, Heading, Nothing } from "./parts"

const amount = (n: number, s: StockItem) => `${n}${s.unit ? ` ${s.unit}` : ""}`

export default function Stock({ stock, setStock, want }: { stock: StockItem[]; setStock: React.Dispatch<React.SetStateAction<StockItem[]>>; want: string | null }) {
  const [state, retry] = useLoad("stock", want)
  const [saving, setSaving] = React.useState(false)
  const [justNow, setJustNow] = React.useState(false)
  const low = stock.filter(isLow)
  const todo = low.filter((s) => !s.ordered)
  const rows = [...stock].sort((a, b) => Number(isLow(b)) - Number(isLow(a)) || a.have / a.full - b.have / b.full)

  async function send() {
    if (saving) return
    setSaving(true); await wait(800); setSaving(false); setJustNow(true)
    setStock((x) => x.map((s) => (isLow(s) ? { ...s, ordered: true } : s)))
    toast.success("Order sent to the suppliers", { description: "Hill Mill and Fen Dairy deliver tomorrow before 06:00." })
  }

  const head = <Heading rest="The" word="store" sub={state !== "ready" ? "Thursday 17 September" : todo.length ? `${todo.length} of ${stock.length} things are running low` : low.length ? "Everything low is on order" : "Everything is topped up"} />
  if (state === "error") return <>{head}<Failed what="The stock list" onRetry={retry} /></>
  if (state === "empty") return <>{head}<Card className="px-4 sm:px-6"><Nothing pose="shrug" title="The shelves are blank" action={<Button className="min-h-11" onClick={retry}>Fetch last week’s list</Button>}>Nothing has been counted yet. Start from last week’s list and correct it.</Nothing></Card></>
  if (state === "loading") return <>{head}<p role="status" className="sr-only">Loading the stock list</p><Card tilt={false} aria-hidden className="gap-5 px-6">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <div key={i} className="flex items-center gap-6"><Skeleton className="h-5 w-36" /><Skeleton className="h-4 flex-1" /><Skeleton className="h-5 w-16" /></div>)}</Card></>

  return (
    <>{head}
      <Arrive id="stock" className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.9fr_1fr]">
        <Card tilt={false} className="px-4 max-lg:order-2 sm:px-6">
          <Table>
            <TableHeader><TableRow><TableHead>On the shelf</TableHead><TableHead className="hidden w-[32%] sm:table-cell">How full</TableHead><TableHead className="text-end">Left</TableHead><TableHead className="hidden text-end md:table-cell">Order at</TableHead></TableRow></TableHeader>
            <TableBody>{rows.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="py-2.5"><span className={isLow(s) ? "font-bold" : undefined}>{s.name}</span>{isLow(s) ? <span className="ms-3 inline-block">{s.ordered ? <Badge variant="secondary" className={justNow ? "animate-pop" : undefined}>On order</Badge> : <Badge variant="destructive"><Icon name="triangle-alert" />Low</Badge>}</span> : null}<span className="block text-sm text-muted-foreground">{s.supplier}</span></TableCell>
                <TableCell className="hidden sm:table-cell"><Progress value={(s.have / s.full) * 100} tone={isLow(s) ? "hi" : "green"} aria-label={`${s.name}, how full`} /></TableCell>
                <TableCell className="ll-num text-end">{isLow(s) && !s.ordered ? <Circled tone="red" className="me-1 font-bold text-red">{amount(s.have, s)}</Circled> : amount(s.have, s)}</TableCell>
                <TableCell className="ll-num hidden text-end text-muted-foreground md:table-cell">{amount(s.low, s)}</TableCell>
              </TableRow>
            ))}</TableBody>
          </Table>
        </Card>
        {low.length ? (
          <div className="relative mx-auto w-full max-w-xs max-lg:order-1">
            <Receipt as="section" aria-label="Shopping list">
              <ReceiptHeader><h2>Shopping list</h2></ReceiptHeader>
              <ReceiptLines>{low.map((s) => <ReceiptLine key={s.id} price={money(s.cost)}>{s.name}, {amount(s.full - s.have, s)}</ReceiptLine>)}</ReceiptLines>
              <ReceiptTotal circled>{money(low.reduce((n, s) => n + s.cost, 0))}</ReceiptTotal>
              <div className="pt-4">{todo.length ? <Button id="send" className="w-full max-md:min-h-11" aria-busy={saving} onClick={send}>{saving ? <><Spinner aria-hidden />Sending</> : <><Icon name="send" />Order what is low</>}</Button> : <p role="status" className="pb-6 text-ink-soft">Sent today at 09:12. Due tomorrow before 06:00.</p>}</div>
            </Receipt>
            {!todo.length ? <Stamp text="Ordered" ink="green" sub="17 sep 2026" w={160} className={`absolute -end-2 -bottom-7 ${justNow ? "animate-pop" : ""}`} /> : null}
          </div>
        ) : null}
      </Arrive>
    </>
  )
}
