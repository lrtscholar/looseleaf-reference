import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Desk } from "@/components/ui/desk"
import { Icon } from "@/components/ui/icon"
import { Paper } from "@/components/ui/paper"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Underline } from "@/components/ui/underline"
import { cn } from "@/lib/utils"
import { AppBar } from "@/components/extras/app-bar"
import { Hotspot } from "@/components/extras/hotspot"
import { OnLines } from "@/components/extras/on-lines"
import { useScreens } from "@/components/extras/screen-stack"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { WalkIn } from "@/components/extras/walk-in"
import { addDrawings, Picture, PictureStyle, PictureStyleSwitch } from "@/components/pencil/picture"
import { drawn } from "./art/names"
import { MOMENTS, NOTES, ROOMS, START, room, type Note, type Piece, type Room, type Thing } from "./data"

// A drawing that is the menu, in crayon because it is a picture first, so it starts in Pencil. The switch under Settings changes it.
// The pictures from the 1,000 it uses: add-to-app.mjs . --pictures stack-of-books,desk-lamp,radio,bed,lava-lamp,bathroom-sink,paper-lantern,bathtub,chandelier,fridge,kettle,sofa,floor-lamp,tv,door,steaming-mug,crescent-moon
// Its own drawing (art/house.js) is rendered into art/drawn. In an app copy those files to public/pencil/drawn and leave `base` out.
const own = import.meta.glob<string>("./art/drawn/*.webp", { eager: true, query: "?url", import: "default" })
const base = (f: string) => own[`./art/${f}`] ?? `/pencil/${f}`
addDrawings(drawn)

type State = Record<string, { on: boolean; value: number }>
const U = 100 / 64
const pct = ([x, y, w, h]: readonly number[]) => [x * U, y * U, w * U, h * U] as [number, number, number, number]
const isLit = (r: Room, s: State) => r.things.some((t) => t.light && s[t.id].on)
const bright = (r: Room, s: State) => Math.max(0, ...r.things.filter((t) => t.light && s[t.id].on).map((t) => s[t.id].value))
/** Everything but the rooms: the roof and the walls keep their colour when the lights go out. */
const OUTSIDE = `polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${ROOMS.map((r) => {
  const [x, y, w, h] = pct(r.box)
  const p =
    r.id === "work"
      ? [
          [50, 11.6],
          [80.6, 35],
          [19.4, 35],
        ]
      : [
          [x, y],
          [x + w, y],
          [x + w, y + h],
          [x, y + h],
        ]
  return [...p, p[0], [0, 0]].map(([a, b]) => `${a}% ${b}%`).join(", ")
}).join(", ")})`
const cut = (r: Room) => {
  if (r.id === "work") return "polygon(50% 11.6%, 80.6% 35%, 19.4% 35%)"
  const [x, y, w, h] = pct(r.box)
  return `inset(${y}% ${100 - x - w}% ${100 - y - h}% ${x}%)`
}

/**
 * An app whose menu is a drawing. The house is the home screen: a lit room is coloured in, a dark one is only lines, so the picture is the overview too.
 * Press a room and the camera walks in; its lamps and taps can be pressed where they stand, or set exactly in the list. Doors lead to the rooms next to it.
 * Back (arrow, Escape, the phone's own Back) walks out again. Wide screens keep the house on the left and the room's sheet on the right.
 */
