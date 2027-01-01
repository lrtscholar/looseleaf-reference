import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, ChartContainer, ChartTooltip, ChartTooltipContent, Sparkline } from "@/components/ui/chart"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Icon } from "@/components/ui/icon"
import { Picture } from "@/components/pencil/picture"
import { Receipt, ReceiptHeader, ReceiptLine, ReceiptLines, ReceiptTotal } from "@/components/ui/receipt"
import { Reveal } from "@/components/ui/reveal"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Stamp } from "@/components/ui/stamp"
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Underline } from "@/components/ui/underline"
import { StatSlip } from "@/components/extras/stat-slip"

const NAV: [string, string][] = [["layout-dashboard", "Overview"], ["receipt", "Orders"], ["users", "Customers"], ["calendar", "Schedule"], ["settings", "Settings"]]
const WEEK = [["Mon", 42], ["Tue", 55], ["Wed", 38], ["Thu", 71], ["Fri", 64], ["Sat", 96], ["Sun", 47]].map(([day, n]) => ({ day, orders: n }))
const MONTH = [["Aug 24", 310], ["Aug 31", 342], ["Sep 7", 398], ["Sep 14", 413]].map(([day, n]) => ({ day, orders: n }))
const ORDERS = [["1284", "Ada Moss", "Sticker sheet", "Paid", "18.00"], ["1283", "Ben Okafor", "Kraft folders", "Waiting", "42.50"], ["1282", "Cleo Hart", "Index cards", "Paid", "9.20"], ["1281", "Dev Rao", "Wall planner", "Refunded", "24.00"]]
const TODAY = new Date(2026, 8, 17)

/** A shop's morning page. Graph paper for numbers, a receipt for the sum, a sticky for what is due, plain paper for the table.
 * Motion: the title is underlined, the three figures drop in, the chart draws itself and its note pops on, the total is circled. */
export default function Dashboard() {
  const [range, setRange] = useState("week")
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 8, 22))
  return (
    <SidebarProvider className="ll-desk min-h-dvh">
      <Sidebar>
        <SidebarHeader className="px-4 pt-6"><p className="font-script text-2xl font-bold">Marigold Paper</p></SidebarHeader>
        <SidebarContent><SidebarGroup><SidebarGroupLabel>Shop</SidebarGroupLabel><SidebarGroupContent><SidebarMenu>
          {NAV.map(([icon, name], i) => <SidebarMenuItem key={name}><SidebarMenuButton isActive={i === 0}><Picture name={icon} size={26} coloured={i === 0} />{name}</SidebarMenuButton></SidebarMenuItem>)}
        </SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent>
      </Sidebar>
      <SidebarInset className="min-w-0 bg-transparent">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-7 px-4 py-6 sm:px-8">
          <header className="flex flex-wrap items-end gap-x-4 gap-y-3">
            <SidebarTrigger className="mb-1" />
            <div className="me-auto"><h1 className="font-script text-4xl font-bold sm:text-5xl"><Underline weight="brush" animate>Good morning</Underline></h1><p className="mt-2 text-ink-soft">Thursday 17 September. Six parcels go out today.</p></div>
            <Button><Icon name="plus" />New order</Button>
          </header>
          <Reveal effect="drop" stagger={0.07} className="grid gap-5 sm:grid-cols-3">
            <StatSlip label="Orders this week" value="413" note="4% more than last week" trend="up"><Sparkline data={[31, 34, 33, 38, 40, 41]} label="Orders rising over six weeks" className="h-8 w-20" /></StatSlip>
            <StatSlip label="Best Saturday" value="96" record note="A new record" />
            <StatSlip label="Refunds" value="3" note="Two fewer than last week" trend="down" good />
          </Reveal>
          <div className="grid grid-cols-1 items-start gap-7 xl:grid-cols-[1.7fr_1fr]">
            <Card stock="graph" tape="corner">
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
                <div><CardTitle><h2>Saturday is the busy day</h2></CardTitle><CardDescription>Orders {range === "week" ? "per day, this week" : "per week, this month"}</CardDescription></div>
                <ToggleGroup type="single" variant="outline" value={range} onValueChange={(v) => v && setRange(v)} aria-label="Range"><ToggleGroupItem value="week">Week</ToggleGroupItem><ToggleGroupItem value="month">Month</ToggleGroupItem></ToggleGroup>
              </CardHeader>
              <CardContent><ChartContainer config={{ orders: { label: "Orders", color: "var(--chart-2)" } }} className="aspect-auto h-64 w-full"><BarChart data={range === "week" ? WEEK : MONTH} xKey="day" label="Orders" annotations={[{ at: "max", text: "a record!", pen: "blue" }]} /><ChartTooltip content={<ChartTooltipContent hideLabel={false} />} /></ChartContainer></CardContent>
            </Card>
            <Receipt className="mx-auto w-full max-w-xs">
              <ReceiptHeader>This week</ReceiptHeader>
              <ReceiptLines><ReceiptLine price="4,120.00">Sales</ReceiptLine><ReceiptLine price="-310.40">Postage</ReceiptLine><ReceiptLine price="-86.00">Refunds</ReceiptLine></ReceiptLines>
              <ReceiptTotal circled>3,723.60</ReceiptTotal>
            </Receipt>
          </div>
          <div className="grid grid-cols-1 items-start gap-7 xl:grid-cols-[1.7fr_1fr]">
            <Card tilt={false} data-density="compact">
              <CardHeader><CardTitle><h2>Latest orders</h2></CardTitle></CardHeader>
              <CardContent><Table><TableHeader><TableRow><TableHead>No.</TableHead><TableHead>Customer</TableHead><TableHead className="hidden sm:table-cell">Item</TableHead><TableHead>Status</TableHead><TableHead className="text-end">Total</TableHead><TableHead><span className="sr-only">Actions</span></TableHead></TableRow></TableHeader>
                <TableBody>{ORDERS.map(([no, who, item, status, total]) => <TableRow key={no}><TableCell className="ll-num">{no}</TableCell><TableCell>{who}</TableCell><TableCell className="hidden sm:table-cell">{item}</TableCell><TableCell><Badge variant={status === "Refunded" ? "destructive" : status === "Paid" ? "secondary" : "outline"}>{status}</Badge></TableCell><TableCell className="ll-num text-end">{total}</TableCell>
                  <TableCell><DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon" aria-label={`Actions for order ${no}`}><Icon name="ellipsis" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem><Icon name="eye" />Open</DropdownMenuItem><DropdownMenuItem><Icon name="receipt" />Print receipt</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem variant="destructive"><Icon name="trash" />Delete</DropdownMenuItem></DropdownMenuContent></DropdownMenu></TableCell></TableRow>)}</TableBody></Table></CardContent>
            </Card>
            <div className="grid justify-items-center gap-6">
              <Card className="w-fit px-2 py-3"><Calendar mode="single" today={TODAY} defaultMonth={TODAY} selected={date} onSelect={setDate} disabled={{ before: TODAY }} /></Card>
              <div className="relative w-56"><StickyNote color="yellow"><StickyNoteTitle>Before noon</StickyNoteTitle><StickyNoteContent className="pb-10">Six parcels for the courier. Labels are printed.</StickyNoteContent></StickyNote><Stamp text="URGENT" ink="red" className="absolute -end-8 -bottom-4" w={110} /></div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
