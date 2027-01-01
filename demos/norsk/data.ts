export type Word = { no: string; en: string; picture: string }
export type Lesson = { id: string; name: string; picture: string; words: Word[]; say: string; means: string; spare: string[] }
const w = (no: string, en: string, picture: string): Word => ({ no, en, picture })
/** One stop on the trail: a place, four words with a picture, one sentence to lay out. */
export const LESSONS: Lesson[] = [
  { id: "coffee", name: "A cup of coffee", picture: "steaming-mug", words: [w("kopp", "cup", "steaming-mug"), w("melk", "milk", "milk-carton"), w("brød", "bread", "bread-loaf"), w("ost", "cheese", "cheese-wedge")], say: "Jeg vil ha kaffe med melk", means: "I would like coffee with milk", spare: ["ost", "ikke"] },
  { id: "bus", name: "On the bus", picture: "bus", words: [w("buss", "bus", "bus"), w("trikk", "tram", "tram"), w("koffert", "suitcase", "suitcase"), w("holdeplass", "bus stop", "bus-stop")], say: "Bussen kommer om ti minutter", means: "The bus comes in ten minutes", spare: ["går", "trikken"] },
  { id: "home", name: "At home", picture: "door", words: [w("dør", "door", "door"), w("bord", "table", "table"), w("stol", "chair", "chair"), w("vindu", "window", "window")], say: "Nøkkelen ligger på bordet", means: "The key is on the table", spare: ["stolen", "under"] },
  { id: "animals", name: "Who lives here", picture: "dog", words: [w("hund", "dog", "dog"), w("katt", "cat", "cat"), w("høne", "hen", "hen"), w("hest", "horse", "horse")], say: "Hunden sover under stolen", means: "The dog sleeps under the chair", spare: ["katten", "på"] },
  { id: "harbour", name: "Down at the harbour", picture: "fishing-boat", words: [w("båt", "boat", "fishing-boat"), w("fyr", "lighthouse", "lighthouse"), w("anker", "anchor", "anchor"), w("måke", "gull", "gull-on-a-post")], say: "Båten går klokka ni", means: "The boat leaves at nine", spare: ["ti", "kommer"] },
  { id: "weather", name: "What weather", picture: "rain-cloud", words: [w("regn", "rain", "rain-cloud"), w("sol", "sun", "sun"), w("paraply", "umbrella", "umbrella"), w("fjell", "mountain", "mountain")], say: "Det regner igjen i dag", means: "It is raining again today", spare: ["sol", "ikke"] },
  { id: "cabin", name: "A night at the cabin", picture: "snowy-cabin", words: [w("hytte", "cabin", "snowy-cabin"), w("lykt", "lantern", "lantern"), w("telt", "tent", "tent-at-night"), w("sykkel", "bicycle", "bicycle")], say: "Vi sover på hytta i natt", means: "We sleep at the cabin tonight", spare: ["dag", "under"] },
]
export type Task = { kind: "pick"; word: Word; from: Word[] } | { kind: "match"; pairs: Word[]; right: Word[] } | { kind: "lay"; say: string[]; means: string; picture: string; slips: string[] }
const turn = <T,>(a: T[], by: number) => a.map((_, i) => a[(i * 3 + by) % a.length]) // mixes a list of any length that 3 does not divide
/** Three kinds of question, each a different thing to do with the hand. */
export const tasks = (l: Lesson): Task[] => {
  const say = l.say.split(" "), slips = [...say, ...l.spare]
  return [
    { kind: "pick", word: l.words[1], from: [l.words[2], l.words[1], l.words[0], l.words[3]] },
    { kind: "match", pairs: l.words.slice(0, 3), right: [l.words[2], l.words[0], l.words[1]] },
    { kind: "lay", say, means: l.means, picture: l.picture, slips: slips.length % 3 ? turn(slips, 2) : [...slips.slice(3), ...slips.slice(0, 3)] },
  ]
}