export default function House() {
  const nav = useScreens({ name: "house" }, { history: true, tab: "home" }),
    { tab } = nav
  const [state, setState] = useState<State>(START)
  const [moment, setMoment] = useState("")
  const [notes, setNotes] = useState<Note[]>(NOTES)
  const inside = nav.of("home").top.param,
    here = inside ? room(inside) : undefined
  const note = (text: string, r: string) => setNotes((n) => [{ at: "18:45", text, room: r }, ...n])
  const set = (r: Room, t: Thing, next: Partial<State[string]>) => {
    setMoment("")
    setState((s) => ({ ...s, [t.id]: { ...s[t.id], ...next } }))
    if (next.on !== undefined) note(`${t.name} ${t.id === "fridge" ? (next.on ? "opened" : "closed") : next.on ? "on" : "off"}`, r.id)
  }
  // a kettle turns itself off
  useEffect(() => {
    if (!state.kettle.on) return
    const t = setTimeout(() => {
      setState((s) => ({ ...s, kettle: { on: false, value: 0 } }))
      note("The water has boiled", "kitchen")
    }, 6000)
    return () => clearTimeout(t)
  }, [state.kettle.on])
  const go = (id: string) => {
    if (tab === "home" && here) nav.swap("room", id)
    else nav.open([{ name: "room", param: id }], "home")
  }
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) nav.back()
    }
    window.addEventListener("keydown", esc)
    return () => window.removeEventListener("keydown", esc)
  })

  // the focus walks along: into the room's sheet, and back to the room's door
  const was = useRef<string | undefined>(undefined)
  useEffect(() => {
    if (here) document.querySelector<HTMLElement>("[data-room-sheet]")?.focus({ preventScroll: true })
    else if (was.current) document.querySelector<HTMLElement>(`[data-door="${was.current}"]`)?.focus({ preventScroll: true })
    was.current = here?.id
  }, [here?.id])

  const title = tab === "notes" ? "Today" : tab === "settings" ? "Settings" : here ? here.name : "Our house"
  const lit = ROOMS.filter((r) => isLit(r, state))
  return (
    <PictureStyle initial="pencil" base={base}>
      <Desk className="min-h-dvh overflow-x-clip pb-28">
        <AppBar
          leading={
            here && tab === "home" ? (
              <Button variant="ghost" size="icon-lg" aria-label="Back to the whole house" onClick={nav.back}>
                <Icon name="arrow-left" />
              </Button>
            ) : undefined
          }
          title={
            <Underline key={title} animate>
              {title}
            </Underline>
          }
        />
        {tab === "home" ? (
          <main className="mx-auto grid max-w-5xl gap-5 px-4 pt-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-start md:gap-7 md:pt-7">
            <Stage here={here} state={state} go={go} press={(r, t) => set(r, t, { on: !state[t.id].on })} />
            {here ? (
              <RoomSheet key={here.id} r={here} state={state} set={set} go={go} />
            ) : (
              <div key="house" className="grid animate-in gap-5 fade-in-0">
                {state.fridge.on ? (
                  <Paper stock="sticky-yellow" tilt={0.6} className="animate-toss">
                    <button
                      type="button"
                      onClick={() => go("kitchen")}
                      className="flex min-h-16 w-full cursor-pointer items-center gap-3 px-4 py-2 text-start outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                    >
                      <Picture name="fridge" size={44} />
                      <span className="flex-1 text-[17px] leading-snug">The fridge has been open for three minutes</span>
                      <Icon name="arrow-right" />
                    </button>
                  </Paper>
                ) : null}
                <section aria-labelledby="moments">
                  <h2 id="moments" className="mb-2 font-script text-2xl font-bold">
                    Set the whole house
                  </h2>
                  <div className="grid grid-cols-3 gap-3">
                    {MOMENTS.map((m, i) => (
                      <Card key={m.id} tilt={[-0.5, 0.4, -0.3][i]} className={cn("p-0", moment === m.id && "bg-hi/40")}>
                        <button
                          type="button"
                          aria-pressed={moment === m.id}
                          onClick={() => {
                            setMoment(m.id)
                            setState((s) => Object.fromEntries(Object.keys(s).map((k) => [k, { on: !!m.on[k], value: m.on[k] || s[k].value }])))
                            note(m.name, "living")
                          }}
                          className="flex w-full cursor-pointer flex-col items-center gap-1 px-1 py-3 text-center outline-offset-2 active:translate-y-px focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                        >
                          <Picture name={m.picture} size={64} coloured={moment ? moment === m.id : true} />
                          <span className="font-bold">{m.name}</span>
                          <span className="text-sm leading-tight text-ink-soft">{m.say}</span>
                        </button>
                      </Card>
                    ))}
                  </div>
                </section>
                <p aria-live="polite">
                  {lit.length ? (
                    <>
                      Light in the <strong>{lit.map((r) => r.name.toLowerCase()).join(" and the ")}</strong>.
                    </>
                  ) : (
                    "All the lights are off."
                  )}
                  {state.heat.on ? ` ${state.heat.value} degrees inside.` : ""}
                </p>
              </div>
            )}
          </main>
        ) : tab === "notes" ? (
          <main className="mx-auto max-w-xl px-4 pt-5">
            <Paper rules="ruled" className="ps-14 pe-4 pb-5">
              <OnLines>
                <h2 className="font-script text-3xl font-bold">What happened</h2>
                <ul>
                  {notes.map((n, i) => (
                    <li key={notes.length - i}>
                      <a
                        href="#room"
                        onClick={(e) => {
                          e.preventDefault()
                          go(n.room)
                        }}
                        className="flex gap-3 text-[17px] text-ink no-underline outline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                      >
                        <span className="w-12 shrink-0 text-ink-soft">{n.at}</span>
                        <span className="min-w-0 flex-1">{n.text}</span>
                        <span className="text-ink-you max-sm:hidden">{room(n.room).name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </OnLines>
            </Paper>
          </main>
        ) : (
          <main className="mx-auto max-w-xl px-4 pt-5">
            <Card className="gap-3 p-5">
              <h2 className="font-script text-3xl font-bold">How the house is drawn</h2>
              <p>Crayon, flat colour or plain felt. Change it back whenever you like.</p>
              <PictureStyleSwitch />
            </Card>
          </main>
        )}
      </Desk>
      <TabBar>
        {(
          [
            ["home", "House"],
            ["list-todo", "Today"],
            ["settings", "Settings"],
          ] as const
        ).map(([p, name]) => {
          const id = p === "list-todo" ? "notes" : p
          return (
            <TabBarItem
              key={id}
              href="#"
              active={tab === id}
              onClick={(e) => {
                e.preventDefault()
                if (tab === id) nav.home()
                else nav.setTab(id)
              }}
              icon={<Picture name={p} size={30} coloured={tab === id} />}
            >
              {name}
            </TabBarItem>
          )
        })}
      </TabBar>
    </PictureStyle>
  )
}

/** The house and the camera in front of it. */
function Stage({ here, state, go, press }: { here?: Room; state: State; go: (id: string) => void; press: (r: Room, t: Thing) => void }) {
  return (
    <WalkIn to={here && pct(here.box)}>
      <Picture name="cutaway" label="The house, cut open" style={FULL} coloured={false} />
      <Picture name="cutaway" style={{ ...FULL, clipPath: OUTSIDE }} />
      {ROOMS.map((r) => {
        const on = isLit(r, state)
        return (
          <div key={r.id} className="contents">
            <Picture
              name="cutaway"
              coloured={on}
              className="transition-[filter] duration-(--ll-dur-sheet)"
              style={{ ...FULL, clipPath: cut(r), filter: on ? `brightness(${0.82 + bright(r, state) * 0.002})` : undefined }}
            />
            {r.pieces.map((p) => (
              <Stand key={p.picture} p={p} r={r}>
                <Picture name={p.picture} coloured={on} style={FULL} />
              </Stand>
            ))}
            {here?.id === r.id
              ? null
              : r.things.map((t) => (
                  <Stand key={t.id} p={t} r={r}>
                    <Picture name={t.picture} coloured={state[t.id].on} style={FULL} />
                  </Stand>
                ))}
            {here?.id === r.id ? null : (
              <Hotspot data-door={r.id} at={pct(r.box)} label={`${r.name}. ${on ? "Light on" : "Dark"}`} onClick={() => go(r.id)}>
                <span
                  className={cn(
                    "absolute start-[3%] top-[4%] origin-top-left bg-slip/85 px-1 text-sm leading-tight",
                    r.id === "work" && "start-[50%] top-[22%] -translate-x-1/2",
                    here && "opacity-0",
                  )}
                >
                  {r.name}
                </span>
              </Hotspot>
            )}
            {here?.id === r.id
              ? r.things.map((t) => (
                  <Stand key={t.id} p={t} r={r}>
                    <button
                      type="button"
                      aria-pressed={state[t.id].on}
                      aria-label={`${t.name}: ${t.say(state[t.id].on, state[t.id].value)}`}
                      onClick={() => press(r, t)}
                      className="absolute inset-0 cursor-pointer outline-offset-1 active:translate-y-[0.5px] focus-visible:outline-1 focus-visible:outline-(--ll-ink-you)"
                    >
                      <Picture name={t.picture} coloured={state[t.id].on} style={FULL} />
                    </button>
                  </Stand>
                ))
              : null}
          </div>
        )
      })}
    </WalkIn>
  )
}
const FULL = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const
function Stand({ p, r, children }: { p: Piece & { hang?: boolean }; r: Room; children: React.ReactNode }) {
  const tall = p.w * p.tall,
    top = p.hang ? r.box[1] + (r.id === "bed" || p.picture === "thermostat" ? 3.4 : 0.2) : r.floor - tall
  return (
    <div
      className={cn("absolute", !("say" in p) && "pointer-events-none")}
      style={{ left: `${p.x * U}%`, top: `${top * U}%`, width: `${p.w * U}%`, height: `${tall * U}%` }}
    >
      {children}
    </div>
  )
}

function RoomSheet({
  r,
  state,
  set,
  go,
}: {
  r: Room
  state: State
  set: (r: Room, t: Thing, n: Partial<State[string]>) => void
  go: (id: string) => void
}) {
  return (
    <div
      data-room-sheet
      tabIndex={-1}
      role="region"
      aria-label={r.name}
      className="grid animate-in gap-4 outline-none fade-in-0 slide-in-from-bottom-4"
    >
      <nav aria-label="Next to this room" className="flex flex-wrap gap-2">
        {r.ways.map(([id, icon]) => (
          <Button key={id} variant="outline" className="min-h-11" onClick={() => go(id)}>
            <Icon name={icon} />
            {room(id).name}
          </Button>
        ))}
      </nav>
      <Card stock="slip" tilt={false} className="gap-0 px-4 py-2">
        <ul>
          {r.things.map((t) => {
            const s = state[t.id]
            return (
              <li key={t.id} className="border-b border-dashed border-pencil-mark py-3 last:border-0">
                <label className="flex min-h-11 cursor-pointer items-center gap-3">
                  <Picture name={t.picture} size={48} coloured={s.on} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold leading-tight">{t.name}</span>
                    <span className="text-ink-soft">{t.say(s.on, s.value)}</span>
                  </span>
                  <Switch checked={s.on} onCheckedChange={(on) => set(r, t, { on })} aria-label={t.name} />
                </label>
                {t.range && s.on ? (
                  <div className="animate-in py-2 ps-15 pe-1 fade-in-0 slide-in-from-top-2">
                    <Slider
                      tone={t.light ? "hi" : "blue"}
                      aria-label={`${t.name}: how much`}
                      min={t.range[0]}
                      max={t.range[1]}
                      step={t.range[2]}
                      value={[s.value]}
                      getValueText={(v) => t.say(true, v)}
                      onValueChange={([value]) => set(r, t, { value })}
                    />
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
      </Card>
    </div>
  )
}
