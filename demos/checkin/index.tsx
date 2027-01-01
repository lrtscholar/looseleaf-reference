import { useEffect, useRef, useState, type ReactNode } from "react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Circled } from "@/components/ui/circled"
import { Clipboard, ClipboardPaper } from "@/components/ui/clipboard"
import { Desk } from "@/components/ui/desk"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Paper } from "@/components/ui/paper"
import { SignaturePad } from "@/components/ui/signature-pad"
import { Slider } from "@/components/ui/slider"
import { Ticket, TicketBody, TicketStub } from "@/components/ui/ticket"
import { cn } from "@/lib/utils"
import { OnLines } from "@/components/extras/on-lines"
import { StepStrip } from "@/components/extras/step-strip"
import { Picture, PictureStyle } from "@/components/pencil/picture"

// Few, large pictures of animals: that is where crayon is at its best, so it starts in Pencil.
// The pictures from the 1,000 it uses: add-to-app.mjs . --pictures dog,cat,hare,parrot,tortoise,hamster,bandage,syringe,nail-clippers,weighing-scale,armchair,sun,hourglass,crescent-moon

type Answers = { who?: string; name?: string; why?: string; since?: string; weight?: number; sign?: string }
type Step = keyof Answers
type Choice = { id: string; say: string; picture: string; short?: string }
const WHO: Choice[] = [
  ["dog", "A dog", "dog"],
  ["cat", "A cat", "cat"],
  ["rabbit", "A rabbit", "hare"],
  ["bird", "A bird", "parrot"],
  ["tortoise", "A tortoise", "tortoise"],
  ["small", "Somebody small", "hamster"],
].map(([id, say, picture]) => ({ id, say, picture }))
const WHY: Choice[] = [
  ["ill", "Something is wrong", "bandage", "Unwell"],
  ["shot", "A vaccination", "syringe", "Vaccination"],
  ["claws", "Claws or beak", "nail-clippers", "Claws or beak"],
  ["collect", "To collect medicine", "medicine", "Medicine"],
].map(([id, say, picture, short]) => ({ id, say, picture, short }))
const SINCE: Choice[] = [
  ["today", "Since today", "sun", "Today"],
  ["days", "For a few days", "crescent-moon", "A few days"],
  ["longer", "Longer than that", "hourglass", "Longer"],
].map(([id, say, picture, short]) => ({ id, say, picture, short }))
/** What is asked depends on what was said: only an ill animal is asked since when, and medicine needs no weight. */
const path = (a: Answers): Step[] => [
  "who",
  "name",
  "why",
  ...(a.why === "ill" ? ["since" as const] : []),
  ...(a.why === "collect" ? [] : ["weight" as const]),
  "sign",
]
const LABEL: Record<Step, string> = { who: "Who", name: "Name", why: "Here for", since: "Since", weight: "Weight", sign: "Signed" }
const told = (s: Step, a: Answers) =>
  ({
    who: WHO.find((c) => c.id === a.who)?.say,
    name: a.name,
    why: WHY.find((c) => c.id === a.why)?.short,
    since: SINCE.find((c) => c.id === a.since)?.short,
    weight: a.weight ? `${a.weight} kg` : undefined,
    sign: a.sign ? "Yes" : undefined,
  })[s]
const IDLE = 45,
  LAST = 15 // seconds without a touch, then seconds to answer

/**
 * A tablet on a counter: one question on a screen, big enough to answer with an animal under one arm. A picture is an answer and goes on by itself.
 * What was said is written on the clipboard beside it, and every line there leads back to its question; after a change you are returned to where you were.
 * Nobody touching it for a while is asked, then the sheet is cleared for the next person. Upright and on a phone the clipboard leaves and the strip stays.
 */
