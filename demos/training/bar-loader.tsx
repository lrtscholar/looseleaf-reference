import * as React from "react"
import { FreshNumber } from "@/components/extras/fresh-number"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Stepper } from "@/components/ui/stepper"
import { useInk } from "@/lib/ink/react"
import { REVEAL_DASH } from "@/lib/ink/recipes/draw-on-ink"
import { cn } from "@/lib/utils"
import type { Kit, SetDone } from "./data"
import { discRecipe, plateRecipe, repRecipe, repRowRecipe, shaftRecipe, type PlateTone } from "./loader-ink"

/**
 * BarLoader: write down a set the way it happens in the gym. You do not type a weight, you load the bar.
 * A plate taken from the rack slides over the sleeve and the bar dips under it; a tap on the bar takes the last one off.
 * Repetitions are pencil strokes that wait for you: slide a finger over them and they are written in blue.
 * "Log" lifts the bar and puts it back on the pins, and the plates rattle.
 */
const PLATES: { kg: number; tone: PlateTone; w: number; h: number; r: number }[] = [
  { kg: 25, tone: "tomato", w: 27, h: 98, r: 22 },
  { kg: 20, tone: "sky", w: 25, h: 98, r: 22 },
  { kg: 10, tone: "grass", w: 21, h: 78, r: 20 },
  { kg: 5, tone: "photo", w: 15, h: 58, r: 18 },
  { kg: 2.5, tone: "lemon", w: 11, h: 44, r: 16 },
  { kg: 1.25, tone: "tangerine", w: 9, h: 34, r: 15 },
]
const of = (kg: number) => PLATES.find((p) => p.kg === kg)!
const BAR = 20, SLEEVE = 212

interface OnBar { id: number; kg: number; state: "still" | "in" | "out" }
let next = 1
function load(kg: number): OnBar[] {
  const out: OnBar[] = []
  for (const p of PLATES) while (kg >= p.kg - 1e-6) { out.push({ id: next++, kg: p.kg, state: "still" }); kg -= p.kg }
  return out
}

const CSS = `
@keyframes rk-slide{0%{transform:translateX(84px);opacity:0}18%{opacity:1}72%{transform:translateX(-2px)}100%{transform:none}}
@keyframes rk-off{to{transform:translateX(70px);opacity:0}}
@keyframes rk-dip-a{0%,45%{transform:none}70%{transform:rotate(1.5deg)}88%{transform:rotate(-.3deg)}100%{transform:none}}
@keyframes rk-dip-b{0%,45%{transform:none}70%{transform:rotate(1.5deg)}88%{transform:rotate(-.3deg)}100%{transform:none}}
@keyframes rk-lift{0%{transform:none}38%{transform:translateY(-17px) rotate(-1deg)}52%{transform:translateY(-17px) rotate(-.6deg)}76%{transform:translateY(2px)}100%{transform:none}}
@keyframes rk-rattle{0%,74%{transform:none}82%{transform:translateX(3px)}90%{transform:translateX(-1px)}100%{transform:none}}
@keyframes rk-full{0%,100%{transform:none}30%{transform:translateX(3px)}60%{transform:translateX(-2px)}}
@keyframes rk-swing{0%{transform:none}40%{transform:translateY(-14px) rotate(-9deg)}78%{transform:translateY(2px)}100%{transform:none}}
[data-slot=bar-loader] .rk-bar{transform-origin:0 50%}
[data-slot=bar-loader] .rk-bar[data-dip=a]{animation:rk-dip-a var(--ll-dur-toss) var(--ll-ease-out)}
[data-slot=bar-loader] .rk-bar[data-dip=b]{animation:rk-dip-b var(--ll-dur-toss) var(--ll-ease-out)}
[data-slot=bar-loader] .rk-bar[data-dip=full]{animation:rk-full var(--ll-dur-pop) var(--ll-ease-out)}
[data-slot=bar-loader][data-going] .rk-bar{animation:rk-lift calc(var(--ll-dur-draw)*1.1) var(--ll-ease-out) both}
[data-slot=bar-loader][data-going] .rk-plate{animation:rk-rattle calc(var(--ll-dur-draw)*1.1) linear both}
[data-slot=bar-loader][data-going] .rk-bell{animation:rk-swing calc(var(--ll-dur-draw)*1.1) var(--ll-ease-out) both}
[data-slot=bar-loader] .rk-plate[data-state=in]{animation:rk-slide var(--ll-dur-drop) var(--ll-ease-settle) both}
[data-slot=bar-loader] .rk-plate[data-state=out]{animation:rk-off var(--ll-dur-fade) ease-in both}
@media (forced-colors:active){[data-slot=bar-loader] :is(.rk-plate,.rk-disc){border:1px solid}}`

