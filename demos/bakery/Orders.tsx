import * as React from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Icon } from "@/components/ui/icon"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { clock, items, money, STATUSES, total, type Order, type Status } from "./data"
import { useLoad, wait } from "./hooks"
import { Arrive, ChannelDot, Failed, Heading, Nothing, StatusBadge } from "./parts"

type Key = "no" | "customer" | "due" | "status" | "total"
type Sort = { key: Key; dir: 1 | -1 }
const VALUE: Record<Key, (o: Order) => number | string> = { no: (o) => o.no, customer: (o) => o.customer, due: (o) => o.due, status: (o) => STATUSES.indexOf(o.status), total }

function SortHead({ label, k, sort, onSort, className }: { label: string; k: Key; sort: Sort; onSort: (k: Key) => void; className?: string }) {
  const on = sort.key === k
  return (
    <TableHead aria-sort={on ? (sort.dir === 1 ? "ascending" : "descending") : "none"} className={className}>
      <button type="button" onClick={() => onSort(k)} className="-mx-2 inline-flex min-h-11 items-center gap-1 px-2 hover:ll-swipe focus-visible:ll-swipe md:min-h-9">
        {label}<Icon name={on ? (sort.dir === 1 ? "arrow-up" : "arrow-down") : "chevrons-up-down"} size={16} className={on ? undefined : "opacity-45"} />
      </button>
    </TableHead>
  )
}

