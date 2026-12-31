import type { Accent } from "@/lib/ink/types"

export type Word = { id: string; word: string; meaning: string; hint: string }
export type Deck = { id: string; name: string; language: string; tone: Accent; words: Word[] }

const deck = (id: string, name: string, language: string, tone: Accent, rows: [string, string, string][]): Deck => ({
  id, name, language, tone, words: rows.map(([word, meaning, hint], i) => ({ id: `${id}-${i}`, word, meaning, hint })),
})

// Kevin Sans has no æ œ ø å ß ¿ ¡, so these words stay clear of them.
export const DECKS: Deck[] = [
  deck("kitchen", "In the kitchen", "French", "tomato", [
    ["la fourchette", "the fork", "La fourchette est à gauche."],
    ["le couteau", "the knife", "Un couteau pour le pain."],
    ["la poêle", "the frying pan", "La poêle est chaude."],
    ["le four", "the oven", "Le gâteau est au four."],
    ["la cuillère", "the spoon", "Une cuillère de miel."],
    ["l'évier", "the sink", "Les tasses sont dans l'évier."],
  ]),
  deck("weather", "The weather", "Spanish", "sky", [
    ["la lluvia", "the rain", "La lluvia no para."],
    ["la niebla", "the fog", "Hay niebla en el puerto."],
    ["el viento", "the wind", "El viento viene del mar."],
    ["la nieve", "the snow", "La nieve cubre el tejado."],
    ["el trueno", "the thunder", "El trueno llegó tarde."],
    ["la sombra", "the shade", "Comemos a la sombra."],
  ]),
  deck("train", "At the station", "Italian", "grass", [
    ["il binario", "the platform", "Il treno parte dal binario tre."],
    ["il biglietto", "the ticket", "Ho perso il biglietto."],
    ["l'orario", "the timetable", "Guarda l'orario, è in ritardo."],
    ["la valigia", "the suitcase", "La valigia è pesante."],
    ["il ritardo", "the delay", "Dieci minuti di ritardo."],
    ["la fermata", "the stop", "Scendo alla prossima fermata."],
  ]),
]

export type Question = { word: Word; options: Word[] }

const shuffled = <T,>(list: readonly T[]) => {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

export const makeQuiz = (d: Deck, n = 5): Question[] =>
  shuffled(d.words).slice(0, n).map((word) => ({ word, options: shuffled([word, ...shuffled(d.words.filter((w) => w !== word)).slice(0, 3)]) }))
