export const TODAY = new Date(2026, 4, 7) // a Thursday
const DAY = 86400000
/** Days are whole numbers counted from today: 0 is today, -1 yesterday. */
export const dateOf = (d: number) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + d)
export const dayOf = (d: Date) => Math.round((d.getTime() - TODAY.getTime()) / DAY)
export const long = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
export function near(d: number) {
  if (d === 0) return "today"
  if (d === 1) return "tomorrow"
  if (d === -1) return "yesterday"
  if (d > 1 && d < 7) return dateOf(d).toLocaleDateString("en-US", { weekday: "long" })
  if (dateOf(d).getFullYear() !== TODAY.getFullYear()) return dateOf(d).toLocaleDateString("en-US", { month: "short", year: "numeric" })
  return dateOf(d).toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

export const JOBS = {
  water: { name: "Water", did: "Watered", stamp: "WATERED", icon: "watering-can", tone: "sky" },
  mist: { name: "Mist", did: "Misted", stamp: "MISTED", icon: "mist", tone: "teal" },
  feed: { name: "Feed", did: "Fed", stamp: "FED", icon: "fertilizer", tone: "tangerine" },
  repot: { name: "Repot", did: "Repotted", stamp: "REPOTTED", icon: "repot", tone: "tomato" },
} as const
export type Job = keyof typeof JOBS
export const JOB_LIST = Object.keys(JOBS) as Job[]

export const LOOKS = {
  leafy: { name: "Leafy", art: "potted-plant" },
  cactus: { name: "Cactus", art: "cactus" },
  flower: { name: "Flower", art: "tulip" },
  sprout: { name: "Sprout", art: "sprout" },
} as const
export type Look = keyof typeof LOOKS
export const ROOMS = ["Kitchen", "Living room", "Bedroom", "Bathroom"]

export type Care = { every: number; how: string }
export type Entry = { id: string; day: number; job: Job; note?: string }
export type Plant = { id: string; no: number; name: string; kind: string; look: Look; room: string; since: string; care: Partial<Record<Job, Care>>; log: Entry[] }

type Seed = Omit<Plant, "log"> & { last: Partial<Record<Job, number>>; notes?: Partial<Record<Job, string>> }
const SEEDS: Seed[] = [
  { id: "monty", no: 1, name: "Monty", kind: "Swiss cheese plant", look: "leafy", room: "Living room", since: "March 2023", care: { water: { every: 7, how: "Half a liter" }, mist: { every: 3, how: "Both sides of the leaves" }, feed: { every: 28, how: "Half a cap in the can" }, repot: { every: 730, how: "One size up" } }, last: { water: -7, mist: -3, feed: -20, repot: -400 }, notes: { repot: "Into the green pot" } },
  { id: "spike", no: 2, name: "Spike", kind: "Golden barrel cactus", look: "cactus", room: "Kitchen", since: "June 2021", care: { water: { every: 21, how: "A small glass, no more" }, repot: { every: 1095, how: "Wear the thick gloves" } }, last: { water: -9, repot: -1095 } },
  { id: "fern", no: 3, name: "Fernanda", kind: "Boston fern", look: "sprout", room: "Bathroom", since: "October 2024", care: { water: { every: 4, how: "Until it drips" }, mist: { every: 2, how: "Three good puffs" } }, last: { water: -4, mist: -2 } },
  { id: "lily", no: 4, name: "Lily", kind: "Peace lily", look: "flower", room: "Bedroom", since: "May 2025", care: { water: { every: 5, how: "When the leaves droop" }, feed: { every: 14, how: "A pinch of the blue powder" } }, last: { water: -3, feed: -14 } },
  { id: "basil", no: 5, name: "Basil", kind: "Sweet basil", look: "sprout", room: "Kitchen", since: "April 2026", care: { water: { every: 2, how: "From below, in the saucer" } }, last: { water: -1 } },
]
function past({ last, notes, ...p }: Seed): Plant {
  const log: Entry[] = []
  for (const job of JOB_LIST) {
    const c = p.care[job], l = last[job]
    if (!c || l === undefined) continue
    for (let d = l, i = 0; d > -60 || i === 0; d -= c.every, i++) log.push({ id: `${p.id}-${job}-${d}`, day: d, job, note: i === 0 ? notes?.[job] : undefined })
  }
  return { ...p, log: log.sort((a, b) => b.day - a.day) }
}
export const START = SEEDS.map(past)

export const lastDay = (p: Plant, job: Job, before = Infinity) => p.log.filter((e) => e.job === job && e.day < before).reduce((m, e) => Math.max(m, e.day), -Infinity)
/** The day the job falls due, counted from the last time it was done. A new plant starts today. */
export const dueDay = (p: Plant, job: Job, before?: number) => { const l = lastDay(p, job, before); return l === -Infinity ? 0 : Math.max(0, l + p.care[job]!.every) }

export type Row = { plant: Plant; job: Job; how: string; done: boolean }
/** What a day holds: written history before today, today's list with its ticks, and what is to come. */
export function rowsFor(plants: Plant[], day: number): Row[] {
  return JOB_LIST.flatMap((job) => plants.flatMap((plant): Row[] => {
    const care = plant.care[job]
    const logged = plant.log.some((e) => e.job === job && e.day === day)
    const row = { plant, job, how: care?.how ?? "", done: logged }
    if (day < 0) return logged ? [row] : []
    if (!care) return []
    if (day === 0) return logged || dueDay(plant, job) === 0 ? [row] : []
    const due = dueDay(plant, job) || care.every
    return day >= due && (day - due) % care.every === 0 ? [row] : []
  }))
}
