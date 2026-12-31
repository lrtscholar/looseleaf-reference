import { Doodle } from "@/components/ui/doodle"
import { Icon } from "@/components/ui/icon"
import { Mascot } from "@/components/ui/mascot"
import { Paper } from "@/components/ui/paper"
import { Sticker } from "@/components/ui/sticker"
import { doodles } from "@/lib/ink/art/doodles"
import { icons } from "@/lib/ink/art/icons"
import { stickers } from "@/lib/ink/art/stickers"

const names = (a: unknown): string[] => (Array.isArray(a) ? a.map((d) => (d as { name: string }).name) : Object.keys(a as object))
const POSES = ["idle", "wave", "think", "write", "sketch", "celebrate", "oops", "shrug", "sleep", "peek", "point", "carry", "halt", "search", "unplug"]
const which = new URLSearchParams(location.search).get("art") ?? "icons"
const Cell = ({ n, children }: { n: string; children: React.ReactNode }) => <div className="flex flex-col items-center gap-1.5 text-center font-hand text-[12px] leading-tight">{children}<span>{n}</span></div>

export default function Art() {
  return (
    <div className="ll-desk min-h-screen p-6">
      <Paper tilt={false} stock="paper" className="grid gap-x-2 gap-y-4 p-6" style={{ gridTemplateColumns: `repeat(${which === "icons" ? 14 : which === "poses" ? 8 : 11}, minmax(0,1fr))` }}>
        {which === "icons" ? names(icons).map((n) => <Cell key={n} n={n}><Icon name={n as never} size={26} /></Cell>) : null}
        {which === "doodles" ? names(doodles).map((n) => <Cell key={n} n={n}><Doodle name={n as never} size={56} /></Cell>) : null}
        {which === "stickers" ? names(stickers).map((n) => <Cell key={n} n={n}><Sticker name={n as never} size={64} /></Cell>) : null}
        {which === "poses" ? POSES.map((n) => <Cell key={n} n={n}><Mascot pose={n as never} size={96} /></Cell>) : null}
      </Paper>
    </div>
  )
}
