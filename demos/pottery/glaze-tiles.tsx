import * as React from "react"
import { RadioGroup } from "radix-ui"

import { hatch, solidFill, wash } from "@/lib/ink/fills"
import { roundRectPoly } from "@/lib/ink/geom"
import { useInk } from "@/lib/ink/react"
import { defineRecipe } from "@/lib/ink/recipes"
import { box, dashedBox, focusRing, line, loop } from "@/lib/ink/shapes"
import type { Accent, Pt } from "@/lib/ink/types"
import { cn } from "@/lib/utils"

/**
 * GlazeTiles: choose a glaze the way a potter does, from fired test tiles hung on a rail.
 * Waiting, a tile shows only a toe of its glaze. Chosen, it is dipped: it sinks, comes up covered, and its name is
 * underlined in blue. Out of stock, it is a dashed outline with pencil hatching and says why.
 */
type Tone = Accent | "photo"

/** The wet edge: a level line that sags where the glaze gathered. */
const wave = (w: number, h: number, y: number, k: number): Pt[] => [
  ...Array.from({ length: 13 }, (_, i): Pt => { const t = i / 12; return [2 + t * (w - 4), y + Math.sin(t * 6.1 + k) * 2.6 + Math.sin(t * 11 + k * 2) * 1.1] }),
  [w - 3, h - 3], [3, h - 3],
]

const tileRecipe = defineRecipe<{ tone: Tone; out: boolean; k: number }>({
  id: "pot-glaze-tile", kind: "card",
  layers: ["rest", "hover", "checked", "focus"], lazy: ["focus"], pad: 18,
  draw(ink, { w, h }, { tone, out, k }, ctx) {
    const pen = ctx.calm ? "pencil.fine" : "ink"
    ctx.lazy("focus", (f) => focusRing(f, 0, 0, w, h, { r: 6 }))
    if (ctx.lazyOnly) return
    const body = roundRectPoly(0, 0, w, h, 6)
    // the hole, and the wire hook that goes from it over the rail
    const hole = () => {
      loop(ink, w / 2, 14, 4.4, 4.4, { pen: "ink", clean: true })
      ink.lines([{ pts: [[w / 2 - 0.4, 14], [w / 2 + 0.6, 2], [w / 2, -10], [w / 2 + 3.4, -14.6], [w / 2 + 6.6, -10.4]], o: { start: "pool", end: "flick" } }], "ink")
    }
    const edge = (y: number) => ink.lines([{ pts: wave(w, h, y, k).slice(0, 13), o: { start: "soft", end: "soft" } }], "ink.fine")
    if (out) {
      ink.layer("rest", () => {
        hatch(ink, [5, h * 0.36, w - 10, h * 0.6], { angle: -59, gap: 7, pen: "pencil", alpha: 0.6 })
        dashedBox(ink, 0, 0, w, h, { r: 6, pen: "pencil" })
        loop(ink, w / 2, 14, 4.4, 4.4, { pen: "pencil", clean: true })
      })
      return
    }
    ink.layer("rest", () => {
      solidFill(ink, body, "kraft")
      solidFill(ink, wave(w, h, h * 0.76, k), tone)
      edge(h * 0.76)
      box(ink, 0, 0, w, h, { pen, corner: 6 })
      hole()
    })
    ink.layer("hover", () => {
      wash(ink, body, "hi", { alpha: 0.25 })
      line(ink, 5, h + 3, w + 2, h + 2.4, { pen })
      line(ink, w + 3, 6, w + 2.6, h, { pen })
    })
    ink.layer("checked", () => {
      ink.part("glaze", () => {
        solidFill(ink, wave(w, h, h * 0.31, k), tone)
        edge(h * 0.31)
      })
      box(ink, 0, 0, w, h, { pen, corner: 6, opts: { width: 1.25 } })
      hole()
    })
  },
})

const CSS = `
@keyframes pot-dip{0%{transform:none}45%{transform:translateY(12px) rotate(-1.4deg)}80%{transform:translateY(-1.5px)}100%{transform:none}}
@keyframes pot-coat{0%,35%{clip-path:inset(76% -20% -20% -20%)}100%{clip-path:inset(-20%)}}
[data-slot=glaze-tile][data-touched][data-state=checked]{animation:pot-dip calc(var(--ll-dur-draw)*1) var(--ll-ease-settle) both}
[data-slot=glaze-tile][data-touched][data-state=checked]>svg [data-part=glaze]{animation:pot-coat calc(var(--ll-dur-draw)*1) var(--ll-ease-out) both}
@media (forced-colors:active){[data-slot=glaze-tile]{border:1px solid}[data-slot=glaze-tile][data-state=checked]{border-width:4px}}`

function GlazeTile({ value, tone, name, out, index }: { value: string; tone: Tone; name: string; out?: string; index: number }) {
  const { hostRef, hostProps, node } = useInk({ recipe: tileRecipe, params: { tone, out: !!out, k: index * 1.7 }, kind: "card", seed: `glaze-${value}` })
  const id = React.useId()
  // the button itself is the ink host: the engine switches layers only on the svg's own parent
  return (
    <div className="group/tile w-13 sm:w-17 pt-5 text-center font-hand">
      <RadioGroup.Item
        ref={hostRef as React.Ref<HTMLButtonElement>} {...hostProps} id={id} value={value} disabled={!!out} data-slot="glaze-tile" aria-describedby={out ? `${id}-why` : undefined}
        onClick={(e) => e.currentTarget.setAttribute("data-touched", "")}
        onFocus={(e) => e.currentTarget.setAttribute("data-touched", "")}
        className={cn("relative isolate block h-22 w-full outline-none", !out && "cursor-pointer")}
      >
        {node}
      </RadioGroup.Item>
      <label htmlFor={id} className={cn("relative mt-1.5 block text-base leading-6 decoration-2 underline-offset-4 group-has-data-[state=checked]/tile:font-bold group-has-data-[state=checked]/tile:text-ink-you group-has-data-[state=checked]/tile:underline", !out && "cursor-pointer")}>{name}</label>
      {out ? <span id={`${id}-why`} className="block text-sm leading-4 text-muted-foreground">{out}</span> : null}
    </div>
  )
}

const railRecipe = defineRecipe<Record<string, never>>({
  id: "pot-rail", kind: "rule", layers: ["rest"], pad: 6,
  draw(ink, { w }) { ink.layer("rest", () => { line(ink, 0, 3, w, 2.4, { pen: "ink" }); line(ink, 2, 7, w - 3, 6.6, { pen: "pencil" }) }) },
})
function Rail() {
  const { hostRef, hostProps, node } = useInk({ recipe: railRecipe, params: {}, kind: "rule" })
  return <span aria-hidden ref={hostRef} {...hostProps} className="absolute inset-x-0 top-1 isolate h-2">{node}</span>
}

function GlazeTiles({ glazes, className, ...props }: React.ComponentProps<typeof RadioGroup.Root> & { glazes: readonly { id: string; name: string; tone: Tone; out?: string }[] }) {
  return (
    <RadioGroup.Root data-slot="glaze-tiles" orientation="horizontal" className={cn("relative flex flex-wrap items-start gap-x-2.5 gap-y-4 sm:gap-x-5", className)} {...props}>
      <style href="pot-glaze" precedence="low">{CSS}</style>
      <Rail />
      {glazes.map((g, i) => <GlazeTile key={g.id} index={i} value={g.id} tone={g.tone} name={g.name} out={g.out} />)}
    </RadioGroup.Root>
  )
}

export { GlazeTiles }