export default function Orders({ orders, setOrders, want }: { orders: Order[]; setOrders: React.Dispatch<React.SetStateAction<Order[]>>; want: string | null }) {
  const [state, retry] = useLoad("orders", want)
  const [filter, setFilter] = React.useState<Status | "All">("All")
  const [query, setQuery] = React.useState("")
  const [sort, setSort] = React.useState<Sort>({ key: "due", dir: 1 })
  const [picked, setPicked] = React.useState<ReadonlySet<number>>(new Set())
  const [saving, setSaving] = React.useState(false)

  const q = query.trim().toLowerCase()
  const rows = orders
    .filter((o) => (filter === "All" || o.status === filter) && (!q || `${o.no} ${o.customer}`.toLowerCase().includes(q)))
    .sort((a, b) => { const x = VALUE[sort.key](a), y = VALUE[sort.key](b); return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))) * sort.dir })
  const chosen = rows.filter((o) => picked.has(o.no))
  const movable = chosen.filter((o) => o.status === "New" || o.status === "Baking")
  const pick = (nos: number[], on: boolean) => setPicked((p) => { const n = new Set(p); for (const x of nos) { if (on) n.add(x); else n.delete(x) } return n })
  const onSort = (key: Key) => setSort((s) => (s.key === key ? { key, dir: s.dir === 1 ? -1 : 1 } : { key, dir: 1 }))
  const clear = () => { setQuery(""); setFilter("All") }

  async function markReady() {
    if (saving) return
    const nos = movable.map((o) => o.no), before = orders
    setSaving(true); await wait(700); setSaving(false)
    setOrders((x) => x.map((o) => (nos.includes(o.no) ? { ...o, status: "Ready", log: { ...o.log, Baking: o.log.Baking ?? "09:12", Ready: "09:12" } } : o)))
    setPicked(new Set())
    toast.success(nos.length === 1 ? "Order marked ready" : `${nos.length} orders marked ready`, { description: "Saved.", action: { label: "Undo", onClick: () => setOrders(before) } })
  }

  const left = orders.filter((o) => !["Collected", "Cancelled"].includes(o.status)).length
  const head = <Heading rest="Today’s" word="orders" sub={state === "ready" ? `${orders.length} orders, ${left} still to go out` : "Thursday 17 September"} />
  if (state === "error") return <>{head}<Failed what="The orders" onRetry={retry} /></>
  if (state === "empty") return <>{head}<Card className="px-4 sm:px-6"><Nothing pose="sleep" title="No orders yet" action={<Button asChild variant="outline" className="min-h-11"><a href="#/">See what to bake</a></Button>}>Orders from the counter, the cafés and the website land here as they come in.</Nothing></Card></>

  return (
    <>{head}
      <Arrive id="orders">
        <Card tilt={false} tape="corner" className="gap-4 px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <ToggleGroup type="single" variant="outline" value={filter} onValueChange={(v) => v && setFilter(v as Status)} aria-label="Show orders that are" className="hidden lg:flex">
              {["All", ...STATUSES].map((s) => <ToggleGroupItem key={s} value={s}>{s}</ToggleGroupItem>)}
            </ToggleGroup>
            <NativeSelect value={filter} onChange={(e) => setFilter(e.target.value as Status)} aria-label="Show orders that are" className="h-11 lg:hidden">
              {["All", ...STATUSES].map((s) => <NativeSelectOption key={s} value={s}>{s}</NativeSelectOption>)}
            </NativeSelect>
            <InputGroup className="h-11 min-w-0 flex-1 lg:ms-auto lg:h-9 lg:max-w-56"><InputGroupAddon><Icon name="search" /></InputGroupAddon><InputGroupInput value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Name or number" aria-label="Find an order" /></InputGroup>
          </div>
          {state === "loading" ? (
            <div aria-busy="true"><p role="status" className="sr-only">Loading orders</p>
              <div aria-hidden className="grid gap-5 py-3">{[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="flex items-center gap-5"><Skeleton className="size-5 shrink-0" /><Skeleton className="h-5 w-12 shrink-0" /><Skeleton className="h-5 flex-1" /><Skeleton className="hidden h-5 w-24 md:block" /><Skeleton className="h-5 w-20 shrink-0" /></div>)}</div>
            </div>
          ) : rows.length === 0 ? (
            <Nothing pose="search" title="No order like that" action={<Button variant="outline" className="min-h-11" onClick={clear}>Clear the search</Button>}>{q ? <>Nothing matches “{query.trim()}”{filter === "All" ? "" : ` among ${filter.toLowerCase()} orders`}.</> : `No orders are ${filter.toLowerCase()} right now.`}</Nothing>
          ) : (
            <Table className="max-sm:[&_:is(td,th)]:px-2">
              <TableHeader><TableRow>
                <TableHead className="w-11"><label className="grid min-h-11 place-items-center md:min-h-0"><Checkbox className="max-md:size-5" aria-label="Select all orders shown" checked={chosen.length === rows.length ? true : chosen.length ? "indeterminate" : false} onCheckedChange={(v) => pick(rows.map((r) => r.no), v === true)} /></label></TableHead>
                <SortHead label="No." k="no" sort={sort} onSort={onSort} className="hidden sm:table-cell" />
                <SortHead label="Customer" k="customer" sort={sort} onSort={onSort} />
                <TableHead className="hidden md:table-cell">From</TableHead>
                <TableHead className="hidden text-end lg:table-cell">Items</TableHead>
                <SortHead label="Due" k="due" sort={sort} onSort={onSort} className="hidden sm:table-cell" />
                <SortHead label="Status" k="status" sort={sort} onSort={onSort} />
                <SortHead label="Total" k="total" sort={sort} onSort={onSort} className="hidden text-end sm:table-cell" />
              </TableRow></TableHeader>
              <TableBody>{rows.map((o) => (
                <TableRow key={o.no} data-state={picked.has(o.no) ? "selected" : undefined}>
                  <TableCell><label className="grid min-h-11 place-items-center md:min-h-0"><Checkbox className="max-md:size-5" aria-label={`Select order ${o.no}, ${o.customer}`} checked={picked.has(o.no)} onCheckedChange={(v) => pick([o.no], v === true)} /></label></TableCell>
                  <TableCell className="ll-num hidden sm:table-cell">{o.no}</TableCell>
                  <TableCell><a href={`#/orders/${o.no}`} className="flex min-h-11 flex-col justify-center text-ink-you underline-offset-4 outline-none hover:underline focus-visible:ll-swipe md:min-h-0">{o.customer}<span className="ll-num text-sm text-ink-soft sm:hidden">{o.no}, due {clock(o.due)}</span></a></TableCell>
                  <TableCell className="hidden md:table-cell"><ChannelDot channel={o.channel} /></TableCell>
                  <TableCell className="ll-num hidden text-end lg:table-cell">{items(o)}</TableCell>
                  <TableCell className="ll-num hidden sm:table-cell">{clock(o.due)}</TableCell>
                  <TableCell><StatusBadge status={o.status} /></TableCell>
                  <TableCell className="ll-num hidden text-end sm:table-cell">${money(total(o))}</TableCell>
                </TableRow>
              ))}</TableBody>
            </Table>
          )}
          {state === "ready" && rows.length ? (
            <div className="flex min-h-11 flex-wrap items-center gap-3 pt-1">
              <p className="me-auto text-ink-soft" role="status">{chosen.length ? `${chosen.length} chosen, $${money(chosen.reduce((s, o) => s + total(o), 0))}` : `${rows.length} shown. Tick some to change them together.`}</p>
              {chosen.length ? <><Button variant="ghost" className="max-md:min-h-11" onClick={() => setPicked(new Set())}>Clear</Button>
                <Button className="max-md:min-h-11" disabled={!movable.length} aria-busy={saving} onClick={markReady}>{saving ? <><Spinner aria-label="Saving" />Saving</> : movable.length ? `Mark ${movable.length} ready` : "Nothing to mark"}</Button></> : null}
            </div>
          ) : null}
        </Card>
      </Arrive>
    </>
  )
}
