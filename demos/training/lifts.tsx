import { EdgeFlag } from "@/components/extras/edge-flag"
import { Card } from "@/components/ui/card"
import { Icon } from "@/components/ui/icon"
import { best, kgText, LIFTS, TONE, type Log } from "./data"
import { Arrive } from "./parts"

export function Lifts({ log, onOpen }: { log: Log; onOpen: (id: string) => void }) {
  return (
    <Arrive id="lifts" className="grid grid-cols-1 gap-5">
      {LIFTS.map((l) => (
        <Card key={l.id} stock="index-card" seed={l.id} className="relative p-0">
          <EdgeFlag tone={TONE[l.group]} top={16} />
          <button type="button" onClick={() => onOpen(l.id)} className="flex min-h-24 w-full cursor-pointer items-center gap-4 px-5 py-3 text-start outline-none focus-visible:ll-swipe">
            <Icon name={l.icon} tone="doodle" accent={TONE[l.group]} size={56} className="shrink-0" />
            <span className="min-w-0 flex-1">
              <span role="heading" aria-level={2} className="block font-script text-2xl leading-tight font-bold">{l.name}</span>
              <span className="block text-muted-foreground">{l.group}. Best {kgText(l, best(l, log[l.id]).kg)}</span>
            </span>
            <span className="self-end font-type text-sm text-muted-foreground">no. {String(l.no).padStart(2, "0")}</span>
          </button>
        </Card>
      ))}
    </Arrive>
  )
}
