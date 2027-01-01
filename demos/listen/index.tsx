import "@/components/extras/art/register"
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Circled } from "@/components/ui/circled"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Icon, type IconName } from "@/components/ui/icon"
import { Mascot } from "@/components/ui/mascot"
import { Paper } from "@/components/ui/paper"
import { Reveal } from "@/components/ui/reveal"
import { Toaster } from "@/components/ui/sonner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Underline } from "@/components/ui/underline"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { AppBar } from "@/components/extras/app-bar"
import { ScreenStack, useScreens, type Screens } from "@/components/extras/screen-stack"
import { SwipeRow } from "@/components/extras/swipe-row"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { Timeline, TimelineItem } from "@/components/extras/timeline"
import { Picture, PictureStyle } from "@/components/pencil/picture"
import { EPISODES, SHOWS, clock, episode, show, type Episode } from "./data"
import { Cassette, Spine, Wave } from "./tape"

const TABS = [
  ["new", "New", "headphones"],
  ["shelf", "Shelf", "library"],
  ["queue", "Up next", "list-todo"],
] as const

/**
 * A listening app. What it shows: something that goes on while people move about. The tape in the bar above the tabs is the same tape
 * as in the player; pressing the bar lifts it up, dragging the player down puts it back, and every screen keeps its place meanwhile.
 * Also: rows that slide aside, a shelf to choose from, search that takes the place of the title, and a list put in order by hand.
 */