export default function CheckIn() {
  const [a, setA] = useState<Answers>({}),
    [at, setAt] = useState<Step | "done">("who"),
    [way, setWay] = useState(1),
    [left, setLeft] = useState<number | null>(null)
  const steps = path(a),
    i = at === "done" ? steps.length : steps.indexOf(at),
    pet = a.name || "your animal"
  const head = useRef<HTMLHeadingElement>(null),
    quiet = useRef(0),
    first = useRef(true)
  const clear = () => {
    setA({})
    setAt("who")
    setWay(-1)
    setLeft(null)
  }
  const go = (s: Step | "done", dir = 1) => {
    setWay(dir)
    setAt(s)
  }
  /** Writes the answer, then opens the first question that has none. So a change halfway brings you back to where you were. */
  const answer = (next: Partial<Answers>) => {
    const all = { ...a, ...next }
    setA(all)
    go(path(all).find((s) => all[s] === undefined) ?? "done")
  }
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    head.current?.focus({ preventScroll: true })
  }, [at])
  useEffect(() => {
    const touch = () => {
        quiet.current = 0
      },
      on = ["pointerdown", "keydown"] as const
    on.forEach((e) => window.addEventListener(e, touch))
    const t = setInterval(() => {
      if (at === "who" && !a.who) return
      quiet.current++
      if (at === "done" ? quiet.current > LAST : quiet.current > IDLE + LAST) {
        quiet.current = 0
        clear()
      } else if (at !== "done" && quiet.current > IDLE) setLeft(IDLE + LAST - quiet.current)
    }, 1000)
    return () => {
      clearInterval(t)
      on.forEach((e) => window.removeEventListener(e, touch))
    }
  })
  const ask = (title: string, body: ReactNode, hint?: string) => (
    <>
      <h1 ref={head} tabIndex={-1} className="font-script text-4xl leading-tight font-bold outline-none md:text-5xl">
        {title}
      </h1>
      {hint ? <p className="mt-1 text-lg text-ink-soft">{hint}</p> : null}
      <div className="mt-7">{body}</div>
    </>
  )
  return (
    <PictureStyle initial="pencil">
      <Desk className="min-h-dvh overflow-clip font-hand">
        <div className="mx-auto grid min-h-dvh max-w-6xl gap-8 p-4 md:p-7 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <Paper as="main" rules="none" tilt={false} className="flex min-w-0 flex-col overflow-clip px-5 pt-5 pb-5 md:px-9 md:pt-7">
            <div className="flex items-center gap-4">
              <StepStrip count={steps.length} at={i} label="Questions answered" className="flex-1" />
              <span className="whitespace-nowrap text-ink-soft">{at === "done" ? "All done" : `${i + 1} of ${steps.length}`}</span>
            </div>
            <div
              key={at}
              className={cn(
                "flex flex-1 animate-in flex-col justify-center py-7 duration-(--ll-dur-drop) fade-in-0",
                way > 0 ? "slide-in-from-right-16" : "slide-in-from-left-16",
              )}
            >
              {at === "who" ? (
                ask("Who have you brought?", <Pictures from={WHO} value={a.who} onPick={(who) => answer({ who })} />, "Touch a picture.")
              ) : at === "name" ? (
                ask(
                  "What is the name?",
                  <NameForm value={a.name} onSay={(name) => answer({ name })} picture={WHO.find((c) => c.id === a.who)?.picture ?? "dog"} />,
                )
              ) : at === "why" ? (
                ask(
                  `What does ${pet} need?`,
                  <Pictures from={WHY} value={a.why} wide onPick={(why) => answer({ why, since: why === "ill" ? a.since : undefined })} />,
                )
              ) : at === "since" ? (
                ask(
                  `How long has ${pet} been unwell?`,
                  <Pictures from={SINCE} value={a.since} onPick={(since) => answer({ since })} />,
                  "If it cannot wait, call to the desk now.",
                )
              ) : at === "weight" ? (
                ask(
                  `Put ${pet} on the scale`,
                  <Weight
                    value={a.weight}
                    start={a.who === "dog" ? 18 : a.who === "cat" ? 4.5 : 1.5}
                    max={a.who === "dog" ? 60 : 12}
                    onSay={(weight) => answer({ weight })}
                  />,
                  "Or guess. We weigh again inside.",
                )
              ) : at === "sign" ? (
                ask("May we look after " + pet + "?", <Sign onSay={(sign) => answer({ sign })} />, "You agree to pay for today's visit.")
              ) : (
                <div className="grid justify-items-center gap-5 text-center">
                  <Picture name="armchair" size={150} drop />
                  <h1 ref={head} tabIndex={-1} className="font-script text-4xl leading-tight font-bold outline-none md:text-5xl">
                    Have a seat, {pet}
                  </h1>
                  <Ticket className="w-full max-w-sm animate-toss text-start" stubWidth={104}>
                    <TicketBody>
                      <span className="text-lg">{a.why === "collect" ? "At the desk" : "Dr Lund"}</span>
                      <span>About {a.why === "collect" ? 5 : 15} minutes</span>
                    </TicketBody>
                    <TicketStub>
                      <span className="text-4xl">27</span>
                    </TicketStub>
                  </Ticket>
                  <p className="text-lg">Your number comes up on the screen by the door.</p>
                </div>
              )}
            </div>
            <div className="flex min-h-13 items-center justify-between gap-3">
              {i > 0 && at !== "done" ? (
                <Button variant="outline" size="lg" className="min-h-13 px-5" onClick={() => go(steps[i - 1], -1)}>
                  <Icon name="arrow-left" />
                  Back
                </Button>
              ) : (
                <span />
              )}
              {a.who ? (
                <Button variant="ghost" size="lg" className="min-h-13 px-5" onClick={clear}>
                  {at === "done" ? "Next visitor" : "Start again"}
                </Button>
              ) : null}
            </div>
          </Paper>
          <aside aria-label="What you told us" className="self-center max-lg:hidden">
            <Clipboard tilt={1}>
              <ClipboardPaper className="min-h-110 ps-14">
                <OnLines>
                  <h2 className="font-script text-3xl font-bold">Today</h2>
                  <ul>
                    {steps.map((s) => {
                      const said = told(s, a)
                      return (
                        <li key={s} className={cn("group relative flex gap-2 text-lg", at === s && "bg-hi/40")}>
                          <span className={cn("w-20 shrink-0", said ? "text-ink-soft" : "text-ink-muted")}>{LABEL[s]}</span>
                          {said ? (
                            <>
                              <span
                                key={said}
                                className="min-w-0 flex-1 animate-[ll-wipe_var(--ll-dur-draw)_var(--ll-ease-out)_both] truncate text-ink-you group-hover:underline"
                              >
                                {said}
                              </span>
                              <button
                                type="button"
                                aria-label={`${LABEL[s]}: ${said}. Change`}
                                onClick={() => go(s, -1)}
                                className="absolute inset-0 cursor-pointer outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                              />
                            </>
                          ) : null}
                        </li>
                      )
                    })}
                  </ul>
                </OnLines>
              </ClipboardPaper>
            </Clipboard>
          </aside>
        </div>
        <AlertDialog open={left !== null} onOpenChange={(o) => !o && setLeft(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you still there?</AlertDialogTitle>
              <AlertDialogDescription>The sheet is cleared in {left ?? 0} seconds, so that nobody else reads it.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogAction
                onClick={() => {
                  quiet.current = 0
                  setLeft(null)
                }}
              >
                Yes, go on
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Desk>
    </PictureStyle>
  )
}

/** Answers as pictures. The pressed one is ringed in blue pen first, so that people see what they said before the next question comes. */
function Pictures({ from, value, onPick, wide }: { from: Choice[]; value?: string; onPick: (id: string) => void; wide?: boolean }) {
  const [now, setNow] = useState<string | null>(null),
    t = useRef(0)
  useEffect(() => () => clearTimeout(t.current), [])
  return (
    <div className={cn("grid grid-cols-2 gap-4 md:gap-5", !wide && "md:grid-cols-3")}>
      {from.map((c, i) => {
        const on = (now ?? value) === c.id
        return (
          <Paper
            key={c.id}
            stock="card"
            tilt={[-0.4, 0.3, -0.2, 0.4][i % 4]}
            className={cn("transition-[translate] duration-(--ll-dur-hover) hover:-translate-y-0.5", !now && on && "bg-hi/35")}
          >
            <button
              type="button"
              aria-pressed={on}
              disabled={!!now}
              onClick={() => {
                setNow(c.id)
                t.current = window.setTimeout(() => onPick(c.id), 620)
              }}
              className={cn(
                "flex w-full cursor-pointer items-center justify-center gap-x-5 gap-y-2 px-3 py-4 outline-offset-2 active:translate-y-px focus-visible:outline-2 focus-visible:outline-(--ll-ink-you) max-md:flex-col",
                wide ? "md:justify-start md:px-6" : "flex-col",
              )}
            >
              <Circled tone="blue" animate show={now === c.id}>
                <Picture name={c.picture} detailed={c.picture !== "medicine"} size={104} />
              </Circled>
              <span className="text-xl font-bold">{c.say}</span>
            </button>
          </Paper>
        )
      })}
    </div>
  )
}
function NameForm({ value, onSay, picture }: { value?: string; onSay: (n: string) => void; picture: string }) {
  const [v, setV] = useState(value ?? "")
  return (
    <form
      className="flex flex-wrap items-end gap-5"
      onSubmit={(e) => {
        e.preventDefault()
        if (v.trim()) onSay(v.trim())
      }}
    >
      <Picture name={picture} size={128} />
      <Input
        autoFocus
        aria-label="Name"
        value={v}
        onChange={(e) => setV(e.target.value)}
        autoComplete="off"
        autoCapitalize="words"
        maxLength={18}
        className="h-16 min-w-52 flex-1 text-3xl md:text-3xl"
      />
      <Button size="lg" className="h-16 px-8 text-xl max-md:w-full" disabled={!v.trim()}>
        That is right
      </Button>
    </form>
  )
}
function Weight({ value, start, max, onSay }: { value?: number; start: number; max: number; onSay: (n: number) => void }) {
  const [v, setV] = useState(value ?? start),
    put = (n: number) => setV(Math.round(Math.min(max, Math.max(0.5, n)) * 2) / 2)
  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-center gap-6">
        <Picture name="weighing-scale" size={128} />
        <output className="ll-num w-40 text-5xl font-bold">{v} kg</output>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="outline" aria-label="Half a kilo less" className="size-16" onClick={() => put(v - 0.5)}>
          <Icon name="minus" size={28} />
        </Button>
        <Slider
          aria-label="Weight"
          tone="blue"
          min={0.5}
          max={max}
          step={0.5}
          value={[v]}
          onValueChange={([n]) => put(n)}
          getValueText={(n) => `${n} kilos`}
          className="flex-1"
        />
        <Button variant="outline" aria-label="Half a kilo more" className="size-16" onClick={() => put(v + 0.5)}>
          <Icon name="plus" size={28} />
        </Button>
      </div>
      <Button size="lg" className="h-16 text-xl" onClick={() => onSay(v)}>
        About {v} kilos
      </Button>
    </div>
  )
}
function Sign({ onSay }: { onSay: (s: string) => void }) {
  const [v, setV] = useState("")
  return (
    <div className="grid gap-5">
      <SignaturePad name="signature" value={v} onValueChange={setV} className="w-full max-w-none" />
      <Button size="lg" className="h-16 text-xl" disabled={!v} onClick={() => onSay(v)}>
        Yes, and we are ready
      </Button>
    </div>
  )
}
