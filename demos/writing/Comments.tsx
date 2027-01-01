import * as React from "react"
import { createPortal } from "react-dom"
import { TallyUp } from "@/components/extras/tally-up"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleIndicator, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { FieldError } from "@/components/ui/field"
import { Icon } from "@/components/ui/icon"
import { StickyNote, StickyNoteContent, StickyNoteFooter } from "@/components/ui/sticky-note"
import { Textarea } from "@/components/ui/textarea"
import { PEOPLE, type Comment } from "./data"
import { Face } from "./parts"

type Act = { active: string; setActive: (id: string) => void; onReply: (id: string, text: string) => void; onResolve: (id: string, resolved: boolean) => void }

/** One comment. Answered in blue, because blue is you. Resolved: ticked, struck, then filed on the pile. */
function Note({ c, active, setActive, onReply, onResolve, pile }: { c: Comment; pile: React.RefObject<HTMLElement | null> } & Act) {
  const [writing, setWriting] = React.useState(false)
  const [text, setText] = React.useState("")
  const [error, setError] = React.useState("")
  const [leaving, setLeaving] = React.useState<React.CSSProperties | null>(null)
  const [count] = React.useState(c.replies.length)
  const box = React.useRef<HTMLDivElement>(null)
  const on = active === c.id

  function file() {
    const a = box.current!.getBoundingClientRect(), b = pile.current!.getBoundingClientRect()
    setWriting(false)
    setLeaving({ "--dx": `${b.left + b.width / 2 - a.left - a.width / 2}px`, "--dy": `${b.top + b.height / 2 - a.top - a.height / 2}px`, "--s": 0.15, "--wait": "calc(var(--ll-dur-draw) * 1)" } as React.CSSProperties)
  }
  function send(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim()) { box.current?.querySelector("textarea")?.focus(); return setError("Write an answer first.") }
    onReply(c.id, text.trim()); setText(""); setWriting(false)
  }
  return (
    <div ref={box} inert={!!leaving} className={leaving ? "x-file relative" : "relative"} style={leaving ?? undefined} onAnimationEnd={(e) => e.animationName === "x-file" && onResolve(c.id, true)}>
      <StickyNote color={PEOPLE[c.by].note} done={leaving ? true : undefined} doneLabel="Resolved" seed={c.id} fastener={on ? "pin" : false} className="min-h-0 w-full gap-2 px-4 pt-5 pb-3 font-hand text-base leading-snug" onClick={() => !on && setActive(c.id)}>
        <p className="flex items-center gap-2 text-sm"><Face who={c.by} /><b>{c.by}</b><span className="text-ink-soft">{c.when}</span></p>
        <StickyNoteContent>
          <p>{c.text}</p>
          {c.replies.map((r, i) => <p key={i} className={`mt-2 text-ink-you ${i >= count ? "animate-soak" : ""}`}><span className="text-sm font-bold">You, {r.when}: </span>{r.text}</p>)}
        </StickyNoteContent>
        {writing ? (
          <form noValidate onSubmit={send} className="grid gap-2">
            <Textarea autoFocus rows={2} value={text} onChange={(e) => { setText(e.target.value); setError("") }} aria-label={`Answer ${c.by}`} aria-invalid={!!error || undefined} aria-describedby={error ? `${c.id}-e` : undefined} />
            {error ? <FieldError id={`${c.id}-e`}>{error}</FieldError> : null}
            <div className="flex gap-2"><Button type="submit" size="sm" className="max-xl:min-h-11">Send</Button><Button type="button" size="sm" variant="ghost" className="max-xl:min-h-11" onClick={() => { setWriting(false); setError("") }}>Cancel</Button></div>
          </form>
        ) : (
          <StickyNoteFooter className={`mt-0 flex gap-2 pt-0 ${leaving ? "invisible" : ""}`}>
            <Button size="sm" variant="outline" className="max-xl:min-h-11" onClick={() => { setActive(c.id); setWriting(true) }}>Answer</Button>
            <Button size="sm" variant="outline" className="max-xl:min-h-11" onClick={(e) => { e.stopPropagation(); file() }}><Icon name="check" />Resolve</Button>
          </StickyNoteFooter>
        )}
      </StickyNote>
    </div>
  )
}