export default function Listen() {
  const phone = useIsMobile()
  const nav = useScreens({ name: "shelf" }, { history: true, tab: "new" }),
    { tab } = nav
  const [on, setOn] = useState("h41")
  const [at, setAt] = useState<Record<string, number>>({ h41: 11 * 60 + 20 })
  const [run, setRun] = useState(false)
  const [queue, setQueue] = useState(["m8", "k30", "o5"])
  const [filed, setFiled] = useState<string[]>(["h40", "s11"])
  // over the whole screen the player is a step of its own, so the phone's Back closes it; beside the list on a wide screen it is not
  const player = useScreens({ name: "player" }, { history: true })
  const [beside, setBeside] = useState(false)
  const open = beside || player.depth > 0
  const setOpen = (o: boolean) => {
    if (!o) {
      setBeside(false)
      player.back()
    } else if (innerWidth >= 1024) setBeside(true)
    else player.push("open")
  }
  const [find, setFind] = useState<string | null>(null)
  const now = episode(on),
    seconds = now.minutes * 60,
    pos = at[on] ?? 0

  useEffect(() => {
    if (!run) return
    const t = setInterval(() => setAt((a) => ({ ...a, [on]: Math.min(seconds, (a[on] ?? 0) + 1) })), 1000)
    return () => clearInterval(t)
  }, [run, on, seconds])
  useEffect(() => {
    if (run && pos >= seconds) {
      const [next, ...rest] = queue
      if (next) {
        setOn(next)
        setQueue(rest)
      } else setRun(false)
    }
  }, [run, pos, seconds, queue])

  const play = (id: string) => {
    if (id === on) setRun(!run)
    else {
      setOn(id)
      setRun(true)
      setQueue((q) => q.filter((x) => x !== id))
    }
  }
  const later = (id: string) => {
    if (queue.includes(id)) return toast("Already up next")
    setQueue((q) => [...q, id])
    toast.success("Up next", { description: episode(id).title, action: { label: "Undo", onClick: () => setQueue((q) => q.filter((x) => x !== id)) } })
  }
  const file = (id: string) => {
    setFiled((f) => [...f, id])
    toast("Filed as heard", { description: episode(id).title, action: { label: "Undo", onClick: () => setFiled((f) => f.filter((x) => x !== id)) } })
  }
  const row = (e: Episode) => (
    <Row
      key={e.id}
      e={e}
      on={e.id === on}
      run={run && e.id === on}
      at={at[e.id] ?? 0}
      heard={filed.includes(e.id)}
      onPlay={() => play(e.id)}
      onLater={() => later(e.id)}
      onFile={() => file(e.id)}
    />
  )
  const fresh = EPISODES.filter((e) => !filed.includes(e.id))
  const hits = find
    ? EPISODES.filter((e) => `${e.title} ${show(e.show).name} ${show(e.show).by} ${e.note}`.toLowerCase().includes(find.trim().toLowerCase()))
    : []

  return (
    <PictureStyle>
      <div className={cn("ll-desk flex h-dvh flex-col overflow-clip", open && "lg:pe-[26rem]")}>
        {find !== null ? (
          <Paper as="header" tilt={false} shadow="none" className="z-30 flex min-h-15 items-center gap-2 border-b border-pencil-mark px-3">
            <Icon name="search" size={22} />
            <input
              autoFocus
              value={find}
              onChange={(e) => setFind(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && setFind(null)}
              aria-label="Search"
              placeholder="A title, a voice, a word"
              className="h-11 min-w-0 flex-1 animate-wipe bg-transparent font-hand text-xl text-ink-you outline-none placeholder:text-ink-muted"
            />
            <Button variant="ghost" className="min-h-11" onClick={() => setFind(null)}>
              Close
            </Button>
          </Paper>
        ) : (
          <AppBar
            title={
              <Underline key={tab} animate>
                {TABS.find((t) => t[0] === tab)![1]}
              </Underline>
            }
            actions={
              <>
                <nav aria-label="Main" className="hidden gap-2 md:flex">
                  {TABS.map(([id, name, icon]) => (
                    <Button
                      key={id}
                      variant={tab === id ? "secondary" : "ghost"}
                      aria-current={tab === id ? "page" : undefined}
                      onClick={() => nav.setTab(id)}
                    >
                      <Picture name={icon} size={26} coloured={tab === id} />
                      {name}
                    </Button>
                  ))}
                </nav>
                <Button variant="ghost" size="icon" className="size-11" aria-label="Search" onClick={() => setFind("")}>
                  <Icon name="search" />
                </Button>
              </>
            }
          />
        )}
        <div className="relative min-h-0 flex-1">
          {find !== null ? (
            <Scroll>
              {find.trim() ? (
                hits.length ? (
                  <>
                    <p aria-live="polite" className="mb-3 px-1">
                      {hits.length} found
                    </p>
                    <div className="grid gap-3">{hits.map(row)}</div>
                  </>
                ) : (
                  <Card>
                    <Empty>
                      <EmptyHeader>
                        <Mascot pose="search" size={104} />
                        <EmptyTitle>Nothing for “{find}”</EmptyTitle>
                        <EmptyDescription>Try a name, or one word of the title.</EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  </Card>
                )
              ) : (
                <Card className="p-5">
                  <p className="text-ink-soft">People look for</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["ferry", "glue", "Lena", "sleep"].map((w) => (
                      <Button key={w} variant="outline" className="min-h-11" onClick={() => setFind(w)}>
                        {w}
                      </Button>
                    ))}
                  </div>
                </Card>
              )}
            </Scroll>
          ) : tab === "new" ? (
            <Scroll>
              {fresh.length ? (
                <Reveal effect="drop" stagger={0.05} className="grid gap-3">
                  {fresh.map(row)}
                </Reveal>
              ) : (
                <Card>
                  <Empty>
                    <EmptyHeader>
                      <Mascot pose="sleep" size={104} />
                      <EmptyTitle>All heard</EmptyTitle>
                      <EmptyDescription>New ones come on Thursdays.</EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                </Card>
              )}
              <p className="mt-4 text-center text-sm text-ink-soft md:hidden">Slide a row aside, or press its dots.</p>
            </Scroll>
          ) : tab === "shelf" ? (
            <ScreenStack nav={nav}>
              {(s) =>
                s.name === "show" ? (
                  <ShowPage id={s.param!} nav={nav} row={row} filed={filed} />
                ) : (
                  <Shelf filed={filed} onOpen={(id) => nav.push("show", id)} />
                )
              }
            </ScreenStack>
          ) : (
            <Scroll>
              <Queue queue={queue} setQueue={setQueue} onPlay={play} now={now} />
            </Scroll>
          )}
        </div>
        <NowBar e={now} run={run} at={pos} hidden={open} onPlay={() => setRun(!run)} onOpen={() => setOpen(true)} />
        <TabBar fixed={false} className="md:hidden">
          {TABS.map(([id, name, icon]) => {
            const here = tab === id && find === null
            return (
              <TabBarItem
                key={id}
                asChild
                active={here}
                icon={<Picture name={icon} size={28} coloured={here} />}
                badge={id === "queue" && queue.length ? <Badge count={queue.length} /> : undefined}
              >
                <button
                  type="button"
                  onClick={() => {
                    setFind(null)
                    if (here) nav.home()
                    else nav.setTab(id)
                  }}
                >
                  {name}
                </button>
              </TabBarItem>
            )
          })}
        </TabBar>
        <Player
          open={open}
          setOpen={setOpen}
          e={now}
          run={run}
          at={pos}
          onPlay={() => setRun(!run)}
          onSeek={(s) => setAt((a) => ({ ...a, [on]: s }))}
          queue={queue}
          onPick={play}
        />
        <Toaster position={phone ? "top-center" : "bottom-left"} />
      </div>
    </PictureStyle>
  )
}
const Scroll = ({ children }: { children: ReactNode }) => (
  <main className="h-full overflow-x-clip overflow-y-auto px-4 pt-5 pb-10">
    <div className="mx-auto max-w-xl">{children}</div>
  </main>
)

