import "@/components/extras/art/register"
import { useState, type FormEvent, type ReactNode } from "react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Highlight } from "@/components/ui/highlight"
import { Icon } from "@/components/ui/icon"
import { Paper } from "@/components/ui/paper"
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid"
import { Reveal } from "@/components/ui/reveal"
import { Toaster } from "@/components/ui/sonner"
import { Ticket, TicketBody, TicketDescription, TicketNumber, TicketStub, TicketTitle } from "@/components/ui/ticket"
import { Underline } from "@/components/ui/underline"
import { useIsMobile } from "@/hooks/use-mobile"
import { useInk } from "@/lib/ink/react"
import { cn } from "@/lib/utils"
import { AppBar } from "@/components/extras/app-bar"
import { CheckRow } from "@/components/extras/check-row"
import { DividerTabs } from "@/components/extras/divider-tabs"
import { Hotspot } from "@/components/extras/hotspot"
import { OnLines } from "@/components/extras/on-lines"
import { PullSheet, type PullHeight } from "@/components/extras/pull-sheet"
import { ScreenStack, useScreens, type Screens } from "@/components/extras/screen-stack"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { Picture, PictureStyle } from "@/components/pencil/picture"
import { DAYS, KINDS, PACK, PASSES, PLACES, TODAY, place, type Entry, type Place } from "./data"
import { mapRecipe } from "./map-ink"

type Tab = "book" | "map" | "tickets"
const TABS = [
  ["book", "Days", "book"],
  ["map", "Map", "map"],
  ["tickets", "Tickets", "ticket"],
] as const

/**
 * A notebook for a short trip. Five ways of moving around, each where it is the natural one:
 * dividers for the days (the leaf turns), a pile of sheets for details, a tab bar for the three places of the app,
 * a map whose places open a sheet pulled up from below, and tickets that are drawn out of a wallet.
 * Back undoes the last move: out of a sheet, or to the tab you came from while a sheet lay open.
 * From `md` up the notebook lies left and the map or the wallet right, and choosing on one side shows on the other.
 */
