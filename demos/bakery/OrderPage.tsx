import * as React from "react"
import { toast } from "sonner"
import { EdgeFlag } from "@/components/extras/edge-flag"
import { SyncNote } from "@/components/extras/sync-note"
import { Timeline, TimelineItem } from "@/components/extras/timeline"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Highlight } from "@/components/ui/highlight"
import { Icon } from "@/components/ui/icon"
import { Receipt, ReceiptBarcode, ReceiptHeader, ReceiptLine, ReceiptLines, ReceiptTotal } from "@/components/ui/receipt"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Stamp } from "@/components/ui/stamp"
import { CHANNEL, clock, money, NEXT, SAY, STEPS, total, type Order, type Status } from "./data"
import { useLoad, wait } from "./hooks"
import { Arrive, Failed, Heading, Nothing } from "./parts"

const NOW = "09:12"
const DO: Partial<Record<Status, string>> = { Baking: "Start baking", Ready: "Mark as ready", Collected: "Mark as collected" }

export default function OrderPage({ order, want, onChange }: { order?: Order; want: string | null; onChange: (o: Order) => void }) {
  const [state, retry] = useLoad("order", want === "save-error" ? null : want)
  const [sync, setSync] = React.useState<"idle" | "saving" | "saved" | "error">("idle")
  const [tried, setTried] = React.useState<Status | null>(null)
  const [moved, setMoved] = React.useState<Status | null>(null)
  const [ask, setAsk] = React.useState(false)
  const fails = React.useRef(want === "save-error")

  const head = <Heading back="#/orders" rest="Order" word={order ? String(order.no) : "?"} sub={order ? `${order.customer}, due today at ${clock(order.due)}` : "Not in the book"} />
  if (state === "error") return <>{head}<Failed what="This order" onRetry={retry} /></>
  if (state === "loading") return <>{head}<p role="status" className="sr-only">Loading the order</p><div aria-hidden className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.4fr_1fr]"><Card stock="index-card" className="gap-5 px-6"><Skeleton className="h-7 w-44" />{[0, 1, 2, 3].map((i) => <div key={i} className="flex gap-4"><Skeleton className="size-6 rounded-full" /><Skeleton className="h-5 w-52" /></div>)}<Skeleton className="h-10 w-40" /></Card><Card className="mx-auto w-full max-w-xs gap-4 px-6">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-4 w-full" />)}</Card></div></>
  if (!order) return <>{head}<Card className="px-6"><Nothing pose="shrug" title="No such order" action={<Button asChild className="min-h-11"><a href="#/orders">Back to orders</a></Button>}>It may have been typed wrong, or cleared from the book.</Nothing></Card></>

  async function change(to: Status) {
    if (sync === "saving") return
    const before = order!
    setTried(to); setSync("saving")
    await wait(700)
    if (fails.current) { fails.current = false; return setSync("error") }
    const at = STEPS.indexOf(to as (typeof STEPS)[number])
    const log: Order["log"] = to === "Cancelled" ? { ...before.log, Cancelled: NOW } : Object.fromEntries(STEPS.slice(0, at + 1).map((s) => [s, before.log[s] ?? NOW]))
    setMoved(to); onChange({ ...before, status: to, log }); setSync("saved")
    toast.success(to === "Cancelled" ? "Order cancelled" : `Order is now ${to.toLowerCase()}`, { description: `${before.no}, ${before.customer}`, action: { label: "Undo", onClick: () => { setMoved(null); onChange(before) } } })
  }

  const cancelled = order.status === "Cancelled"
  const at = STEPS.indexOf(order.status as (typeof STEPS)[number])
  const next = NEXT[order.status]
  const final = cancelled || order.status === "Collected"
  return (
    <>{head}
      <Arrive id={`order-${order.no}`} className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
        <Card stock="index-card" seed={order.no} id="progress" className="relative gap-5 px-5 pb-7 sm:px-7">
          <EdgeFlag tone={CHANNEL[order.channel]} top={18} />
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 pe-3">
            <h2 className="font-script text-[27px] leading-tight font-bold">Where it is</h2>
            <p className="text-sm text-muted-foreground">Came in by: {order.channel}</p>
          </div>
          {sync === "error" && tried ? (
            <Alert variant="destructive"><Icon name="circle-alert" className="text-card!" /><AlertTitle>Not saved. The order is still {order.status.toLowerCase()}.</AlertTitle>
              <AlertDescription><p>The till did not answer.</p><Button variant="outline" className="mt-2 min-h-11 w-fit md:min-h-9" onClick={() => change(tried)}><Icon name="rotate-cw" />Try again</Button></AlertDescription></Alert>
          ) : null}
          <Timeline>
            {STEPS.map((s, i) => {
              const step = cancelled ? (order.log[s] ? "done" : "next") : i < at || (i === at && final) ? "done" : i === at ? "now" : "next"
              const fresh = moved && (s === moved || i === at - 1)
              return <TimelineItem key={`${s}-${step}`} state={step} title={SAY[s]} time={order.log[s]} className={fresh ? (step === "done" ? "[&>[data-ink-host]]:animate-wipe" : "[&>[data-ink-host]]:animate-pop") : undefined}>
                {s === "Baking" && order.note ? <Highlight tone="yellow">{order.note}</Highlight> : null}
              </TimelineItem>
            })}
          </Timeline>
          {final ? (
            <p className="text-ink-soft">{cancelled ? `Cancelled at ${order.log.Cancelled}.` : "Nothing left to do here."}</p>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              {next ? <Button id="next-step" className="max-md:min-h-11" aria-busy={sync === "saving"} onClick={() => change(next)}>{sync === "saving" ? <><Spinner aria-hidden />Saving</> : DO[next]}</Button> : null}
              <DropdownMenu>
                <DropdownMenuTrigger asChild><Button variant="outline" className="max-md:min-h-11" aria-disabled={sync === "saving"}>Change to<Icon name="chevron-down" /></Button></DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  <DropdownMenuLabel>Move this order to</DropdownMenuLabel>
                  {STEPS.map((s) => <DropdownMenuItem key={s} className="max-md:min-h-11" disabled={s === order.status} onSelect={() => change(s)}>{s}{s === order.status ? " (now)" : ""}</DropdownMenuItem>)}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive" className="max-md:min-h-11" onSelect={() => setAsk(true)}><Icon name="ban" />Cancel the order</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              {sync === "saved" ? <SyncNote state="saved">Saved at {NOW}</SyncNote> : null}
            </div>
          )}
          {final ? <Stamp text={order.status} ink={cancelled ? "red" : "green"} sub={`17 sep ${order.log[order.status] ?? ""}`} w={170} className={`absolute end-4 -bottom-9 ${moved === order.status ? "animate-pop [animation-delay:var(--ll-dur-drop)]" : ""}`} /> : null}
        </Card>
        <div className="grid gap-7 max-lg:pt-3">
          <Receipt as="article" aria-label={`What ${order.customer} ordered`} className="mx-auto w-full max-w-xs">
            <ReceiptHeader><span>Crumb & Co</span><span>17 sep 2026</span></ReceiptHeader>
            <ReceiptLines>{order.lines.map((l) => <ReceiptLine key={l.product} qty={l.qty} price={money(l.qty * l.price)}>{l.product}</ReceiptLine>)}</ReceiptLines>
            <ReceiptTotal circled>{money(total(order))}</ReceiptTotal>
            <ReceiptBarcode value={`0917 ${order.no}`} />
          </Receipt>
          <Card className="mx-auto w-full max-w-xs gap-1 px-5 py-4"><h2 className="font-script text-2xl font-bold">{order.customer}</h2><a className="flex min-h-11 items-center text-ink-you underline underline-offset-4 md:min-h-0" href={`tel:${order.phone.replace(" ", "")}`}>{order.phone}</a></Card>
        </div>
      </Arrive>
      <AlertDialog open={ask} onOpenChange={setAsk}>
        <AlertDialogContent tone="danger"><AlertDialogHeader><AlertDialogTitle>Cancel order {order.no}?</AlertDialogTitle><AlertDialogDescription>{order.customer} is not told by itself. Ring {order.phone} after this.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel className="max-md:min-h-11">Keep it</AlertDialogCancel><AlertDialogAction variant="destructive" className="max-md:min-h-11" onClick={() => change("Cancelled")}>Cancel the order</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
      </AlertDialog>
    </>
  )
}
