import type { Accent } from "@/lib/ink/types"

export type Group = "Legs" | "Push" | "Pull" | "Swing"
/** One color for each kind of lift, everywhere: flag, dot, icon. */
export const TONE: Record<Group, Accent> = { Legs: "tomato", Push: "sky", Pull: "grass", Swing: "grape" }

export type Kit = "bar" | "bell" | "belt"
export interface SetDone { kg: number; reps: number }
export interface Session { date: Date; sets: SetDone[]; note?: string }
export interface Lift {
  id: string; name: string; icon: string; group: Group; kit: Kit; no: number
  plan: { sets: number; reps: number; kg: number }; rest: number; cue: string; since: string
  history: Session[]
}
export type Log = Record<string, SetDone[]>

export const TODAY = new Date(2026, 4, 14)
export const back = (days: number) => new Date(2026, 4, 14 - days)
export const daysTo = (d: Date) => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() - TODAY.getTime()) / 864e5)
export const short = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })
export const long = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })

// Eight sessions of each lift, newest first. Weeks run Monday, Thursday.
const run = (first: number, kgs: number[], sets: number, reps: number, notes: Record<number, string> = {}): Session[] =>
  kgs.map((kg, i) => ({ date: back(first + i * 7), note: notes[i], sets: Array.from({ length: sets }, (_, s) => ({ kg, reps: s === sets - 1 && i % 3 === 1 ? reps - 1 : reps })) }))

export const LIFTS: Lift[] = [
  { id: "squat", no: 1, name: "Squat", icon: "squat", group: "Legs", kit: "bar", plan: { sets: 3, reps: 5, kg: 102.5 }, rest: 180, since: "January 2025", cue: "Knees follow the toes. Big breath before you go down.", history: run(3, [100, 100, 97.5, 95, 95, 92.5, 90, 87.5], 3, 5, { 0: "Last set was fast.", 3: "Left knee felt stiff." }) },
  { id: "bench", no: 2, name: "Bench press", icon: "bench-press", group: "Push", kit: "bar", plan: { sets: 3, reps: 5, kg: 75 }, rest: 150, since: "January 2025", cue: "Shoulder blades down and back. Touch low on the chest.", history: run(3, [75, 72.5, 75, 72.5, 70, 70, 67.5, 65], 3, 5, { 0: "Pause on every rep." }) },
  { id: "deadlift", no: 3, name: "Deadlift", icon: "deadlift", group: "Pull", kit: "bar", plan: { sets: 2, reps: 5, kg: 130 }, rest: 210, since: "March 2025", cue: "Bar against the shins. Push the floor away.", history: run(7, [130, 127.5, 125, 125, 120, 117.5, 115, 110], 2, 5, { 1: "Grip went first." }) },
  { id: "swing", no: 4, name: "Kettlebell swing", icon: "kettlebell", group: "Swing", kit: "bell", plan: { sets: 3, reps: 12, kg: 24 }, rest: 75, since: "October 2025", cue: "It is a hinge, not a squat. The hips do the work.", history: run(3, [24, 24, 20, 20, 20, 16, 16, 16], 3, 12) },
  { id: "pullup", no: 5, name: "Pull-up", icon: "pull-up-bar", group: "Pull", kit: "belt", plan: { sets: 3, reps: 6, kg: 5 }, rest: 120, since: "June 2025", cue: "Start from a dead hang. Chin over the bar, no kick.", history: run(7, [5, 5, 2.5, 2.5, 0, 0, 0, 0], 3, 6, { 4: "First full three sets." }) },
]
export const TOTAL = LIFTS.reduce((n, l) => n + l.plan.sets, 0)

export const kgText = (l: Pick<Lift, "kit">, kg: number) => (l.kit === "belt" ? (kg ? `+${kg} kg` : "body only") : `${kg} kg`)
/** Weight moved. A pull-up moves the lifter too: 74 kg, from the profile. */
export const BODY = 74
export const moved = (l: Lift, sets: SetDone[]) => sets.reduce((n, s) => n + s.reps * (s.kg + (l.kit === "belt" ? BODY : 0)), 0)
export const whole = (n: number) => Math.round(n).toLocaleString("en-US")

export function best(l: Lift, today?: SetDone[]): { kg: number; reps: number; date: Date; fresh: boolean } {
  let b = { kg: -1, reps: 0, date: TODAY, fresh: false }
  for (const s of [...l.history].reverse()) for (const x of s.sets) if (x.kg > b.kg || (x.kg === b.kg && x.reps > b.reps)) b = { ...x, date: s.date, fresh: false }
  for (const x of today ?? []) if (x.reps > 0 && (x.kg > b.kg || (x.kg === b.kg && x.reps > b.reps))) b = { ...x, date: TODAY, fresh: true }
  return b
}
const MON = ["squat", "bench", "swing"], THU_OLD = ["deadlift", "pullup"]
export function onDay(day: number): Lift[] {
  if (day === 0) return LIFTS
  const wd = new Date(2026, 4, 14 + day).getDay()
  return LIFTS.filter((l) => (wd === 1 ? MON : wd === 4 ? THU_OLD : []).includes(l.id))
}
export const sessionOn = (l: Lift, day: number) => l.history.find((s) => daysTo(s.date) === day)
/** Weight moved in each of the last eight weeks, oldest first. */
export const WEEKS = Array.from({ length: 8 }, (_, i) => {
  const w = 7 - i
  return { week: short(back(3 + w * 7)), kg: Math.round(LIFTS.reduce((n, l) => n + l.history.filter((s) => { const d = -daysTo(s.date); return d >= 3 + w * 7 && d <= 9 + w * 7 }).reduce((m, s) => m + moved(l, s.sets), 0), 0)) }
})
