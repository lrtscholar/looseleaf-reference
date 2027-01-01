import "@/components/extras/art/register"
import { useState, type ReactNode } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Desk } from "@/components/ui/desk"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Icon, type IconName } from "@/components/ui/icon"
import { Paper } from "@/components/ui/paper"
import { DividerTabs } from "@/components/extras/divider-tabs"
import { FanButton } from "@/components/extras/fan-button"
import { Hotspot } from "@/components/extras/hotspot"
import { NextPrev } from "@/components/extras/next-prev"
import { PullSheet, type PullHeight } from "@/components/extras/pull-sheet"
import { ScreenStack, useScreens } from "@/components/extras/screen-stack"
import { StepStrip } from "@/components/extras/step-strip"
import { SwipeRow } from "@/components/extras/swipe-row"
import { Trail } from "@/components/extras/trail"
import { WalkIn } from "@/components/extras/walk-in"

/** Ten ways of moving around an app, each working, each on its own. Whole apps that use them: guide/navigation.md. */
export default function Navigation() {
  return (
    <Desk className="min-h-dvh p-6 font-hand md:p-10">
      <h1 className="mb-6 font-script text-5xl font-bold">Ways to move around</h1>
      <div className="grid justify-center gap-x-8 gap-y-10 [grid-template-columns:repeat(auto-fit,minmax(300px,330px))]">
        <Frame id="stack" name="ScreenStack" say="Opening lays a sheet on the pile. Drag from the left edge to go back.">
          <Stack />
        </Frame>
        <Frame id="dividers" name="DividerTabs" say="Parts of one thing. The leaf turns; a swipe turns it too.">
          <Dividers />
        </Frame>
        <Frame id="pull" name="PullSheet" say="A list over a picture that stays usable. Three heights.">
          <Pull />
        </Frame>
        <Frame id="hotspots" name="Hotspot" say="Places in a drawing that lead somewhere.">
          <Spots />
        </Frame>
        <Frame id="swipe" name="SwipeRow" say="A shortcut under the row. The same is behind the dots.">
          <Rows />
        </Frame>
        <Frame id="fan" name="FanButton" say="One button, more than one thing to add.">
          <Fan />
        </Frame>
        <Frame id="trail" name="Trail" say="A programme to walk through, one stop after the other.">
          <Walk />
        </Frame>
        <Frame id="next" name="NextPrev" say="From one straight to the next of its kind. Arrow keys and a swipe too.">
          <Next />
        </Frame>
        <Frame id="walk" name="WalkIn" say="The drawing is the menu. Press a part and the camera goes there.">
          <Camera />
        </Frame>
        <Frame id="steps" name="StepStrip" say="One question per screen. Back is always there.">
          <Steps />
        </Frame>
      </div>
    </Desk>
  )
}
function Frame({ id, name, say, children }: { id: string; name: string; say: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={name}>
      <h2 className="font-script text-2xl font-bold">{name}</h2>
      <p className="mb-3 min-h-12 leading-snug">{say}</p>
      <div className="relative isolate h-110 overflow-clip outline outline-pencil-mark">{children}</div>
    </section>
  )
}
const Row = ({ icon, children, onClick, more }: { icon: IconName; children: ReactNode; onClick?: () => void; more?: ReactNode }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex min-h-13 w-full cursor-pointer items-center gap-3 border-b border-dashed border-pencil-mark text-start text-[17px] outline-offset-2 hover:bg-hi/35 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
  >
    <Icon name={icon} />
    {children}
    <span className="ms-auto">{more ?? <Icon name="chevron-right" size={18} />}</span>
  </button>
)

