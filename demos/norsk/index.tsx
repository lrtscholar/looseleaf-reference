import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { confetti } from "@/components/ui/confetti"
import { Desk } from "@/components/ui/desk"
import { Paper } from "@/components/ui/paper"
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover"
import { Tally } from "@/components/ui/tally"
import { Underline } from "@/components/ui/underline"
import { cn } from "@/lib/utils"
import { AppBar } from "@/components/extras/app-bar"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { useScreens } from "@/components/extras/screen-stack"
import { Trail } from "@/components/extras/trail"
import { Picture, PictureStyle, PictureStyleSwitch } from "@/components/pencil/picture"
import { LESSONS, type Lesson } from "./data"
import { LessonScreen } from "./lesson"

// A picture book is the place for crayon, so it starts in Pencil; the switch under Settings changes it.
// The pictures from the 1,000 it uses: add-to-app.mjs . --pictures steaming-mug,milk-carton,bread-loaf,cheese-wedge,bus,tram,suitcase,bus-stop,door,table,chair,window,dog,cat,hen,horse,fishing-boat,lighthouse,anchor,gull-on-a-post,rain-cloud,sun,umbrella,mountain,snowy-cabin,lantern,tent-at-night,bicycle
const TABS = [
  ["map", "The way"],
  ["library", "Words"],
  ["settings", "Settings"],
] as const

/**
 * A course you walk. The trail is the menu: done is coloured and ringed in green, next is open, the rest is a line drawing behind a lock.
 * A stop says what it holds before it opens. A lesson then takes the whole screen, without tabs: only its progress, a cross that asks first, and one thing to do.
 * Coming back, the pen draws the next piece of the way, and the words learned are coloured in on their page.
 */
export default function Norsk() {
  const nav = useScreens({ name: "course" }, { history: true, tab: "map" }),
    { tab } = nav
  const [done, setDone] = useState(3)
  const [days, setDays] = useState(11)
  const [asked, setAsked] = useState<Lesson | null>(null)
  const lesson = LESSONS.find((l) => l.id === nav.top.param)
  const stop = useRef<HTMLElement | null>(null)
  const at = (l: Lesson) => LESSONS.indexOf(l)
  const finish = (l: Lesson) => {
    nav.leave()
    if (at(l) < done) return
    setDone(at(l) + 1)
    setDays((d) => (d === 11 ? 12 : d))
    setTimeout(() => {
      // the stop just walked past
      const el = [...document.querySelectorAll<HTMLElement>("[data-stop=done] button")].pop()
      stop.current = el ?? null
      if (el) confetti({ origin: el, count: 40 })
    }, 500)
  }
  return (
    <PictureStyle initial="pencil">
      <Desk className="min-h-dvh overflow-x-clip pb-28">
        <AppBar
          title={
            <Underline key={tab} animate>
              {TABS.find((t) => t[0] === tab)![1]}
            </Underline>
          }
          actions={
            <span className="flex items-center gap-2 pe-1">
              <Picture name="flame" size={32} />
              <Tally key={days} count={days} size="sm" animate={days > 11} label={`${days} days in a row`} />
            </span>
          }
        />
        <main className="mx-auto max-w-5xl px-4 pt-5">
          <div className={cn("grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start", tab === "settings" && "hidden")}>
            <Paper rules="none" tilt={false} className={cn("overflow-clip px-2 pt-5 pb-3", tab !== "map" && "max-md:hidden")}>
              <h2 className="px-3 font-script text-3xl font-bold">Norwegian, slowly</h2>
              <p className="mb-3 px-3 text-ink-soft">
                {done} of {LESSONS.length} stops. About four minutes each.
              </p>
              <Trail
                open={0}
                label="Lessons"
                done={done}
                stops={LESSONS.map((l, i) => ({
                  id: l.id,
                  label: l.name,
                  picture: <Picture name={l.picture} detailed size={58} coloured={i <= done} />,
                }))}
                onOpen={(s, _, el) => {
                  stop.current = el
                  setAsked(LESSONS.find((l) => l.id === s.id)!)
                }}
              />
            </Paper>
            <section aria-label="Words" className={cn(tab === "map" && "max-md:hidden")}>
              <div className="grid gap-5">
                {LESSONS.slice(0, done + 1)
                  .reverse()
                  .map((l) => {
                    const known = at(l) < done
                    return (
                      <Card key={l.id} tilt={at(l) % 2 ? 0.3 : -0.3} className="gap-3 p-4">
                        <h2 className="font-script text-2xl font-bold">
                          {l.name}
                          {known ? "" : ", next"}
                        </h2>
                        <ul className="grid grid-cols-4 gap-2 text-center">
                          {l.words.map((x) => (
                            <li key={x.no} className="min-w-0">
                              <Picture name={x.picture} detailed size={60} coloured={known} />
                              <strong className="block text-base leading-tight [overflow-wrap:anywhere]">{known ? x.no : "..."}</strong>
                              <span className="text-sm text-ink-soft">{x.en}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    )
                  })}
              </div>
            </section>
          </div>
          {tab === "settings" ? (
            <Card className="mx-auto max-w-xl gap-3 p-5">
              <h2 className="font-script text-3xl font-bold">How pictures are drawn</h2>
              <p>Crayon, flat colour or plain felt, in the whole course.</p>
              <PictureStyleSwitch sample="map" />
            </Card>
          ) : null}
        </main>
        <Popover open={!!asked} onOpenChange={(o) => !o && setAsked(null)}>
          <PopoverAnchor virtualRef={stop as React.RefObject<HTMLElement>} />
          <PopoverContent
            className="w-64 font-hand"
            side="bottom"
            onCloseAutoFocus={(e) => {
              e.preventDefault()
              if (!lesson) stop.current?.focus()
            }}
          >
            {asked ? (
              at(asked) > done ? (
                <div className="flex items-center gap-3">
                  <Picture name="lock" size={40} />
                  <p>
                    {at(asked) === done + 1 ? (
                      <>
                        Opens after <strong>{LESSONS[done].name}</strong>.
                      </>
                    ) : (
                      `${at(asked) - done} stops further on.`
                    )}
                  </p>
                </div>
              ) : (
                <div className="grid gap-3">
                  <div>
                    <h3 className="font-script text-2xl font-bold">{asked.name}</h3>
                    <p>{asked.words.map((x) => x.en).join(", ")}</p>
                  </div>
                  <Button
                    size="lg"
                    onClick={() => {
                      nav.push("lesson", asked.id)
                      setAsked(null)
                    }}
                  >
                    {at(asked) < done ? "Once more" : "Start"}
                  </Button>
                </div>
              )
            ) : null}
          </PopoverContent>
        </Popover>
      </Desk>
      <TabBar>
        {TABS.map(([id, name]) => (
          <TabBarItem
            key={id}
            href="#"
            className={cn(id === "library" && "md:hidden")}
            active={tab === id}
            onClick={(e) => {
              e.preventDefault()
              nav.setTab(id)
              scrollTo(0, 0)
            }}
            icon={<Picture name={id} size={30} coloured={tab === id} />}
          >
            {name}
          </TabBarItem>
        ))}
      </TabBar>
      {lesson ? <LessonScreen lesson={lesson} nav={nav} onDone={() => finish(lesson)} /> : null}
    </PictureStyle>
  )
}
