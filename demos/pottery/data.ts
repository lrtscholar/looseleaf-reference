import type { Accent } from "@/lib/ink/types"

export type ClassId = "wheel" | "hand" | "glaze" | "family"
export interface PotClass { id: ClassId; name: string; kind: string; tone: Accent; art: string; day: number; when: string; hours: string; price: number; left: number; text: string }

/** One accent per kind of class, used for its flag everywhere, and always said in words. */
export const CLASSES: PotClass[] = [
  { id: "wheel", name: "First time on the wheel", kind: "Wheel", tone: "sky", art: "pottery-wheel", day: 4, when: "Thursdays, 18:30", hours: "2½ hours", price: 48, left: 3, text: "Center it, open it, pull it up. You keep the best one." },
  { id: "hand", name: "Bowls without a wheel", kind: "Hand", tone: "grass", art: "clay-lump", day: 6, when: "Saturdays, 10:00", hours: "2 hours", price: 42, left: 5, text: "Pinch, coil and slab. Slower, quieter, good for talking." },
  { id: "glaze", name: "The glaze table", kind: "Glaze", tone: "grape", art: "three-tiles", day: 0, when: "Sundays, 14:00", hours: "2 hours", price: 36, left: 2, text: "Bring a fired pot, or take one off our low shelf, and dip it." },
  { id: "family", name: "Mud for two", kind: "Family", tone: "tangerine", art: "first-mug", day: 3, when: "Wednesdays, 16:00", hours: "1½ hours", price: 30, left: 0, text: "One adult, one child from six up, and a lot of water." },
]
export const classOf = (id: ClassId) => CLASSES.find((c) => c.id === id)!

export const STEPS = [
  { title: "Wedge", art: "clay-lump", when: "Minute one", text: "Press the air out of a lump of clay the size of an orange." },
  { title: "Throw", art: "pottery-wheel", when: "The first hour", text: "Wet hands, slow wheel. The wall comes up on the third try." },
  { title: "Fire", art: "kiln", when: "Days 7 to 9", text: "It dries for a week, then the kiln takes it to 1000 degrees." },
  { title: "Glaze", art: "glazed-bowl", when: "Day 21", text: "We dip it, fire it again, and write to you when it is cool." },
]

export const TEACHERS = [
  { name: "Ines", role: "Wheel, Thursdays", art: "teapot", text: "Has made one teapot a week since 2009. Four of them pour well." },
  { name: "Tomas", role: "Hand, Saturdays", art: "bud-vase", text: "Was a gardener. Still thinks every pot is waiting for a plant." },
  { name: "Wren", role: "Glaze, Sundays", art: "tool-jar", text: "Mixes the glazes and keeps the notebook of what went wrong." },
]

export const FAQ = [
  { q: "I have never touched clay. Is that all right?", a: "Most people in the room have not. The first class starts with how to sit." },
  { q: "What should I wear?", a: "Clothes you do not mind, short nails, and shoes that can take a splash. We have aprons." },
  { q: "When can I take my pot home?", a: "About three weeks later. It has to dry, then go through the kiln twice. We write when it is ready and keep it for two months." },
  { q: "What if my pot breaks in the kiln?", a: "It happens to about one in thirty. You come back and make another, and that evening is on us." },
  { q: "Can I move my booking?", a: "Yes, free, up to two days before. After that the clay is already cut." },
]

export interface Glaze { id: string; name: string; tone: Accent | "photo"; out?: string }
export const GLAZES: Glaze[] = [
  { id: "pond", name: "Pond", tone: "teal" },
  { id: "milk", name: "Milk", tone: "photo" },
  { id: "honey", name: "Honey", tone: "tangerine" },
  { id: "rain", name: "Rain", tone: "sky" },
  { id: "plum", name: "Plum", tone: "grape", out: "mixing more" },
]
export const euro = (n: number) => `€${n}`
export const longDay = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })
