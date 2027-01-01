/** Plot 14 as it stands on the morning of Saturday 3 April. Everything people change is in `Saved`. */
export type Kind = "watered" | "picked" | "sowed" | "note" | "done"
export type Who = "You" | "Tariq" | "Maud"
/** `by` is the kind of entry that also finishes the task: writing down "watered" ticks "Water the peas". */
export type Task = { id: string; text: string; why: string; tag: string; by?: Kind; said: string }
export type Later = { text: string; when: string }
export type Entry = { id: string; place: string; kind: Kind; who: Who; day: number; text: string; task?: string }
export type Piece = { picture: string; x: number; w: number; tall: number; flip?: boolean }
export type Place = {
  id: string; name: string; bed?: number; picture: string; detailed?: boolean; box: [number, number, number, number]
  pieces: Piece[]; about: string; facts: [string, string][]; task?: Task; later: Later[]; crop?: string
}

export const TODAY = 3
/** Days of April 2027, and back into March (0 is 31 March). */
export const dayName = (d: number) => (d === TODAY ? "Today" : d === TODAY - 1 ? "Yesterday" : new Date(2027, 3, d).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }))

// left and top of each bed in art/plot.js
const bed = (x: number, y: number, picture: string): Pick<Place, "box" | "picture" | "pieces"> => ({
  box: [x - 1, y - 0.6, 28.5, 14.2], picture,
  pieces: [{ picture, x: x + 0.7, w: 12.6, tall: 1 }, { picture, x: x + 13, w: 12.6, tall: 1, flip: true }],
})

export const PLACES: Place[] = [
  { id: "peas", name: "Peas", bed: 1, ...bed(3, 21, "grow-peas"), crop: "Pea tips",
    about: "Two double rows of Meteor, sown in March and already at the second string.",
    facts: [["Sown", "6 March, by Maud"], ["First pods", "Early June"], ["Sun", "From nine until three"]],
    task: { id: "water-peas", text: "Water the peas", why: "Two cans. No rain since Tuesday.", tag: "Water", by: "watered", said: "Two cans along both rows" },
    later: [{ text: "Tie in the top string", when: "Mid April" }, { text: "Sow a second row, for July", when: "Late April" }] },
  { id: "rhubarb", name: "Rhubarb", bed: 2, ...bed(34.6, 20.7, "grow-rhubarb"), crop: "Rhubarb",
    about: "Two old crowns of Timperley Early. They were here before any of us.",
    facts: [["Planted", "2011, or earlier"], ["Picking", "Until the end of June"], ["Leave", "Half the stalks, always"]],
    task: { id: "pick-rhubarb", text: "Pull the thick stalks", why: "Twist, do not cut. Six or seven are ready.", tag: "Pick", by: "picked", said: "Seven stalks of rhubarb" },
    later: [{ text: "Stop pulling, feed the crowns", when: "End of June" }] },
  { id: "leeks", name: "Leeks", bed: 3, ...bed(3.3, 35, "grow-leeks"), crop: "Leeks",
    about: "The last ten of the winter leeks, Musselburgh. Soup for three houses.",
    facts: [["Planted out", "20 July"], ["Left", "Ten, in one row"], ["After this", "Courgettes"]],
    later: [{ text: "Lift the rest before they flower", when: "By 20 April" }, { text: "Dig in compost for the courgettes", when: "May" }] },
  { id: "onions", name: "Onions", bed: 4, ...bed(34.3, 35.3, "grow-onions"), crop: "Onions",
    about: "Winter onions, red and yellow in turn. They hate weeds more than cold.",
    facts: [["Planted", "9 October, 80 sets"], ["Lift", "Late June, when the tops fall"], ["Water", "Only if it is very dry"]],
    later: [{ text: "Weed between the rows, by hand", when: "Next weekend" }, { text: "Last feed", when: "Mid April" }] },
  { id: "potatoes", name: "Potatoes", bed: 5, ...bed(2.9, 49.3, "grow-potatoes"), crop: "Potatoes",
    about: "First earlies, Swift, in two ridges. The first shoots came up this week.",
    facts: [["Planted", "13 March, by you"], ["Dig", "From early June"], ["Afraid of", "Frost"]],
    task: { id: "cover-potatoes", text: "Cover the shoots", why: "Frost tonight, down to minus one. Fleece is in the shed.", tag: "Cover", said: "Fleece over both ridges" },
    later: [{ text: "Draw the soil up again", when: "When shoots are a hand high" }] },
  { id: "strawberries", name: "Strawberries", bed: 6, ...bed(34.7, 49, "grow-strawberries"), crop: "Strawberries",
    about: "Honeoye, second year, so this is the good one. Twelve plants on straw.",
    facts: [["Planted", "August, the year before last"], ["First fruit", "End of May"], ["Shared", "Four plants each"]],
    later: [{ text: "Net against blackbirds", when: "When the fruit turns" }, { text: "Cut off the runners", when: "June" }] },
  { id: "shed", name: "Shed", picture: "garden-shed", detailed: true, box: [1, 0.4, 20, 19.6], pieces: [{ picture: "garden-shed", x: 1.6, w: 18.6, tall: 197 / 217 }],
    about: "Spade, two forks, both cans, fleece on the top shelf. The key is under the third pot.",
    facts: [["Lock", "4 figures, ask Maud"], ["Running low", "Twine"]], later: [{ text: "Mend the felt on the roof", when: "A dry day in May" }] },
  { id: "compost", name: "Compost", picture: "compost", box: [22, 2.6, 18, 17.4], pieces: [{ picture: "compost", x: 23, w: 15.6, tall: 1 }],
    about: "Warm in the middle, so it is working. Kitchen peelings yes, cooked food no.",
    facts: [["Started", "October"], ["Ready", "About the end of May"]], later: [{ text: "Turn the heap", when: "10 April" }] },
  { id: "butt", name: "Water butt", picture: "rain-barrel", detailed: true, box: [41.6, 0.4, 17.6, 19.6], pieces: [{ picture: "rain-barrel", x: 44, w: 13.4, tall: 214 / 166 }],
    about: "About fourteen cans left. The tap by the gate is on again from Monday.",
    facts: [["Holds", "200 litres"], ["Now", "Two thirds full"]], later: [{ text: "Scrub out the green", when: "When it is empty" }] },
]
export const BEDS = PLACES.filter((p) => p.bed)
export const place = (id: string) => PLACES.find((p) => p.id === id)!
/** The way round: bed 1 to 6, then shed, compost and butt, and back to the peas. */
export const beside = (id: string, by: 1 | -1) => PLACES[(PLACES.findIndex((p) => p.id === id) + by + PLACES.length) % PLACES.length]

