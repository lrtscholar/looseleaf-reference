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
import { Tally } from "@/components/ui/tally"
import { Underline } from "@/components/ui/underline"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { EdgeFlag } from "@/components/extras/edge-flag"
import { OnLines } from "@/components/extras/on-lines"
import { SheetTabs, useOpenSheets, type OpenSheets } from "@/components/extras/open-sheets"
import { Picture, PictureStyle } from "@/components/pencil/picture"
import { CODES, LINES, MEMO, START, TALKS, code } from "./data"

/** What can lie open: `talk:marit`, `code:signs`, `memo:first`. One string names it in tabs, tree, history and search. */
type Doc = string
const split = (d: Doc) => d.split(":") as [string, string]
function nameOf(d: Doc) {
  const [k, id] = split(d)
  return k === "talk" ? TALKS.find((t) => t.id === id)!.name.split(",")[0] : k === "code" ? code(id).name : "First thoughts"
}
const iconOf = (d: Doc): IconName => ({ talk: "message-square", code: "tag", memo: "pencil" })[split(d)[0]] as IconName
const ALL: Doc[] = [...TALKS.map((t) => `talk:${t.id}`), ...CODES.map((c) => `code:${c.id}`), "memo:first"]
const PLACE: Record<string, string> = { talk: "Interviews", code: "Codes", memo: "Memos" }
const KEYS: [string[], string][] = [
  [["J", "K"], "Next and previous sentence"],
  [["1", "5"], "Mark it with a code, again to take it off"],
  [["Ctrl", "K"], "Go to anything. Shift Enter opens it beside"],
  [["["], "Back to where you were"],
  [["]"], "Forward again"],
  [["\\"], "One sheet or two"],
  [["O"], "To the other sheet"],
  [["X"], "Close this sheet"],
  [["?"], "This list"],
]

/**
 * A desktop app for reading interviews and marking them. Everything can be reached four ways: the pad on the left (a tree, arrow keys), tabs for what lies open,
 * a search that goes anywhere (Ctrl K), and links between things, with Back and Forward for the way you came.
 * Two sheets can lie side by side. One of them is in hand: its tab is joined to it, keys and links work there, and the other tab is underlined in blue.
 * On a phone the pad comes in from the side, one sheet is open at a time and the codes lie under the thumb.
 */
