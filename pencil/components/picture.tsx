"use client"

import * as React from "react"
import { Icon } from "@/components/ui/icon"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { icons, resolveIconName } from "@/lib/ink/art/icons"
import "@/components/extras/art/register"
import { cn } from "@/lib/utils"
import { drawn } from "./drawn"
import "./pencil.css"

export type PictureStyleName = "felt" | "blend" | "pencil"
const STYLES: PictureStyleName[] = ["blend", "felt", "pencil"]
type Base = string | ((file: string) => string)
const drawings: Record<string, { m?: 1; t?: string }> = { ...drawn }

/** Other names for the same drawing, so lucide names keep working. */
const SAME: Record<string, string> = { house: "home", "message-circle": "message", "message-square": "message", "book-open": "book", "chart-column": "chart", "circle-help": "help", "circle-question-mark": "help", gear: "settings", edit: "pencil", "clipboard-list": "list-todo", "file-text": "file", "circle-user": "user", close: "x", envelope: "mail", filter: "funnel", sliders: "sliders-horizontal", microphone: "mic", box: "package", "shopping-bag": "grocery-list", books: "library", "map-pinned": "map", "calendar-days": "calendar", "credit-card-2": "credit-card", quote: "citation", "pull-up-bar": "pull-up", kettlebell: "kettlebell-swing" }
/** The felt icon to go back to when its name differs. */
const FELT: Record<string, string> = { message: "message-circle", chart: "chart-column", help: "circle-help", book: "book-open", "list-todo": "clipboard", key: "key-round", shield: "shield-check", library: "book-open", notebook: "book-open", activity: "audio-waveform" }

const Ctx = React.createContext<{ style: PictureStyleName; setStyle: (s: PictureStyleName) => void; base: Base }>({ style: "blend", setStyle: () => {}, base: "/pencil/" })

/**
 * Put it once around the app. It decides how every `Picture` inside is drawn and remembers the choice.
 * `initial` is the style before anyone has chosen: `blend`, our pen outline over Looseleaf's own colors. Nest a second one with `fixed` to hold one area in one style.
 */
export function PictureStyle({ initial = "blend", fixed, storageKey = "picture-style", base, children }: { initial?: PictureStyleName; fixed?: PictureStyleName; storageKey?: string; base?: Base; children: React.ReactNode }) {
  const outer = React.useContext(Ctx)
  const [chosen, setChosen] = React.useState<PictureStyleName>(initial)
  React.useEffect(() => { try { const s = localStorage.getItem(storageKey); if (STYLES.includes(s as PictureStyleName)) setChosen(s as PictureStyleName) } catch { /* private window */ } }, [storageKey])
  const setStyle = React.useCallback((s: PictureStyleName) => { setChosen(s); try { localStorage.setItem(storageKey, s) } catch { /* private window */ } }, [storageKey])
  const value = React.useMemo(() => ({ style: fixed ?? chosen, setStyle: fixed ? outer.setStyle : setStyle, base: base ?? outer.base }), [fixed, chosen, setStyle, base, outer])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
export const usePictureStyle = () => { const { style, setStyle } = React.useContext(Ctx); return [style, setStyle] as const }

export type PictureProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** One of ours (`home`, `squat`) or one of the 1,000 (`lunch-box`). Search: `node tools/names.mjs <word>`. */
  name: string
  size?: number
  /** Leave it out for a plain picture. `false` shows the line drawing, `true` colours it in: for tabs, steps, collections. */
  coloured?: boolean
  /** Shows the movement, for exercises. `beat` is the seconds for there and back. */
  play?: boolean
  beat?: number
  /** Falls onto the sheet when it appears. `delay` in ms. */
  drop?: boolean
  delay?: number
  /** Words for a screen reader. Leave it out when the text beside it says the same. */
  label?: string
  /** The detailed picture from the 1,000, when one of ours has the same name (bell, dumbbell, pencil, sun). */
  detailed?: boolean
  /** One of the 1,000 stays a picture in the felt style, in flat Looseleaf colors. Name a Looseleaf icon here to show that instead. */
  felt?: string
}

export function Picture({ name, size = 32, coloured, play, beat, drop, delay, label, detailed, felt, className, style: css, ...props }: PictureProps) {
  const { style, base } = React.useContext(Ctx)
  const id = detailed ? name : drawings[name] ? name : (SAME[name] ?? name)
  const def = detailed ? undefined : drawings[id]
  const url = (f: string) => { const file = `${def ? "drawn" : "pictures"}/${f}.webp`; return typeof base === "function" ? base(file) : base.replace(/\/?$/, "/") + file }
  const shared = { role: label ? "img" : undefined, "aria-label": label, "aria-hidden": label ? undefined : true, "data-slot": "picture", "data-play": play && def?.m ? "" : undefined, "data-drop": drop ? "" : undefined, ...props }
  const vars = { width: size, height: size, ...(beat ? { "--pp-beat": `${beat}s` } : {}), ...(delay ? { "--pp-delay": `${delay}ms` } : {}), ...css } as React.CSSProperties

  // felt: Looseleaf's own icon for an app icon (or for the `felt` name), everything else in flat felt colors. blend: everything in flat felt colors.
  const feltName = resolveIconName(felt ?? FELT[name] ?? FELT[id] ?? id), flat = style !== "pencil"
  const small = style === "felt" && !!def && size < 56 && !/\b(exercise|topic)\b/.test(def.t ?? ""), own = style === "felt" && feltName in icons && (felt !== undefined || small)
  if (own) return (
    <span {...shared} className={cn("pp place-items-center", className)} style={vars}>
      <Icon name={feltName} size={Math.round(size * 0.8)} tone={coloured === false || size < 28 ? "ui" : "doodle"} />
    </span>
  )
  if (small) return <span {...shared} className={cn("pp", className)} style={vars}><img src={url(`${id}.${coloured ? "felt" : "line"}`)} alt="" draggable={false} style={{ scale: 0.84 }} /></span> // no such icon in Looseleaf: our line drawing, colored where you are, at the size of its neighbors
  const img = (f: string, c?: string) => <img src={url(f)} alt="" draggable={false} decoding="async" className={c} />
  const k = flat ? ".felt" : ""
  return (
    <span {...shared} data-coloured={coloured} className={cn("pp", className)} style={vars}>
      {coloured !== undefined ? img(`${id}.line`) : null}
      {img(id + k, coloured !== undefined ? "pp-colour" : undefined)}
      {play && def?.m ? img(`${id}${k || "."}${k ? "-move" : "move"}`, "pp-move") : null}
    </span>
  )
}

/** The switch for a settings page: the same thing in each hand. `styles` leaves one out. */
export function PictureStyleSwitch({ sample = "home", styles = STYLES, className }: { sample?: string; styles?: PictureStyleName[]; className?: string }) {
  const [style, setStyle] = usePictureStyle()
  return (
    <ToggleGroup type="single" variant="outline" size="lg" value={style} onValueChange={(v) => v && setStyle(v as PictureStyleName)} aria-label="Picture style" className={className}>
      {styles.map((v) => (
        <ToggleGroupItem key={v} value={v} className="h-12 gap-1.5 px-2.5"><PictureStyle fixed={v}><Picture name={sample} size={28} /></PictureStyle>{{ felt: "Felt", blend: "Blend", pencil: "Pencil" }[v]}</ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

/** Adds an app's own drawings (the list `render.mjs --names` writes). Call it once, before the first render; their files go in `<base>/drawn/`. */
export function addDrawings(map: Record<string, { m?: 1; t?: string }>) { Object.assign(drawings, map) }