function Row({
  e,
  on,
  run,
  at,
  heard,
  onPlay,
  onLater,
  onFile,
}: {
  e: Episode
  on: boolean
  run: boolean
  at: number
  heard: boolean
  onPlay: () => void
  onLater: () => void
  onFile: () => void
}) {
  const s = show(e.show),
    left = Math.max(1, e.minutes - Math.floor(at / 60))
  return (
    <SwipeRow
      start={{ label: "Up next", icon: "list", tone: "blue", onAct: onLater }}
      end={heard ? undefined : [{ label: "Heard", icon: "check", tone: "green", onAct: onFile }]}
      className="flex items-center gap-3 py-3 ps-3 pe-2"
    >
      <button
        type="button"
        aria-label={`${run ? "Pause" : "Play"} ${e.title}`}
        onClick={onPlay}
        className="group relative cursor-pointer outline-offset-4 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
      >
        <Cassette tone={s.tone} width={72} run={run} played={at / (e.minutes * 60)} />
        <span className="absolute -end-1.5 -bottom-1.5 grid size-7 place-items-center rounded-full border-[1.5px] border-ink bg-slip group-hover:bg-hi">
          <Icon name={run ? "pause" : "play"} size={15} />
        </span>
      </button>
      <div className="min-w-0 flex-1 font-hand">
        <h2 className={cn("text-[17px] leading-snug", on && "font-bold")}>{e.title}</h2>
        <p className="truncate text-sm text-ink-soft">
          {s.name}, {at ? `${left} min left` : `${e.minutes} min`}
        </p>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="size-11 shrink-0" aria-label={`More for ${e.title}`}>
            <Icon name="ellipsis-vertical" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={onLater}>
            <Icon name="list" />
            Play after this
          </DropdownMenuItem>
          {heard ? null : (
            <DropdownMenuItem onSelect={onFile}>
              <Icon name="check" />
              File as heard
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </SwipeRow>
  )
}

function Shelf({ filed, onOpen }: { filed: string[]; onOpen: (id: string) => void }) {
  return (
    <div className="mx-auto max-w-xl px-4 pt-6 pb-10">
      <p className="mb-5 px-1">Pull one out.</p>
      <ul className="flex items-end gap-1.5 overflow-x-auto px-3 pt-6">
        {SHOWS.map((s, i) => (
          <li key={s.id}>
            <Spine
              name={s.name}
              tone={s.tone}
              height={[214, 202, 222, 226, 212][i]}
              heard={EPISODES.filter((e) => e.show === s.id).every((e) => filed.includes(e.id))}
              onClick={() => onOpen(s.id)}
            />
          </li>
        ))}
      </ul>
      <Paper stock="kraft" tilt={false} className="h-5" />
      <Card stock="index-card" className="mt-8 px-5 py-3">
        <h2 className="font-script text-2xl font-bold">By name</h2>
        <ul>
          {[...SHOWS]
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => onOpen(s.id)}
                  className="flex min-h-12 w-full cursor-pointer items-center gap-3 border-b border-dashed border-pencil-mark text-start text-[17px] outline-offset-2 hover:bg-hi/40 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                >
                  <Icon name={"cassette" as IconName} tone="doodle" accent={s.tone} size={26} />
                  {s.name}
                  <Icon name="chevron-right" className="ms-auto" />
                </button>
              </li>
            ))}
        </ul>
      </Card>
    </div>
  )
}
function ShowPage({ id, nav, row, filed }: { id: string; nav: Screens; row: (e: Episode) => ReactNode; filed: string[] }) {
  const s = show(id),
    all = EPISODES.filter((e) => e.show === id),
    heard = all.filter((e) => filed.includes(e.id)).length
  return (
    <div className="mx-auto max-w-xl px-4 pt-3 pb-10">
      <Button variant="ghost" size="icon" className="size-11" aria-label="Back to the shelf" onClick={nav.back}>
        <Icon name="arrow-left" />
      </Button>
      <div className="mt-3 flex items-center gap-5">
        <Cassette tone={s.tone} width={150} className="animate-drop" />
        <div className="min-w-0">
          <h2 className="font-script text-3xl leading-tight font-bold">{s.name}</h2>
          <p className="text-ink-soft">{s.by}</p>
        </div>
      </div>
      <p className="mt-5 mb-6 text-[17px]">
        {s.about}{" "}
        <span className="text-ink-soft">
          {heard} of {all.length} heard.
        </span>
      </p>
      <div className="grid gap-3">{all.map(row)}</div>
    </div>
  )
}

