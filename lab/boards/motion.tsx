import { useState, type ReactNode } from "react"
import { toast } from "sonner"
import "@/components/extras/art/register"
import { CheckRow } from "@/components/extras/check-row"
import { FreshNumber } from "@/components/extras/fresh-number"
import { ProgressLoop } from "@/components/extras/progress-loop"
import { WriteOn } from "@/components/extras/write-on"
import { Annotate } from "@/components/ui/annotate"
import { Button } from "@/components/ui/button"
import { BarChart } from "@/components/ui/chart"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Paper } from "@/components/ui/paper"
import { Reveal } from "@/components/ui/reveal"
import { Signature } from "@/components/ui/signature"
import { Spinner } from "@/components/ui/spinner"
import { StickyNote, StickyNoteContent } from "@/components/ui/sticky-note"
import { Tally } from "@/components/ui/tally"
import { TypingIndicator } from "@/components/ui/typing-indicator"
import { Toaster } from "@/components/ui/sonner"

/** Every way things move, each with its own play button. Filmed by tools/film.mjs into screens/motion. */
function Move({ name, children }: { name: string; children: (n: number) => ReactNode }) {
  const [n, setN] = useState(0)
  return (
    <section>
      <Button size="xs" variant="ghost" data-play={name} onClick={() => setN(n + 1)}>{name}</Button>
      <div data-m={name} className="mt-2 w-fit p-2">{children(n)}</div>
    </section>
  )
}
function Task() {
  const [done, setDone] = useState(false)
  return <CheckRow checked={done} onCheckedChange={setDone} className="w-56">Water the ferns</CheckRow>
}
const Slip = ({ children }: { children: ReactNode }) => <Paper stock="kraft" className="w-32 p-4 font-hand">{children}</Paper>

export default function Motion() {
  return (
    <div data-lab className="ll-desk min-h-screen p-6">
      <Paper tilt={false} className="grid grid-cols-3 gap-x-6 gap-y-8 p-8 pb-24">
        {(["drop", "toss", "pop", "wipe", "soak"] as const).map((e) => <Move key={e} name={e}>{(n) => <Reveal key={n} effect={e}><Slip>{e}</Slip></Reveal>}</Move>)}
        <Move name="stagger">{(n) => <Reveal key={n} effect="drop" stagger={0.08} className="flex gap-3">{["yellow", "pink", "blue"].map((c) => <StickyNote key={c} color={c as "yellow"} className="w-24"><StickyNoteContent>{c}</StickyNoteContent></StickyNote>)}</Reveal>}</Move>
        <Move name="write">{(n) => <div key={n} className="flex items-center gap-4"><WriteOn name="flame" size={64} /><WriteOn name="potted-plant" size={96} /></div>}</Move>
        <Move name="loop">{(n) => { const v = [0.25, 0.7, 1][n % 3]; return <ProgressLoop value={v} label="Water" size={112}><FreshNumber value={`${v * 100}%`} className="font-script text-2xl" /></ProgressLoop> }}</Move>
        <Move name="tick">{(n) => <Task key={n} />}</Move>
        <Move name="marks">{(n) => <p key={n} className="w-64 text-lg leading-9">The <Annotate type="circle" color="red" animate>margins</Annotate> hold <Annotate type="highlight" animate delay={200}>the good bits</Annotate>, a <Annotate type="underline" kind="wavy" color="blue" animate delay={400}>doubt</Annotate> and <Annotate type="strike-through" animate delay={600}>nothing</Annotate> <Tally count={7} animate /></p>}</Move>
        <Move name="signature">{(n) => <Signature key={n} animate>Ada Finch</Signature>}</Move>
        <Move name="chart">{(n) => <div key={n} className="w-64"><BarChart className="h-36" label="Walks" data={[{ d: "M", v: 3 }, { d: "T", v: 5 }, { d: "W", v: 2 }, { d: "F", v: 8 }]} xKey="d" series={["v"]} annotations={[{ at: "max", text: "best day!", pen: "blue" }]} /></div>}</Move>
        <Move name="waiting">{() => <div className="flex items-center gap-6"><Spinner size={32} /><TypingIndicator /></div>}</Move>
        <section>
          <Button size="xs" variant="ghost" data-play="toast" onClick={() => toast.success("Saved to the shelf")}>toast</Button>
          <Dialog><DialogTrigger asChild><Button size="xs" variant="ghost" data-play="dialog">dialog</Button></DialogTrigger><DialogContent className="w-80"><DialogHeader><DialogTitle>Rename the list</DialogTitle><DialogDescription>It lands a little crooked, then lies flat.</DialogDescription></DialogHeader></DialogContent></Dialog>
        </section>
      </Paper>
      <Toaster position="bottom-right" />
    </div>
  )
}
