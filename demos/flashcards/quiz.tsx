import { useEffect, useRef, useState } from "react"
import { WriteOn } from "@/components/extras/write-on"
import { Button } from "@/components/ui/button"
import { Circled } from "@/components/ui/circled"
import { Paper } from "@/components/ui/paper"
import { Strike } from "@/components/ui/strike"
import { Tally } from "@/components/ui/tally"
import { Underline } from "@/components/ui/underline"
import { cn } from "@/lib/utils"
import type { Deck, Question, Word } from "./data"
import { Heading } from "./parts"

export function Quiz({ deck, questions, onBack, onDone }: { deck: Deck; questions: Question[]; onBack: () => void; onDone: (missed: Word[]) => void }) {
  const [at, setAt] = useState(0)
  const [choice, setChoice] = useState<Word | null>(null)
  const [turning, setTurning] = useState(false)
  const [missed, setMissed] = useState<Word[]>([])
  const heading = useRef<HTMLHeadingElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  const right = at + (choice ? 1 : 0) - missed.length

  useEffect(() => { if (at) heading.current?.focus({ preventScroll: true }) }, [at])
  useEffect(() => { if (choice) next.current?.focus({ preventScroll: true }) }, [choice])

  function choose(w: Word) {
    if (choice) return
    setChoice(w)
    if (w !== questions[at].word) setMissed((m) => [...m, questions[at].word])
  }
  const forward = () => (at + 1 < questions.length ? setTurning(true) : onDone(missed))

  return (
    <>
      <Heading onBack={onBack} title={<>A quick <Underline animate>quiz</Underline></>} subtitle={`${deck.name}, ${questions.length} questions`} />
      <main className="mx-auto grid w-full max-w-md grid-cols-1 gap-5 px-5 pt-6 pb-12 md:max-w-2xl md:pt-10">
        <p className="flex min-h-7 items-center justify-between px-1"><span>Question {at + 1} of {questions.length}</span><span className="flex items-center gap-2">Right {right ? <Tally key={right} animate count={right} label={`${right} right`} size={22} /> : "none yet"}</span></p>
        <div className="relative isolate animate-drop">
          <Paper stock="kraft" tilt={false} aria-hidden className="absolute -inset-x-1 -top-2 z-20 h-5" />
          <div className="grid">
            {questions.slice(at, at + 2).map((q, i) => {
              const live = i === 0, answered = live && choice
              return (
                <div key={q.word.id} inert={!live || turning} className={cn("col-start-1 row-start-1", live && turning && "x-turn-up")} style={{ zIndex: live ? 2 : 1 }}
                  onAnimationEnd={(e) => { if (e.animationName === "x-turn-up") { setAt(at + 1); setChoice(null); setTurning(false) } }}>
                  <Paper stock="paper" tilt={false} seed={q.word.id} className="flex h-full min-h-[31rem] flex-col gap-5 px-5 pt-9 pb-5 md:min-h-96 md:px-8">
                    <h2 ref={live ? heading : undefined} tabIndex={-1} className="text-center font-hand text-lg outline-none">
                      What does this mean?
                      <span lang={deck.language.slice(0, 2).toLowerCase()} className="mt-1 block font-script text-4xl font-bold">{q.word.word}</span>
                    </h2>
                    <div className="grid gap-3 md:grid-cols-2">
                      {q.options.map((o) => {
                        const mine = answered && choice === o, good = o === q.word
                        return (
                          <Button key={o.id} variant="outline" style={{ paddingInline: 20 }} seed={`${q.word.id}-${o.id}`} className={cn("min-h-13 w-full justify-between px-5 text-lg", answered && "pointer-events-none")} aria-disabled={!!answered || undefined} aria-pressed={!!mine} onClick={() => choose(o)}>
                            <Circled tone="blue" bleed={5} animate show={!!mine}>
                              <Strike animate delay={420} show={!!mine && !good}>
                                <Underline tone="green" weight="brush" animate delay={620} show={!!answered && !mine && good}>{o.meaning}</Underline>
                              </Strike>
                            </Circled>
                            {answered && good ? <WriteOn name="check" size={26} tone="ui" pace={0.6} delay={mine ? 0.42 : 0.8} label="Right answer" className="text-green" /> : null}
                          </Button>
                        )
                      })}
                    </div>
                    <div className="mt-auto flex min-h-13 items-center justify-between gap-4">
                      {answered ? (
                        <>
                          <p role="status" className="animate-soak" style={{ animationDelay: "calc(var(--ll-dur-draw) * 0.7)" }}>{choice === q.word ? "Right." : <>Not this time. It is <b>{q.word.meaning}</b>.</>}</p>
                          <Button ref={next} size="lg" className="min-h-12 shrink-0 animate-drop" onClick={forward}>{at + 1 < questions.length ? "Next" : "See the score"}</Button>
                        </>
                      ) : <p className="text-sm text-muted-foreground">Tap one answer.</p>}
                    </div>
                  </Paper>
                </div>
              )
            })}
          </div>
        </div>
      </main>
    </>
  )
}
