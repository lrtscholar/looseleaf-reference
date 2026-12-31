import * as React from "react"

import { GlazeTiles } from "./glaze-tiles"
import { CheckRow } from "@/components/extras/check-row"
import { FreshNumber } from "@/components/extras/fresh-number"
import { WriteOn } from "@/components/extras/write-on"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { confetti } from "@/components/ui/confetti"
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Page, PageContent, PageDescription, PageHeader, PageTitle } from "@/components/ui/page"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Receipt, ReceiptFooter, ReceiptHeader, ReceiptLine, ReceiptLines, ReceiptTotal } from "@/components/ui/receipt"
import { Spinner } from "@/components/ui/spinner"
import { Stamp } from "@/components/ui/stamp"
import { Stepper } from "@/components/ui/stepper"
import { Ticket, TicketBody, TicketDescription, TicketNumber, TicketStub, TicketTitle } from "@/components/ui/ticket"
import { Underline } from "@/components/ui/underline"
import { CLASSES, GLAZES, classOf, euro, longDay, type ClassId } from "./data"

type Errors = Partial<Record<"date" | "name" | "email", string>>
interface Booked { no: string; cls: ClassId; date: Date; people: number; glaze: string; name: string; email: string }
const TODAY = new Date(new Date().setHours(0, 0, 0, 0))
const BRING = ["Clothes that can take a splash", "Short nails", "Ten minutes to spare"]

const StepHead = ({ n, children }: { n: number; children: React.ReactNode }) => <h3 className="font-script text-2xl font-bold"><span className="me-3 text-ink-you">{n}</span>{children}</h3>

function Slip({ cls, people, glaze, date, paid }: { cls: ClassId; people: number; glaze: string; date?: Date; paid?: boolean }) {
  const c = classOf(cls)
  return (
    <Receipt aria-label="What it comes to" seed="slip">
      <ReceiptHeader><span>Low Shelf</span><span>{date ? longDay(date) : "no day chosen yet"}</span></ReceiptHeader>
      <ReceiptLines>
        <ReceiptLine qty={people} price={(c.price * people).toFixed(2)}>{c.name}</ReceiptLine>
        <ReceiptLine qty={people} price="0.00">clay, 1 kg</ReceiptLine>
        <ReceiptLine qty={people} price="0.00">{glaze.toLowerCase()} glaze</ReceiptLine>
        <ReceiptLine qty={2} price="0.00">firing</ReceiptLine>
      </ReceiptLines>
      <ReceiptTotal circled><FreshNumber value={(c.price * people).toFixed(2)} live /></ReceiptTotal>
      <ReceiptFooter>{paid ? "pay at the studio, cash or card" : "nothing to pay today"}</ReceiptFooter>
    </Receipt>
  )
}

