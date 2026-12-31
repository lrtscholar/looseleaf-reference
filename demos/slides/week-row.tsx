import { Circled } from "@/components/ui/circled"
import { dayCellRecipe } from "@/components/extras/ink"
import { useInk } from "@/lib/ink/react"
import { cn } from "@/lib/utils"

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

function Day({ name, open, isNew, big }: { name: string; open: boolean; isNew: boolean; big: boolean }) {
  const { hostRef, hostProps, node } = useInk({ recipe: dayCellRecipe, params: { past: !open, today: false }, kind: "calendar", seed: `week-${name}` })
  return (
    <li className={cn("flex flex-1 flex-col items-center font-hand", big ? "text-[19px]" : "text-[15px]")}>
      <span ref={hostRef} {...hostProps} className={cn("relative isolate grid w-full place-items-center", big ? "h-[58px]" : "h-11", open ? "font-bold" : "text-pencil-text")}>
        {node}
        {isNew ? <Circled tone="marker">{name}</Circled> : name}
      </span>
      <span className="text-[13px] leading-tight text-muted-foreground">{open ? "open" : "closed"}</span>
    </li>
  )
}

/** A week in the calendar's language: closed days are hatched, the added day is circled. */
export function WeekRow({ open, added, big = false }: { open: string[]; added?: string; big?: boolean }) {
  return <ol className="flex w-full gap-1">{DAYS.map((d) => <Day key={d} name={d} open={open.includes(d)} isNew={d === added} big={big} />)}</ol>
}
