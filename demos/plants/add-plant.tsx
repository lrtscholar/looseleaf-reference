import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Stepper } from "@/components/ui/stepper"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { JOBS, LOOKS, ROOMS, type Job, type Look, type Plant } from "./data"
import { PlantPic } from "./plant-pic"

const EXTRA = { mist: { every: 3, how: "A few puffs" }, feed: { every: 28, how: "Half a cap in the can" }, repot: { every: 730, how: "One size up" } }
const START_WATER: Record<Look, number> = { leafy: 7, cactus: 21, flower: 5, sprout: 3 }

export function AddPlant({ open, onOpenChange, onAdd }: { open: boolean; onOpenChange: (o: boolean) => void; onAdd: (p: Omit<Plant, "id" | "no" | "since" | "log">) => void }) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent><Form onAdd={onAdd} /></DrawerContent>
    </Drawer>
  )
}

function Form({ onAdd }: { onAdd: (p: Omit<Plant, "id" | "no" | "since" | "log">) => void }) {
  const [name, setName] = useState("")
  const [look, setLook] = useState<Look>("leafy")
  const [room, setRoom] = useState(ROOMS[0])
  const [water, setWater] = useState<number | undefined>(7)
  const [extra, setExtra] = useState<string[]>([])
  const [error, setError] = useState("")

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return setError("Give it a name first. Any name will do.")
    const care: Partial<Record<Job, { every: number; how: string }>> = { water: { every: water ?? 7, how: "A good drink" } }
    for (const j of extra as (keyof typeof EXTRA)[]) care[j] = EXTRA[j]
    onAdd({ name: name.trim(), kind: LOOKS[look].name, look, room, care })
  }

  return (
    <form noValidate onSubmit={submit} className="mx-auto flex min-h-0 w-full max-w-md flex-col overflow-y-auto">
      <DrawerHeader><DrawerTitle>New plant</DrawerTitle><DrawerDescription>It goes on today&apos;s list for a first drink.</DrawerDescription></DrawerHeader>
      <FieldGroup className="gap-5 px-4">
        <Field data-invalid={!!error || undefined}>
          <FieldLabel htmlFor="name">What do you call it?</FieldLabel>
          <Input id="name" className="h-11 text-base" autoComplete="off" value={name} onChange={(e) => { setName(e.target.value); setError("") }} aria-invalid={!!error || undefined} aria-describedby={error ? "name-error" : undefined} />
          {error ? <FieldError id="name-error">{error}</FieldError> : null}
        </Field>
        <Field>
          <FieldLabel id="look">It looks like</FieldLabel>
          <ToggleGroup type="single" variant="outline" aria-labelledby="look" value={look} onValueChange={(v) => { if (v) { setLook(v as Look); setWater(START_WATER[v as Look]) } }} className="w-full">
            {(Object.keys(LOOKS) as Look[]).map((l) => <ToggleGroupItem key={l} value={l} className="h-20 flex-1 flex-col gap-1 px-1"><PlantPic look={l} size={40} />{LOOKS[l].name}</ToggleGroupItem>)}
          </ToggleGroup>
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field><FieldLabel htmlFor="room">Room</FieldLabel><NativeSelect id="room" className="h-11" value={room} onChange={(e) => setRoom(e.target.value)}>{ROOMS.map((r) => <NativeSelectOption key={r}>{r}</NativeSelectOption>)}</NativeSelect></Field>
          <Field><FieldLabel htmlFor="water">Water, in days</FieldLabel><Stepper id="water" className="h-11 [&_button]:size-11" value={water} onValueChange={setWater} min={1} max={60} /></Field>
        </div>
        <Field>
          <FieldLabel id="extra">It also likes</FieldLabel>
          <ToggleGroup type="multiple" variant="outline" aria-labelledby="extra" value={extra} onValueChange={setExtra} className="w-full">
            {(Object.keys(EXTRA) as (keyof typeof EXTRA)[]).map((j) => <ToggleGroupItem key={j} value={j} className="h-11 flex-1 gap-2"><Icon name={JOBS[j].icon} size={22} />{JOBS[j].name}</ToggleGroupItem>)}
          </ToggleGroup>
        </Field>
      </FieldGroup>
      <DrawerFooter><Button size="lg" type="submit" className="min-h-11">Put it on the sill</Button></DrawerFooter>
    </form>
  )
}
