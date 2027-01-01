import type { Accent } from "@/lib/ink/types"

export type Show = { id: string; name: string; by: string; tone: Accent; about: string }
export const SHOWS: Show[] = [
  { id: "harbour", name: "Harbour Hours", by: "Ida Brandt", tone: "sky", about: "One port, one night, whoever is awake." },
  { id: "small", name: "Small Repairs", by: "Joss and Amal", tone: "tangerine", about: "Two people fix one thing and talk about another." },
  { id: "maps", name: "Bad Maps", by: "Lena Okoro", tone: "grass", about: "What was left off, and who decided." },
  { id: "kitchen", name: "The Back Kitchen", by: "Tomasz Wilk", tone: "tomato", about: "Recipes told by the people who wash up." },
  { id: "moon", name: "Slow Moon", by: "Radio Fen", tone: "grape", about: "Stories to fall asleep to. They do not end." },
]
export const show = (id: string) => SHOWS.find((s) => s.id === id)!

export type Episode = { id: string; show: string; no: number; title: string; date: string; minutes: number; note: string; chapters: [number, string][] }
export const EPISODES: Episode[] = [
  { id: "h41", show: "harbour", no: 41, title: "The night ferry cook", date: "Today", minutes: 38, note: "Soup for ninety in a kitchen that leans.", chapters: [[0, "Casting off"], [7, "Ninety onions"], [18, "A storm, and toast"], [31, "Morning, other side"]] },
  { id: "s12", show: "small", no: 12, title: "A chair with three opinions", date: "Yesterday", minutes: 27, note: "Glue, and why nobody asks for help.", chapters: [[0, "The wobble"], [9, "Glue or screws"], [20, "Sitting down"]] },
  { id: "m8", show: "maps", no: 8, title: "The street that was not there", date: "Yesterday", minutes: 44, note: "A made-up lane that caught a thief.", chapters: [[0, "Trap street"], [15, "In the archive"], [33, "Who walks there now"]] },
  { id: "k30", show: "kitchen", no: 30, title: "Everything in one pan", date: "Monday", minutes: 31, note: "Less washing up, more arguing.", chapters: [[0, "The pan"], [12, "The argument"], [25, "The washing up"]] },
  { id: "h40", show: "harbour", no: 40, title: "Two pilots, one radio", date: "Last week", minutes: 36, note: "They have never met.", chapters: [[0, "Channel twelve"], [14, "Fog"], [29, "Hello"]] },
  { id: "o5", show: "moon", no: 5, title: "A train that forgets the way", date: "Last week", minutes: 52, note: "Nothing happens, gently.", chapters: [[0, "Platform"], [20, "Fields"], [41, "More fields"]] },
  { id: "s11", show: "small", no: 11, title: "The lamp nobody liked", date: "2 weeks ago", minutes: 29, note: "Rewiring, and a wedding present.", chapters: [[0, "The lamp"], [13, "The flex"], [22, "Light"]] },
]
export const episode = (id: string) => EPISODES.find((e) => e.id === id)!
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`
