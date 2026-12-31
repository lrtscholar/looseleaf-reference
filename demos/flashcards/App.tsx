import { useEffect, useState } from "react"
import { Desk } from "@/components/ui/desk"
import { makeQuiz, type Deck, type Question, type Word } from "./data"
import { Decks } from "./decks"
import { Quiz } from "./quiz"
import { Score, type Result } from "./score"
import { Study } from "./study"

type Screen = { at: "decks" } | { at: "study"; deck: Deck } | { at: "quiz"; deck: Deck; questions: Question[]; firstTry: Word[]; again: Word[] } | { at: "score"; deck: Deck; result: Result; streak: number; alreadyDone: boolean }

export default function App() {
  const [screen, setScreen] = useState<Screen>({ at: "decks" })
  const [round, setRound] = useState(0)
  const [known, setKnown] = useState<Record<string, number>>({ kitchen: 2, weather: 4 })
  const [current, setCurrent] = useState("kitchen")
  const [streak, setStreak] = useState(6)
  const [doneToday, setDoneToday] = useState(false)
  useEffect(() => { window.scrollTo(0, 0) }, [screen.at])

  const home = () => setScreen({ at: "decks" })
  const study = (deck: Deck) => { setCurrent(deck.id); setRound((r) => r + 1); setScreen({ at: "study", deck }) }

  return (
    <Desk objects={["clips"]} className="min-h-dvh overflow-x-clip">
      {screen.at === "decks" ? <Decks known={known} current={current} streak={streak} doneToday={doneToday} onPick={study} /> : null}
      {screen.at === "study" ? <Study key={round} deck={screen.deck} onBack={home} onDone={(firstTry, again) => setScreen({ at: "quiz", deck: screen.deck, questions: makeQuiz(screen.deck), firstTry, again })} /> : null}
      {screen.at === "quiz" ? (
        <Quiz deck={screen.deck} questions={screen.questions} onBack={home} onDone={(missed) => {
          setKnown((k) => ({ ...k, [screen.deck.id]: screen.deck.words.length - new Set([...missed, ...screen.again]).size }))
          setScreen({ at: "score", deck: screen.deck, streak, alreadyDone: doneToday, result: { total: screen.questions.length, missed, firstTry: screen.firstTry.length, again: screen.again } })
          if (!doneToday) { setDoneToday(true); setStreak(streak + 1) }
        }} />
      ) : null}
      {screen.at === "score" ? <Score {...screen} onHome={home} onAgain={() => study(screen.deck)} /> : null}
    </Desk>
  )
}
