import * as React from "react"
import { TallyUp } from "@/components/extras/tally-up"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Icon } from "@/components/ui/icon"
import { Message, MessageContent, MessageText } from "@/components/ui/message"
import { PromptInput, PromptInputBody, PromptInputFooter, PromptInputSubmit, PromptInputTextarea } from "@/components/ui/prompt-input"
import { Strike } from "@/components/ui/strike"
import { TypingIndicator } from "@/components/ui/typing-indicator"
import { type Suggestion } from "./data"

/** One suggested change at a time. Accepted: the slip is filed under the tally. Refused: it drops off the desk. */
export function AssistantPanel({ all, current, busy, onDecide, onShow, setSuggestions }: {
  all: Suggestion[]; current?: Suggestion; busy: boolean; onDecide: (id: string, s: "accepted" | "refused") => void; onShow: (id: string) => void; setSuggestions: React.Dispatch<React.SetStateAction<Suggestion[]>>
}) {
  const [ask, setAsk] = React.useState("")
  const [talk, setTalk] = React.useState<{ q: string; a: string } | null>(null)
  const [going, setGoing] = React.useState<{ s: Suggestion; how: "accepted" | "refused" } | null>(null)
  const [reworded, setReworded] = React.useState("")
  const slip = React.useRef<HTMLDivElement>(null), score = React.useRef<HTMLParagraphElement>(null)
  const [to, setTo] = React.useState<React.CSSProperties>({})
  const taken = all.filter((s) => s.state === "accepted").length
  const s = going?.s ?? current
  const first = React.useRef(s?.id)

  // when the next slip comes up, bring its words into view beside it
  React.useEffect(() => { if (current && current.id !== first.current && !busy && !going) { first.current = current.id; onShow(current.id) } })

  function decide(how: "accepted" | "refused") {
    if (!s || going) return
    if (how === "accepted") {
      const a = slip.current!.getBoundingClientRect(), b = score.current!.getBoundingClientRect()
      setTo({ "--dx": `${b.left + b.width / 2 - a.left - a.width / 2}px`, "--dy": `${b.top - a.top - a.height / 2}px`, "--s": 0.12, "--wait": "calc(var(--ll-dur-draw) * 0.9)" } as React.CSSProperties)
      onDecide(s.id, how)
    }
    setGoing({ s, how }); setTalk(null)
  }
  function gone(e: React.AnimationEvent) {
    if (e.target !== e.currentTarget || !going) return
    if (going.how === "refused") onDecide(going.s.id, "refused")
    setGoing(null)
  }
  function send(q: string) {
    setAsk(""); setTalk({ q, a: "" })
    const at = current
    setTimeout(() => {
      if (!at) return setTalk({ q, a: "There is no open suggestion to reword. Undo one, and I can try again." })
      const next = reworded === at.id ? "That is the other wording I have. Accept it, or keep yours." : "I have put another wording on the slip."
      setTalk({ q, a: next })
      if (reworded !== at.id) { setReworded(at.id); setSuggestions((x) => x.map((y) => (y.id === at.id ? { ...y, now: y.other } : y))) }
    }, 1300)
  }

  if (!all.length) return <Card tilt={false}><Empty className="p-4"><EmptyHeader><EmptyMedia pose="sleep" size={96} /><EmptyTitle><h2>Nothing to suggest</h2></EmptyTitle><EmptyDescription>I have no changes for this paper.</EmptyDescription></EmptyHeader></Empty></Card>
  const waiting = !going && busy
  return (
    <>
      <p ref={score} className="flex min-h-6 items-center gap-3 text-ink">{taken ? <>Accepted <TallyUp count={taken} size="sm" label={`${taken} of ${all.length}`} /></> : "Nothing accepted yet"}</p>
      {s && !waiting ? (
        <div key={s.id} ref={slip} inert={!!going} onAnimationEnd={gone} style={going?.how === "accepted" ? to : undefined} className={going ? (going.how === "accepted" ? "x-file relative" : "x-bin") : s.id === first.current ? undefined : "animate-drop"}>
          <Card stock="index-card" tape="corner" className="gap-3 px-5 py-5">
            <div className="flex items-baseline justify-between gap-2"><h2 className="font-script text-2xl leading-tight font-bold">{s.id === "s3" ? "Say less?" : "Say it shorter?"}</h2><span className="ll-num text-sm whitespace-nowrap text-ink-soft">{all.indexOf(all.find((x) => x.id === s.id)!) + 1} of {all.length}</span></div>
            <p className="text-[15px] leading-relaxed text-ink-soft"><span className="sr-only">Take out: </span><Strike animate={s.id !== all[0].id} delay={400}>{s.old}</Strike></p>
            <p className="text-[17px] leading-relaxed"><span className="sr-only">Write instead: </span><span key={s.now} className={reworded === s.id ? "animate-soak" : undefined}>{s.now}</span></p>
            {talk ? null : <p className="border-t border-dashed border-pencil-mark pt-3 text-[15px] text-ink-soft">{s.where}. {s.why}</p>}
            <div className="flex gap-2"><Button variant={ask.trim() ? "outline" : "default"} className="flex-1 max-xl:min-h-11" onClick={() => decide("accepted")}><Icon name="check" />Accept</Button><Button variant="outline" className="flex-1 max-xl:min-h-11" onClick={() => decide("refused")}>Refuse</Button></div>
          </Card>
        </div>
      ) : waiting ? <div className="min-h-72" /> : (
        <Card tilt={false} className="animate-pop"><Empty className="p-4"><EmptyHeader><EmptyMedia pose="celebrate" size={96} /><EmptyTitle><h2>That was all</h2></EmptyTitle><EmptyDescription>{taken} of {all.length} accepted. The text is yours again.</EmptyDescription></EmptyHeader></Empty></Card>
      )}
      {talk ? (
        <div className="grid gap-3" role="log" aria-label="Conversation">
          <Message align="end"><MessageContent><Bubble align="end" className="animate-toss"><BubbleContent>{talk.q}</BubbleContent></Bubble></MessageContent></Message>
          <Message><MessageContent>{talk.a ? <Bubble variant="muted"><BubbleContent><MessageText streaming>{talk.a}</MessageText></BubbleContent></Bubble> : <TypingIndicator pencil label="Assistant is writing" />}</MessageContent></Message>
        </div>
      ) : null}
      <PromptInput value={ask} onValueChange={setAsk} onSubmit={send}>
        <PromptInputBody><PromptInputTextarea aria-label="Ask the assistant" placeholder="Ask for other words" /></PromptInputBody>
        <PromptInputFooter className="justify-end"><PromptInputSubmit /></PromptInputFooter>
      </PromptInput>
    </>
  )
}