/** Where resolved comments go: a small pile with a tally, which opens to show them again. */
function Pile({ done, onResolve, ref, bare }: { bare?: boolean; done: Comment[]; onResolve: Act["onResolve"]; ref: React.Ref<HTMLDivElement> }) {
  const Box = bare ? "div" : Card
  return (
    <Box ref={ref} {...(bare ? {} : { tilt: false })} className={bare ? "px-2 pt-1 font-hand" : "gap-0 px-4 py-2"}>
      <Collapsible>
        <CollapsibleTrigger disabled={!done.length} className="flex min-h-9 w-full items-center gap-3 outline-none enabled:hover:ll-swipe focus-visible:ll-swipe disabled:text-muted-foreground max-xl:min-h-11">
          {done.length ? <>Resolved <TallyUp count={done.length} size="sm" label={`${done.length}`} /></> : "Nothing resolved yet"}{done.length ? <CollapsibleIndicator className="ms-auto" /> : null}
        </CollapsibleTrigger>
        <CollapsibleContent bracket="curly"><ul className="grid gap-2 py-2">{done.map((c) => <li key={c.id} className="text-[15px] leading-snug"><s className="decoration-1">{c.text}</s> <button type="button" className="text-ink-you underline underline-offset-4 outline-none focus-visible:ll-swipe" onClick={() => onResolve(c.id, false)}>Reopen<span className="sr-only"> the comment by {c.by}</span></button></li>)}</ul></CollapsibleContent>
      </Collapsible>
    </Box>
  )
}

function Quiet({ any }: { any: boolean }) {
  return <Card tilt={false}><Empty className="p-4"><EmptyHeader><EmptyMedia pose={any ? "celebrate" : "sleep"} size={96} className={any ? "animate-pop" : undefined} /><EmptyTitle><h2>{any ? "All resolved" : "No comments"}</h2></EmptyTitle><EmptyDescription>{any ? "Every comment has its answer." : "Nobody has written in this margin."}</EmptyDescription></EmptyHeader></Empty></Card>
}

/** Phone and tablet: the notes one under another. */
export function CommentList({ comments, ...act }: { comments: Comment[] } & Act) {
  const pile = React.useRef<HTMLDivElement>(null)
  const open = comments.filter((c) => !c.resolved).sort((a, b) => Number(b.id === act.active) - Number(a.id === act.active))
  return <>{comments.length ? <Pile ref={pile} done={comments.filter((c) => c.resolved)} onResolve={act.onResolve} /> : null}{open.length ? open.map((c) => <Note key={c.id} c={c} pile={pile} {...act} />) : <Quiet any={!!comments.length} />}</>
}

/** Desktop: the pile stays in the tray at the top, so a resolved note always has somewhere to go. Each note lies beside its words. Notes that would overlap move down, and the chosen one gets its own line. */
export function MarginNotes({ comments, article, face, tray, ...act }: { tray: HTMLElement | null; comments: Comment[]; article: React.RefObject<HTMLElement | null>; face: string } & Act) {
  const pile = React.useRef<HTMLDivElement>(null), field = React.useRef<HTMLDivElement>(null)
  const [tops, setTops] = React.useState<Record<string, number>>({})
  const open = comments.filter((c) => !c.resolved)
  const ids = open.map((c) => c.id).join()
  React.useLayoutEffect(() => {
    const place = () => {
      const root = field.current, page = article.current
      if (!root || !page) return
      const zero = root.getBoundingClientRect().top, gap = 18
      const notes = ids.split(",").filter(Boolean).map((id) => ({
        id, want: (page.querySelector(`[data-anchor="${id}"]`)?.getBoundingClientRect().top ?? zero) - zero - 12, h: (root.querySelector(`[data-note="${id}"]`) as HTMLElement | null)?.offsetHeight ?? 150, y: 0,
      }))
      let floor = 0
      for (const n of notes) { n.y = Math.max(floor, n.want); floor = n.y + n.h + gap }
      const at = notes.findIndex((n) => n.id === act.active)
      if (at >= 0) { // the chosen note goes to its line, and the ones above make room if they can
        notes[at].y = Math.max(0, notes[at].want)
        for (let i = at - 1; i >= 0; i--) notes[i].y = Math.min(notes[i].y, notes[i + 1].y - notes[i].h - gap)
        const short = Math.min(0, notes[0].y)
        for (const n of notes.slice(0, at + 1)) n.y -= short
        for (let i = at + 1; i < notes.length; i++) notes[i].y = Math.max(notes[i].want, notes[i - 1].y + notes[i - 1].h + gap)
      }
      setTops((old) => { const now = Object.fromEntries(notes.map((n) => [n.id, Math.round(n.y)])); return JSON.stringify(old) === JSON.stringify(now) ? old : now })
    }
    place()
    const watch = new ResizeObserver(place)
    if (article.current) watch.observe(article.current)
    field.current?.querySelectorAll("[data-note]").forEach((n) => watch.observe(n))
    document.fonts.ready.then(place)
    return () => watch.disconnect()
  }, [ids, act.active, article, face])
  return (
    <>
      {tray && comments.length ? createPortal(<Pile bare ref={pile} done={comments.filter((c) => c.resolved)} onResolve={act.onResolve} />, tray) : null}
      <div ref={field} className="relative mt-5">
        {open.length ? open.map((c) => <div key={c.id} data-note={c.id} className="margin-slot absolute inset-x-0" style={{ top: tops[c.id] ?? 0, visibility: c.id in tops ? undefined : "hidden" }}><Note c={c} pile={pile} {...act} /></div>) : <Quiet any={!!comments.length} />}
      </div>
    </>
  )
}
