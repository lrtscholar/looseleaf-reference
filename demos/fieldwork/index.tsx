import "@/components/extras/art/register"
import { Fragment, useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Highlight } from "@/components/ui/highlight"
import { Icon, type IconName } from "@/components/ui/icon"
import { Kbd } from "@/components/ui/kbd"
import { Mascot } from "@/components/ui/mascot"
import { Paper } from "@/components/ui/paper"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tally } from "@/components/ui/tally"
import { Underline } from "@/components/ui/underline"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { EdgeFlag } from "@/components/extras/edge-flag"
import { OnLines } from "@/components/extras/on-lines"
import { CODES, LINES, MEMO, START, TALKS, code } from "./data"

/** What can lie open: `talk:marit`, `code:signs`, `memo:first`. One string names it in tabs, tree, history and search. */
type Doc = string
const split = (d: Doc) => d.split(":") as [string, string]
function nameOf(d: Doc) { const [k, id] = split(d); return k === "talk" ? TALKS.find((t) => t.id === id)!.name.split(",")[0] : k === "code" ? code(id).name : "First thoughts" }
const iconOf = (d: Doc): IconName => ({ talk: "message-square", code: "tag", memo: "pencil" })[split(d)[0]] as IconName
const ALL: Doc[] = [...TALKS.map((t) => `talk:${t.id}`), ...CODES.map((c) => `code:${c.id}`), "memo:first"]
const KEYS: [string[], string][] = [[["J", "K"], "Next and previous sentence"], [["1", "5"], "Mark it with a code, again to take it off"], [["Ctrl", "K"], "Go to anything"], [["["], "Back to where you were"], [["]"], "Forward again"], [["\\"], "Open beside"], [["?"], "This list"]]

/**
 * A desktop app for reading interviews and marking them. Everything can be reached four ways: the pad on the left (a tree, arrow keys), tabs for what lies open,
 * a search that goes anywhere (Ctrl K), and links between things, with Back and Forward for the way you came. Two sheets can lie side by side.
 * On a phone the pad comes in from the side, one sheet is open at a time and the codes lie under the thumb.
 */