export function Booking({ cls, onCls }: { cls: ClassId; onCls: (c: ClassId) => void }) {
  const [date, setDate] = React.useState<Date>()
  const [people, setPeople] = React.useState(1)
  const [glaze, setGlaze] = React.useState("pond")
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [errors, setErrors] = React.useState<Errors>({})
  const [sending, setSending] = React.useState(false)
  const [booked, setBooked] = React.useState<Booked>()
  const [packed, setPacked] = React.useState<string[]>([])
  const done = React.useRef<HTMLHeadingElement>(null)
  const ticket = React.useRef<HTMLDivElement>(null)
  const c = classOf(cls)
  const last = new Date(TODAY.getFullYear(), TODAY.getMonth() + 3, 0)
  const first = new Date(TODAY)
  do first.setDate(first.getDate() + 1); while (first.getDay() !== c.day)

  // another class runs on another day, and may have fewer stools
  const [seen, setSeen] = React.useState(cls)
  if (seen !== cls) { setSeen(cls); setDate(undefined); setPeople((p) => Math.min(p, c.left)) }

  React.useEffect(() => {
    if (!booked) return
    done.current?.focus({ preventScroll: true })
    document.getElementById("book")?.scrollIntoView({ block: "start" })
    const t = setTimeout(() => { if (ticket.current) confetti({ origin: ticket.current }) }, 700)
    return () => clearTimeout(t)
  }, [booked])

  const clear = (k: keyof Errors) => setErrors((e) => ({ ...e, [k]: undefined }))
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (sending) return
    const bad: Errors = {}
    if (!date) bad.date = `Pick a ${longDay(first).split(" ")[0]} in the calendar.`
    if (!name.trim()) bad.name = "We need a name for your pot."
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) bad.email = email.trim() ? "An address needs an @ and a dot, like ada@clay.example." : "Where shall we write when it is fired?"
    setErrors(bad)
    if (bad.date || bad.name || bad.email) {
      const el = document.getElementById(bad.date ? "f-date" : bad.name ? "f-name" : "f-email")
      const reach = el?.matches("input") ? el : el?.querySelector<HTMLElement>("button[tabindex='0'], td button:not(:disabled)")
      reach?.focus()
      return
    }
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setBooked({ no: String(300 + date!.getDate() * 7 + people), cls, date: date!, people, glaze, name: name.trim(), email: email.trim() })
    }, 1300)
  }

  if (booked) {
    const b = classOf(booked.cls), g = GLAZES.find((x) => x.id === booked.glaze)!
    return (
      <div data-testid="confirmation" className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="grid gap-10">
          <div>
            <h2 ref={done} tabIndex={-1} className="font-script text-4xl font-bold outline-none sm:text-5xl">See you at the <Underline animate delay={300}>studio</Underline>, {booked.name.split(/\s+/)[0]}</h2>
            <p className="mt-4 text-lg">{booked.people === 1 ? "One stool is" : `${booked.people} stools are`} yours. A note is on its way to {booked.email}.</p>
          </div>
          <div ref={ticket} className="relative w-full max-w-xl animate-drop pb-6">
            <Ticket stock="kraft" className="max-w-none" stubWidth={104} role="group" aria-label={`Ticket ${booked.no}`}>
              <TicketBody className="pb-10">
                <TicketTitle>Admit {booked.people === 1 ? "one" : booked.people}</TicketTitle>
                <TicketDescription><span className="block text-lg">{b.name}</span><span className="block">{longDay(booked.date)}, {b.when.split(", ")[1]}</span><span className="block">{g.name} glaze, {b.hours}</span></TicketDescription>
              </TicketBody>
              <TicketStub><div className="grid justify-items-center gap-3"><WriteOn name="glazed-bowl" size={80} delay={0.5} /><TicketNumber>No. {booked.no}</TicketNumber></div></TicketStub>
            </Ticket>
            <span className="absolute start-8 -bottom-1 animate-pop [animation-delay:calc(var(--ll-dur-draw)*0.8)]"><Stamp text="BOOKED" ink="green" w={150} tilt={-4} /></span>
          </div>
          <Card stock="index-card" className="max-w-xl">
            <CardHeader><CardTitle><h3>To bring</h3></CardTitle></CardHeader>
            <CardContent>{BRING.map((x) => (
              <CheckRow key={x} checked={packed.includes(x)} onCheckedChange={(on) => setPacked((p) => (on ? [...p, x] : p.filter((y) => y !== x)))}>{x}</CheckRow>
            ))}</CardContent>
          </Card>
          <Button variant="outline" className="min-h-11 w-fit" onClick={() => { setBooked(undefined); setDate(undefined); setPacked([]) }}>Book another evening</Button>
        </div>
        <Slip cls={booked.cls} people={booked.people} glaze={g.name} date={booked.date} paid />
      </div>
    )
  }

  const wrong = Object.values(errors).filter(Boolean).length
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <Page as="section" width="full" tape="top" seed="book" className="min-w-0" aria-labelledby="book-title">
        <PageHeader><PageTitle as="h2" id="book-title" underline="none">Save <Underline animate>a stool</Underline></PageTitle><PageDescription>Three short steps. You pay when you come.</PageDescription></PageHeader>
        <PageContent>
          <form id="book-form" noValidate onSubmit={submit} className="grid gap-10">
            {wrong ? <Alert variant="destructive"><Icon name="triangle-alert" className="text-photo!" /><AlertTitle>{wrong === 1 ? "One thing is" : `${wrong} things are`} missing</AlertTitle><AlertDescription>Nothing is lost. Look for the red pencil below.</AlertDescription></Alert> : null}

            <div className="grid gap-5">
              <StepHead n={1}>Which class, and when?</StepHead>
              <RadioGroup value={cls} onValueChange={(v) => onCls(v as ClassId)} aria-label="Class" className="gap-3">
                {CLASSES.map((x) => (
                  <FieldLabel key={x.id} htmlFor={`c-${x.id}`}>
                    <Field orientation="horizontal" data-disabled={x.left === 0 || undefined}>
                      <FieldContent><FieldTitle className="w-full">{x.name}<span className="ll-num ms-auto font-normal">{x.left ? euro(x.price) : "full"}</span></FieldTitle><FieldDescription>{x.when}</FieldDescription></FieldContent>
                      <RadioGroupItem id={`c-${x.id}`} value={x.id} disabled={x.left === 0} />
                    </Field>
                  </FieldLabel>
                ))}
              </RadioGroup>
              <div className="grid items-start gap-x-8 gap-y-6 xl:grid-cols-[auto_1fr]">
                <Field data-invalid={errors.date ? "true" : undefined} className="w-fit" id="f-date">
                  <FieldTitle id="l-date">Day</FieldTitle>
                  <Calendar key={cls} mode="single" today={TODAY} selected={date} onSelect={(d) => { setDate(d); clear("date") }} defaultMonth={first} startMonth={TODAY} endMonth={last} weekStartsOn={1} disabled={[{ before: new Date(TODAY.getTime() + 864e5) }, (d) => d.getDay() !== c.day]} aria-labelledby="l-date" className="-mx-2 max-sm:mx-0 max-sm:p-0 max-sm:[--cell:2.75rem]" />
                  {errors.date ? <FieldError>{errors.date}</FieldError> : <FieldDescription>{date ? `${longDay(date)}, ${c.when.split(", ")[1]}` : `${c.when.split(",")[0]} only. Hatched days have no class.`}</FieldDescription>}
                </Field>
                <Field className="w-fit">
                  <FieldLabel htmlFor="f-people">How many of you?</FieldLabel>
                  <Stepper id="f-people" value={people} onValueChange={(v) => setPeople(v ?? 1)} min={1} max={c.left} className="h-11 w-40 [&_button]:size-11" />
                  <FieldDescription>{c.left} stools left</FieldDescription>
                </Field>
              </div>
            </div>

            <div className="grid gap-5">
              <StepHead n={2}>What color shall we dip it?</StepHead>
              <GlazeTiles glazes={GLAZES} value={glaze} onValueChange={setGlaze} aria-label="Glaze" />
            </div>

            <div className="grid gap-5">
              <StepHead n={3}>Who is coming?</StepHead>
              <Field data-invalid={errors.name ? "true" : undefined}><FieldLabel htmlFor="f-name">Name</FieldLabel><Input id="f-name" autoComplete="name" className="h-11" value={name} onChange={(e) => { setName(e.target.value); clear("name") }} aria-invalid={!!errors.name || undefined} aria-describedby={errors.name ? "e-name" : undefined} />{errors.name ? <FieldError id="e-name">{errors.name}</FieldError> : null}</Field>
              <Field data-invalid={errors.email ? "true" : undefined}><FieldLabel htmlFor="f-email">Email</FieldLabel><Input id="f-email" type="email" autoComplete="email" className="h-11" value={email} onChange={(e) => { setEmail(e.target.value); clear("email") }} aria-invalid={!!errors.email || undefined} aria-describedby={errors.email ? "e-email" : "d-email"} />{errors.email ? <FieldError id="e-email">{errors.email}</FieldError> : <FieldDescription id="d-email">One letter now, one when your pot is cool.</FieldDescription>}</Field>
            </div>
          </form>
        </PageContent>
      </Page>
      <div className="grid justify-items-center gap-8 lg:sticky lg:top-8">
        <Slip cls={cls} people={people} glaze={GLAZES.find((x) => x.id === glaze)!.name} date={date} />
        <Button form="book-form" type="submit" size="lg" className="min-h-11 w-full max-w-72" aria-busy={sending}>{sending ? <><Spinner />Writing it down</> : people === 1 ? "Save my stool" : `Save ${people} stools`}</Button>
      </div>
    </div>
  )
}
