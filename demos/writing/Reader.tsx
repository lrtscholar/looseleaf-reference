import * as React from "react"
import { toast } from "sonner"
import { AppBar } from "@/components/extras/app-bar"
import { SyncNote } from "@/components/extras/sync-note"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Highlight } from "@/components/ui/highlight"
import { Icon } from "@/components/ui/icon"
import { Page, PageContent, PageHeader, PageTitle } from "@/components/ui/page"
import { Paper as Sheet } from "@/components/ui/paper"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Strike } from "@/components/ui/strike"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Underline } from "@/components/ui/underline"
import { useReducedMotion } from "@/hooks/use-live-motion"
import { AssistantPanel } from "./Assistant"
import { CommentList, MarginNotes } from "./Comments"
import { cite, ME, TEXTS, type Comment, type Paper, type Run, type Source, type Suggestion } from "./data"
import { Arrive, IconButton, setParam, SubjectDot } from "./parts"

export type Side = "comments" | "assistant"

function useWide() {
  const [wide, set] = React.useState(() => matchMedia("(min-width: 1240px)").matches)
  React.useEffect(() => { const m = matchMedia("(min-width: 1240px)"), on = () => set(m.matches); m.addEventListener("change", on); return () => m.removeEventListener("change", on) }, [])
  return wide
}