export default function Fieldwork() {
  const phone = useIsMobile()
  const [trip, setTrip] = useState<{ list: Doc[]; at: number }>({ list: ["talk:marit"], at: 0 })
  const [open, setOpen] = useState<Doc[]>(["talk:marit", "code:voice"])
  const [beside, setBeside] = useState<Doc | null>(null)
  const [marks, setMarks] = useState(START)
  const [line, setLine] = useState<string | null>("marit-0-2")
  const [fresh, setFresh] = useState<string | null>(null)
  const [memo, setMemo] = useState(MEMO)
  const [find, setFind] = useState(false), [keys, setKeys] = useState(false), [pad, setPad] = useState(false)
  const doc = trip.list[trip.at]

  const go = (d: Doc, at?: string) => {
    setOpen((o) => (o.includes(d) ? o : [...o, d]))
    setTrip((t) => (t.list[t.at] === d ? t : { list: [...t.list.slice(0, t.at + 1), d], at: t.at + 1 }))
    const [k, id] = split(d)
    if (k === "talk") setLine(at ?? LINES.find((l) => l.talk === id)!.id)
    setPad(false); setFind(false)
  }
  const step = (n: number) => setTrip((t) => { const at = Math.min(t.list.length - 1, Math.max(0, t.at + n)); setOpen((o) => (o.includes(t.list[at]) ? o : [...o, t.list[at]])); return { ...t, at } })
  const close = (d: Doc) => {
    if (open.length < 2) return
    const rest = open.filter((x) => x !== d)
    setOpen(rest)
    if (d === doc) go(rest[Math.max(0, open.indexOf(d) - 1)])
  }
  const mark = (id: string, c: string) => { setFresh(id); setMarks((m) => { const n = { ...m }; if (n[id] === c) delete n[id]; else n[id] = c; return n }) }
  const walk = (d: number) => { const here = LINES.filter((l) => `talk:${l.talk}` === doc), i = here.findIndex((l) => l.id === line), next = here[Math.min(here.length - 1, Math.max(0, i + d))]; if (next) { setLine(next.id); document.querySelector<HTMLElement>(`[data-line="${next.id}"]`)?.focus() } }

  const keyed = useRef<(e: KeyboardEvent) => void>(() => {})
  keyed.current = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); return setFind(true) }
    if (e.ctrlKey || e.metaKey || e.altKey || find || keys || (e.target as Element).closest("input,textarea,[contenteditable]")) return
    const c = CODES.find((x) => x.key === e.key)
    if (c && line && doc.startsWith("talk")) mark(line, c.id)
    else if (e.key === "j") walk(1)
    else if (e.key === "k") walk(-1)
    else if (e.key === "[") step(-1)
    else if (e.key === "]") step(1)
    else if (e.key === "\\") setBeside((b) => (b ? null : open.find((o) => o !== doc) ?? "memo:first"))
    else if (e.key === "?") setKeys(true)
    else return
    e.preventDefault()
  }
  useEffect(() => { const f = (e: KeyboardEvent) => keyed.current(e); window.addEventListener("keydown", f); return () => window.removeEventListener("keydown", f) }, [])

  const sheet = (d: Doc) => <DocView key={d} doc={d} marks={marks} line={line} fresh={fresh} setLine={setLine} go={go} memo={memo} setMemo={setMemo} />
  const tree = <Tree doc={doc} go={go} marks={marks} beside={(d) => { setBeside(d); setPad(false) }} />
  const current = line && doc.startsWith("talk") ? LINES.find((l) => l.id === line && `talk:${l.talk}` === doc) : undefined

  return (
    <div className="ll-desk flex h-dvh flex-col overflow-clip font-hand">
      <Paper as="header" stock="slip" tilt={false} shadow="slip" className="z-20 flex min-h-13 items-center gap-1 px-2 md:px-3">
        <Button variant="ghost" size="icon" className="size-11 md:hidden" aria-label="Open the pad" onClick={() => setPad(true)}><Icon name="menu" /></Button>
        <Button variant="ghost" size="icon" className="max-md:size-11" aria-label="Back" disabled={!trip.at} onClick={() => step(-1)}><Icon name="arrow-left" /></Button>
        <Button variant="ghost" size="icon" className="max-md:hidden" aria-label="Forward" disabled={trip.at >= trip.list.length - 1} onClick={() => step(1)}><Icon name="arrow-right" /></Button>
        <p className="min-w-0 flex-1 truncate ps-2"><span className="text-ink-soft max-md:hidden">Lifeboat study / {{ talk: "Interviews", code: "Codes", memo: "Memos" }[split(doc)[0]]} / </span><strong>{nameOf(doc)}</strong></p>
        <Button variant="outline" className="max-md:size-11" aria-label="Go to anything" onClick={() => setFind(true)}><Icon name="search" /><span className="max-md:hidden">Go to anything</span><Kbd className="ms-2 max-md:hidden">Ctrl K</Kbd></Button>
        <Button variant="ghost" size="icon" className="max-md:hidden" aria-label="Keys" onClick={() => setKeys(true)}>?</Button>
      </Paper>
      <div className="flex min-h-0 flex-1">
        <Paper as="aside" stock="pad" rules="none" tilt={false} fastener="binder-clip" className="z-10 mx-5 mt-12 mb-5 w-64 shrink-0 overflow-visible py-4 max-md:hidden">{tree}</Paper>
        <div className="flex min-w-0 flex-1 flex-col pt-3 md:pe-5 md:pb-5">
          <div className="max-md:hidden"><Tabs value={doc} onValueChange={(d) => go(d)}><TabsList aria-label="Lying open" className="relative z-[2] -mb-[3px] ps-4">{open.map((d) => (
            <div key={d} className="group/doc relative animate-in fade-in-0 slide-in-from-bottom-2">
              <TabsTrigger value={d} className="ps-3 pe-9" onAuxClick={(e) => e.button === 1 && close(d)}><Icon name={iconOf(d)} />{nameOf(d)}</TabsTrigger>
              {open.length > 1 ? <button type="button" aria-label={`Close ${nameOf(d)}`} onClick={() => close(d)} className="absolute end-1.5 top-2 z-10 grid size-6 cursor-pointer place-items-center outline-none hover:bg-hi focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"><Icon name="x" size={14} /></button> : null}
            </div>))}</TabsList></Tabs></div>
          <div className="min-h-0 flex-1">
            {beside && !phone ? (
              <ResizablePanelGroup orientation="horizontal" className="h-full">
                <ResizablePanel defaultSize="58%" minSize="30%">{sheet(doc)}</ResizablePanel>
                <ResizableHandle withHandle aria-label="Make one side wider" />
                <ResizablePanel defaultSize="42%" minSize="25%"><div className="relative h-full animate-in slide-in-from-right-8 fade-in-0">{sheet(beside)}<Button variant="ghost" size="icon" className="absolute end-3 top-3 z-10" aria-label={`Put ${nameOf(beside)} away`} onClick={() => setBeside(null)}><Icon name="x" /></Button></div></ResizablePanel>
              </ResizablePanelGroup>
            ) : sheet(doc)}
          </div>
          {current ? (
            <Paper stock="index-card" rules="none" tilt={false} shadow="pad" as="section" aria-label="Codes for this sentence" className="z-10 flex flex-wrap items-center gap-2 px-3 py-2.5 max-md:pb-4 md:mt-3">
              {CODES.map((c) => { const on = marks[current.id] === c.id; return <Button key={c.id} size={phone ? "default" : "sm"} variant={on ? "secondary" : "outline"} aria-pressed={on} className="max-md:min-h-11" onClick={() => mark(current.id, c.id)}><span className="size-2.5" style={{ background: `var(--ll-${c.flag})` }} />{c.name}<Kbd className="max-md:hidden">{c.key}</Kbd></Button> })}
            </Paper>
          ) : null}
        </div>
      </div>

      <Sheet open={pad} onOpenChange={setPad}><SheetContent side="left" stock="pad"><SheetHeader><SheetTitle>Lifeboat study</SheetTitle></SheetHeader><div className="overflow-y-auto pb-6">{tree}</div></SheetContent></Sheet>
      <CommandDialog open={find} onOpenChange={setFind} title="Go to anything" description="Type a name, a code or a few words somebody said">
        <CommandInput placeholder="A name, a code, a few words" />
        <CommandList className="min-w-0"><CommandEmpty><div className="grid justify-items-center gap-2 py-4"><Mascot pose="search" size={84} />Nobody said that.</div></CommandEmpty>
          <CommandGroup heading="Open">{ALL.map((d) => <CommandItem key={d} value={nameOf(d)} onSelect={() => go(d)}><Icon name={iconOf(d)} />{nameOf(d)}{open.includes(d) ? <CommandShortcut>open</CommandShortcut> : null}</CommandItem>)}</CommandGroup>
          <CommandGroup heading="They said">{LINES.map((l) => <CommandItem key={l.id} value={l.text} className="min-w-0" onSelect={() => go(`talk:${l.talk}`, l.id)}><span className="truncate">{l.text}</span><CommandShortcut>{nameOf(`talk:${l.talk}`)}</CommandShortcut></CommandItem>)}</CommandGroup></CommandList>
      </CommandDialog>
      <Dialog open={keys} onOpenChange={setKeys}><DialogContent tape="corner"><DialogHeader><DialogTitle>Without the mouse</DialogTitle></DialogHeader><dl className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3">{KEYS.map(([k, what]) => <Fragment key={what}><dt className="flex gap-1">{k.map((x, i) => <Fragment key={x}>{i ? <span>{k[0] === "1" ? "to" : k[0] === "Ctrl" ? "" : "or"}</span> : null}<Kbd>{x}</Kbd></Fragment>)}</dt><dd>{what}</dd></Fragment>)}</dl></DialogContent></Dialog>
    </div>
  )
}

