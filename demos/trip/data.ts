import type { Accent } from "@/lib/ink/types"
import type { IconName } from "@/components/ui/icon"

/** Made-up islands, so nobody books a ferry from a demo. */
export const KINDS = { travel: { tone: "sky", name: "On the way" }, sight: { tone: "tomato", name: "To see" }, food: { tone: "tangerine", name: "To eat" }, sleep: { tone: "grape", name: "To sleep" } } as const satisfies Record<string, { tone: Accent; name: string }>
export type Kind = keyof typeof KINDS
export type Place = { id: string; name: string; kind: Kind; icon: IconName; at: [number, number]; note: string; facts: [string, string][]; ticket?: string; scene?: "hills" | "sea" | "house" | "night" }
export const PLACES: Place[] = [
  { id: "harbour", name: "Strand harbour", kind: "travel", icon: "ferry" as IconName, at: [70, 82], scene: "sea", note: "The boat leaves from the far end of the pier, not from the car park.", facts: [["Crossing", "55 minutes"], ["Be there by", "13:10"]], ticket: "ferry" },
  { id: "inn", name: "The Net Loft", kind: "sleep", icon: "bed" as IconName, at: [60, 67], scene: "house", note: "Key under the third pot. Ask Maren for the room at the back.", facts: [["Nights", "2"], ["Breakfast", "from 7:30"]] },
  { id: "light", name: "Ness light", kind: "sight", icon: "lighthouse" as IconName, at: [26, 17], scene: "sea", note: "141 steps. The keeper opens the door on the hour and not a minute later.", facts: [["Open", "11:00 to 16:00"], ["Walk", "4 km from the road"]], ticket: "light" },
  { id: "bakery", name: "Ebb bakery", kind: "food", icon: "utensils" as IconName, at: [43, 55], scene: "house", note: "The rye goes first. Cash only.", facts: [["Open", "7:00 to 13:00"], ["Order", "cardamom knots"]] },
  { id: "camp", name: "Seal bay", kind: "sleep", icon: "tent" as IconName, at: [77, 34], scene: "night", note: "Pitch behind the wall: the wind turns after midnight.", facts: [["Nights", "1"], ["Water", "tap by the gate"]] },
  { id: "hill", name: "The Saddle", kind: "sight", icon: "flag", at: [47, 33], scene: "hills", note: "Turn back if you cannot see the cairn from the stile.", facts: [["Height", "312 m"], ["Up and down", "3 hours"]] },
]
export const place = (id?: string) => PLACES.find((p) => p.id === id)!

export type Entry = { time: string; text: string; place?: string; mine?: boolean }
export type Day = { value: string; short: string; date: string; name: string; tone: Accent; lead: string; entries: Entry[] }
export const DAYS: Day[] = [
  { value: "fri", short: "Fri", date: "12", name: "Friday", tone: "sky", lead: "Across, and nothing else.", entries: [{ time: "13:40", text: "Boat from Strand harbour", place: "harbour" }, { time: "15:00", text: "Key at The Net Loft", place: "inn" }, { time: "19:00", text: "Soup at the inn, whatever it is" }] },
  { value: "sat", short: "Sat", date: "13", name: "Saturday", tone: "tomato", lead: "Dry until four, they say.", entries: [{ time: "8:15", text: "Bread from Ebb bakery", place: "bakery" }, { time: "9:30", text: "Up The Saddle and down again", place: "hill" }, { time: "15:00", text: "Ness light, be on time", place: "light" }, { time: "20:00", text: "Write the postcards" }] },
  { value: "sun", short: "Sun", date: "14", name: "Sunday", tone: "grass", lead: "Seals, if they feel like it.", entries: [{ time: "10:00", text: "Walk round to Seal bay", place: "camp" }, { time: "18:30", text: "Put the tent up before the wind", place: "camp" }] },
  { value: "mon", short: "Mon", date: "15", name: "Monday", tone: "tangerine", lead: "Home on the last boat.", entries: [{ time: "9:00", text: "One more loaf for the way", place: "bakery" }, { time: "16:20", text: "Boat to the mainland", place: "harbour" }] },
]
export const TODAY = "sat"
export const PACK = ["Waterproofs", "The good torch", "Cash for the bakery", "Stamps", "Plasters"]

export type Pass = { id: string; name: string; line: string; when: string; no: string; stock: "kraft" | "sticky-blue" | "index-card"; stub: string }
export const PASSES: Pass[] = [
  { id: "ferry", name: "Strand to Ulsay", line: "Two people, one tent", when: "Fri 12 June, 13:40", no: "No. 0318", stock: "sticky-blue", stub: "Deck B" },
  { id: "light", name: "Ness light", line: "Admit two", when: "Sat 13 June, 15:00", no: "No. 0042", stock: "kraft", stub: "141 steps" },
  { id: "back", name: "Ulsay to Strand", line: "Two people, one tent", when: "Mon 15 June, 16:20", no: "No. 0407", stock: "index-card", stub: "Deck A" },
]