/** A list put in order by hand: lift a row by its dots, or hold the focus there and use the arrow keys. The others make room. */
function Queue({ queue, setQueue, onPlay, now }: { queue: string[]; setQueue: (q: string[]) => void; onPlay: (id: string) => void; now: Episode }) {
  const H = 76
  const [held, setHeld] = useState<{ i: number; y: number } | null>(null)
  const [say, setSay] = useState("")
  const from = useRef(0)
  const to = held ? Math.min(queue.length - 1, Math.max(0, Math.round(held.i + held.y / H))) : 0
  const put = (i: number, j: number) => {
    if (j < 0 || j >= queue.length || i === j) return
    const q = [...queue]
    const [x] = q.splice(i, 1)
    q.splice(j, 0, x)
    setQueue(q)
    setSay(`${episode(x).title}, now number ${j + 1}`)
  }
  const key = (e: KeyboardEvent, i: number) => {
    const d = e.key === "ArrowUp" ? -1 : e.key === "ArrowDown" ? 1 : 0
    if (d) {
      e.preventDefault()
      put(i, i + d)
    }
  }
  const total = queue.reduce((n, id) => n + episode(id).minutes, 0)
  return (
    <>
      <p className="mb-4 px-1">After “{now.title}”</p>
      {queue.length ? (
        <ol className="relative" style={{ height: queue.length * H }}>
          {queue.map((id, i) => {
            const e = episode(id),
              me = held?.i === i,
              shift = held && !me ? (i > held.i && i <= to ? -H : i < held.i && i >= to ? H : 0) : 0
            return (
              <li
                key={id}
                className="absolute inset-x-0"
                style={{
                  transform: `translateY(${i * H + (me ? held.y : shift)}px) rotate(${me ? -1.2 : 0}deg)`,
                  transition: me ? "none" : "transform var(--ll-dur-pop) var(--ll-ease-settle)",
                  zIndex: me ? 5 : 1,
                }}
              >
                <Paper stock="index-card" rules="none" tilt={false} shadow={me ? "lift" : "slip"} className="flex h-17 items-center gap-3 ps-4 pe-1">
                  <span className="w-4 text-ink-soft">{(me ? to : i + (shift ? Math.sign(shift) : 0)) + 1}</span>
                  <button
                    type="button"
                    onClick={() => onPlay(id)}
                    className="min-w-0 flex-1 cursor-pointer text-start outline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                  >
                    <span className="block truncate text-[17px]">{e.title}</span>
                    <span className="block text-sm text-ink-soft">
                      {show(e.show).name}, {e.minutes} min
                    </span>
                  </button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-11"
                    aria-label={`Take ${e.title} off the list`}
                    onClick={() => setQueue(queue.filter((x) => x !== id))}
                  >
                    <Icon name="x" />
                  </Button>
                  <button
                    type="button"
                    aria-label={`Move ${e.title}, number ${i + 1}. Use the arrow keys`}
                    onKeyDown={(k) => key(k, i)}
                    className="grid size-11 cursor-grab touch-none place-items-center outline-none focus-visible:outline-2 focus-visible:outline-(--ll-ink-you) active:cursor-grabbing"
                    onPointerDown={(p) => {
                      p.currentTarget.setPointerCapture(p.pointerId)
                      from.current = p.clientY
                      setHeld({ i, y: 0 })
                    }}
                    onPointerMove={(p) => {
                      if (held) setHeld({ i: held.i, y: p.clientY - from.current })
                    }}
                    onPointerUp={() => {
                      if (held) put(held.i, to)
                      setHeld(null)
                    }}
                    onPointerCancel={() => setHeld(null)}
                  >
                    <Icon name="grip-vertical" size={22} />
                  </button>
                </Paper>
              </li>
            )
          })}
        </ol>
      ) : (
        <Card>
          <Empty>
            <EmptyHeader>
              <Mascot pose="shrug" size={104} />
              <EmptyTitle>Nothing after this</EmptyTitle>
              <EmptyDescription>Slide a row to the right to put it here.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </Card>
      )}
      {queue.length ? (
        <p className="mt-3 px-1 text-end">
          Together{" "}
          <Circled tone="blue" className="ms-3 me-2">
            {Math.floor(total / 60)} h {total % 60} min
          </Circled>
        </p>
      ) : null}
      <p aria-live="assertive" className="sr-only">
        {say}
      </p>
    </>
  )
}

