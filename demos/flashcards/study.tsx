import { useEffect, useRef, useState, type CSSProperties } from "react"
import { EdgeFlag } from "@/components/extras/edge-flag"
import { WriteOn } from "@/components/extras/write-on"
import { Button } from "@/components/ui/button"
import { Circled } from "@/components/ui/circled"
import { FlipCard, FlipCardBack, FlipCardFront } from "@/components/ui/flip-card"
import { Icon } from "@/components/ui/icon"
import { Paper } from "@/components/ui/paper"
import { Reveal } from "@/components/ui/reveal"
import { TallyUp } from "@/components/extras/tally-up"
import { Underline } from "@/components/ui/underline"
import { cn } from "@/lib/utils"
import type { Deck, Word } from "./data"
import { Heading } from "./parts"

type Slot = { key: string; word: Word; again: boolean }
type Leaving = "file" | "tuck" | null

export function Study({ deck, onBack, onDone }: { deck: Deck; onBack: () => void; onDone: (firstTry: Word[], again: Word[]) => void }) {
  const [queue, setQueue] = useState<Slot[]>(() => deck.words.map((word) => ({ key: word.id, word, again: false })))
  const [flipped, setFlipped] = useState(false)
  const [leaving, setLeaving] = useState<Leaving>(null)
  const [filed, setFiled] = useState<Slot[]>([])
  const [aim, setAim] = useState<CSSProperties>({})
  const stage = useRef<HTMLDivElement>(null)
  const pile = useRef<HTMLDivElement>(null)
  const [dealt, setDealt] = useState(false) // only the first cards are dealt; later ones are already in the deck
  const top = queue[0]
  const under = Math.min(2, Math.max(0, queue.length - 2))

  function answer(how: "file" | "tuck") {
    if (!flipped || leaving || !stage.current || !pile.current) return
    const a = stage.current.getBoundingClientRect(), b = pile.current.getBoundingClientRect()
    setAim({ "--dx": `${b.left + b.width / 2 - a.left - a.width / 2}px`, "--dy": `${b.top + b.height / 2 - a.top - a.height / 2}px`, "--s": b.width / a.width, "--wait": "calc(var(--ll-dur-draw) * 0.9)" } as CSSProperties)
    setLeaving(how)
  }

  function landed() {
    if (!leaving) return
    const [first, ...rest] = queue
    if (leaving === "file") { setFiled((x) => [...x, first]); setQueue(rest) }
    else setQueue([...rest, { key: `${first.key}+`, word: first.word, again: true }])
    setDealt(true)
    setFlipped(false)
    setLeaving(null)
  }

  // The buttons under the card are swapped as it goes, so hand the keyboard on to the next card.
  useEffect(() => {
    stage.current?.querySelector<HTMLButtonElement>("[data-top] [data-slot=flip-card-trigger]")?.focus({ preventScroll: true })
  }, [top?.key])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") answer("file")
      if (e.key === "ArrowLeft") answer("tuck")
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  return (
    <>
      <Heading onBack={onBack} title={<Underline animate>{deck.name}</Underline>} subtitle={`${deck.language}, ${deck.words.length} words`} />
      <main className="mx-auto grid w-full max-w-md grid-cols-1 justify-items-center gap-8 px-6 pt-8 pb-12 md:max-w-xl md:pt-12">
        <div ref={stage} className={cn("relative isolate h-104 w-full md:h-88", leaving === "file" && "z-10")}>
          {Array.from({ length: under }, (_, i) => (
            <div key={i} aria-hidden className="absolute inset-0 animate-toss" style={{ zIndex: 0, translate: `${(under - i) * 4}px ${(under - i) * 5 + 4}px`, animationDelay: `calc(var(--ll-dur-press) * ${i})` }}>
              <Paper stock="index-card" rules="none" tilt={i ? 0.7 : -0.8} seed={`under-${i}`} className="size-full" />
            </div>
          ))}
          {top ? queue.slice(0, 2).map((s, i) => {
            const isTop = i === 0, turned = isTop && flipped
            return (
              <div
                key={s.key} data-top={isTop || undefined} inert={!isTop || !!leaving}
                className={cn("absolute inset-0", isTop && leaving && `x-${leaving}`)}
                style={{ zIndex: isTop ? 2 : 1, ...aim }}
                onAnimationEnd={(e) => { if (e.animationName === "x-file" || e.animationName === "x-tuck") landed() }}
              >
                <div className="transition-transform duration-(--ll-dur-sheet) ease-(--ll-ease-settle) size-full" style={{ transform: isTop || leaving ? "none" : "translate(3px, 4px) rotate(0.9deg)" }}>
                  <div className={cn("size-full", !dealt && "animate-toss")} style={{ animationDelay: `calc(var(--ll-dur-press) * ${isTop ? 3 : 2})` }}>
                    <FlipCard className="x-flip size-full" flipped={turned} onFlippedChange={setFlipped} label={turned ? "Show the word" : `Show what ${s.word.word} means`}>
                      <FlipCardFront seed={s.word.id}>
                        <EdgeFlag tone={deck.tone} top={64} />
                        <span className="absolute start-5 top-4 font-hand text-sm text-muted-foreground">{s.again ? "once more" : deck.language}</span>
                        <span lang={deck.language.slice(0, 2).toLowerCase()} className="relative -top-[5px] text-5xl font-bold">{s.word.word}</span>
                      </FlipCardFront>
                      <FlipCardBack seed={`${s.word.id}-b`}>
                        {/* the same flag, seen from behind */}
                        <EdgeFlag tone={deck.tone} side="start" top={64} />
                        <p className="text-4xl font-bold">
                          <Circled tone="green" weight="brush" bleed={6} animate show={isTop && leaving === "file"}>
                            <Underline tone="red" kind="wavy" animate show={isTop && leaving === "tuck"}>{s.word.meaning}</Underline>
                          </Circled>
                        </p>
                        <p className="mt-4 font-hand text-lg text-muted-foreground">{s.word.hint}</p>
                      </FlipCardBack>
                    </FlipCard>
                  </div>
                </div>
              </div>
            )
          }) : (
            <div className="grid size-full place-content-center justify-items-center gap-3 text-center">
              <WriteOn name="crown" size={112} />
              <h2 className="font-script text-3xl font-bold">The deck is empty</h2>
              <p className="text-ink-soft">Every card is on the known pile.</p>
            </div>
          )}
        </div>

        <div className="grid min-h-12 w-full place-items-center">
          {!top ? (
            <Button size="lg" className="min-h-12 px-8" onClick={() => onDone(filed.filter((f) => !f.again).map((f) => f.word), filed.filter((f) => f.again).map((f) => f.word))}>On to the quiz</Button>
          ) : flipped ? (
            <Reveal key={top.key} effect="drop" stagger={0.06} className="grid w-full grid-cols-2 gap-4">
              <Button size="lg" variant="outline" className="min-h-12 w-full" aria-disabled={!!leaving} onClick={() => answer("tuck")}><Icon name="repeat" />Not yet</Button>
              <Button size="lg" className="min-h-12 w-full" aria-disabled={!!leaving} onClick={() => answer("file")}><Icon name="check" />Knew it</Button>
            </Reveal>
          ) : (
            <Button size="lg" className="min-h-12 px-8" onClick={() => setFlipped(true)}>Turn it over</Button>
          )}
        </div>

        <div className="flex w-full items-center justify-between gap-4" aria-live="polite">
          <p className="text-ink">{queue.length ? `${queue.length} left` : "None left"}</p>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2">Known {filed.length ? <TallyUp count={filed.length} label={`${filed.length} known`} size={22} /> : "none yet"}</span>
            <div ref={pile} className="relative h-14 w-20 shrink-0" aria-hidden>
              <div className="absolute inset-0 border-2 border-dashed border-pencil-mark opacity-60" />
              {filed.slice(-3).map((f, i) => (
                <Paper key={f.key} stock="slip" tilt={[3, -2, 1.5][(filed.length - Math.min(3, filed.length) + i) % 3]} seed={f.key} className="absolute inset-0 grid place-items-center"><Icon name="check" className="text-green" size={20} /></Paper>
              ))}
            </div>
          </div>
        </div>
        <p className="hidden text-sm text-ink-soft md:block">Space turns the card. Left arrow is not yet, right arrow is knew it.</p>
      </main>
    </>
  )
}