export default function Fieldwork() {
  const phone = useIsMobile()
  const desk = useOpenSheets("talk:marit", { open: ["talk:marit", "code:voice"] }),
    { doc, view } = desk
  const [marks, setMarks] = useState(START)
  const [line, setLine] = useState<string | null>("marit-0-2")
  const [fresh, setFresh] = useState<string | null>(null)
  const [memo, setMemo] = useState(MEMO)
  const [find, setFind] = useState(false),
    [keys, setKeys] = useState(false),
    [pad, setPad] = useState(false)
  const shift = useRef(false)

  /** Opens something in the sheet in hand, or beside it; `at` is one sentence of an interview. */
  const go: Go = (d, { at, beside } = {}) => {
    const [kind, id] = split(d)
    if (kind === "talk") setLine((l) => at ?? (l?.startsWith(`${id}-`) ? l : LINES.find((x) => x.talk === id)!.id))
    setPad(false)
    setFind(false)
    desk.go(d, { beside: beside && !phone, find: at && `[data-line="${at}"]` })
  }
  const mark = (id: string, c: string) => {
    setFresh(id)
    setMarks((m) => {
      const next = { ...m }
      if (next[id] === c) delete next[id]
      else next[id] = c
      return next
    })
  }
  const walk = (d: number) => {
    const here = LINES.filter((l) => `talk:${l.talk}` === doc),
      i = here.findIndex((l) => l.id === line)
    const next = here[Math.min(here.length - 1, Math.max(0, i + d))]
    if (next) document.querySelector<HTMLElement>(`[data-line="${next.id}"]`)?.focus()
  }

  const keyed = useRef<(e: KeyboardEvent) => void>(() => {})
  keyed.current = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault()
      return setFind(true)
    }
    if (
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      find ||
      keys ||
      (e.target as Element).closest?.("input,textarea,[contenteditable],[role=dialog],[role=menu]")
    )
      return
    const c = CODES.find((x) => x.key === e.key)
    if (c && line && doc.startsWith("talk")) mark(line, c.id)
    else if (e.key === "j") walk(1)
    else if (e.key === "k") walk(-1)
    else if (e.key === "[") desk.back()
    else if (e.key === "]") desk.forward()
    else if (e.key === "\\") {
      if (!phone) desk.beside()
    } else if (e.key === "o") desk.other()
    else if (e.key === "x") desk.close(doc)
    else if (e.key === "?") setKeys(true)
    else return
    e.preventDefault()
  }
  useEffect(() => {
    const f = (e: KeyboardEvent) => keyed.current(e)
    window.addEventListener("keydown", f)
    return () => window.removeEventListener("keydown", f)
  }, [])

  const sheet = (d: Doc) => (
    <DocView
      key={d}
      doc={d}
      scroll={desk.scroll(d)}
      marks={marks}
      line={line}
      fresh={fresh}
      setLine={setLine}
      go={go}
      memo={memo}
      setMemo={setMemo}
    />
  )
  const tree = <Tree doc={doc} go={go} marks={marks} />
  const current = line && doc.startsWith("talk") ? LINES.find((l) => l.id === line && `talk:${l.talk}` === doc) : undefined

  return (
    <PictureStyle>
      <div className="ll-desk flex h-dvh flex-col overflow-clip font-hand">
        <Paper as="header" stock="slip" tilt={false} shadow="slip" className="z-20 flex min-h-13 items-center gap-1 px-2 md:px-3">
          <Button variant="ghost" size="icon" className="size-11 md:hidden" aria-label="Open the pad" onClick={() => setPad(true)}>
            <Icon name="menu" />
          </Button>
          <Button variant="ghost" size="icon" className="max-md:size-11" aria-label="Back" disabled={!desk.canBack} onClick={desk.back}>
            <Icon name="arrow-left" />
          </Button>
          <Button variant="ghost" size="icon" className="max-md:hidden" aria-label="Forward" disabled={!desk.canForward} onClick={desk.forward}>
            <Icon name="arrow-right" />
          </Button>
          <p className="min-w-0 flex-1 truncate ps-2">
            <span className="text-ink-soft max-md:hidden">Lifeboat study / {PLACE[split(doc)[0]]} / </span>
            <strong>{nameOf(doc)}</strong>
          </p>
          <Button variant="ghost" className="max-md:hidden" aria-pressed={!!view.right} onClick={desk.beside}>
            {view.right ? "One sheet" : "Two sheets"}
            <Kbd className="ms-1">\</Kbd>
          </Button>
          <Button variant="outline" className="max-md:size-11" aria-label="Go to anything" onClick={() => setFind(true)}>
            <Icon name="search" />
            <span className="max-md:hidden">Go to anything</span>
            <Kbd className="ms-2 max-md:hidden">Ctrl K</Kbd>
          </Button>
          <Button variant="ghost" size="icon" className="max-md:hidden" aria-label="Keys" onClick={() => setKeys(true)}>
            ?
          </Button>
        </Paper>
        <div className="flex min-h-0 flex-1">
          <Paper
            as="aside"
            stock="pad"
            rules="none"
            tilt={false}
            fastener="binder-clip"
            className="z-10 mx-5 mt-12 mb-5 w-64 shrink-0 overflow-visible py-4 max-md:hidden"
          >
            {tree}
          </Paper>
          <div className="flex min-w-0 flex-1 flex-col pt-3 md:pe-5 md:pb-5">
            <SheetTabs desk={desk} name={nameOf} icon={iconOf} controls="sheets" className="max-md:hidden" />
            <div id="sheets" className="min-h-0 flex-1">
              {view.right && !phone ? (
                <ResizablePanelGroup orientation="horizontal" className="h-full">
                  <ResizablePanel defaultSize="54%" minSize="30%">
                    <div {...desk.side("left")} className="h-full">
                      {sheet(view.left)}
                    </div>
                  </ResizablePanel>
                  <ResizableHandle withHandle aria-label="Make one side wider" />
                  <ResizablePanel defaultSize="46%" minSize="30%">
                    <div {...desk.side("right")} className="h-full animate-in slide-in-from-right-8 fade-in-0">
                      {sheet(view.right)}
                    </div>
                  </ResizablePanel>
                </ResizablePanelGroup>
              ) : (
                <div {...desk.side(view.on)} className="h-full">
                  {sheet(doc)}
                </div>
              )}
            </div>
            {current ? (
              <Paper
                stock="index-card"
                rules="none"
                tilt={false}
                shadow="pad"
                as="section"
                aria-label="Codes for this sentence"
                className="z-10 flex flex-wrap items-center gap-2 px-3 py-2.5 max-md:pb-4 md:mt-3"
              >
                {CODES.map((c) => {
                  const on = marks[current.id] === c.id
                  return (
                    <Button
                      key={c.id}
                      size={phone ? "default" : "sm"}
                      variant={on ? "secondary" : "outline"}
                      aria-pressed={on}
                      className="max-md:min-h-11"
                      onClick={() => mark(current.id, c.id)}
                    >
                      <span className="size-2.5" style={{ background: `var(--ll-${c.flag})` }} />
                      {c.name}
                      <Kbd className="max-md:hidden">{c.key}</Kbd>
                    </Button>
                  )
                })}
              </Paper>
            ) : null}
          </div>
        </div>

        <Sheet open={pad} onOpenChange={setPad}>
          <SheetContent
            side="left"
            stock="pad"
            onCloseAutoFocus={(e) => {
              if (!pad) e.preventDefault()
            }}
          >
            <SheetHeader>
              <SheetTitle>Lifeboat study</SheetTitle>
            </SheetHeader>
            <div className="overflow-y-auto pb-6">{tree}</div>
          </SheetContent>
        </Sheet>
        <CommandDialog
          open={find}
          onOpenChange={setFind}
          title="Go to anything"
          description="Type a name, a code or a few words somebody said"
          commandProps={{
            onKeyDownCapture: (e) => {
              shift.current = e.shiftKey
            },
            onPointerDownCapture: (e) => {
              shift.current = e.shiftKey
            },
          }}
        >
          <CommandInput placeholder="A name, a code, a few words" />
          <CommandList className="min-w-0">
            <CommandEmpty>
              <div className="grid justify-items-center gap-2 py-4">
                <Mascot pose="search" size={84} />
                Nobody said that.
              </div>
            </CommandEmpty>
            <CommandGroup heading="Had in hand lately">
              {desk.recent
                .filter((d) => d !== doc)
                .slice(0, 3)
                .map((d) => (
                  <FindItem key={d} d={d} id="lately" onGo={() => go(d, { beside: shift.current })} />
                ))}
            </CommandGroup>
            <CommandGroup heading="Everything">
              {ALL.map((d) => (
                <FindItem key={d} d={d} more={desk.open.includes(d) ? "open" : undefined} onGo={() => go(d, { beside: shift.current })} />
              ))}
            </CommandGroup>
            <CommandGroup heading="They said">
              {LINES.map((l) => (
                <CommandItem key={l.id} value={l.text} className="min-w-0" onSelect={() => go(`talk:${l.talk}`, { at: l.id, beside: shift.current })}>
                  <span className="truncate">{l.text}</span>
                  <CommandShortcut>{nameOf(`talk:${l.talk}`)}</CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </CommandDialog>
        <Dialog open={keys} onOpenChange={setKeys}>
          <DialogContent tape="corner">
            <DialogHeader>
              <DialogTitle>Without the mouse</DialogTitle>
            </DialogHeader>
            <dl className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3">
              {KEYS.map(([k, what]) => (
                <Fragment key={what}>
                  <dt className="flex gap-1">
                    {k.map((x, i) => (
                      <Fragment key={x}>
                        {i ? <span>{k[0] === "1" ? "to" : k[0] === "Ctrl" ? "" : "or"}</span> : null}
                        <Kbd>{x}</Kbd>
                      </Fragment>
                    ))}
                  </dt>
                  <dd>{what}</dd>
                </Fragment>
              ))}
            </dl>
          </DialogContent>
        </Dialog>
      </div>
    </PictureStyle>
  )
}
type Go = (d: Doc, o?: { at?: string; beside?: boolean }) => void

const FindItem = ({ d, id = "", more, onGo }: { d: Doc; id?: string; more?: string; onGo: () => void }) => (
  <CommandItem value={`${nameOf(d)} ${id}`} onSelect={onGo}>
    <Icon name={iconOf(d)} />
    {nameOf(d)}
    {more ? <CommandShortcut>{more}</CommandShortcut> : null}
  </CommandItem>
)

/** The pad: a tree with arrow keys. Up and down walk through what is in sight, left and right close and open a part. */
function Tree({ doc, go, marks }: { doc: Doc; go: Go; marks: Record<string, string> }) {
  const counts = useMemo(() => Object.values(marks).reduce<Record<string, number>>((n, c) => ({ ...n, [c]: (n[c] ?? 0) + 1 }), {}), [marks])
  const box = useRef<HTMLDivElement>(null)
  const parts: [string, string, Doc[]][] = [
    ["Interviews", "message", ALL.filter((d) => d.startsWith("talk"))],
    ["Codes", "tag", ALL.filter((d) => d.startsWith("code"))],
    ["Memos", "pencil", ["memo:first"]],
  ]
  return (
    <div
      ref={box}
      role="tree"
      aria-label="Lifeboat study"
      className="px-3"
      onKeyDown={(e) => {
        const all = [...box.current!.querySelectorAll<HTMLElement>("[role=treeitem]")],
          i = all.indexOf(document.activeElement as HTMLElement)
        if (i < 0) return
        const me = all[i],
          part = me.getAttribute("aria-expanded")
        if (e.key === "ArrowDown") all[i + 1]?.focus()
        else if (e.key === "ArrowUp") all[i - 1]?.focus()
        else if (e.key === "ArrowRight" && part === "false") me.click()
        else if (e.key === "ArrowLeft" && part === "true") me.click()
        else if (e.key === "ArrowLeft")
          all
            .slice(0, i)
            .reverse()
            .find((x) => x.hasAttribute("aria-expanded"))
            ?.focus()
        else return
        e.preventDefault()
      }}
    >
      {parts.map(([name, icon, docs]) => (
        <Collapsible key={name} defaultOpen className="group/part mb-2">
          <CollapsibleTrigger
            role="treeitem"
            className="flex min-h-9 w-full cursor-pointer items-center gap-2 px-1 text-start font-bold outline-none hover:underline focus-visible:outline-2 focus-visible:outline-(--ll-ink-you) max-md:min-h-11"
          >
            <Picture name={icon} size={26} />
            {name}
            <Icon
              name="chevron-down"
              size={16}
              className="ms-auto transition-[rotate] duration-(--ll-dur-pop) group-data-[state=closed]/part:-rotate-90"
            />
          </CollapsibleTrigger>
          <CollapsibleContent role="group">
            {docs.map((d) => {
              const [k, id] = split(d),
                on = d === doc,
                c = k === "code" ? code(id) : undefined
              return (
                <ContextMenu key={d}>
                  <ContextMenuTrigger asChild>
                    <button
                      type="button"
                      role="treeitem"
                      aria-selected={on}
                      tabIndex={on ? 0 : -1}
                      onClick={() => go(d)}
                      className={cn(
                        "relative flex min-h-9 w-full cursor-pointer items-center gap-2 ps-7 pe-1 text-start outline-none hover:bg-hi/35 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you) max-md:min-h-11",
                        on && "font-bold",
                      )}
                    >
                      {c ? <span className="size-2.5 shrink-0" style={{ background: `var(--ll-${c.flag})` }} /> : null}
                      <span className="min-w-0 truncate">
                        {on ? (
                          <Highlight animate key={d}>
                            {nameOf(d)}
                          </Highlight>
                        ) : (
                          nameOf(d)
                        )}
                      </span>
                      {c && counts[id] ? (
                        <span className="ms-auto">
                          <Tally count={counts[id]} size="sm" label={`${counts[id]} marked`} />
                        </span>
                      ) : null}
                    </button>
                  </ContextMenuTrigger>
                  <ContextMenuContent>
                    <ContextMenuItem onSelect={() => go(d)}>Open</ContextMenuItem>
                    <ContextMenuItem onSelect={() => go(d, { beside: true })}>Open beside</ContextMenuItem>
                  </ContextMenuContent>
                </ContextMenu>
              )
            })}
          </CollapsibleContent>
        </Collapsible>
      ))}
    </div>
  )
}

function DocView({
  doc,
  scroll,
  marks,
  line,
  fresh,
  setLine,
  go,
  memo,
  setMemo,
}: {
  doc: Doc
  scroll: ReturnType<OpenSheets["scroll"]>
  marks: Record<string, string>
  line: string | null
  fresh: string | null
  setLine: (l: string) => void
  go: Go
  memo: string
  setMemo: (m: string) => void
}) {
  const [kind, id] = split(doc)
  if (kind === "talk") {
    const t = TALKS.find((x) => x.id === id)!
    return (
      <Paper
        rules="ruled"
        tilt={false}
        seed={doc}
        {...scroll}
        ref={scroll.ref as never}
        className="h-full overflow-x-clip overflow-y-auto ps-14 pe-5 pb-8"
      >
        <OnLines>
          <h1 className="font-script text-4xl font-bold">{t.name}</h1>
          <p className="text-ink-soft">
            {t.who}. {t.when}
          </p>
          {t.lines.map((l, i) => (
            <div key={i}>
              {l.ask ? <p className="mt-4 font-bold">{l.ask}</p> : null}
              <p className="max-w-[58ch] text-[17px]">
                {l.say.map((s, j) => {
                  const key = `${id}-${i}-${j}`,
                    c = marks[key],
                    here = key === line
                  const words = c ? (
                    <Highlight key={c} tone={code(c).tone} animate={here && fresh === key}>
                      {s}
                    </Highlight>
                  ) : (
                    s
                  )
                  return (
                    <Fragment key={key}>
                      <span
                        role="button"
                        tabIndex={here ? 0 : -1}
                        data-line={key}
                        data-go={c ? `code:${c}` : undefined}
                        aria-pressed={here}
                        aria-label={`${s}${c ? ` Marked: ${code(c).name}` : ""}`}
                        onClick={() => setLine(key)}
                        onFocus={() => setLine(key)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && c) go(`code:${c}`, { beside: e.shiftKey })
                        }}
                        className="cursor-pointer outline-none hover:underline hover:decoration-dashed hover:underline-offset-4"
                      >
                        {here ? (
                          <Underline tone="blue" key={`${key}-u`}>
                            {words}
                          </Underline>
                        ) : (
                          words
                        )}
                      </span>{" "}
                    </Fragment>
                  )
                })}
              </p>
            </div>
          ))}
        </OnLines>
      </Paper>
    )
  }
  if (kind === "code") {
    const c = code(id),
      found = LINES.filter((l) => marks[l.id] === id)
    return (
      <Paper stock="index-card" rules="none" tilt={false} seed={doc} className="@container/sheet h-full">
        <EdgeFlag tone={c.flag} top={18} className="max-md:hidden" />
        <div {...scroll} className="h-full overflow-y-auto px-6 py-5">
          <h1 className="font-script text-4xl font-bold">{c.name}</h1>
          <p className="mt-1 text-ink-soft">{c.means}</p>
          {/* as wide as its own sheet allows, not as the window: two columns alone, one when it lies beside another */}
          <ul className="mt-5 grid gap-x-8 gap-y-1 @3xl/sheet:grid-cols-2">
            {found.map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  data-go={`talk:${l.talk}`}
                  onClick={(e) => go(`talk:${l.talk}`, { at: l.id, beside: e.shiftKey })}
                  className="grid w-full cursor-pointer gap-0.5 border-b border-dashed border-pencil-mark py-3 text-start outline-none hover:bg-hi/35 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                >
                  <span className="text-[17px]">“{l.text}”</span>
                  <span className="flex items-center gap-1 text-sm text-ink-you underline">
                    {nameOf(`talk:${l.talk}`)}
                    <Icon name="arrow-up-right" size={14} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {found.length ? null : (
            <p className="mt-6">
              Nothing marked yet. Open an interview and press <Kbd>{c.key}</Kbd> on a sentence.
            </p>
          )}
        </div>
      </Paper>
    )
  }
  return (
    <Paper rules="ruled" tilt={false} seed={doc} {...scroll} ref={scroll.ref as never} className="h-full overflow-y-auto ps-14 pe-5 pb-8">
      <OnLines>
        <h1 className="font-script text-4xl font-bold">First thoughts</h1>
        <textarea
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          aria-label="Memo"
          rows={8}
          className="w-full resize-none bg-transparent text-[17px] text-ink-you caret-(--ll-caret) outline-none"
        />
      </OnLines>
    </Paper>
  )
}