function Plate({ kg, state, onEnd }: { kg: number; state: OnBar["state"]; onEnd: () => void }) {
  const p = of(kg)
  const { hostRef, hostProps, node } = useInk({ recipe: plateRecipe, params: { tone: p.tone }, kind: "card", size: [p.w, p.h], still: true })
  return (
    <span ref={hostRef} {...hostProps} aria-hidden data-state={state} onAnimationEnd={onEnd} style={{ width: p.w, height: p.h }} className="rk-plate relative isolate grid shrink-0 place-items-center font-hand text-sm font-bold text-ink">
      {node}{p.w > 20 ? kg : null}
    </span>
  )
}

function Disc({ kg, both, onClick }: { kg: number; both: boolean; onClick: () => void }) {
  const p = of(kg)
  const { hostRef, hostProps, node } = useInk({ recipe: discRecipe, params: { tone: p.tone, r: p.r }, kind: "button", seed: `disc-${kg}` })
  return (
    <button ref={hostRef as React.Ref<HTMLButtonElement>} {...hostProps} type="button" onClick={onClick} aria-label={both ? `Put ${kg} kilos on each side` : `Hang ${kg} kilos on the belt`}
      className={cn("rk-disc ll-num relative isolate grid h-12 min-w-0 flex-1 cursor-pointer place-items-center font-hand font-bold text-ink outline-none active:translate-y-px", kg === 1.25 ? "text-sm" : "text-base")}>
      {node}{kg}
    </button>
  )
}

function Stroke({ i, on, asked, live, delay }: { i: number; on: boolean; asked: boolean; live: boolean; delay: number }) {
  const uid = React.useId(), across = i % 5 === 4
  const { hostRef, hostProps, node } = useInk({ recipe: repRecipe, params: { on, asked, across }, kind: "mark", seed: `rep-${uid}`, still: true })
  return (
    <span ref={hostRef} {...hostProps} aria-hidden style={{ "--wait": `calc(var(--ll-motion, 1) * ${delay}ms)` } as React.CSSProperties}
      className={cn("pointer-events-none relative isolate h-11", across ? "absolute inset-y-0 start-0 w-[88%]" : "w-1/5", REVEAL_DASH, on && live && "[&>svg_[data-part=reveal]]:animate-[ll-draw_var(--ll-dur-pop)_var(--ll-ease-out)_var(--wait)_both]")}>
      {node}
    </span>
  )
}

function RepStrokes({ value, asked, onChange }: { value: number; asked: number; onChange: (n: number) => void }) {
  const max = Math.max(10, Math.ceil((asked + 3) / 5) * 5)
  const { hostRef, hostProps, node } = useInk({ recipe: repRowRecipe, params: {}, kind: "slider" })
  const el = React.useRef<HTMLDivElement | null>(null)
  const [was, setWas] = React.useState({ from: value, to: value })
  if (was.to !== value) setWas({ from: was.to, to: value })
  const [live, setLive] = React.useState(false)
  const set = (n: number) => { const v = Math.min(max, Math.max(0, n)); if (v !== value) { setLive(true); onChange(v) } }
  const at = (x: number) => { const b = el.current!.getBoundingClientRect(); set(Math.ceil(((x - b.left) / b.width) * max)) }
  const key = (e: React.KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key]
    if (d) { e.preventDefault(); set(value + d) } else if (e.key === "Home" || e.key === "End") { e.preventDefault(); set(e.key === "Home" ? 0 : max) }
  }
  return (
    <div
      ref={(n) => { el.current = n; hostRef(n) }} {...hostProps} role="slider" tabIndex={0} aria-label="Repetitions" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={`${value} of ${asked} asked`}
      onKeyDown={key} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); at(e.clientX) }} onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) at(e.clientX) }}
      className="relative isolate flex h-12 w-full cursor-pointer touch-pan-y items-start outline-none select-none"
    >
      {node}
      {Array.from({ length: max / 5 }, (_, g) => (
        <span key={g} className="relative flex h-11 flex-1">
          {Array.from({ length: 5 }, (_, k) => { const i = g * 5 + k; return <Stroke key={i} i={i} on={i < value} asked={i < asked} live={live} delay={Math.max(0, i - was.from) * 55} /> })}
        </span>
      ))}
    </div>
  )
}