export default function Trip() {
  const phone = useIsMobile()
  const nav = useScreens({ name: "day" }, { history: true, tab: "book" })
  const [beside, setBeside] = useState<Tab>("map") // what lies right of the notebook on a wide screen
  const [day, setDay] = useState(TODAY)
  const [chosen, setChosen] = useState<string>()
  const [height, setHeight] = useState<PullHeight>("peek")
  const [pass, setPass] = useState("light")
  const [used, setUsed] = useState(["ferry"])
  const [mine, setMine] = useState<Record<string, Entry[]>>({})
  const [packed, setPacked] = useState<string[]>(["Waterproofs"])
  const tab = phone ? nav.tab : "book",
    side = phone ? tab : beside
  const show = (id: Tab) => (phone ? nav.setTab(id) : setBeside(id))

  const showOnMap = (id: string) => {
    setChosen(id)
    setHeight("half")
    show("map")
  }
  const showPass = (id: string) => {
    setPass(id)
    show("tickets")
  }
  const pickOnMap = (id: string) => {
    setChosen(id)
    setHeight((h) => (h === "full" ? h : "half"))
  }

  const book = (
    <ScreenStack nav={nav} tab="book" className="[&_[data-depth='0']>div]:pt-5">
      {(s) =>
        s.name === "place" ? (
          <PlaceSheet place={place(s.param)} nav={nav} onMap={showOnMap} onPass={showPass} />
        ) : (
          <DividerTabs
            label="Days"
            value={day}
            onValueChange={setDay}
            className="mx-auto min-h-full max-w-xl ps-3 pe-1 pb-28 md:pb-10"
            items={[
              ...DAYS.map((d) => ({
                value: d.value,
                tone: d.tone,
                name: `${d.name} ${d.date}`,
                label: (
                  <>
                    {d.short}
                    <br />
                    {d.date}
                  </>
                ),
              })),
              { value: "pack", tone: "grape" as const, label: "Bag", name: "What to pack" },
            ]}
          >
            {(v) =>
              v === "pack" ? (
                <Pack packed={packed} setPacked={setPacked} />
              ) : (
                <DayPage
                  value={v}
                  mine={mine[v] ?? []}
                  current={nav.of("book").top.param ?? chosen}
                  onOpen={(id) => {
                    setChosen(id)
                    nav.push("place", id)
                  }}
                  onWrite={(e) => setMine((m) => ({ ...m, [v]: [...(m[v] ?? []), e] }))}
                />
              )
            }
          </DividerTabs>
        )
      }
    </ScreenStack>
  )
  const map = (
    <TripMap day={day} chosen={chosen} onPick={pickOnMap} height={height} setHeight={setHeight} onOpen={(id) => nav.push("place", id, "book")} />
  )
  const wallet = (
    <Wallet
      pass={pass}
      setPass={setPass}
      used={used}
      onUse={(id) => {
        setUsed((u) => [...u, id])
        toast.success("Ticket used", { description: "The hole is the proof." })
      }}
    />
  )

  return (
    <PictureStyle>
      <div className="ll-desk flex h-dvh flex-col overflow-clip">
        <AppBar
          title={
            <>
              Ulsay, <Underline animate>four days</Underline>
            </>
          }
          subtitle="12 to 15 June, two of us"
          actions={
            <div className="hidden gap-2 md:flex">
              {TABS.slice(1).map(([id, name, icon]) => (
                <Button key={id} variant={side === id ? "secondary" : "ghost"} aria-pressed={side === id} onClick={() => show(id)}>
                  <Icon name={icon} />
                  {name}
                </Button>
              ))}
            </div>
          }
        />
        <div className="flex min-h-0 flex-1">
          {!phone || tab === "book" ? <main className="min-w-0 flex-1 md:max-w-xl">{book}</main> : null}
          {!phone || tab !== "book" ? (
            <section aria-label={side === "map" ? "Map" : "Tickets"} className="relative min-w-0 flex-1">
              {side === "map" ? map : wallet}
            </section>
          ) : null}
        </div>
        <TabBar className="md:hidden">
          {TABS.map(([id, name, icon]) => (
            <TabBarItem key={id} asChild active={tab === id} icon={<Picture name={icon} size={28} coloured={tab === id} />}>
              <button type="button" onClick={() => (tab === id ? nav.home() : show(id))}>
                {name}
              </button>
            </TabBarItem>
          ))}
        </TabBar>
        <Toaster position={phone ? "top-center" : "bottom-right"} />
      </div>
    </PictureStyle>
  )
}

