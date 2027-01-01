import { useCallback, useEffect, useState } from "react"
import { PLACES, START, STEPS, TODAY, type Entry, type Place, type Saved } from "./data"

const KEY = "plot-14"
const read = (): Saved => { try { const s = localStorage.getItem(KEY); if (s) return { ...START, ...JSON.parse(s) } } catch { /* private window */ } return START }

export type Status = { state: "due" | "done" | "fine"; tag?: string; say: string }
export function statusOf(p: Place, s: Saved): Status {
  if (p.id === "shed") return s.job.length < STEPS.length ? { state: "due", tag: `Step ${s.job.length + 1}`, say: `Spring job, step ${s.job.length + 1} of ${STEPS.length}` } : { state: "done", say: "Spring job finished" }
  if (p.task && !s.done[p.task.id]) return { state: "due", tag: p.task.tag, say: p.task.text }
  if ((p.task && s.done[p.task.id]) || s.entries.some((e) => e.place === p.id && e.day === TODAY && e.kind !== "note")) return { state: "done", say: "Done today" }
  return { state: "fine", say: p.later[0] ? `Nothing today. Next: ${p.later[0].text.toLowerCase()}` : "Nothing today" }
}

export function usePlot() {
  const [s, set] = useState<Saved>(read)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* private window */ } }, [s])
  /** Writes an entry. If it is what the place was waiting for, the task is finished with it. Gives back how to undo it. */
  const write = useCallback((e: Omit<Entry, "id" | "who" | "day">) => {
    const id = `n${Date.now()}`, t = PLACES.find((p) => p.id === e.place)?.task
    const task = e.task ?? (t?.by === e.kind ? t.id : undefined)
    set((x) => { const first = task && !x.done[task]; return { ...x, entries: [{ ...e, id, who: "You", day: TODAY, task: first ? task : undefined }, ...x.entries], done: task ? { ...x.done, [task]: true } : x.done } })
    return { id, undo: () => unwrite(id) }
  }, [])
  const unwrite = (id: string) => set((x) => { const e = x.entries.find((y) => y.id === id); const done = { ...x.done }; if (e?.task) delete done[e.task]; return { ...x, done, entries: x.entries.filter((y) => y.id !== id) } })
  const untick = (task: string) => set((x) => { const done = { ...x.done }; delete done[task]; return { ...x, done, entries: x.entries.filter((e) => e.task !== task) } })
  const step = () => set((x) => (x.job.length < STEPS.length ? { ...x, job: [...x.job, { who: "You", day: TODAY }] } : x))
  const unstep = () => set((x) => ({ ...x, job: x.job.slice(0, -1) }))
  return { s, write, untick, step, unstep }
}
export type Plot = ReturnType<typeof usePlot>

export function useWide(min: number) {
  const q = `(min-width: ${min}px)`
  const [on, setOn] = useState(() => matchMedia(q).matches)
  useEffect(() => { const m = matchMedia(q), see = () => setOn(m.matches); see(); m.addEventListener("change", see); return () => m.removeEventListener("change", see) }, [q])
  return on
}