export function BarLoader({ kit, start, asked, set, onLog }: { kit: Kit; start: SetDone; asked: number; set: number; onLog: (s: SetDone) => void }) {
  const [on, setOn] = React.useState<OnBar[]>(() => (kit === "bell" ? [] : load(kit === "bar" ? (start.kg - BAR) / 2 : start.kg)))
  const [bell, setBell] = React.useState(start.kg)
  const [reps, setReps] = React.useState(start.reps)
  const [dip, setDip] = React.useState<"a" | "b" | "full">()
  const [going, setGoing] = React.useState(false)
  const sent = React.useRef(false)
  const here = on.filter((p) => p.state !== "out")
  const side = here.reduce((n, p) => n + p.kg, 0)
  const kg = kit === "bell" ? bell : kit === "bar" ? BAR + side * 2 : side
  const collar = kit === "belt" ? 50 : 62
  const { hostRef, hostProps, node } = useInk({ recipe: shaftRecipe, params: { belt: kit === "belt", collar }, kind: "button", seed: "shaft" })

  function add(k: number) {
    if (here.reduce((n, p) => n + of(p.kg).w + 1, 0) + of(k).w > SLEEVE) { setDip(undefined); requestAnimationFrame(() => setDip("full")); return }
    setOn((all) => { const at = all.findIndex((p) => p.kg < k); const one: OnBar = { id: next++, kg: k, state: "in" }; return at < 0 ? [...all, one] : [...all.slice(0, at), one, ...all.slice(at)] })
    setDip((d) => (d === "a" ? "b" : "a"))
  }
  function takeOff() {
    const last = here.at(-1)
    if (last) setOn((all) => all.map((p) => (p.id === last.id ? { ...p, state: "out" } : p)))
  }
  function done() { if (going && !sent.current) { sent.current = true; onLog({ kg, reps }) } }

  return (
    <div data-slot="bar-loader" data-going={going || undefined} inert={going} role="group" aria-label={`Set ${set}`} className="grid grid-cols-1 gap-2 font-hand">
      <style href="rk-loader" precedence="low">{CSS}</style>
      <p className="flex items-baseline justify-between gap-3 text-ink-you" aria-live="polite">
        <span className="font-script text-4xl leading-none font-bold">{kit === "belt" && !kg ? <span className="text-2xl">Body only</span> : <><FreshNumber value={`${kit === "belt" ? "+" : ""}${kg}`} /> <span className="text-xl">kg</span></>}</span>
        <span className="font-script text-4xl leading-none font-bold"><FreshNumber value={reps} /> <span className="text-xl">{reps === 1 ? "rep" : "reps"}</span></span>
      </p>

      {kit === "bell" ? (
        <div className="flex items-center justify-between gap-4 px-1 py-1">
          <div className="grid h-28 w-32 place-items-end justify-center">
            <div className="rk-bell relative" onAnimationEnd={done}>
              <div key={bell} className={cn("relative", bell !== start.kg && "animate-drop")}>
                <Icon name="kettlebell" tone="doodle" accent="grape" size={72 + bell * 1.3} className="block" />
                <span className="ll-num absolute inset-x-0 bottom-[20%] text-center text-xl font-bold text-ink">{bell}</span>
              </div>
            </div>
          </div>
          <Stepper aria-label="Kettlebell, in kilos" value={bell} onValueChange={(v) => v && setBell(v)} min={8} max={32} step={4} className="h-12 w-40 [&_button]:size-12" />
        </div>
      ) : (
        <>
          <button
            ref={hostRef as React.Ref<HTMLButtonElement>} {...hostProps} type="button" onClick={takeOff} data-dip={dip}
            onAnimationEnd={(e) => { if (e.target === e.currentTarget && e.animationName === "rk-lift") done() }}
            aria-label={here.length ? `${here.map((p) => p.kg).join(", ")} ${kit === "bar" ? "on each side" : "on the belt"}. Take the last plate off` : "Nothing loaded"}
            className="rk-bar relative isolate block h-26 w-full cursor-pointer outline-none"
          >
            {node}
            <span className="absolute inset-y-0 flex items-center gap-px" style={{ left: collar + 1 }}>
              {on.map((p) => <Plate key={p.id} kg={p.kg} state={p.state} onEnd={() => { if (p.state === "out") setOn((all) => all.filter((x) => x.id !== p.id)); else if (p.state === "in") setOn((all) => all.map((x) => (x.id === p.id ? { ...x, state: "still" } : x))) }} />)}
            </span>
          </button>
          <p className="text-sm text-muted-foreground">{here.length ? <>{kit === "bar" ? "Each side" : "On the belt"}: {here.map((p) => p.kg).join(" + ")}. Tap the bar to take one off.</> : kit === "bar" ? "The empty bar: 20 kg. Tap a plate to load it." : "No belt. Tap a plate to hang it on."}</p>
          <div role="group" aria-label="Plates" className="flex">{PLATES.map((p) => <Disc key={p.kg} kg={p.kg} both={kit === "bar"} onClick={() => add(p.kg)} />)}</div>
        </>
      )}

      <RepStrokes value={reps} asked={asked} onChange={setReps} />
      <Button size="lg" className="mt-2 min-h-12 w-full text-lg" onClick={() => { if (reps) setGoing(true) }} disabled={!reps}>{reps ? `Log set ${set}` : "Slide over the strokes to count"}</Button>
    </div>
  )
}