function DayPage({
  value,
  mine,
  current,
  onOpen,
  onWrite,
}: {
  value: string
  mine: Entry[]
  current?: string
  onOpen: (id: string) => void
  onWrite: (e: Entry) => void
}) {
  const d = DAYS.find((x) => x.value === value)!,
    order = DAYS.map((x) => x.value)
  const over = order.indexOf(value) < order.indexOf(TODAY),
    today = value === TODAY
  const [text, setText] = useState("")
  const write = (e: FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    onWrite({ time: "", text: text.trim(), mine: true })
    setText("")
  }
  return (
    <Paper rules="ruled" tilt={false} seed={value} className="h-full min-h-[34rem] ps-14 pe-4 pb-4">
      <OnLines>
        <h2 className="font-script text-4xl font-bold">{today ? <Underline tone="blue">{d.name}</Underline> : d.name}</h2>
        <p className="text-ink-soft">
          {over ? "Over. " : today ? "Today. " : ""}
          {d.lead}
        </p>
        <ul>
          {d.entries.map((e) => {
            const p = e.place ? place(e.place) : undefined
            const inner = (
              <>
                <span className="ll-num absolute end-full me-4 text-sm text-ink-soft">{e.time}</span>
                <span className="min-w-0 flex-1">{p && p.id === current ? <Highlight>{e.text}</Highlight> : e.text}</span>
                {p ? <Icon name={p.icon} size={20} className="-my-2 self-center" /> : null}
              </>
            )
            return (
              <li key={e.time + e.text}>
                {p ? (
                  <button
                    type="button"
                    className="group relative flex w-full cursor-pointer items-baseline gap-2 text-start text-[17px] outline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                    onClick={() => onOpen(p.id)}
                  >
                    {inner}
                  </button>
                ) : (
                  <span className="relative flex items-baseline gap-2 text-[17px]">{inner}</span>
                )}
              </li>
            )
          })}
          {mine.map((e, i) => (
            <li key={i} className="animate-soak text-[17px] text-ink-you">
              {e.text}
            </li>
          ))}
        </ul>
        <form onSubmit={write} noValidate>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-label={`Write something down for ${d.name}`}
            placeholder="Write something down"
            className="w-full bg-transparent text-[17px] text-ink-you caret-(--ll-caret) outline-none placeholder:text-ink-muted"
          />
        </form>
        <p className="text-sm text-ink-muted">
          page {order.indexOf(value) + 1} of {order.length}
        </p>
      </OnLines>
    </Paper>
  )
}

function Pack({ packed, setPacked }: { packed: string[]; setPacked: (p: string[]) => void }) {
  return (
    <Paper stock="index-card" rules="none" tilt={false} className="h-full min-h-[34rem] px-5 py-5">
      <h2 className="font-script text-4xl font-bold">In the bag</h2>
      <p className="mt-1 text-ink-soft">
        {packed.length} of {PACK.length} in
      </p>
      <div className="mt-3">
        {PACK.map((p) => (
          <CheckRow key={p} checked={packed.includes(p)} onCheckedChange={(c) => setPacked(c ? [...packed, p] : packed.filter((x) => x !== p))}>
            {p}
          </CheckRow>
        ))}
      </div>
    </Paper>
  )
}

