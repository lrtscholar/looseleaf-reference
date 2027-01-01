import type { Accent } from "@/lib/ink/types"

export type Code = { id: string; name: string; key: string; tone: "blue" | "pink" | "green" | "orange" | "lilac"; flag: Accent; means: string }
export const CODES: Code[] = [
  { id: "signs", name: "Reading signs", key: "1", tone: "blue", flag: "sky", means: "What people look at before they decide." },
  { id: "voice", name: "Whose voice", key: "2", tone: "pink", flag: "bubblegum", means: "Who may say yes, and who has to ask." },
  { id: "home", name: "The ones at home", key: "3", tone: "green", flag: "grass", means: "Families, and what they are told." },
  { id: "tired", name: "Being tired", key: "4", tone: "orange", flag: "tangerine", means: "Tiredness, said or shown." },
  { id: "ritual", name: "Small rituals", key: "5", tone: "lilac", flag: "grape", means: "Things done the same way every time." },
]
export const code = (id: string) => CODES.find((c) => c.id === id)!

export type Talk = { id: string; name: string; who: string; when: string; lines: { ask?: string; say: string[] }[] }
export const TALKS: Talk[] = [
  { id: "marit", name: "Marit, coxswain", who: "22 years on the boat", when: "3 March, boathouse", lines: [
    { ask: "How do you know it is time to go?", say: ["I look at the flag on the chapel first.", "Then I look at Anders, because he looks at the water.", "Nobody says anything for about a minute."] },
    { ask: "And then?", say: ["Then I say it, and it is said.", "Somebody always fills the kettle before we leave.", "It is never drunk, that tea."] },
    { ask: "What do you tell them at home?", say: ["I say back by supper, whatever time it is.", "My daughter stopped believing that when she was nine."] },
  ] },
  { id: "anders", name: "Anders, mechanic", who: "9 years on the boat", when: "4 March, his kitchen", lines: [
    { ask: "Marit says she looks at you.", say: ["Does she?", "I look at the colour behind the island, not at the waves.", "If it is yellow I start the engine before anyone asks."] },
    { ask: "Could you say no?", say: ["On paper, yes.", "I said it once, and we sat there very quietly.", "You learn to say you are tired instead."] },
  ] },
  { id: "ines", name: "Ines, new crew", who: "5 months on the boat", when: "9 March, on the pier", lines: [
    { ask: "What did nobody tell you?", say: ["That you touch the door frame on the way out.", "I did not do it the first time and they waited.", "I sleep with my boots by the bed now.", "My mother phones the shop to ask if the boat is in."] },
  ] },
]
/** Every sentence has an address: talk, turn, sentence. */
export type Line = { id: string; talk: string; text: string }
export const LINES: Line[] = TALKS.flatMap((t) => t.lines.flatMap((l, i) => l.say.map((text, j) => ({ id: `${t.id}-${i}-${j}`, talk: t.id, text }))))
export const START: Record<string, string> = { "marit-0-0": "signs", "marit-0-1": "voice", "marit-1-0": "voice", "marit-1-1": "ritual", "marit-2-0": "home", "anders-0-1": "signs", "anders-1-2": "tired", "ines-0-0": "ritual", "ines-0-3": "home" }
export const MEMO = "Nobody says no. They say they are tired.\nIs that the same thing?"