/** The pad: a tree with arrow keys. Up and down walk through what is in sight, left and right close and open a part. */
function Tree({ doc, go, marks, beside }: { doc: Doc; go: (d: Doc) => void; marks: Record<string, string>; beside: (d: Doc) => void }) {
  const counts = useMemo(() => Object.values(marks).reduce<Record<string, number>>((n, c) => ({ ...n, [c]: (n[c] ?? 0) + 1 }), {}), [marks])
  const box = useRef<HTMLDivElement>(null)
  const parts: [string, IconName, Doc[]][] = [["Interviews", "folder-open", ALL.filter((d) => d.startsWith("talk"))], ["Codes", "tag", ALL.filter((d) => d.startsWith("code"))], ["Memos", "pencil", ["memo:first"]]]
  return (
    <div ref={box} role="tree" aria-label="Lifeboat study" className="px-3" onKeyDown={(e) => {
      const all = [...box.current!.querySelectorAll<HTMLElement>("[role=treeitem]")], i = all.indexOf(document.activeElement as HTMLElement)
      if (i < 0) return
      const me = all[i], part = me.getAttribute("aria-expanded")
      if (e.key === "ArrowDown") all[i + 1]?.focus()
      else if (e.key === "ArrowUp") all[i - 1]?.focus()
      else if (e.key === "ArrowRight" && part === "false") me.click()
      else if (e.key === "ArrowLeft" && part === "true") me.click()
      else if (e.key === "ArrowLeft") all.slice(0, i).reverse().find((x) => x.hasAttribute("aria-expanded"))?.focus()
      else return
      e.preventDefault()
    }}>
      {parts.map(([name, icon, docs]) => (
        <Collapsible key={name} defaultOpen className="group/part mb-2">
          <CollapsibleTrigger role="treeitem" className="flex min-h-9 w-full cursor-pointer items-center gap-2 px-1 text-start font-bold outline-none hover:underline focus-visible:outline-2 focus-visible:outline-(--ll-ink-you) max-md:min-h-11"><Icon name={icon} size={18} />{name}<Icon name="chevron-down" size={16} className="ms-auto transition-[rotate] duration-(--ll-dur-pop) group-data-[state=closed]/part:-rotate-90" /></CollapsibleTrigger>
          <CollapsibleContent role="group">{docs.map((d) => {
            const [k, id] = split(d), on = d === doc, c = k === "code" ? code(id) : undefined
            return (
              <ContextMenu key={d}><ContextMenuTrigger asChild>
                <button type="button" role="treeitem" aria-selected={on} tabIndex={on ? 0 : -1} onClick={() => go(d)} className={cn("relative flex min-h-9 w-full cursor-pointer items-center gap-2 ps-7 pe-1 text-start outline-none hover:bg-hi/35 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you) max-md:min-h-11", on && "font-bold")}>
                  {c ? <span className="size-2.5 shrink-0" style={{ background: `var(--ll-${c.flag})` }} /> : null}<span className="min-w-0 truncate">{on ? <Highlight animate key={d}>{nameOf(d)}</Highlight> : nameOf(d)}</span>
                  {c && counts[id] ? <span className="ms-auto"><Tally count={counts[id]} size="sm" label={`${counts[id]} marked`} /></span> : null}
                </button></ContextMenuTrigger>
                <ContextMenuContent><ContextMenuItem onSelect={() => go(d)}>Open</ContextMenuItem><ContextMenuItem onSelect={() => beside(d)}>Open beside</ContextMenuItem></ContextMenuContent></ContextMenu>
            )
          })}</CollapsibleContent>
        </Collapsible>
      ))}
    </div>
  )
}