export const ENTRIES: Entry[] = [
  { id: "a", place: "strawberries", kind: "watered", who: "Tariq", day: 3, text: "One can, at the roots" },
  { id: "b", place: "onions", kind: "done", who: "Maud", day: 2, text: "Weeded, two buckets" },
  { id: "c", place: "potatoes", kind: "note", who: "Maud", day: 2, text: "First shoots are up!" },
  { id: "d", place: "leeks", kind: "picked", who: "You", day: 1, text: "Six leeks" },
  { id: "e", place: "peas", kind: "watered", who: "Tariq", day: -1, text: "Two cans" },
  { id: "f", place: "rhubarb", kind: "picked", who: "Maud", day: -3, text: "First five stalks" },
  { id: "g", place: "compost", kind: "done", who: "Tariq", day: -4, text: "Turned the heap" },
  { id: "h", place: "strawberries", kind: "done", who: "You", day: -4, text: "Old leaves off, new straw down" },
  { id: "i", place: "butt", kind: "note", who: "Tariq", day: -9, text: "Tap drips. New washer fitted." },
  { id: "j", place: "peas", kind: "done", who: "You", day: -10, text: "Put up the canes" },
  { id: "k", place: "onions", kind: "done", who: "Tariq", day: -12, text: "First feed" },
  { id: "l", place: "potatoes", kind: "sowed", who: "You", day: -18, text: "24 Swift, two ridges" },
  { id: "m", place: "peas", kind: "sowed", who: "Maud", day: -25, text: "Meteor, two double rows" },
]

export type Step = { name: string; picture: string; say: string; need: string; minutes: number; look: string }
/** In this order, because each one makes room for the next. */
export const STEPS: Step[] = [
  { name: "Walk round once", picture: "garden-gate", minutes: 10, need: "Nothing, hands in pockets", say: "Look before you touch anything. What did the winter break, lift or blow over?", look: "Loose boards, a leaning fence, hedgehogs still asleep under leaves." },
  { name: "Rinse the water butt", picture: "rain-barrel", minutes: 20, need: "Stiff brush, one bucket", say: "Let out the last of the old water, brush the sides, and close the tap again.", look: "It should be filling before anything needs watering." },
  { name: "Rake off the old leaves", picture: "rake", minutes: 30, need: "Rake, both sacks", say: "Clear the beds and the path. Leaves go in the sacks, sick ones go home in the bin.", look: "Go gently round the rhubarb. The buds sit just under the soil." },
  { name: "Clean and oil the tools", picture: "oil-can", minutes: 25, need: "Wire brush, oil, an old sock", say: "Brush off the rust, then a drop of oil on every blade and hinge.", look: "Two forks, the spade, the hoe and the shears. The small trowel is Maud's." },
  { name: "Loosen the soil", picture: "hoe", minutes: 40, need: "Hoe and fork", say: "Only the top hand's width, and only if it crumbles. If it sticks to your boots, wait a week.", look: "Put the worms back." },
  { name: "Spread the compost", picture: "wheelbarrow", minutes: 45, need: "Wheelbarrow, shovel", say: "Two barrows on each empty bed, one on the others. Leave it on top, the worms do the rest.", look: "Keep it a hand away from the rhubarb crowns." },
  { name: "Sow the first row", picture: "trowel", minutes: 15, need: "String, trowel, seed tin", say: "Stretch the string, draw a line, and sow radishes. They are up in a week, which is good for morale.", look: "Write the name on a label. We always think we will remember." },
]
export type JobDone = { who: Who; day: number }
export type Saved = { entries: Entry[]; done: Record<string, true>; job: JobDone[] }
export const START: Saved = { entries: ENTRIES, done: {}, job: [{ who: "Maud", day: -5 }, { who: "Tariq", day: -4 }] }
