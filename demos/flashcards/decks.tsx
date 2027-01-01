import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { OnLines } from "@/components/extras/on-lines"
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card"
import { Reveal } from "@/components/ui/reveal"
import { Tally } from "@/components/ui/tally"
import { Underline } from "@/components/ui/underline"
import { DECKS, type Deck } from "./data"
import { Heading, StreakWeek } from "./parts"

export function Decks({ known, current, streak, doneToday, onPick }: { known: Record<string, number>; current: string; streak: number; doneToday: boolean; onPick: (d: Deck) => void }) {
  const [picked, setPicked] = useState<string | null>(null)
  const leave = (id: string) => (picked ? (picked === id ? "x-lift-off" : "x-away") : undefined)
  return (
    <>
      <Heading title={<>Pick a <Underline animate>deck</Underline></>} subtitle="Thursday, September 17" />
      <main className="mx-auto w-full max-w-5xl px-5 pt-6 pb-12 md:px-8 md:pt-8">
        <Reveal effect="drop" stagger={0.07} delay={0.15} className="grid grid-cols-1 gap-7 md:grid-cols-3 md:items-start">
          <div className="md:col-span-3">
            <div className={leave("")}>
              <Card stock="graph" className="gap-3 px-5 py-4 md:max-w-lg">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-script text-2xl font-bold">{streak} days in a row</h2>
                  <Tally count={streak} label={`${streak} days`} />
                </div>
                <StreakWeek doneToday={doneToday} />
                <p className="text-sm text-muted-foreground">{doneToday ? "Today is in. Another round is a bonus." : `One round today makes it ${streak + 1}.`}</p>
              </Card>
            </div>
          </div>
          {DECKS.map((d, i) => {
            const n = known[d.id] ?? 0, now = d.id === current
            return (
              <div key={d.id}>
                <div className={leave(d.id)} onAnimationEnd={(e) => { if (e.animationName === "x-lift-off") onPick(d) }}>
                  <IndexCard seed={d.id} flag={d.tone} stack={2} fastener={now ? "pin" : false}>
                    <IndexCardHeader><IndexCardTitle><h2>{d.name}</h2></IndexCardTitle></IndexCardHeader>
                    <OnLines className="flex flex-1 flex-col">
                    <IndexCardContent>
                      <p>{d.language}, {d.words.length} words</p>
                      <p className="flex items-center gap-2">Known so far {n ? <Tally count={n} label={`${n} words`} size={20} /> : "none yet"}</p>
                    </IndexCardContent>
                    <div className="pt-3 pb-4">
                      <Button variant={now ? "default" : "outline"} className="min-h-11 px-6" onClick={() => setPicked(d.id)} aria-label={`${now ? "Carry on with" : "Start"} ${d.name}`}>{now ? "Carry on" : "Start"}</Button>
                    </div>
                    <IndexCardFooter><span>box {i + 1} of {DECKS.length}</span><span>{d.words[0].word} to {d.words.at(-1)!.word}</span></IndexCardFooter>
                    </OnLines>
                  </IndexCard>
                </div>
              </div>
            )
          })}
        </Reveal>
      </main>
    </>
  )
}