function NowBar({
  e,
  run,
  at,
  hidden,
  onPlay,
  onOpen,
}: {
  e: Episode
  run: boolean
  at: number
  hidden: boolean
  onPlay: () => void
  onOpen: () => void
}) {
  return (
    <Paper
      stock="index-card"
      rules="none"
      tilt={false}
      shadow="pad"
      as="section"
      aria-label="Playing now"
      data-slot="now-bar"
      className={cn("z-20 mx-3 mb-[-6px] md:mx-auto md:mb-4 md:w-full md:max-w-xl", hidden && "lg:hidden")}
    >
      <div className="absolute inset-x-0 top-0 h-[3px] origin-left bg-(--ll-ink-you)" style={{ transform: `scaleX(${at / (e.minutes * 60)})` }} />
      <div className="flex items-center gap-3 py-2.5 ps-3 pe-2">
        <button
          type="button"
          aria-expanded={hidden}
          onClick={onOpen}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-start font-hand outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
        >
          <span data-tape-home className={cn(hidden && "invisible")}>
            <Cassette tone={show(e.show).tone} width={58} run={run} played={at / (e.minutes * 60)} />
          </span>
          <span className="min-w-0">
            <span className="sr-only">Open the player. </span>
            <span className="block truncate font-bold">{e.title}</span>
            <span className="block truncate text-sm text-ink-soft">{show(e.show).name}</span>
          </span>
        </button>
        <Button variant="outline" size="icon" className="size-11" aria-label={run ? "Pause" : "Play"} onClick={onPlay}>
          <Icon name={run ? "pause" : "play"} />
        </Button>
      </div>
    </Paper>
  )
}

