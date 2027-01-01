import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Stepper } from "@/components/ui/stepper"
import { Textarea } from "@/components/ui/textarea"
import { Picture } from "@/components/pencil/picture"
import { cn } from "@/lib/utils"
import { BEDS, PLACES, place, type Kind, type Saved } from "./data"

export type LogKind = Exclude<Kind, "done">
export const KINDS: { kind: LogKind; label: string; picture: string; icon: string; color: "blue" | "orange" | "green" | "yellow" }[] = [
  { kind: "watered", label: "Watered", picture: "can", icon: "droplet", color: "blue" },
  { kind: "picked", label: "Picked", picture: "trug", icon: "basket", color: "orange" },
  { kind: "sowed", label: "Sowed", picture: "seed-packet", icon: "sprout", color: "green" },
  { kind: "note", label: "A note", picture: "notebook", icon: "pencil", color: "yellow" },
]
const TITLE: Record<LogKind, string> = { watered: "You watered", picked: "You picked", sowed: "You sowed", note: "A note for the others" }

/** Where to start: the place people stand at, else the one that is waiting for just this. */
const guess = (kind: LogKind, here: string | undefined, s: Saved) => {
  if (here && (kind === "note" || place(here).bed)) return here
  return BEDS.find((b) => b.task?.by === kind && !s.done[b.task.id])?.id ?? (kind === "note" ? "peas" : BEDS[0].id)
}
/** What opened this is gone by now (a note of the round button, a line of the menu), so the focus goes to the button itself. */
const back = (e: Event) => {
  e.preventDefault()
  document.querySelector<HTMLElement>("[data-slot=fan-button] > button, [data-write]")?.focus({ preventScroll: true })
}
type Props = {
  kind: LogKind | null
  here?: string
  s: Saved
  wide: boolean
  onClose: () => void
  onWrite: (e: { place: string; kind: Kind; text: string }) => void
}

export function WriteDown(props: Props) {
  const { kind, wide, onClose } = props
  // keep the words while the sheet slides away
  const [last, setLast] = useState<LogKind>("watered")
  if (kind && kind !== last) setLast(kind)
  const k = kind ?? last,
    say = "It goes in the diary for all three of you."
  return wide ? (
    <Dialog open={!!kind} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md" onCloseAutoFocus={back}>
        <DialogHeader>
          <DialogTitle>{TITLE[k]}</DialogTitle>
          <DialogDescription>{say}</DialogDescription>
        </DialogHeader>
        <Form {...props} k={k} key={`${k}-${!!kind}`} />
      </DialogContent>
    </Dialog>
  ) : (
    <Drawer open={!!kind} onOpenChange={(o) => !o && onClose()}>
      <DrawerContent onCloseAutoFocus={back}>
        <div className="mx-auto w-full max-w-md overflow-y-auto px-4 pb-6">
          <DrawerHeader className="px-0">
            <DrawerTitle>{TITLE[k]}</DrawerTitle>
            <DrawerDescription>{say}</DrawerDescription>
          </DrawerHeader>
          <Form {...props} k={k} key={`${k}-${!!kind}`} />
        </div>
      </DrawerContent>
    </Drawer>
  )
}

function Form({ k, here, s, onWrite }: Props & { k: LogKind }) {
  const [at, setAt] = useState(() => guess(k, here, s)),
    [cans, setCans] = useState(2),
    [text, setText] = useState(""),
    [bad, setBad] = useState("")
  const from = k === "note" ? PLACES : BEDS,
    p = place(at)
  const save = (e: FormEvent) => {
    e.preventDefault()
    const t = text.trim()
    if (k === "watered") return onWrite({ place: at, kind: k, text: cans === 1 ? "One can" : `${cans} cans` })
    if (!t && k !== "picked") return setBad(k === "sowed" ? "Write what went in, or we will never know." : "The note is still empty.")
    onWrite({ place: at, kind: k, text: k === "picked" ? (t ? `${p.crop}, ${t}` : p.crop!) : t })
  }
  const move = (d: number) => {
    const i = (from.findIndex((x) => x.id === at) + d + from.length) % from.length
    setAt(from[i].id)
    document.getElementById(`at-${from[i].id}`)?.focus()
  }
  return (
    <form noValidate onSubmit={save} className="grid gap-5">
      <div>
        <p id="where" className="mb-1.5 font-hand text-base font-bold">
          Where?
        </p>
        <div
          role="radiogroup"
          aria-labelledby="where"
          className="grid grid-cols-3 gap-1.5"
          onKeyDown={(e) => {
            const d = { ArrowRight: 1, ArrowDown: 3, ArrowLeft: -1, ArrowUp: -3 }[e.key]
            if (d) {
              e.preventDefault()
              move(d)
            }
          }}
        >
          {from.map((x) => {
            const on = x.id === at
            return (
              <button
                key={x.id}
                id={`at-${x.id}`}
                type="button"
                role="radio"
                aria-checked={on}
                tabIndex={on ? 0 : -1}
                onClick={() => setAt(x.id)}
                className={cn(
                  "grid cursor-pointer justify-items-center gap-0.5 px-1 pt-1 pb-1.5 font-hand text-base leading-tight outline-offset-1 hover:bg-hi/25 active:translate-y-px focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)",
                  on && "bg-hi/60 font-bold hover:bg-hi/60",
                )}
              >
                <Picture name={x.picture} detailed={x.detailed} size={54} />
                {x.name}
              </button>
            )
          })}
        </div>
      </div>
      {k === "watered" ? (
        <div className="flex items-center justify-between gap-4">
          <span id="cans" className="font-hand text-base font-bold">
            How many cans?
          </span>
          <Stepper
            aria-labelledby="cans"
            value={cans}
            onValueChange={(v) => setCans(v ?? 1)}
            min={1}
            max={9}
            className="h-11 w-40 [&_button]:size-11"
          />
        </div>
      ) : (
        <Field data-invalid={!!bad || undefined}>
          <FieldLabel htmlFor="what">
            {k === "picked" ? `How much? (${p.crop!.toLowerCase()})` : k === "sowed" ? "What went in?" : "What should they know?"}
          </FieldLabel>
          {k === "note" ? (
            <Textarea
              id="what"
              rows={3}
              value={text}
              onChange={(e) => {
                setText(e.target.value)
                setBad("")
              }}
              aria-invalid={!!bad || undefined}
              aria-describedby={bad ? "what-bad" : undefined}
              placeholder="The gate sticks again"
            />
          ) : (
            <Input
              id="what"
              className="h-11 text-base"
              autoComplete="off"
              value={text}
              onChange={(e) => {
                setText(e.target.value)
                setBad("")
              }}
              aria-invalid={!!bad || undefined}
              aria-describedby={bad ? "what-bad" : undefined}
              placeholder={k === "picked" ? "a good handful" : "Radishes, one short row"}
            />
          )}
          {bad ? <FieldError id="what-bad">{bad}</FieldError> : null}
        </Field>
      )}
      <Button type="submit" size="lg" className="min-h-12 w-full">
        Write it down
      </Button>
    </form>
  )
}