export default function Reader({ paper, side, comments, setComments, suggestions, setSuggestions, sources, onHere }: {
  paper: Paper; side: Side; comments: Comment[]; setComments: React.Dispatch<React.SetStateAction<Comment[]>>
  suggestions: Suggestion[]; setSuggestions: React.Dispatch<React.SetStateAction<Suggestion[]>>; sources: Source[]; onHere: (id: string) => void
}) {
  const wide = useWide(), still = useReducedMotion()
  const text = TEXTS[paper.id]
  const article = React.useRef<HTMLElement>(null)
  const mine = comments.filter((c) => c.paper === paper.id)
  const open = mine.filter((c) => !c.resolved)
  const [active, setActive] = React.useState("")
  const [tray, setTray] = React.useState<HTMLElement | null>(null)
  const [drawer, setDrawer] = React.useState(false)
  const [face, setFace] = React.useState(() => localStorage.getItem("face") ?? "hand")
  const [here, setHere] = React.useState(text[0].id)
  const [striking, setStriking] = React.useState("")
  const [resting, setResting] = React.useState(false)
  const [fresh, setFresh] = React.useState("")
  const [sync, setSync] = React.useState<"saved" | "saving">("saved")
  const ideas = paper.id === "lamps" ? suggestions : []
  const current = ideas.find((s) => s.state === "open" && s.id !== striking)

  const saveSoon = () => { setSync("saving"); setTimeout(() => setSync("saved"), 900) }
  const show = (id: string) => {
    const el = article.current?.querySelector(`[data-anchor="${id}"]`), box = el?.getBoundingClientRect()
    if (box && (box.top < 90 || box.bottom > innerHeight - 120)) el!.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" })
  }

  // the marks must find their words again in the other face
  React.useEffect(() => { const t = requestAnimationFrame(() => document.fonts.dispatchEvent(new Event("loadingdone"))); return () => cancelAnimationFrame(t) }, [face])

  // which section is being read
  React.useEffect(() => {
    const on = () => {
      let now = text[0].id
      for (const s of text) { const el = document.getElementById(s.id); if (el && el.getBoundingClientRect().top < innerHeight * 0.4) now = s.id }
      if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) now = text[text.length - 1].id
      setHere(now); onHere(now)
    }
    on(); addEventListener("scroll", on, { passive: true })
    return () => removeEventListener("scroll", on)
  }, [text, onHere])

  function decide(id: string, state: Suggestion["state"]) {
    const set = (to: Suggestion["state"]) => { setSuggestions((x) => x.map((s) => (s.id === id ? { ...s, state: to } : s))); saveSoon() }
    const undo = { label: "Undo", onClick: () => { setFresh(""); set("open") } }
    if (state === "refused") { set("refused"); toast("Suggestion refused", { description: "Your words stay as they were.", action: undo }); return }
    // the old words are struck in red first, then the new ones soak in
    const start = () => {
      show(id); setStriking(id); setResting(true)
      const lines = article.current?.querySelector(`[data-anchor="${id}"] mark`)?.getClientRects().length ?? 3
      const strike = still ? 0 : 650 + 380 * (lines - 1) // a mark takes 600 ms, and 380 more for each further line
      setTimeout(() => { setFresh(id); setStriking(""); set("accepted"); toast.success("Change accepted", { action: undo }) }, strike)
      setTimeout(() => setResting(false), strike + (still ? 0 : 1500)) // time to read the new words before the next slip comes
    }
    if (wide) start(); else { setDrawer(false); setTimeout(start, still ? 0 : 450) }
  }

  const resolve = (id: string, resolved: boolean) => { setComments((x) => x.map((c) => (c.id === id ? { ...c, resolved } : c))); setActive(""); saveSoon() }
  const reply = (id: string, words: string) => { setComments((x) => x.map((c) => (c.id === id ? { ...c, replies: [...c.replies, { by: ME, text: words, when: "now" }] } : c))); saveSoon() }
  const go = (to: Side) => { setParam("side", to === "assistant" ? to : ""); if (to === "assistant" && wide) setTimeout(() => current && show(current.id), 50) }

  function draw(run: Run, i: number) {
    if (typeof run === "string") return <React.Fragment key={i}>{run}</React.Fragment>
    if ("c" in run) {
      const c = mine.find((x) => x.id === run.c)
      if (!c || c.resolved) return <span key={i} data-anchor={run.c}>{run.t}</span>
      const pick = () => { setActive(c.id); go("comments"); if (!wide) setDrawer(true) }
      return (
        <span key={i} data-anchor={c.id} role="button" tabIndex={0} aria-pressed={active === c.id} onClick={pick} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick() } }}
          className="cursor-pointer outline-none hover:ll-swipe focus-visible:ll-swipe">
          {active === c.id && side === "comments" ? <Highlight animate>{run.t}</Highlight> : <Underline tone="pencil">{run.t}</Underline>}
          <Icon name="message-square" size={16} className="ms-1 inline align-[-2px] text-ink-soft" /><span className="sr-only">, comment by {c.by}</span>
        </span>
      )
    }
    if ("s" in run) {
      const s = suggestions.find((x) => x.id === run.s)!
      if (s.state === "accepted") return <span key={i} data-anchor={s.id}>{side === "assistant" ? <Underline tone="green" animate={fresh === s.id} delay={300}><span className={fresh === s.id ? "animate-soak" : undefined}>{s.now}</span></Underline> : s.now}</span>
      if (striking === s.id) return <Strike key={i} data-anchor={s.id} animate>{s.old}</Strike>
      return <span key={i} data-anchor={s.id}>{side === "assistant" && !striking && !resting && current?.id === s.id ? <Highlight key={s.id} animate>{s.old}</Highlight> : s.old}</span>
    }
    const src = sources.find((x) => x.id === run.ref)
    if (!src) return null
    return (
      <Popover key={i}><PopoverTrigger asChild><button type="button" className="text-ink-you underline decoration-1 underline-offset-4 outline-none hover:ll-swipe focus-visible:ll-swipe">({cite(src)})</button></PopoverTrigger>
        <PopoverContent className="grid w-72 gap-1"><p className="font-script text-xl leading-tight font-bold">{src.title}</p><p className="text-ink-soft">{src.authors}, {src.year}. {src.where}</p><p>{src.note}</p><a className="text-ink-you underline underline-offset-4" href={`#/sources?q=${encodeURIComponent(src.title)}`}>Open in sources</a></PopoverContent>
      </Popover>
    )
  }

  const words = paper.title.split(" "), last = words.splice(-2).join(" ")
  const panel = side === "assistant"
    ? <AssistantPanel all={ideas} current={current} busy={!!striking || resting} onDecide={decide} onShow={show} setSuggestions={setSuggestions} />
    : null

  return (
    <>
      <AppBar className="md:hidden" title="Reading" subtitle={`${text.find((s) => s.id === here)?.title}, ${text.findIndex((s) => s.id === here) + 1} of ${text.length}`}
        leading={<Button asChild variant="ghost" size="icon" className="size-11"><a href="#/" aria-label="Back to papers"><Icon name="chevron-left" /></a></Button>}
        actions={<><Button variant="ghost" className="h-11 px-2.5" aria-label={`Comments, ${open.length} open`} onClick={() => { go("comments"); setDrawer(true) }}><Icon name="message-square" />{open.length || null}</Button><IconButton label="Assistant" icon="sparkles" onClick={() => { go("assistant"); setDrawer(true) }} /></>} />
      <div className="mx-auto w-full max-w-[66rem] pb-24 md:px-6 md:pt-5 md:pb-14">
        <div className="mb-4 hidden items-center gap-5 md:flex">
          <a href="#/" className="inline-flex items-center gap-1 text-ink-you underline-offset-4 outline-none hover:underline focus-visible:ll-swipe"><Icon name="chevron-left" />Papers</a>
          <SyncNote state={sync} className="me-auto text-ink-soft" />
          {wide ? null : <><Button variant="outline" onClick={() => { go("comments"); setDrawer(true) }}><Icon name="message-square" />Comments</Button><Button variant="outline" onClick={() => { go("assistant"); setDrawer(true) }}><Icon name="sparkles" />Assistant</Button></>}
        </div>
        <div className={wide ? "grid grid-cols-[minmax(0,1fr)_18rem] gap-7" : ""}>
          <Arrive id={paper.id}>
            <Page as="article" ref={article as React.Ref<HTMLDivElement>} width="full" tilt={wide} className={`max-md:min-h-dvh max-md:px-5 max-md:pt-6 max-md:pb-28 ${face === "plain" ? "face-plain" : ""}`}>
              <PageHeader>
                <PageTitle as={wide ? "h1" : "h2"} underline="none">{words.join(" ")} <Underline animate>{last}</Underline></PageTitle>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-soft">
                  <SubjectDot name={paper.subject} /><span>{paper.authors}</span>
                  <ToggleGroup type="single" variant="outline" size="sm" value={face} onValueChange={(v) => { if (v) { setFace(v); localStorage.setItem("face", v) } }} aria-label="Reading face" className="ms-auto max-md:ms-0 max-md:[&_button]:min-h-11"><ToggleGroupItem value="hand">Hand</ToggleGroupItem><ToggleGroupItem value="plain">Plain</ToggleGroupItem></ToggleGroup>
                </div>
              </PageHeader>
              <PageContent className="gap-9">
                {text.map((s) => (
                  <section key={s.id} id={s.id} className="scroll-mt-20 md:scroll-mt-6">
                    <h2 className="mb-2 font-script text-[1.65rem] font-bold">{s.title}</h2>
                    {s.paras.map((p, i) => <p key={i} className="mb-5 max-w-[62ch] text-[18px] leading-[1.75] text-ink last:mb-0">{p.map(draw)}</p>)}
                  </section>
                ))}
              </PageContent>
            </Page>
          </Arrive>
          {wide ? (
            <aside aria-label="Beside the text" className="relative">
              <div className={side === "assistant" ? "sticky top-5 grid gap-5" : "contents"}>
                <Sheet stock="slip" tilt={false} className="sticky top-5 z-30 p-1.5"><div ref={setTray} className="contents"><ToggleGroup type="single" variant="outline" value={side} onValueChange={(v) => v && go(v as Side)} aria-label="Beside the text" className="w-full [&_button]:flex-1">
                  <ToggleGroupItem value="comments"><Icon name="message-square" />Comments {open.length || ""}</ToggleGroupItem><ToggleGroupItem value="assistant"><Icon name="sparkles" />Assistant</ToggleGroupItem>
                </ToggleGroup></div></Sheet>
                {panel ?? <MarginNotes tray={tray} article={article} face={face} comments={mine} active={active} setActive={(id) => { setActive(id); if (id) show(id) }} onReply={reply} onResolve={resolve} />}
              </div>
            </aside>
          ) : null}
        </div>
      </div>
      {wide ? null : (
        <Drawer open={drawer} onOpenChange={setDrawer}><DrawerContent>
          <DrawerHeader><DrawerTitle>{side === "assistant" ? "Assistant" : "Comments"}</DrawerTitle><DrawerDescription>{side === "assistant" ? "One change at a time. Nothing is changed until you accept." : open.length ? `${open.length} open` : "Nothing is waiting"}</DrawerDescription></DrawerHeader>
          <div className="mx-auto grid w-full max-w-md grid-cols-1 gap-5 overflow-x-clip overflow-y-auto px-5 pt-2 pb-8">
            {panel ?? <CommentList comments={mine} active={active} setActive={setActive} onReply={reply} onResolve={resolve} />}
          </div>
        </DrawerContent></Drawer>
      )}
    </>
  )
}
