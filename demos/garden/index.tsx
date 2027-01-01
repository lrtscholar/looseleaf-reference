import "@/components/extras/art/register"
import "./art/icons"
import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { confetti } from "@/components/ui/confetti"
import { Desk } from "@/components/ui/desk"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Icon, type IconName } from "@/components/ui/icon"
import { Paper } from "@/components/ui/paper"
import { Reveal } from "@/components/ui/reveal"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { Tally } from "@/components/ui/tally"
import { Underline } from "@/components/ui/underline"
import { AppBar } from "@/components/extras/app-bar"
import { FanButton } from "@/components/extras/fan-button"
import { FreshNumber } from "@/components/extras/fresh-number"
import { OnLines } from "@/components/extras/on-lines"
import { useScreens } from "@/components/extras/screen-stack"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { Trail } from "@/components/extras/trail"
import { addDrawings, Picture, PictureStyle } from "@/components/pencil/picture"
import { cn } from "@/lib/utils"
import { beside, dayName, place, PLACES, STEPS, type Entry, type Place } from "./data"
import { Garden } from "./garden"
import { JobScreen } from "./job"
import { JobNote, Name, PlaceSheet, SAID } from "./place"
import { statusOf, usePlot, useWide, type Plot } from "./store"
import { drawn as things } from "./art/things-names"
import { drawn as ground } from "./art/plot-names"
import { KINDS, WriteDown, type LogKind } from "./write"

// The pictures from the 1,000 it uses: add-to-app.mjs . --pictures garden-gate,garden-shed,hoe,oil-can,rain-barrel,rake,trowel,wheelbarrow
// Its own drawings were generated, then cut from the two pictures in art/source into art/drawn by pencil/tools/from_image.py (pencil/GUIDE.md, "Have it generated"). In an app copy those files to public/pencil/drawn and leave `base` out.
const own = import.meta.glob<string>("./art/drawn/*.webp", { eager: true, query: "?url", import: "default" })
const base = (f: string) => own[`./art/${f}`] ?? `/pencil/${f}`
addDrawings({ ...ground, ...things })

const TABS = [
  ["plot", "Plot", "map"],
  ["spring", "Spring job", "garden-tasks"],
  ["diary", "Diary", "notebook"],
] as const
type Tab = (typeof TABS)[number][0]

/**
 * An allotment that three people look after. The drawing is the menu: what is looked after is colored in, what needs somebody is only lines, with a yellow note on it.
 * Press a place and the camera walks in; from there to the next by button, arrow key or swipe. A job of seven steps takes the whole screen, keeps each step
 * the moment it is done, and can be left at any time. The round button writes things down. Everything stays in the browser.
 * Phone: one thing at a time. From `md` the drawing stays beside what it says, from `lg` a pad with all places lies at the left.
 */