const ROOMS = { Kitchen: ["Kettle", "Good knife", "Blue plates"], Attic: ["Tent", "Winter coats", "Slides"] } as Record<string, string[]>
function Stack() {
  const nav = useScreens({ name: "boxes" })
  return (
    <ScreenStack nav={nav}>
      {(s) =>
        s.name === "boxes" ? (
          <Paper rules="none" tilt={false} className="h-full p-5">
            <h3 className="mb-2 font-script text-3xl font-bold">Boxes</h3>
            {Object.keys(ROOMS).map((r) => (
              <Row key={r} icon="archive" onClick={() => nav.push("box", r)}>
                {r}
              </Row>
            ))}
          </Paper>
        ) : (
          <div className="p-5">
            <div className="mb-2 flex items-center gap-2">
              <Button variant="ghost" size="icon-lg" aria-label="Back" onClick={nav.back}>
                <Icon name="arrow-left" />
              </Button>
              <h3 className="font-script text-3xl font-bold">{s.param}</h3>
            </div>
            {s.name === "box" ? (
              ROOMS[s.param!].map((t) => (
                <Row key={t} icon="tag" onClick={() => nav.push("thing", t)}>
                  {t}
                </Row>
              ))
            ) : (
              <>
                <p className="mb-4 text-[17px]">Wrapped in newspaper, near the top.</p>
                <Button variant="outline" size="lg" onClick={nav.home}>
                  All the boxes
                </Button>
              </>
            )}
          </div>
        )
      }
    </ScreenStack>
  )
}
function Dividers() {
  const [v, setV] = useState("sow"),
    jobs: Record<string, string[]> = {
      sow: ["Broad beans, under glass", "Sweet peas, two to a pot"],
      plant: ["Garlic, if the ground is not wet", "The quince by the wall"],
      pick: ["Leeks", "The last of the kale"],
    }
  return (
    <div className="h-full p-4">
      <DividerTabs
        label="Jobs"
        value={v}
        onValueChange={setV}
        className="h-full"
        items={[
          { value: "sow", label: "Sow", tone: "grass" },
          { value: "plant", label: "Plant", tone: "tangerine" },
          { value: "pick", label: "Pick", tone: "sky" },
        ]}
      >
        {(part) => (
          <Paper rules="none" tilt={false} className="h-full p-5">
            <h3 className="mb-3 font-script text-3xl font-bold">February</h3>
            {jobs[part].map((t) => (
              <p key={t} className="border-b border-dashed border-pencil-mark py-3 text-[17px]">
                {t}
              </p>
            ))}
          </Paper>
        )}
      </DividerTabs>
    </div>
  )
}
function Pull() {
  const [h, setH] = useState<PullHeight>("half"),
    [n, setN] = useState(2)
  return (
    <>
      <div className="absolute inset-x-0 top-0 grid h-[54%] place-items-center bg-[color-mix(in_srgb,var(--ll-sky)_45%,var(--ll-slip))]">
        <Button variant="outline" size="lg" onClick={() => setN(n + 1)}>
          <Icon name={"ferry" as IconName} />
          Count another boat
        </Button>
      </div>
      <PullSheet
        label="Boats"
        height={h}
        onHeightChange={setH}
        peek={92}
        header={<h3 className="px-5 pb-2 font-script text-2xl font-bold">{n} boats today</h3>}
      >
        <div className="px-5">
          {["Gull, 7:40", "Two Sisters, 9:05", "Heron, 11:30", "The post boat, 14:00", "Gull again, 16:20"].map((b) => (
            <p key={b} className="border-b border-dashed border-pencil-mark py-3">
              {b}
            </p>
          ))}
        </div>
      </PullSheet>
    </>
  )
}
const ROOM =
    "M12 196L268 194M24 70L112 69M30 69L30 84M106 69L106 84M34 68L35 48L48 48L49 68M60 68L60 54L74 53L75 68M88 68L89 44L100 45L100 68M150 24L246 23L247 108L149 109ZM198 24L198 108M150 66L246 65M96 142L232 141L233 150L95 151ZM108 152L104 194M220 151L224 194",
  PLANT = "M184 108Q180 92 172 88M184 108Q188 88 196 84"
