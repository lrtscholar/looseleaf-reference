import { useEffect, useRef, useState } from "react"
import { FreshNumber } from "@/components/extras/fresh-number"
import { ProgressLoop } from "@/components/extras/progress-loop"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { confetti } from "@/components/ui/confetti"
import { Reveal } from "@/components/ui/reveal"
import { Stamp } from "@/components/ui/stamp"
import { StickyNote } from "@/components/ui/sticky-note"
import { Tally } from "@/components/ui/tally"
import { Underline } from "@/components/ui/underline"
import { useReducedMotion } from "@/hooks/use-live-motion"
import type { Deck, Word } from "./data"
import { Heading, StreakWeek } from "./parts"

export type Result = { total: number; missed: Word[]; firstTry: number; again: Word[] }

export function Score({ deck, result, streak, alreadyDone, onHome, onAgain }: { deck: Deck; result: Result; streak: number; alreadyDone: boolean; onHome: () => void; onAgain: () => void }) {
  const right = result.total - result.missed.length
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0) // 1 the loop is drawn, 2 today is ticked, 3 the stamp
  const week = useRef<HTMLDivElement>(null)
  const all = right === result.total
  const review = [...new Set([...result.missed, ...result.again])]

  useEffect(() => {
    if (reduced) { setStep(3); return }
    const t = [550, 1350, 1750].map((ms, i) => setTimeout(() => setStep(i + 1), ms))
    return () => t.forEach(clearTimeout)
  }, [reduced])
  useEffect(() => { if (step === 2 && !alreadyDone) confetti({ origin: week.current?.querySelector("[data-today]") ?? week.current }) }, [step, alreadyDone])

  const done = alreadyDone || step >= 2
  return (
    <>
      <Heading title={<>That is a <Underline animate>round</Underline></>} subtitle={`${deck.name}, ${deck.language}`} />
      <main className="mx-auto w-full max-w-4xl px-5 pt-6 pb-12 md:px-8 md:pt-10">
        <Reveal effect="drop" stagger={0.07} delay={0.1} className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start">
          <div className="relative">
            <Card tape="corner" className="flex-row items-center gap-5 px-5 pt-6 pb-8">
              <ProgressLoop label="Quiz score" value={step ? right / result.total : 0} tone={all ? "green" : "blue"} size={124}>
                <span className="ll-num font-script text-4xl font-bold">{right}</span><span className="block text-sm text-muted-foreground">of {result.total}</span>
              </ProgressLoop>
              <div className="grid gap-1">
                <h2 className="font-script text-2xl font-bold">{all ? "Every one right" : right > result.total / 2 ? "Most of them right" : "A start"}</h2>
                <p>{result.firstTry} of {deck.words.length} cards known at the first turn</p>
              </div>
            </Card>
            {step >= 3 ? <div className="absolute end-3 -bottom-5 animate-pop"><Stamp text="DONE" ink="green" w={104} label="Round done, September 17" /></div> : null}
          </div>
          <div>
            <Card stock="graph" className="gap-3 px-5 py-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-script text-2xl font-bold"><FreshNumber value={done && !alreadyDone ? streak + 1 : streak} live /> days in a row</h2>
                <Tally count={done && !alreadyDone ? streak + 1 : streak} label="Streak" />
              </div>
              <div ref={week}><StreakWeek doneToday={done} /></div>
            </Card>
          </div>
          <div>
            <StickyNote color={review.length ? "yellow" : "green"} className="w-full max-w-sm">
              <h2 className="font-script text-2xl font-bold">{review.length ? "Look at these again" : "Nothing to look at again"}</h2>
              {review.length ? <ul className="mt-1">{review.slice(0, 5).map((w) => <li key={w.id}><b>{w.word}</b>, {w.meaning}</li>)}</ul> : <p className="mt-1">All {deck.words.length} words are yours.</p>}
            </StickyNote>
          </div>
          <div className="flex flex-wrap gap-4 md:self-end">
            <Button size="lg" className="min-h-12 px-6" onClick={onHome}>Pick another deck</Button>
            <Button size="lg" variant="outline" className="min-h-12 px-6" onClick={onAgain}>Same deck again</Button>
          </div>
        </Reveal>
      </main>
    </>
  )
}