export default function Garden14() {
  const plot = usePlot(),
    { s } = plot
  const nav = useScreens({ name: "plot" }, { history: true, tab: "plot" }),
    { tab } = nav
  const [log, setLog] = useState<LogKind | null>(null),
    [fresh, setFresh] = useState("")
  const wide = useWide(1024),
    two = useWide(768)
  const at = tab === "plot" ? nav.layers.findLast((l) => !l.leaving && l.name === "place")?.param : undefined
  const here = at ? place(at) : undefined,
    job = nav.top.name === "job" ? nav.top : undefined
  const due = PLACES.filter((p) => statusOf(p, s).state === "due")

  const go = (id: string) => {
    if (here) nav.swap("place", id)
    else nav.open([{ name: "place", param: id }], "plot")
  }
  const opener = useRef<HTMLElement | null>(null)
  const openJob = (step = s.job.length) => {
    opener.current = document.activeElement as HTMLElement
    nav.push("job", String(step))
  }
  useEffect(() => {
    if (job)
      return () => {
        setTimeout(
          () =>
            (opener.current?.isConnected ? opener.current : document.querySelector<HTMLElement>("[data-job-open]"))?.focus({ preventScroll: true }),
          60,
        )
      }
  }, [!job])
  const pick = (t: Tab) => {
    if (t === tab) nav.home()
    else nav.setTab(t)
    scrollTo(0, 0)
  }

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.defaultPrevented || job || log || (e.target as HTMLElement).closest("input, textarea, [role=radio], [role=menu]")) return
      if (e.key === "Escape") nav.back()
      if (here && e.key === "ArrowRight") go(beside(here.id, 1).id)
      if (here && e.key === "ArrowLeft") go(beside(here.id, -1).id)
    }
    window.addEventListener("keydown", key)
    return () => window.removeEventListener("keydown", key)
  })

  // the focus walks along: to the place that opened, and back to its door in the drawing
  const was = useRef<string | undefined>(undefined)
  useEffect(() => {
    if (here && here.id !== was.current) {
      document.querySelector<HTMLElement>("[data-place-sheet]")?.focus({ preventScroll: true })
      if (!two) scrollTo({ top: 0 })
    } else if (!here && was.current) document.querySelector<HTMLElement>(`[data-door="${was.current}"]`)?.focus({ preventScroll: true })
    was.current = here?.id
  }, [here?.id, two])

  const told = (p: Place, e: { text: string; kind: Entry["kind"]; task?: string }, row?: HTMLElement | null) => {
    const before = statusOf(p, s).state === "due"
    const { id, undo } = plot.write({ place: p.id, ...e })
    setFresh(id)
    const finishes = before && (e.task || p.task?.by === e.kind)
    toast.success(finishes ? p.task!.text + ", done" : `${SAID[e.kind]}, ${p.name.toLowerCase()}`, {
      description: e.text,
      action: { label: "Undo", onClick: undo },
    })
    if (finishes && due.filter((d) => d.id !== "shed").length === 1) confetti({ origin: row ?? undefined })
  }
  const tick = (p: Place, on: boolean, row: HTMLElement | null) =>
    on ? told(p, { kind: p.task!.by ?? "done", text: p.task!.said, task: p.task!.id }, row) : plot.untick(p.task!.id)

  const title = here ? here.name : tab === "plot" ? "Plot 14" : TABS.find((t) => t[0] === tab)![1]
  const marked = (
    <Underline key={title} animate>
      {title}
    </Underline>
  )
  const sub = here ? (here.bed ? `Bed ${here.bed}` : "Plot 14") : "Saturday 3 April"
  const menu = (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button data-write size="lg" className="min-h-11">
          <Icon name="plus" />
          Write it down
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-48">
        {KINDS.map((k) => (
          <DropdownMenuItem key={k.kind} className="min-h-11 text-[17px]" onSelect={() => setLog(k.kind)}>
            <Icon name={k.icon as IconName} />
            {k.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )

  const side =
    here && tab === "plot" ? (
      <PlaceSheet key={here.id} p={here} plot={plot} fresh={fresh} go={go} openJob={() => openJob()} onTick={tick} />
    ) : tab === "plot" ? (
      <Overview plot={plot} due={due} go={go} openJob={() => openJob()} />
    ) : tab === "spring" ? (
      <Way plot={plot} openJob={openJob} />
    ) : (
      <Diary entries={s.entries} fresh={fresh} go={go} />
    )
  const body = (
    <div className="grid gap-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] md:items-start md:gap-7">
      {tab === "plot" || two ? (
        <div className="grid min-w-0 grid-cols-1 gap-5 md:sticky md:top-20 lg:top-6">
          <Garden s={s} here={tab === "plot" ? here : undefined} walk={!two} go={go} onSwipe={(by) => here && go(beside(here.id, by).id)} />
          {two && tab !== "diary" ? <Lately entries={s.entries} fresh={fresh} all={() => pick("diary")} /> : null}
        </div>
      ) : null}
      <div className="min-w-0">{side}</div>
    </div>
  )
  return (
    <PictureStyle base={base}>
      {wide ? (
        <SidebarProvider className="ll-desk min-h-dvh overflow-x-clip" style={{ "--sidebar-width": "14.5rem" } as React.CSSProperties}>
          <Sidebar>
            <SidebarHeader className="px-4 pt-6">
              <p className="font-script text-2xl font-bold">Plot 14</p>
              <p className="text-sm text-ink-soft">You, Tariq and Maud</p>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {TABS.map(([id, name, pic]) => (
                      <SidebarMenuItem key={id}>
                        <SidebarMenuButton className="h-12" isActive={tab === id && !here} onClick={() => pick(id)}>
                          <Picture name={pic} size={28} coloured={tab === id} />
                          {name}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
              <SidebarGroup>
                <SidebarGroupLabel>Places</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {PLACES.map((p) => {
                      const st = statusOf(p, s)
                      return (
                        <SidebarMenuItem key={p.id}>
                          <SidebarMenuButton isActive={tab === "plot" && here?.id === p.id} onClick={() => go(p.id)}>
                            <span className="flex-1">{p.name}</span>
                            {st.state === "due" ? (
                              <strong className="bg-sticky-yellow px-1.5 text-sm">{st.tag}</strong>
                            ) : st.state === "done" ? (
                              <>
                                <Icon name="check" />
                                <span className="sr-only">done today</span>
                              </>
                            ) : null}
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      )
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main className="min-w-0 flex-1 px-8 pt-6 pb-10">
            <div className="mx-auto max-w-5xl">
              <header className="mb-5 flex items-center gap-4">
                <div className="me-auto">
                  <h1 className="font-script text-4xl font-bold">{marked}</h1>
                  <p className="mt-1">{sub}</p>
                </div>
                {menu}
              </header>
              {body}
            </div>
          </main>
        </SidebarProvider>
      ) : (
        <Desk className="min-h-dvh overflow-x-clip pb-44">
          <AppBar
            leading={
              here ? (
                <Button variant="ghost" size="icon" className="size-11" aria-label="Back to the whole plot" onClick={nav.back}>
                  <Icon name="arrow-left" />
                </Button>
              ) : undefined
            }
            title={marked}
            subtitle={sub}
          />
          <main className="mx-auto max-w-lg px-4 pt-4 md:max-w-5xl md:px-6">{body}</main>
          <FanButton
            label="Write something down"
            className="fixed end-4 bottom-24"
            choices={KINDS.map((k) => ({ label: k.label, icon: k.icon as IconName, color: k.color, onSelect: () => setLog(k.kind) }))}
          />
          <TabBar>
            {TABS.map(([id, name, pic]) => (
              <TabBarItem key={id} asChild active={tab === id} icon={<Picture name={pic} size={30} coloured={tab === id} />}>
                <button type="button" onClick={() => pick(id)}>
                  {name}
                </button>
              </TabBarItem>
            ))}
          </TabBar>
        </Desk>
      )}
      {job ? <JobScreen plot={plot} start={Number(job.param)} onLeave={nav.back} /> : null}
      <WriteDown
        kind={log}
        here={tab === "plot" ? at : undefined}
        s={s}
        wide={wide}
        onClose={() => setLog(null)}
        onWrite={(e) => {
          setLog(null)
          told(place(e.place), e)
        }}
      />
      <Toaster position={wide ? "bottom-right" : "top-center"} />
    </PictureStyle>
  )
}

const WORDS = ["No place needs", "One place needs", "Two places need", "Three places need", "Four places need"]
function Overview({ plot, due, go, openJob }: { plot: Plot; due: Place[]; go: (id: string) => void; openJob: () => void }) {
  const today = plot.s.entries.filter((e) => e.day === 3 && e.kind !== "note").length,
    frost = due.some((p) => p.id === "potatoes")
  return (
    <Reveal effect="drop" stagger={0.07} className="grid grid-cols-1 gap-5">
      <Paper stock="slip" tilt={-0.3} className="px-4 py-3">
        <h2 className="text-lg leading-snug font-bold" aria-live="polite">
          <FreshNumber value={`${WORDS[due.length]} a hand today`} />
        </h2>
        <p className="leading-snug">Colored in is looked after. Only lines means: go there.</p>
        <p className="mt-1 flex items-center gap-2">
          {today ? `${today} done already` : "Nothing done yet"}
          {today > 1 ? <Tally key={today} count={today} size="sm" animate label={`${today} jobs`} /> : null}
        </p>
      </Paper>
      {frost ? (
        <Paper stock="sticky-orange" tilt={0.5}>
          <button
            type="button"
            onClick={() => go("potatoes")}
            className="flex min-h-16 w-full cursor-pointer items-center gap-3 px-4 py-2 text-start outline-offset-2 active:translate-y-px focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
          >
            <Picture name="grow-potatoes" size={48} />
            <span className="flex-1 text-[17px] leading-snug">
              <strong>Frost tonight, minus one.</strong> The potatoes want covering.
            </span>
            <Icon name="arrow-right" />
          </button>
        </Paper>
      ) : null}
      <JobNote plot={plot} open={openJob} />
    </Reveal>
  )
}

/** The seven steps as a way to walk. Done and next can be opened, the others say what comes first. */
function Way({ plot, openJob }: { plot: Plot; openJob: (i: number) => void }) {
  const n = plot.s.job.length,
    [hint, setHint] = useState("")
  return (
    <Paper rules="none" tilt={false} className="overflow-clip px-2 pt-5 pb-3">
      <div className="px-3">
        <h2 className="font-script text-3xl font-bold">Opening up in spring</h2>
        <p className="text-[17px]">
          {n === STEPS.length ? "All seven done. See you in the autumn." : `${n} of ${STEPS.length} done, always in this order.`}
        </p>
        {n < STEPS.length ? (
          <Button variant="secondary" size="lg" className="mt-3 min-h-11" onClick={() => openJob(n)}>
            {n ? `Go on with step ${n + 1}` : "Start"}
            <Icon name="arrow-right" />
          </Button>
        ) : null}
        <p role="status" className="min-h-7 pt-2">
          {hint}
        </p>
      </div>
      <Trail
        open={0}
        step={112}
        size={88}
        label="The seven steps"
        done={n}
        stops={STEPS.map((x, i) => ({ id: x.picture, label: x.name, picture: <Picture name={x.picture} size={56} coloured={i <= n} /> }))}
        onOpen={(stop, state) => {
          const i = STEPS.findIndex((x) => x.picture === stop.id)
          if (state === "locked") setHint(`First: ${STEPS[n].name.toLowerCase()}.`)
          else {
            setHint("")
            openJob(i)
          }
        }}
      />
    </Paper>
  )
}

/** Only where there is room for it: the last three lines of the diary, under the drawing. */
function Lately({ entries, fresh, all }: { entries: Entry[]; fresh: string; all: () => void }) {
  return (
    <Paper stock="kraft" tilt={-0.3} className="px-5 py-3 max-lg:mt-2">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-script text-2xl font-bold">Lately</h2>
        <Button variant="ghost" className="min-h-11" onClick={all}>
          The whole diary
          <Icon name="arrow-right" />
        </Button>
      </div>
      <ul className="text-[17px]">
        {entries.slice(0, 3).map((e) => (
          <li key={e.id} className={cn("flex gap-3 py-0.5", e.id === fresh && "animate-soak")}>
            <span className="w-22 shrink-0">{dayName(e.day)}</span>
            <span className="min-w-0 flex-1">
              <strong>{place(e.place).name}:</strong> {e.text}
            </span>
            <Name who={e.who} />
          </li>
        ))}
      </ul>
    </Paper>
  )
}

function Diary({ entries, fresh, go }: { entries: Entry[]; fresh: string; go: (id: string) => void }) {
  const days = [...new Set(entries.map((e) => e.day))]
  return (
    <Paper rules="ruled" tilt={false} className="ps-14 pe-4 pb-6">
      <OnLines>
        <h2 className="font-script text-3xl font-bold">What we did</h2>
        {days.map((d) => (
          <section key={d}>
            <h3 className="text-lg font-bold">{dayName(d)}</h3>
            <ul>
              {entries
                .filter((e) => e.day === d)
                .map((e) => (
                  <li key={e.id} className={e.id === fresh ? "animate-soak" : undefined}>
                    <button
                      type="button"
                      onClick={() => go(e.place)}
                      className="block w-full cursor-pointer text-start text-[17px] outline-offset-2 hover:bg-hi/30 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                    >
                      <strong className="font-bold">{place(e.place).name}:</strong> {/[.!?]$/.test(e.text) ? e.text : `${e.text}.`}{" "}
                      <span className={e.who === "You" ? "text-ink-you" : "text-ink-soft"}>
                        <Name who={e.who} />
                      </span>
                    </button>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </OnLines>
    </Paper>
  )
}
