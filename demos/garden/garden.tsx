import { useRef, type ReactNode } from "react"
import { Icon } from "@/components/ui/icon"
import { Paper } from "@/components/ui/paper"
import { Hotspot } from "@/components/extras/hotspot"
import { WalkIn } from "@/components/extras/walk-in"
import { Picture } from "@/components/pencil/picture"
import { cn } from "@/lib/utils"
import { PLACES, type Place, type Saved } from "./data"
import { statusOf } from "./store"

const U = 100 / 64
const FULL = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const
const pct = ([x, y, w, h]: readonly number[]) => [x * U, y * U, w * U, h * U] as [number, number, number, number]
/** The frame of a bed, without the grass round it. */
const frame = (p: Place) => {
  const [x, y, w] = p.box,
    r = x + w,
    t = y + 2.8
  return [
    [x + 1.5, t],
    [r - 1.3, t],
    [r - 0.6, y + 8.7],
    [r, y + 8.7],
    [r, y + 14.4],
    [x - 0.1, y + 14.4],
    [x - 0.1, y + 8.9],
    [x + 0.8, y + 8.9],
  ].map(([a, b]) => [a * U, b * U])
}
const inside = (p: Place) =>
  `polygon(${frame(p)
    .map(([a, b]) => `${a}% ${b}%`)
    .join(", ")})`
const BEDS = PLACES.filter((p) => p.bed)
/** Everything but the beds: the grass, the path and the fence keep their color. */
const OUTSIDE = `polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${BEDS.map((p) => {
  const q = frame(p)
  return [...q, q[0], [0, 0]].map(([a, b]) => `${a}% ${b}%`).join(", ")
}).join(", ")})`

/**
 * The plot is the menu. What is looked after is colored in, what needs somebody is only lines and carries a yellow note that says what.
 * `here` with `walk` moves the camera to that place (phone); without `walk` the place is ringed and the whole plot stays in sight (wide).
 */
export function Garden({
  s,
  here,
  walk,
  go,
  onSwipe,
}: {
  s: Saved
  here?: Place
  walk: boolean
  go: (id: string) => void
  onSwipe?: (by: 1 | -1) => void
}) {
  const from = useRef<[number, number] | null>(null),
    near = walk ? here : undefined
  return (
    <WalkIn
      to={near && pct(near.box)}
      strip={0.56}
      role="group"
      aria-label="The plot, seen from the gate"
      className={cn(near ? "touch-pan-y" : "overflow-visible")}
      onPointerDown={(e) => {
        from.current = near ? [e.clientX, e.clientY] : null
      }}
      onPointerUp={(e) => {
        const f = from.current
        from.current = null
        if (!f) return
        const dx = e.clientX - f[0]
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - f[1]) * 1.5) onSwipe?.(dx < 0 ? 1 : -1)
      }}
    >
      <Picture name="plot" style={{ ...FULL, clipPath: OUTSIDE }} />
      {PLACES.map((p) => {
        const st = statusOf(p, s),
          on = st.state !== "due"
        return (
          <div key={p.id} className="contents">
            {p.bed ? <Picture name="plot" coloured={on} style={{ ...FULL, clipPath: inside(p) }} /> : null}
            {p.pieces.map((q, i) => {
              const tall = q.w * q.tall,
                foot = p.bed ? p.box[1] + 10.4 : 18.6
              return (
                <div
                  key={i}
                  className="pointer-events-none absolute"
                  style={{ left: `${q.x * U}%`, top: `${(foot - tall) * U}%`, width: `${q.w * U}%`, height: `${tall * U}%` }}
                >
                  <Picture name={q.picture} detailed={p.detailed} coloured={on} style={{ ...FULL, ...(q.flip ? { transform: "scaleX(-1)" } : {}) }} />
                </div>
              )
            })}
          </div>
        )
      })}
      {PLACES.map((p) => {
        const st = statusOf(p, s)
        return (
          <Hotspot
            key={p.id}
            data-door={p.id}
            at={pct(p.box)}
            chosen={here?.id === p.id && !walk}
            tabIndex={near ? -1 : 0}
            aria-hidden={near ? true : undefined}
            disabled={!!near}
            label={`${p.bed ? `Bed ${p.bed}, ` : ""}${p.name}. ${st.state === "due" ? `To do: ${st.say}` : st.say}`}
            onClick={() => go(p.id)}
            className={cn(near && "pointer-events-none")}
          >
            <span className={cn("transition-opacity duration-(--ll-dur-fade)", near && "opacity-0")}>
              <span
                className={cn(
                  "absolute left-1/2 -translate-x-1/2 bg-slip px-1.5 text-sm leading-[1.25] whitespace-nowrap lg:text-base lg:leading-[1.25]",
                  p.bed ? "bottom-[3%]" : "-bottom-[3%]",
                  here?.id === p.id && "bg-hi font-bold",
                )}
              >
                {p.name}
              </span>
              {st.state === "due" ? (
                <Tag key="due" end={p.bed ? p.bed % 2 === 0 : false} bed={!!p.bed}>
                  {st.tag}
                </Tag>
              ) : st.state === "done" ? (
                <Tag key="done" end={p.bed ? p.bed % 2 === 0 : false} bed={!!p.bed} done>
                  <Icon name="check" size={18} />
                </Tag>
              ) : null}
            </span>
          </Hotspot>
        )
      })}
    </WalkIn>
  )
}

/** A note stuck on the place: what it needs, or a green tick once it has had it today. */
function Tag({ children, done, end, bed }: { children: ReactNode; done?: boolean; end: boolean; bed: boolean }) {
  return (
    <span aria-hidden className={cn("absolute z-[1]", bed ? "-top-1" : "top-0", end ? "-end-1" : "-start-1")}>
      <Paper
        stock={done ? "sticky-green" : "sticky-yellow"}
        tilt={end ? 2 : -2}
        shadow="slip"
        className={cn(
          "block text-sm leading-none font-bold whitespace-nowrap lg:text-base lg:leading-none",
          done ? "animate-pop p-1" : "px-1.5 pt-1.5 pb-1",
        )}
      >
        {children}
      </Paper>
    </span>
  )
}