function Spots() {
  const [at, setAt] = useState("Shelf"),
    what: Record<string, string> = {
      Shelf: "Jars, labels, string",
      Window: "Seedlings, water on Fridays",
      Table: "The good light is here until three",
    }
  return (
    <Paper rules="none" tilt={false} className="flex h-full flex-col p-4">
      <div className="relative h-60">
        <svg
          viewBox="0 0 280 230"
          aria-hidden
          fill="none"
          stroke="var(--ll-ink)"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="absolute inset-0 size-full"
        >
          <path d={ROOM} />
          <path d={PLANT} stroke="var(--ll-green)" />
        </svg>
        {(
          [
            ["Shelf", [6, 15, 37, 22]],
            ["Window", [51, 7, 40, 43]],
            ["Table", [32, 57, 53, 29]],
          ] as const
        ).map(([n, box]) => (
          <Hotspot key={n} at={[...box]} label={n} chosen={at === n} onClick={() => setAt(n)} />
        ))}
      </div>
      <h3 aria-live="polite" className="font-script text-2xl font-bold">
        {at}
      </h3>
      <p className="text-[17px]">{what[at]}</p>
      <div className="mt-auto flex gap-2">
        {Object.keys(what).map((n) => (
          <Button key={n} variant={at === n ? "secondary" : "outline"} className="min-h-11" onClick={() => setAt(n)}>
            {n}
          </Button>
        ))}
      </div>
    </Paper>
  )
}
function Rows() {
  const [all, setAll] = useState(["Ring the dentist", "Return the ladder", "Book the hall", "Post Ida's parcel"]),
    [said, setSaid] = useState("Pull a row to the side")
  const off = (t: string, how: string) => {
    setAll((a) => a.filter((x) => x !== t))
    setSaid(`${t}: ${how}`)
  }
  return (
    <Paper rules="none" tilt={false} className="flex h-full flex-col gap-3 px-4 py-5">
      {all.map((t) => (
        <SwipeRow
          key={t}
          start={{ label: "Done", icon: "check", tone: "green", onAct: () => off(t, "done") }}
          end={[
            { label: "Later", icon: "clock", tone: "yellow", onAct: () => setSaid(`${t}: tomorrow`) },
            { label: "Bin", icon: "trash", tone: "red", onAct: () => off(t, "binned") },
          ]}
        >
          <div className="flex min-h-13 items-center ps-4 text-[17px]">
            <span className="flex-1">{t}</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="size-11 border-0" aria-label={`More for ${t}`}>
                  <Icon name="ellipsis" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => off(t, "done")}>Done</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setSaid(`${t}: tomorrow`)}>Later</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => off(t, "binned")}>Bin</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </SwipeRow>
      ))}
      <p role="status" className="mt-auto text-ink-soft">
        {said}
      </p>
    </Paper>
  )
}
function Fan() {
  const [made, setMade] = useState<string[]>(["Walked to the mill and back"])
  return (
    <div className="h-full [transform:translateZ(0)]">
      <Paper rules="none" tilt={false} className="h-full p-5">
        <h3 className="mb-3 font-script text-3xl font-bold">Today</h3>
        {made.map((m, i) => (
          <p key={i} className="animate-in border-b border-dashed border-pencil-mark py-3 text-[17px] fade-in-0">
            {m}
          </p>
        ))}
      </Paper>
      <FanButton
        label="Add"
        className="absolute end-4 bottom-4"
        choices={[
          { label: "A photo", icon: "camera", color: "blue", onSelect: () => setMade([...made, "A photo"]) },
          { label: "A few words", icon: "pencil", color: "yellow", onSelect: () => setMade([...made, "A few words"]) },
          { label: "A voice note", icon: "mic", color: "pink", onSelect: () => setMade([...made, "A voice note"]) },
        ]}
      />
    </div>
  )
}
function Walk() {
  const [done, setDone] = useState(1)
  return (
    <Paper rules="none" tilt={false} className="h-full overflow-y-auto px-2 pt-3">
      <Trail
        open={0}
        label="Learn to bake"
        step={118}
        size={80}
        done={done}
        onOpen={(_, s) => s === "now" && setDone(done + 1)}
        stops={(
          [
            ["Flour", "leaf"],
            ["First loaf", "flame"],
            ["Crust", "star"],
            ["Rye", "moon"],
            ["Your own", "trophy"],
          ] as [string, IconName][]
        ).map(([label, icon]) => ({
          id: label,
          label,
          detail: label === "Rye" ? "needs two days" : undefined,
          picture: <Icon name={icon} size={36} />,
        }))}
      />
    </Paper>
  )
}
function Next() {
  const all = [
      ["ida", "Ida", "Is the boat still for sale? I only want to sit in it."],
      ["joss", "Joss", "The ladder is back where it was. Nearly."],
      ["lena", "Lena", "Come on Sunday, there is too much soup."],
    ],
    [at, setAt] = useState("joss"),
    letter = all.find((l) => l[0] === at)!
  return (
    <div className="h-full p-4">
      <NextPrev label="Letters" items={all.map(([id, name]) => ({ id, name }))} value={at} onChange={setAt}>
        <Paper rules="none" tilt={false} seed={at} className="mt-4 h-80 p-5">
          <h3 className="font-script text-3xl font-bold">{letter[1]}</h3>
          <p className="mt-3 text-[17px]">{letter[2]}</p>
        </Paper>
      </NextPrev>
    </div>
  )
}
const PARTS: [string, [number, number, number, number]][] = [
  ["Shelf", [6, 13, 38, 20]],
  ["Window", [52, 8, 37, 40]],
  ["Table", [32, 58, 54, 30]],
]
function Camera() {
  const [at, setAt] = useState<string>()
  return (
    <Paper rules="none" tilt={false} className="h-full p-4">
      <WalkIn to={PARTS.find((p) => p[0] === at)?.[1]}>
        <svg
          viewBox="0 0 280 230"
          preserveAspectRatio="none"
          aria-hidden
          fill="none"
          stroke="var(--ll-ink)"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="absolute inset-0 size-full"
        >
          <path d={ROOM} />
          <path d={PLANT} stroke="var(--ll-green)" />
        </svg>
        {PARTS.map(([n, box]) => (
          <Hotspot key={n} at={box} label={n} onClick={() => setAt(n)} />
        ))}
      </WalkIn>
      <div className="mt-4 flex flex-wrap gap-2">
        {PARTS.map(([n]) => (
          <Button key={n} variant={at === n ? "secondary" : "outline"} className="min-h-11" onClick={() => setAt(n)}>
            {n}
          </Button>
        ))}
        {at ? (
          <Button variant="ghost" className="min-h-11" onClick={() => setAt(undefined)}>
            The whole room
          </Button>
        ) : null}
      </div>
    </Paper>
  )
}
function Steps() {
  const ASK = [
    ["How many are coming?", ["Two", "Four", "More"]],
    ["Inside or out?", ["By the fire", "On the terrace"]],
    ["Anything we should know?", ["No", "A child's chair", "A dog"]],
  ] as const
  const [at, setAt] = useState(0),
    [said, setSaid] = useState<string[]>([])
  return (
    <Paper rules="none" tilt={false} className="flex h-full flex-col p-5">
      <StepStrip count={3} at={at} label="Booking" />
      <p className="mt-1 text-ink-soft">{at < 3 ? `${at + 1} of 3` : "Done"}</p>
      <div key={at} className="flex flex-1 animate-in flex-col justify-center gap-3 fade-in-0 slide-in-from-right-10">
        <h3 className="font-script text-3xl leading-tight font-bold">{at < 3 ? ASK[at][0] : "See you at seven"}</h3>
        {at < 3 ? (
          ASK[at][1].map((c) => (
            <Button
              key={c}
              variant={said[at] === c ? "secondary" : "outline"}
              size="lg"
              className="min-h-12 justify-start"
              onClick={() => {
                const s = [...said]
                s[at] = c
                setSaid(s)
                setAt(at + 1)
              }}
            >
              {c}
            </Button>
          ))
        ) : (
          <p className="text-[17px]">{said.join(", ")}</p>
        )}
      </div>
      {at ? (
        <Button variant="ghost" size="lg" className="self-start" onClick={() => setAt(at - 1)}>
          <Icon name="arrow-left" />
          Back
        </Button>
      ) : (
        <Badge variant="outline" className="self-start">
          Table for tonight
        </Badge>
      )}
    </Paper>
  )
}