function DocView({ doc, marks, line, fresh, setLine, go, memo, setMemo }: { doc: Doc; marks: Record<string, string>; line: string | null; fresh: string | null; setLine: (l: string) => void; go: (d: Doc, at?: string) => void; memo: string; setMemo: (m: string) => void }) {
  const [kind, id] = split(doc)
  if (kind === "talk") {
    const t = TALKS.find((x) => x.id === id)!
    return (
      <Paper rules="ruled" tilt={false} seed={doc} className="h-full overflow-x-clip overflow-y-auto ps-14 pe-5 pb-8">
        <OnLines>
          <h1 className="font-script text-4xl font-bold">{t.name}</h1>
          <p className="text-ink-soft">{t.who}. {t.when}</p>
          {t.lines.map((l, i) => (
            <div key={i}>
              {l.ask ? <p className="mt-4 font-bold">{l.ask}</p> : null}
              <p className="max-w-[58ch] text-[17px]">{l.say.map((s, j) => {
                const key = `${id}-${i}-${j}`, c = marks[key], here = key === line
                return <Fragment key={key}><span role="button" tabIndex={here ? 0 : -1} data-line={key} aria-pressed={here} aria-label={`${s}${c ? ` Marked: ${code(c).name}` : ""}`} onClick={() => setLine(key)} onFocus={() => setLine(key)} onKeyDown={(e) => { if (e.key === "Enter" && c) go(`code:${c}`) }} className="cursor-pointer outline-none hover:underline hover:decoration-dashed hover:underline-offset-4">
                  {here ? <Underline tone="blue" key={`${key}-u`}>{c ? <Highlight key={c} tone={code(c).tone} animate={fresh === key}>{s}</Highlight> : s}</Underline> : c ? <Highlight key={c} tone={code(c).tone}>{s}</Highlight> : s}
                </span>{" "}</Fragment>
              })}</p>
            </div>
          ))}
        </OnLines>
      </Paper>
    )
  }
  if (kind === "code") {
    const c = code(id), found = LINES.filter((l) => marks[l.id] === id)
    return (
      <Paper stock="index-card" rules="none" tilt={false} seed={doc} className="h-full"><EdgeFlag tone={c.flag} top={18} className="max-md:hidden" />
        <div className="h-full overflow-y-auto px-6 py-5"><h1 className="font-script text-4xl font-bold">{c.name}</h1><p className="mt-1 text-ink-soft">{c.means}</p>
          <ul className="mt-5 grid gap-1">{found.map((l) => <li key={l.id}><button type="button" onClick={() => go(`talk:${l.talk}`, l.id)} className="grid w-full cursor-pointer gap-0.5 border-b border-dashed border-pencil-mark py-3 text-start outline-none hover:bg-hi/35 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"><span className="text-[17px]">“{l.text}”</span><span className="flex items-center gap-1 text-sm text-ink-you underline">{nameOf(`talk:${l.talk}`)}<Icon name="arrow-up-right" size={14} /></span></button></li>)}</ul>
          {found.length ? null : <p className="mt-6">Nothing marked yet. Open an interview and press <Kbd>{c.key}</Kbd> on a sentence.</p>}
        </div></Paper>
    )
  }
  return <Paper rules="ruled" tilt={false} seed={doc} className="h-full overflow-y-auto ps-14 pe-5 pb-8"><OnLines><h1 className="font-script text-4xl font-bold">First thoughts</h1><textarea value={memo} onChange={(e) => setMemo(e.target.value)} aria-label="Memo" rows={8} className="w-full resize-none bg-transparent text-[17px] text-ink-you caret-(--ll-caret) outline-none" /></OnLines></Paper>
}
