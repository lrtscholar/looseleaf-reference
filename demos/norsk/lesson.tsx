import { Dialog as Screen } from "radix-ui"
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Circled } from "@/components/ui/circled"
import { Icon } from "@/components/ui/icon"
import { Paper } from "@/components/ui/paper"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { Picture } from "@/components/pencil/picture"
import type { Screens } from "@/components/extras/screen-stack"
import { tasks, type Lesson, type Task, type Word } from "./data"

type Verdict = "right" | "wrong" | null
/**
 * A lesson takes the whole screen and hides every other way out, so that nothing else can be pressed by mistake. The cross and the phone's own Back ask before they throw
 * work away, but only once there is some. The button at the bottom never moves: Check, then Next. A question answered wrongly comes back at the end.
 */
export function LessonScreen({ lesson, nav, onDone }: { lesson: Lesson; nav: Screens; onDone: () => void }) {
  const [queue, setQueue] = useState<Task[]>(() => tasks(lesson))
  const [at, setAt] = useState(0),
    [verdict, setVerdict] = useState<Verdict>(null),
    [ask, setAsk] = useState(false),
    [again, setAgain] = useState(0)
  const [pick, setPick] = useState<string | null>(null),
    [laid, setLaid] = useState<number[]>([]),
    [matched, setMatched] = useState(0)
  const task = queue[at],
    over = at >= queue.length,
    solved = queue.length - again
  const ready = task && (task.kind === "pick" ? !!pick : task.kind === "lay" ? laid.length > 0 : matched === task.pairs.length)
  const check = () => {
    if (!task) return
    const good =
      task.kind === "pick" ? pick === task.word.no : task.kind === "lay" ? laid.map((i) => task.slips[i]).join(" ") === task.say.join(" ") : true
    setVerdict(good ? "right" : "wrong")
    if (!good) {
      setQueue((q) => [...q, task])
      setAgain((n) => n + 1)
    }
  }
  const next = () => {
    setAt(at + 1)
    setVerdict(null)
    setPick(null)
    setLaid([])
    setMatched(0)
  }
  const leave = () => (at && !over ? setAsk(true) : over ? onDone() : nav.leave())
  useEffect(() => {
    nav.hold.current = at && !over ? () => setAsk(true) : null
    return () => {
      nav.hold.current = null
    }
  })
  return (
    <Screen.Root open onOpenChange={(o) => !o && leave()}>
      <Screen.Portal>
        <Screen.Content
          aria-describedby={undefined}
          onInteractOutside={(e) => e.preventDefault()}
          className="fixed inset-0 z-(--ll-z-overlay) outline-none animate-in slide-in-from-bottom duration-(--ll-dur-drop)"
        >
          <Paper rules="none" tilt={false} className="flex h-full flex-col font-hand">
            <div className="mx-auto flex w-full max-w-xl items-center gap-4 px-4 pt-4">
              <Button variant="ghost" size="icon-lg" aria-label="Stop this lesson" onClick={leave}>
                <Icon name="x" />
              </Button>
              <Progress
                value={(Math.min(at + (verdict === "right" ? 1 : 0), queue.length) / queue.length) * 100}
                aria-label={`Question ${Math.min(at + 1, queue.length)} of ${queue.length}`}
                className="flex-1"
              />
              <span className="text-end whitespace-nowrap text-ink-soft">
                {Math.min(at + 1, queue.length)} of {queue.length}
              </span>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <div
                key={at}
                className="mx-auto flex min-h-full w-full max-w-xl animate-in flex-col justify-center px-5 py-6 duration-(--ll-dur-sheet) fade-in-0 slide-in-from-right-10"
              >
                {over ? (
                  <div className="grid justify-items-center gap-3 text-center">
                    <Picture name={lesson.picture} detailed size={168} drop />
                    <Screen.Title className="font-script text-4xl font-bold">{lesson.name}, done</Screen.Title>
                    <p>{again ? `${solved} right, ${again} came back and went right too.` : "All right the first time."}</p>
                    <ul className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1">
                      {lesson.words.map((w) => (
                        <li key={w.no}>
                          <strong>{w.no}</strong> {w.en}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : task.kind === "pick" ? (
                  <PickOne task={task} pick={pick} setPick={setPick} verdict={verdict} />
                ) : task.kind === "match" ? (
                  <Match task={task} onAll={setMatched} />
                ) : (
                  <Lay task={task} laid={laid} setLaid={setLaid} verdict={verdict} />
                )}
              </div>
            </div>
            <div
              className={cn(
                "transition-colors duration-(--ll-dur-sheet)",
                verdict === "right" && "bg-grass/25",
                verdict === "wrong" && "bg-tomato/15",
              )}
            >
              <div className="mx-auto w-full max-w-xl px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <p role="status" className={cn("min-h-7 pb-2 text-[17px]", verdict && "animate-in slide-in-from-bottom-3 fade-in-0")}>
                  {verdict === "right" ? (
                    <strong>Riktig!</strong>
                  ) : verdict === "wrong" ? (
                    <>
                      <strong>Not yet.</strong> It is “{task.kind === "pick" ? task.word.en : task.kind === "lay" ? task.say.join(" ") : ""}”. It
                      comes back at the end.
                    </>
                  ) : null}
                </p>
                <Button size="lg" className="w-full" disabled={!over && !ready} onClick={over ? onDone : verdict ? next : check}>
                  {over ? "Walk on" : verdict ? "Next" : "Check"}
                </Button>
              </div>
            </div>
          </Paper>
          <AlertDialog open={ask} onOpenChange={setAsk}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Stop in the middle?</AlertDialogTitle>
                <AlertDialogDescription>
                  You have done {at} of {queue.length}. The lesson starts from the beginning next time.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep going</AlertDialogCancel>
                <AlertDialogAction onClick={nav.leave}>Stop</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Screen.Content>
      </Screen.Portal>
    </Screen.Root>
  )
}
const Title = ({ children }: { children: ReactNode }) => (
  <Screen.Title className="mb-5 font-script text-3xl leading-tight font-bold">{children}</Screen.Title>
)

/** Four pictures, one word. The chosen one turns yellow; Check draws a green ring around the right one and a red one around a wrong one. */
function PickOne({
  task,
  pick,
  setPick,
  verdict,
}: {
  task: Extract<Task, { kind: "pick" }>
  pick: string | null
  setPick: (w: string) => void
  verdict: Verdict
}) {
  return (
    <>
      <Title>Which one is “{task.word.no}”?</Title>
      <div
        role="radiogroup"
        aria-label={task.word.no}
        className="grid grid-cols-2 gap-4"
        onKeyDown={(e) => {
          const d = { ArrowRight: 1, ArrowDown: 2, ArrowLeft: -1, ArrowUp: -2 }[e.key]
          if (!d || verdict) return
          e.preventDefault()
          const i = (task.from.findIndex((w) => w.no === pick) + d + 4) % 4
          setPick(task.from[i].no)
          e.currentTarget.children[i].querySelector("button")?.focus()
        }}
      >
        {task.from.map((w, i) => {
          const on = pick === w.no,
            ring = verdict && (w === task.word ? "green" : on ? "red" : null)
          return (
            <Paper
              key={w.no}
              stock="card"
              tilt={[-0.5, 0.4, 0.3, -0.4][i]}
              className={cn("transition-[translate] duration-(--ll-dur-hover) hover:-translate-y-0.5", on && "bg-hi/45")}
            >
              <button
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={w.en}
                tabIndex={on || (!pick && !i) ? 0 : -1}
                disabled={!!verdict}
                onClick={() => setPick(w.no)}
                className="grid w-full cursor-pointer place-items-center py-5 outline-offset-2 active:translate-y-px focus-visible:outline-2 focus-visible:outline-(--ll-ink-you) disabled:cursor-default"
              >
                <Circled key={ring ?? "no"} tone={(ring ?? "ink") as "ink"} show={!!ring} animate>
                  <Picture name={w.picture} detailed size={104} />
                </Circled>
              </button>
            </Paper>
          )
        })}
      </div>
    </>
  )
}

/** Pictures on the left, words on the right. Press one and the other, or draw the line yourself. A wrong line is taken back. */
function Match({ task, onAll }: { task: Extract<Task, { kind: "match" }>; onAll: (n: number) => void }) {
  const box = useRef<HTMLDivElement>(null)
  const [held, setHeld] = useState<{ side: "l" | "r"; no: string } | null>(null),
    [lines, setLines] = useState<string[]>([]),
    [bad, setBad] = useState<[string, string] | null>(null),
    [pen, setPen] = useState<[number, number] | null>(null)
  const end = (side: "l" | "r", no: string): [number, number] => {
    const b = box.current?.getBoundingClientRect(),
      r = box.current?.querySelector(`[data-${side}="${no}"]`)?.getBoundingClientRect()
    return b && r ? [(side === "l" ? r.right + 4 : r.left - 4) - b.left, r.top + r.height / 2 - b.top] : [0, 0]
  }
  const join = (l: string, r: string) => {
    if (l === r) {
      const n = [...lines, l]
      setLines(n)
      onAll(n.length)
    } else {
      setBad([l, r])
      setTimeout(() => setBad(null), 700)
    }
    setHeld(null)
  }
  const press = (side: "l" | "r", no: string) => {
    if (lines.includes(no)) return
    if (held && held.side !== side) return side === "l" ? join(no, held.no) : join(held.no, no)
    setHeld(held?.no === no && held.side === side ? null : { side, no })
  }
  const wave = ([a, b]: number[], [c, d]: number[]) => `M${a} ${b} C${a + (c - a) * 0.4} ${b + 7} ${a + (c - a) * 0.6} ${d - 8} ${c} ${d}`
  const item = (side: "l" | "r", w: Word, inner: ReactNode) => {
    const ok = lines.includes(w.no),
      on = held?.side === side && held.no === w.no
    return (
      <button
        key={w.no}
        type="button"
        {...{ [`data-${side}`]: w.no }}
        aria-pressed={on}
        aria-disabled={ok}
        aria-label={`${side === "l" ? w.en : w.no}${ok ? ", joined" : ""}`}
        onPointerDown={(e) => {
          if (ok || side === "r") return
          const s = e.currentTarget,
            x = e.clientX,
            y = e.clientY
          const b = box.current!.getBoundingClientRect()
          s.releasePointerCapture?.(e.pointerId)
          const move = (m: PointerEvent) => {
            if (Math.hypot(m.clientX - x, m.clientY - y) > 8) {
              setHeld({ side: "l", no: w.no })
              setPen([m.clientX - b.left, m.clientY - b.top])
            }
          }
          const up = (m: PointerEvent) => {
            window.removeEventListener("pointermove", move)
            window.removeEventListener("pointerup", up)
            window.removeEventListener("pointercancel", up)
            setPen(null)
            const to = document.elementFromPoint(m.clientX, m.clientY)?.closest<HTMLElement>("[data-r]")?.dataset.r
            if (to && Math.hypot(m.clientX - x, m.clientY - y) > 8 && !lines.includes(to)) join(w.no, to)
          }
          window.addEventListener("pointermove", move)
          window.addEventListener("pointerup", up)
          window.addEventListener("pointercancel", up)
        }}
        onClick={() => press(side, w.no)}
        className={cn(
          "relative z-[1] cursor-pointer touch-none outline-offset-2 transition-colors select-none focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)",
          on ? "bg-hi/60" : !ok && "hover:bg-hi/25",
          ok && "cursor-default",
          side === "l" ? "p-1.5" : "min-h-12 px-3 text-start text-xl font-bold",
        )}
      >
        {inner}
      </button>
    )
  }
  return (
    <>
      <Title>Draw a line from each picture to its word</Title>
      <div ref={box} className="relative flex justify-between">
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
          fill="none"
          strokeWidth={3.2}
          strokeLinecap="round"
        >
          {lines.map((no) => (
            <path
              key={no}
              d={wave(end("l", no), end("r", no))}
              pathLength={1}
              stroke="var(--ll-grass)"
              className={cn("[stroke-dasharray:1]", "animate-[ll-draw_var(--ll-dur-draw)_var(--ll-ease-out)_both]")}
            />
          ))}
          {bad ? (
            <path
              d={wave(end("l", bad[0]), end("r", bad[1]))}
              pathLength={1}
              stroke="var(--ll-tomato)"
              className="[stroke-dasharray:1] animate-[ll-draw_var(--ll-dur-sheet)_var(--ll-ease-out)_both]"
            />
          ) : null}
          {pen && held ? <path d={wave(end("l", held.no), pen)} stroke="var(--ll-ink-you)" /> : null}
        </svg>
        <div className="grid gap-4">{task.pairs.map((w) => item("l", w, <Picture name={w.picture} detailed size={88} />))}</div>
        <div className="grid content-around gap-4">{task.right.map((w) => item("r", w, w.no))}</div>
      </div>
      <p role="status" className="sr-only">
        {bad ? "These two do not belong together" : `${lines.length} of ${task.pairs.length} joined`}
      </p>
    </>
  )
}

/** Paper slips, laid on a ruled line in the right order. A slip slides to its place; press it there and it goes back where it came from. */
function Lay({
  task,
  laid,
  setLaid,
  verdict,
}: {
  task: Extract<Task, { kind: "lay" }>
  laid: number[]
  setLaid: (l: number[]) => void
  verdict: Verdict
}) {
  const box = useRef<HTMLDivElement>(null),
    was = useRef(new Map<string, DOMRect>())
  useLayoutEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    box.current!.querySelectorAll<HTMLElement>("[data-slip]").forEach((el) => {
      const id = el.dataset.slip!,
        now = el.getBoundingClientRect(),
        old = was.current.get(id)
      was.current.set(id, now)
      if (old && !calm && Math.hypot(old.left - now.left, old.top - now.top) > 2)
        el.animate([{ transform: `translate(${old.left - now.left}px,${old.top - now.top}px) rotate(-3deg)` }, { transform: "none" }], {
          duration: 300,
          easing: "cubic-bezier(.3,1.3,.5,1)",
        })
    })
  }, [laid])
  const slip = (i: number, down: boolean) => (
    <Paper
      key={i}
      data-slip={i}
      stock="slip"
      shadow="slip"
      tilt={down ? false : [-1, 0.8, -0.5, 1.1][i % 4]}
      seed={`slip-${i}`}
      className={cn(down && verdict === "right" && "bg-grass/30", down && verdict === "wrong" && "bg-tomato/15")}
    >
      <button
        type="button"
        disabled={!!verdict}
        onClick={() => setLaid(down ? laid.filter((x) => x !== i) : [...laid, i])}
        className="min-h-11 cursor-pointer px-3 text-lg font-bold outline-offset-2 active:translate-y-px focus-visible:outline-2 focus-visible:outline-(--ll-ink-you) disabled:cursor-default"
      >
        {task.slips[i]}
      </button>
    </Paper>
  )
  return (
    <>
      <Title>Lay out the sentence</Title>
      <div ref={box}>
        <div className="mb-5 flex items-center gap-4">
          <Picture name={task.picture} detailed size={88} />
          <p className="text-xl">{task.means}</p>
        </div>
        <div
          aria-label="Your sentence"
          role="group"
          className="flex min-h-[116px] flex-wrap content-start gap-x-2 [background:repeating-linear-gradient(transparent_0_55px,var(--ll-rule-blue)_55px_56.5px,transparent_56.5px_58px)]"
        >
          {laid.map((i) => (
            <div key={i} className="flex h-[58px] items-end pb-[3px]">
              {slip(i, true)}
            </div>
          ))}
        </div>
        <div aria-label="Words to use" role="group" className="mt-7 flex flex-wrap justify-center gap-3">
          {task.slips.map((t, i) =>
            laid.includes(i) ? (
              <span key={i} aria-hidden className="invisible min-h-11 px-3 text-lg font-bold">
                {t}
              </span>
            ) : (
              slip(i, false)
            ),
          )}
        </div>
      </div>
    </>
  )
}
