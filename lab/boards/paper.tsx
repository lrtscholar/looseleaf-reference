import { Paper } from "@/components/ui/paper"
import { Tape } from "@/components/ui/tape"
import { EDGE_KINDS } from "@/lib/ink/paper/edges"
import { TAPE_KINDS } from "@/lib/ink/paper/props"
import type { RuleName, StockName } from "@/lib/ink/paper/stocks"

const STOCKS: StockName[] = ["paper", "card", "slip", "index-card", "graph", "dot-grid", "check", "ledger", "pad", "kraft", "napkin", "parchment", "photo", "receipt", "sticky-yellow", "sticky-green", "sticky-orange", "sticky-pink", "sticky-blue"]
const RULES: RuleName[] = ["ruled", "ruled-hand", "index", "graph", "dots", "ledger", "pad", "window"]
const H = ({ children }: { children: string }) => <h2 className="col-span-full mt-3 font-script text-2xl font-bold">{children}</h2>

export default function PaperBoard() {
  return (
    <div className="ll-desk grid min-h-screen grid-cols-7 content-start gap-x-6 gap-y-5 p-8 font-hand">
      <H>19 stocks</H>
      {STOCKS.map((s) => <Paper key={s} stock={s} seed={s} className="flex h-28 items-end p-3 text-[15px]">{s}</Paper>)}
      <H>7 edges</H>
      {EDGE_KINDS.map((e) => <Paper key={e} edge={e} size={[150, 96]} seed={e} className="flex h-24 items-center justify-center text-[15px]">{e}</Paper>)}
      <H>Rulings (put any on any stock)</H>
      {RULES.map((r) => <Paper key={r} rules={r} seed={r} className="flex h-28 items-end p-3 text-[15px]">{r}</Paper>)}
      <H>7 tapes</H>
      {TAPE_KINDS.map((k) => <div key={k} className="flex flex-col items-center gap-2 text-[15px]"><Tape kind={k} width={120} height={26} />{k}</div>)}
      <H>How it is held</H>
      <Paper tape="corner" seed="h1" className="h-24 p-3 text-[15px]">tape="corner"</Paper>
      <Paper tape="top" tapeKind="washi-gingham" seed="h2" className="h-24 p-3 text-[15px]">tape="top"</Paper>
      <Paper tape="both" tapeKind="washi-dots" seed="h3" className="h-24 p-3 text-[15px]">tape="both"</Paper>
      <Paper fastener="pin" fastenerTone="tomato" seed="h4" className="h-24 p-3 text-[15px]"><br />fastener="pin"</Paper>
      <Paper fastener="clip" seed="h5" className="h-24 p-3 text-[15px]">fastener="clip"</Paper>
      <Paper fastener="staple" seed="h6" className="h-24 p-3 text-[15px]"><br />"staple"</Paper>
      <Paper fastener="binder-clip" seed="h7" className="h-24 p-3 text-[15px]"><br />"binder-clip"</Paper>
    </div>
  )
}
