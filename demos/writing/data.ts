import type { Accent } from "@/lib/ink/types"

export const TODAY = new Date(2026, 8, 17)
export const ME = "Ada Moss"

/** One color per subject, the same on flags, dots and tags. */
export const SUBJECTS = { "Light at night": "grape", Moths: "grass", Rivers: "sky", Methods: "tangerine", Birds: "tomato" } as const satisfies Record<string, Accent>
export type Subject = keyof typeof SUBJECTS

export const PEOPLE = {
  "Ada Moss": { initials: "AM", tone: "sky", note: "blue" },
  "Ben Okafor": { initials: "BO", tone: "tangerine", note: "orange" },
  "Cleo Hart": { initials: "CH", tone: "bubblegum", note: "pink" },
} as const
export type Person = keyof typeof PEOPLE

export const STAGES = ["Outline", "Draft", "Co-authors", "Review", "Accepted"] as const
export type Stage = (typeof STAGES)[number]

export type Paper = { id: string; title: string; subject: Subject; authors: string; stage: Stage; since: string; next: string; due?: Date; words: number }
export const PAPERS: Paper[] = [
  { id: "lamps", title: "Fewer moths under white lamps", subject: "Light at night", authors: "Moss, Okafor, Hart", stage: "Co-authors", since: "6 days", next: "Answer the margin comments", due: new Date(2026, 8, 18), words: 842 },
  { id: "silt", title: "What the silt remembers", subject: "Rivers", authors: "Moss, Rao", stage: "Review", since: "9 weeks", next: "Wait for the referees", words: 7410 },
  { id: "counting", title: "Counting what you cannot see", subject: "Methods", authors: "Hart, Moss", stage: "Draft", since: "3 weeks", next: "Finish the worked example", due: new Date(2026, 8, 20), words: 3180 },
  { id: "warblers", title: "Warblers and the last bus", subject: "Birds", authors: "Okafor, Moss", stage: "Outline", since: "2 days", next: "Agree on the question", due: new Date(2026, 9, 1), words: 460 },
  { id: "hawthorn", title: "Hawthorn hedges as moth roads", subject: "Moths", authors: "Moss", stage: "Accepted", since: "yesterday", next: "Check the proofs", due: new Date(2026, 8, 19), words: 6925 },
]

/** A run of text: plain, with a comment on it, with a suggested change, or a reference to a source. */
export type Run = string | { c: string; t: string } | { s: string } | { ref: string }
export type Section = { id: string; title: string; paras: Run[][] }

export const LAMPS: Section[] = [
  { id: "abstract", title: "Abstract", paras: [[
    "Towns are replacing orange street lamps with white ones. ", { s: "s1" }, " We counted moths under 48 lamps in one market town, before and after the change, over two summers. Under white lamps we caught 38% fewer moths, and the loss was greatest close to hedges. Dimming the lamps after midnight brought back about half of it.",
  ]] },
  { id: "introduction", title: "Introduction", paras: [
    ["Most moths fly at night, and most towns are now lit at night. The two facts have lived beside each other for a century, ", { c: "c1", t: "but nobody has asked what happens when the color of the light changes" }, ". Orange sodium lamps give off almost no blue. The white lamps that replace them give off a great deal, and blue is what a moth’s eye is best at seeing ", { ref: "vane" }, "."],
    ["Earlier work compared lit places with dark ones ", { ref: "lind" }, ". That tells us that light matters. It does not tell a council which lamp to buy. We therefore ask a narrower question: when a street changes its lamps and nothing else, what changes in the air around them?"],
    [{ s: "s2" }, " Hedges are where many moths feed and shelter ", { ref: "hollis" }, ", so a lamp beside a hedge has more to disturb."],
  ] },
  { id: "methods", title: "Methods", paras: [
    ["We chose 48 lamps on 12 streets in one market town. Half stood within ten meters of a hedge. In the winter between the two summers the council changed 24 of them from orange to white; ", { c: "c2", t: "the other 24 stayed as they were" }, "."],
    ["Each lamp was visited on nine nights each summer, always between 22:00 and 01:00, never in rain. One person counted every moth that crossed a white sheet in ten minutes, and a second person counted again from a photograph. The two counts agreed on 94% of visits. We follow the counting rules of ", { ref: "pell" }, "."],
  ] },
  { id: "results", title: "Results", paras: [
    ["In the first summer the two groups of lamps did not differ. In the second, lamps that had turned white drew 38% fewer moths than lamps that had stayed orange. Within ten meters of a hedge the difference was 51%; further away it was 22%."],
    ["In August the council dimmed twelve of the white lamps to a third of their strength after midnight. ", { c: "c3", t: "Under these the count recovered by about half" }, ". It recovered within a week, which suggests that the moths had gone elsewhere and had not died."],
  ] },
  { id: "discussion", title: "Discussion", paras: [
    [{ s: "s3" }, " A count under a lamp measures how many moths come to it, and fewer visitors may mean fewer moths or only less interest. The quick recovery after dimming points to the second."],
    ["For a council the advice is plain. Keep white lamps away from hedges where you can, and dim them after midnight where you cannot. Both cost less than replacing the lamps again."],
  ] },
]

