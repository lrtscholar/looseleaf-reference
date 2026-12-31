import { Card } from "@/components/ui/card"
import { BarChart, ChartContainer } from "@/components/ui/chart"
import { Circled } from "@/components/ui/circled"
import { Lettering } from "@/components/ui/lettering"
import { Mascot } from "@/components/ui/mascot"
import { SlideSheet } from "@extras/components/slide-sheet"

/** Four slides on four papers. Everything is sized in cqw, so a slide looks the same at any width. */
export default function Slides() {
  return (
    <div className="grid gap-4 bg-ink p-4 lg:grid-cols-2">
      <SlideSheet tape="both"><div className="grid h-full place-content-center justify-items-center gap-[2cqw] text-center"><Lettering as="h1" tone="sky" className="text-[8cqw]">A calmer checkout</Lettering><p className="text-[2.4cqw]">What we learned from 413 orders</p><Mascot pose="wave" size={120} /></div></SlideSheet>
      <SlideSheet stock="graph" kicker="Evidence" title="Saturday carries the week" footer="Marigold Paper Co." page={2}><ChartContainer config={{ n: { label: "Orders", color: "var(--chart-2)" } }} className="aspect-auto h-[26cqw] w-full"><BarChart xKey="d" label="Orders per day" data={[["Mon", 42], ["Tue", 55], ["Wed", 38], ["Thu", 71], ["Fri", 64], ["Sat", 96], ["Sun", 47]].map(([d, n]) => ({ d, n }))} annotations={[{ at: "max", text: "a record", pen: "blue" }]} /></ChartContainer></SlideSheet>
      <SlideSheet stock="kraft" kicker="The one number" page={3}><div className="grid h-full place-content-center justify-items-center gap-[5cqw]"><p className="font-script text-[14cqw] leading-none font-bold"><Circled tone="red">1 in 4</Circled></p><p className="text-[2.6cqw]">baskets are left at the address form</p></div></SlideSheet>
      <SlideSheet kicker="Next" title="Three things we will do" footer="Marigold Paper Co." page={4} tape="corner"><div className="grid h-full grid-cols-3 content-center gap-[2cqw]">{["Ask for the address last", "Save the basket", "Show the total early"].map((t, i) => <Card key={t} stock={(["sticky-yellow", "sticky-green", "sticky-blue"] as const)[i]} className="aspect-square justify-between gap-0 p-[2cqw]"><b className="font-script text-[5cqw] leading-none">{i + 1}</b><span className="text-[2cqw] leading-snug">{t}</span></Card>)}</div></SlideSheet>
    </div>
  )
}