function PlaceSheet({ place: p, nav, onMap, onPass }: { place: Place; nav: Screens; onMap: (id: string) => void; onPass: (id: string) => void }) {
  const near = PLACES.filter((x) => x.id !== p.id)
    .map((x) => ({ x, d: Math.hypot(x.at[0] - p.at[0], x.at[1] - p.at[1]) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 2)
  return (
    <article className="mx-auto max-w-xl px-5 pt-3 pb-32 font-hand md:pb-10">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="size-11" aria-label="Back" onClick={nav.back}>
          <Icon name="arrow-left" />
        </Button>
        {nav.depth > 1 ? (
          <Button variant="ghost" className="ms-auto min-h-11" onClick={nav.home}>
            Back to the day
          </Button>
        ) : null}
      </div>
      <div className="mt-3 flex items-start gap-5">
        <Polaroid tape="top" className="w-38 shrink-0">
          <PolaroidImage scene={p.scene ?? "hills"} />
          <PolaroidCaption>{p.kind === "sleep" ? "goodnight" : "not yet"}</PolaroidCaption>
        </Polaroid>
        <div className="min-w-0 pt-2">
          <Badge variant="outline">
            <Icon name={p.icon} />
            {KINDS[p.kind].name}
          </Badge>
          <h2 className="mt-2 font-script text-3xl leading-tight font-bold">{p.name}</h2>
        </div>
      </div>
      <p className="mt-6 text-[17px]">{p.note}</p>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-y border-dashed border-pencil-mark py-3">
        {p.facts.map(([k, v]) => (
          <Fact key={k} k={k}>
            {v}
          </Fact>
        ))}
      </dl>
      <div className="mt-5 flex flex-wrap gap-3">
        {p.ticket ? (
          <Button size="lg" className="min-h-11" onClick={() => onPass(p.ticket!)}>
            <Icon name="ticket" />
            Show the ticket
          </Button>
        ) : null}
        <Button size="lg" variant="outline" className="min-h-11" onClick={() => onMap(p.id)}>
          <Icon name="map-pin" />
          On the map
        </Button>
      </div>
      <h3 className="mt-8 font-script text-2xl font-bold">Close by</h3>
      {near.map(({ x, d }) => (
        <button
          key={x.id}
          type="button"
          onClick={() => nav.push("place", x.id)}
          className="flex min-h-12 w-full cursor-pointer items-center gap-3 border-b border-dashed border-pencil-mark text-start text-[17px] outline-offset-2 hover:bg-hi/40 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
        >
          <Icon name={x.icon} size={22} />
          {x.name}
          <span className="ms-auto text-sm text-ink-soft">{(d / 9).toFixed(1)} km</span>
          <Icon name="chevron-right" />
        </button>
      ))}
    </article>
  )
}
const Fact = ({ k, children }: { k: string; children: ReactNode }) => (
  <>
    <dt className="text-ink-soft">{k}</dt>
    <dd className="font-bold">{children}</dd>
  </>
)

function TripMap({
  day,
  chosen,
  onPick,
  height,
  setHeight,
  onOpen,
}: {
  day: string
  chosen?: string
  onPick: (id: string) => void
  height: PullHeight
  setHeight: (h: PullHeight) => void
  onOpen: (id: string) => void
}) {
  const d = DAYS.find((x) => x.value === day) ?? DAYS[1]
  const stops = [...new Set(d.entries.flatMap((e) => e.place ?? []))]
  const { hostRef, hostProps, node } = useInk({
    recipe: mapRecipe,
    params: { way: stops.map((s) => place(s).at.join(",")).join(" ") },
    kind: "chart",
    seed: "ulsay",
    still: true,
  })
  const now = chosen ? place(chosen) : undefined
  // what is chosen must not lie under the sheet: the map slides up by what the sheet covers
  const up = now && height !== "peek" ? Math.max(0, now.at[1] - 24) : 0
  return (
    <div className="absolute inset-0 overflow-clip">
      <div
        className="absolute inset-x-0 top-0 h-[calc(100%-10.5rem)] transition-transform duration-(--ll-dur-drop) ease-settle md:h-[calc(100%-6.5rem)]"
        style={{ transform: `translateY(-${up}%)` }}
      >
        <div ref={hostRef} {...hostProps} className="absolute inset-x-0 top-0 -bottom-[7.5rem] isolate">
          {node}
        </div>
        {PLACES.map((p) => {
          const n = stops.indexOf(p.id)
          return (
            <Hotspot
              key={p.id}
              at={[p.at[0], p.at[1], 0, 0]}
              shape="round"
              chosen={p.id === chosen}
              label={`${p.name}${n >= 0 ? `, stop ${n + 1} on ${d.name}` : ""}`}
              onClick={() => onPick(p.id)}
              className={cn("-translate-x-1/2 -translate-y-1/2", p.id === chosen && "z-10")}
            >
              <span className="relative grid place-items-center">
                <Icon name={p.icon} tone="doodle" accent={KINDS[p.kind].tone} size={30} />
              </span>
              <span
                className={cn(
                  "absolute top-full left-1/2 -mt-1 -translate-x-1/2 rounded-sm px-1 text-sm leading-tight whitespace-nowrap",
                  p.id === chosen ? "font-bold" : "bg-slip/80",
                )}
              >
                {p.id === chosen ? (
                  <Highlight animate>{p.name}</Highlight>
                ) : (
                  <>
                    {n >= 0 ? `${n + 1}. ` : ""}
                    {p.name}
                  </>
                )}
              </span>
            </Hotspot>
          )
        })}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 bottom-[4.2rem] md:bottom-0 [&>*]:pointer-events-auto">
        <PullSheet
          height={height}
          onHeightChange={setHeight}
          label={now ? now.name : d.name}
          peek={118}
          header={
            <div className="flex items-center gap-3 px-5 pb-2">
              <div key={now?.id ?? d.value} className="min-w-0 flex-1 animate-soak">
                <h2 className="truncate font-script text-2xl font-bold">{now ? now.name : d.name}</h2>
                <p className="truncate text-sm text-ink-soft">{now ? KINDS[now.kind].name : `${stops.length} stops, in order`}</p>
              </div>
              {now ? (
                <Button variant="outline" className="min-h-11" onClick={() => onOpen(now.id)}>
                  Open
                </Button>
              ) : null}
            </div>
          }
        >
          <div className="px-5">
            {now ? <p className="border-b border-dashed border-pencil-mark pb-3 text-[17px]">{now.note}</p> : null}
            <h3 className="mt-3 font-bold">{d.name}, in order</h3>
            <ol>
              {stops.map((s, i) => (
                <li key={s}>
                  <button
                    type="button"
                    aria-current={s === chosen || undefined}
                    onClick={() => onPick(s)}
                    className="flex min-h-12 w-full cursor-pointer items-center gap-3 border-b border-dashed border-pencil-mark text-start text-[17px] outline-offset-2 hover:bg-hi/40 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you) aria-[current]:bg-hi/45 aria-[current]:font-bold"
                  >
                    <span className="w-5 text-ink-soft">{i + 1}</span>
                    <Icon name={place(s).icon} size={22} />
                    {place(s).name}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </PullSheet>
      </div>
    </div>
  )
}

/** Cards in a wallet: each shows its head, the chosen one is drawn out and the ones in front of it slide down. */
function Wallet({ pass, setPass, used, onUse }: { pass: string; setPass: (id: string) => void; used: string[]; onUse: (id: string) => void }) {
  const at = PASSES.findIndex((p) => p.id === pass)
  return (
    <div className="h-full overflow-x-clip overflow-y-auto px-4 pt-6 pb-32">
      <Reveal effect="drop" stagger={0.06} className="relative mx-auto h-[36rem] max-w-md">
        {PASSES.map((p, i) => {
          const done = used.includes(p.id),
            open = i === at
          return (
            <div key={p.id} className="absolute inset-x-0 top-0" style={{ zIndex: i }}>
              <div
                className="transition-transform duration-(--ll-dur-drop) ease-settle"
                style={{ transform: `translateY(${i * 74 + (i > at ? 148 : 0)}px)` }}
              >
                <Ticket stock={p.stock} punched={done} tilt={open ? 0 : undefined} seed={p.id} className="min-h-52" role="group" aria-label={p.name}>
                  <TicketBody className="justify-start pt-4">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setPass(p.id)}
                      className="cursor-pointer text-start outline-offset-4 after:absolute after:inset-x-0 after:top-0 after:h-18 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                    >
                      <TicketTitle>{p.name}</TicketTitle>
                    </button>
                    <TicketDescription>{p.when}</TicketDescription>
                    <div inert={!open} className={cn("mt-3 grid gap-3 transition-opacity duration-(--ll-dur-fade)", !open && "opacity-0")}>
                      <p>{p.line}</p>
                      {done ? (
                        <p className="font-hand font-bold text-red">Used</p>
                      ) : (
                        <Button variant={p.id === "light" ? "default" : "outline"} className="min-h-11 w-fit font-hand" onClick={() => onUse(p.id)}>
                          Show at the door
                        </Button>
                      )}
                    </div>
                  </TicketBody>
                  <TicketStub className="justify-start pt-5">
                    <TicketNumber>{p.no}</TicketNumber>
                    <span className="text-sm">{p.stub}</span>
                  </TicketStub>
                </Ticket>
              </div>
            </div>
          )
        })}
      </Reveal>
    </div>
  )
}