const short = (what: string, plan: string): Section[] => [
  { id: "abstract", title: "Abstract", paras: [[what]] },
  { id: "plan", title: "What comes next", paras: [[plan]] },
]
export const TEXTS: Record<string, Section[]> = {
  lamps: LAMPS,
  silt: short("River silt keeps a record of every flood that laid it down. We read ninety years of it from one bend of a lowland river and compare it with the parish flood book.", "The paper is with two referees. Nothing can be changed until they answer."),
  counting: short("Every count misses something. We show how to say how much was missed, using two counters and one evening.", "The worked example needs its second table, and the figures need captions."),
  warblers: short("Reed warblers beside a bus depot sing later than their neighbors a mile away. We ask whether the timetable explains it.", "Agree on the question first: is it the noise, or the light?"),
  hawthorn: short("Moths follow hawthorn hedges between woods as people follow roads. We tracked 210 of them across three farms.", "The proofs have come. They are due back on Saturday."),
}

export type Reply = { by: Person; text: string; when: string }
export type Comment = { id: string; paper: string; by: Person; when: string; text: string; replies: Reply[]; resolved?: boolean }
export const COMMENTS: Comment[] = [
  { id: "c1", paper: "lamps", by: "Ben Okafor", when: "Tue", text: "Too strong. Lind asked it in passing. “Few have asked” is safer.", replies: [] },
  { id: "c2", paper: "lamps", by: "Cleo Hart", when: "Tue", text: "Did we pick which 24 changed, or did the council?", replies: [{ by: "Ada Moss", text: "The council. I will say so.", when: "Wed" }] },
  { id: "c3", paper: "lamps", by: "Ben Okafor", when: "Wed", text: "Twelve lamps is few. Can we give the range here?", replies: [] },
]

export type Suggestion = { id: string; where: string; old: string; now: string; why: string; other: string; state: "open" | "accepted" | "refused" }
export const SUGGESTIONS: Suggestion[] = [
  { id: "s1", where: "Abstract", old: "It is not currently known what the effects of this replacement might be on populations of moths.", now: "Nobody knows what this does to moths.", other: "What this does to moths is still an open question.", why: "Same meaning in 7 words, not 16. Readers decide here whether to go on.", state: "open" },
  { id: "s2", where: "Introduction", old: "It was expected by us that the effect would be larger near hedges.", now: "We expected a larger effect near hedges.", other: "Near hedges, we expected to lose more moths.", why: "“We” did the expecting, so let “we” lead.", state: "open" },
  { id: "s3", where: "Discussion", old: "These results prove that white lamps kill moths.", now: "White lamps draw fewer moths, but we cannot say that they kill them.", other: "Fewer moths came to the white lamps. Whether fewer were alive is a separate question.", why: "Your next sentence says the opposite of “prove”. The count shows visits, not deaths.", state: "open" },
]

export type Source = { id: string; title: string; authors: string; year: number; where: string; tags: Subject[]; cited: number; note: string }
export const SOURCES: Source[] = [
  { id: "vane", title: "What a moth’s eye can see", authors: "Vane and Orr", year: 2019, where: "Journal of Small Wings", tags: ["Moths", "Light at night"], cited: 4, note: "The blue-light curve is in figure 2." },
  { id: "lind", title: "Lit fields, dark fields", authors: "Lind", year: 2014, where: "Night Ecology", tags: ["Light at night"], cited: 6, note: "Compares lit with dark. Mentions lamp color once, on p. 88." },
  { id: "hollis", title: "Life along the hedge", authors: "Hollis, Tran and Bell", year: 2008, where: "Field and Margin", tags: ["Moths"], cited: 3, note: "Best table of who feeds where." },
  { id: "pell", title: "Rules for counting at night", authors: "Pell", year: 2011, where: "Methods in Fieldwork", tags: ["Methods"], cited: 2, note: "Ten minutes, white sheet, two people." },
  { id: "sorley", title: "Ninety years of floods in one bend", authors: "Sorley and Rao", year: 2021, where: "River Letters", tags: ["Rivers"], cited: 5, note: "The core we borrowed is number 14." },
  { id: "quill", title: "Dimming after midnight: a cheap repair", authors: "Quill", year: 2022, where: "Night Ecology", tags: ["Light at night", "Methods"], cited: 1, note: "Not moths but bats. Same idea." },
  { id: "marsh", title: "Song and traffic", authors: "Marsh", year: 2017, where: "The Listening Bird", tags: ["Birds"], cited: 0, note: "Not cited yet. Start of the warbler paper." },
  { id: "eddy", title: "When two counters disagree", authors: "Eddy and Hart", year: 2020, where: "Methods in Fieldwork", tags: ["Methods"], cited: 7, note: "Our formula comes from here." },
]
export const cite = (s: Source) => `${s.authors.replace(/, .* and .*/, " and others")} ${s.year}`
export const day = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })
export const sameDay = (a?: Date, b?: Date) => !!a && !!b && a.toDateString() === b.toDateString()