const CSS = `
@keyframes ls-lift{from{transform:translate(var(--dx),var(--dy)) scale(var(--s))}60%{transform:translate(0,-6px) scale(1.02)}to{transform:none}}
[data-slot=player]{transition:transform var(--ll-dur-drop) var(--ll-ease-out),visibility 0s linear var(--ll-dur-drop);transform:translateY(103%);visibility:hidden}
[data-slot=player][data-open]{transform:translateY(var(--drag,0px));visibility:visible;transition-delay:0s}
[data-slot=player][data-dragging]{transition:none}
[data-tape]{transform-origin:0 0}[data-open] [data-tape=lift]{animation:ls-lift calc(var(--ll-dur-drop)*1.3) var(--ll-ease-out) both}`

/** The whole screen for what plays. It rises from the bar, and the tape flies from there to its place. Down: the arrow, Escape, or drag it. */
function Player({
  open,
  setOpen,
  e,
  run,
  at,
  onPlay,
  onSeek,
  queue,
  onPick,
}: {
  open: boolean
  setOpen: (o: boolean) => void
  e: Episode
  run: boolean
  at: number
  onPlay: () => void
  onSeek: (s: number) => void
  queue: string[]
  onPick: (id: string) => void
}) {
  const root = useRef<HTMLDivElement>(null),
    tape = useRef<HTMLDivElement>(null),
    hold = useRef<{ y: number; t: number } | null>(null)
  const [fly, setFly] = useState<CSSProperties>()
  const [speed, setSpeed] = useState(1)
  const s = show(e.show),
    seconds = e.minutes * 60
  const chapter = e.chapters.reduce((n, [m], i) => (at >= m * 60 ? i : n), 0)
  useLayoutEffect(() => {
    if (!open) return setFly(undefined)
    const a = document.querySelector("[data-tape-home]")?.getBoundingClientRect(),
      el = tape.current
    if (!a?.width || !el) return setFly(undefined)
    // measured against the place it will have, not the place it has while the sheet still rises
    const host = root.current!,
      dy0 = host.getBoundingClientRect().top - (host.offsetParent?.getBoundingClientRect().top ?? 0) - host.offsetTop,
      b = el.getBoundingClientRect()
    setFly({
      "--dx": `${a.left - b.left}px`,
      "--dy": `${a.top - b.top + (Number.isFinite(dy0) ? dy0 : 0) - host.offsetHeight * 0.5}px`,
      "--s": a.width / b.width,
    } as CSSProperties)
    host.focus({ preventScroll: true })
  }, [open])
  const close = () => setOpen(false)
  const was = useRef(open)
  useEffect(() => {
    if (was.current && !open) document.querySelector<HTMLElement>("[data-slot=now-bar] button")?.focus({ preventScroll: true })
    was.current = open
  }, [open])
  return (
    <Paper
      ref={root as never}
      as="section"
      aria-label="Player"
      tabIndex={-1}
      tilt={false}
      shadow="paper"
      data-slot="player"
      data-open={open || undefined}
      inert={!open}
      className="fixed inset-0 z-50 overflow-clip outline-none lg:inset-y-0 lg:start-auto lg:end-0 lg:w-[26rem]"
      onKeyDown={(k) => {
        if (k.key === "Escape" && !k.defaultPrevented) close()
      }}
    >
      <style href="ls-player" precedence="low">
        {CSS}
      </style>
      <div className="h-full overflow-x-clip overflow-y-auto">
        <div className="mx-auto max-w-md px-6 pb-10 font-hand">
          <div
            className="-mx-3 flex touch-none items-center justify-between pt-2 select-none"
            onPointerDown={(p) => {
              if ((p.target as Element).closest("button")) return
              p.currentTarget.setPointerCapture(p.pointerId)
              hold.current = { y: p.clientY, t: p.timeStamp }
              root.current!.dataset.dragging = ""
            }}
            onPointerMove={(p) => {
              if (hold.current) root.current!.style.setProperty("--drag", `${Math.max(0, p.clientY - hold.current.y)}px`)
            }}
            onPointerUp={(p) => {
              const h = hold.current
              hold.current = null
              delete root.current!.dataset.dragging
              if (!h) return
              const d = p.clientY - h.y
              if (d > 150 || (d > 30 && d / (p.timeStamp - h.t) > 0.5)) close()
              root.current!.style.removeProperty("--drag")
            }}
          >
            <Button variant="ghost" size="icon" className="size-11" aria-label="Put the player away" onClick={close}>
              <Icon name="chevron-down" />
            </Button>
            <span className="text-ink-soft">No. {e.no}</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="size-11" aria-label="Stop after a while">
                  <Icon name="moon" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {["End of this chapter", "15 minutes", "30 minutes"].map((t) => (
                  <DropdownMenuItem key={t} onSelect={() => toast("It will stop by itself", { description: t })}>
                    {t}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="grid justify-center pt-5 pb-6">
            <div ref={tape} data-tape={fly ? "lift" : ""} style={fly}>
              <Cassette tone={s.tone} width={300} run={run && open} played={at / seconds} title={e.title} />
            </div>
          </div>
          <h2 className="font-script text-3xl leading-tight font-bold">{e.title}</h2>
          <p className="mt-1 text-ink-soft">
            {s.name}, with {s.by}
          </p>
          <div className="mt-6">
            <Wave seconds={seconds} at={at} onSeek={onSeek} seed={e.no} chapters={e.chapters} />
            <div className="ll-num mt-1 flex justify-between text-sm text-ink-soft">
              <span>{clock(at)}</span>
              <span>{e.chapters[chapter][1]}</span>
              <span>{clock(seconds - at)} left</span>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-[1fr_auto_auto_auto_1fr] items-center gap-3">
            <Button
              variant="ghost"
              className="min-h-11 w-fit"
              aria-label={`Speed ${speed}. Change it`}
              onClick={() => setSpeed(speed === 1 ? 1.25 : speed === 1.25 ? 1.5 : 1)}
            >
              {speed}x
            </Button>
            <Button variant="outline" size="icon" className="size-12" aria-label="Back 15 seconds" onClick={() => onSeek(Math.max(0, at - 15))}>
              <Icon name="skip-back" />
            </Button>
            <Button className="h-16 w-20" aria-label={run ? "Pause" : "Play"} onClick={onPlay}>
              <Icon name={run ? "pause" : "play"} className="size-7" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="size-12"
              aria-label="On 30 seconds"
              onClick={() => onSeek(Math.min(seconds - 1, at + 30))}
            >
              <Icon name="skip-forward" />
            </Button>
            <span />
          </div>
          <Tabs defaultValue="chapters" className="mt-8">
            <TabsList variant="line">
              <TabsTrigger value="chapters">Chapters</TabsTrigger>
              <TabsTrigger value="next">Up next</TabsTrigger>
              <TabsTrigger value="note">Note</TabsTrigger>
            </TabsList>
            <TabsContent value="chapters" className="pt-4">
              <Timeline>
                {e.chapters.map(([m, name], i) => (
                  <TimelineItem
                    key={m}
                    state={i < chapter ? "done" : i === chapter ? "now" : "next"}
                    title={
                      <button
                        type="button"
                        className="min-h-8 cursor-pointer text-start outline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                        onClick={() => onSeek(m * 60)}
                      >
                        {name}
                      </button>
                    }
                    time={clock(m * 60)}
                  />
                ))}
              </Timeline>
            </TabsContent>
            <TabsContent value="next" className="pt-2">
              {queue.length ? (
                queue.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onPick(id)}
                    className="flex min-h-12 w-full cursor-pointer items-center gap-3 border-b border-dashed border-pencil-mark text-start outline-offset-2 hover:bg-hi/40 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                  >
                    <Icon name={"cassette" as IconName} tone="doodle" accent={show(episode(id).show).tone} size={26} />
                    {episode(id).title}
                  </button>
                ))
              ) : (
                <p className="py-4 text-ink-soft">Nothing after this.</p>
              )}
            </TabsContent>
            <TabsContent value="note" className="pt-4 text-[17px]">
              {e.note}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Paper>
  )
}
