import { useEffect, useRef, type CSSProperties } from "react"
import { Button } from "@/components/ui/button"
import { Circled } from "@/components/ui/circled"
import { confetti } from "@/components/ui/confetti"
import { Icon } from "@/components/ui/icon"
import { Receipt, ReceiptBarcode, ReceiptFooter, ReceiptHeader, ReceiptLine, ReceiptLines, ReceiptTotal } from "@/components/ui/receipt"
import { Stamp } from "@/components/ui/stamp"
import { StickyNote } from "@/components/ui/sticky-note"
import { best, kgText, LIFTS, moved, whole, type Log } from "./data"

const later = (ms: number) => ({ animationDelay: `calc(var(--ll-motion, 1) * ${ms}ms)`, animationFillMode: "both" }) as CSSProperties

/** The day added up: a receipt drops, its total is circled, it is stamped, and paper scraps fly from the stamp. */
export function Finished({ log, play, minutes, onRecords, onReopen }: { log: Log; play: boolean; minutes: number; onRecords: () => void; onReopen: () => void }) {
  const stamp = useRef<HTMLDivElement>(null)
  const done = LIFTS.filter((l) => log[l.id]?.length)
  const kg = done.reduce((n, l) => n + moved(l, log[l.id]), 0)
  const bests = done.filter((l) => best(l, log[l.id]).fresh)
  useEffect(() => {
    if (!play) return
    const t = setTimeout(() => confetti({ origin: stamp.current }), 1150)
    return () => clearTimeout(t)
  }, [play])
  return (
    <div className="grid grid-cols-1 gap-5">
      <div className={play ? "relative mx-auto w-full max-w-sm animate-drop" : "relative mx-auto w-full max-w-sm"} id="receipt">
        <Receipt as="section" aria-label="The workout added up" className="w-full pb-20">
          <ReceiptHeader><span>Whole body</span><span>14 may 2026</span></ReceiptHeader>
          <ReceiptLines>
            {done.map((l) => <ReceiptLine key={l.id} qty={log[l.id].length} price={whole(moved(l, log[l.id]))}>{l.name.toLowerCase()}</ReceiptLine>)}
          </ReceiptLines>
          <ReceiptTotal label="KILOS MOVED"><Circled tone="red" animate={play} delay={450} className="me-2 text-xl">{whole(kg)}</Circled></ReceiptTotal>
          <ReceiptBarcode value="0514 0087" />
          <ReceiptFooter>session no. 87, {minutes} {minutes === 1 ? "minute" : "minutes"}</ReceiptFooter>
        </Receipt>
        <div ref={stamp} className="pointer-events-none absolute -end-4 bottom-1 z-10"><div className={play ? "animate-pop" : undefined} style={play ? later(950) : undefined}><Stamp text="DONE" sub="14 MAY" ink="green" w={150} h={70} /></div></div>
      </div>
      {bests.length ? (
        <div className={play ? "animate-toss" : undefined} style={play ? later(1300) : undefined}>
          <StickyNote color="yellow" className="mx-auto min-h-0 w-76 gap-1 pb-4">
            <h2 className="font-script text-2xl font-bold">New best</h2>
            {bests.map((l) => { const b = best(l, log[l.id]); return <p key={l.id} className="flex items-center gap-2"><Icon name={l.icon} size={24} />{l.name}, {kgText(l, b.kg)} for {b.reps}</p> })}
          </StickyNote>
        </div>
      ) : null}
      <div className="flex gap-3">
        <Button size="lg" className="min-h-12 flex-1" onClick={onRecords}>See your progress</Button>
        <Button size="lg" variant="outline" className="min-h-12" onClick={onReopen}>Reopen</Button>
      </div>
    </div>
  )
}
