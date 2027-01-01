import type { IconName } from "@/components/ui/icon"

/** A thing that can be on or off. `x`, `w`: where it stands in the drawing of the house (64 wide). `hang` counts from the ceiling. */
export type Thing = { id: string; picture: string; name: string; x: number; w: number; tall: number; hang?: boolean; light?: boolean; on: boolean; value?: number; range?: [number, number, number]; say: (on: boolean, v: number) => string }
/** Furniture that is only there: it gets its colour when the light is on. */
export type Piece = { picture: string; x: number; w: number; tall: number }
export type Room = { id: string; name: string; box: [number, number, number, number]; floor: number; things: Thing[]; pieces: Piece[]; ways: [string, IconName][] }

const lamp = (on: boolean, v: number) => (on ? `On, ${v}%` : "Off")
const light: [number, number, number] = [10, 100, 10]
/** `box` is left, top, width, height in the same 64 units as art/house.js. `tall` is height divided by width of the picture. */
export const ROOMS: Room[] = [
  { id: "work", name: "Workroom", box: [14, 8, 36, 14.7], floor: 21.6, pieces: [{ picture: "stack-of-books", x: 17.4, w: 4.6, tall: 0.93 }], ways: [["bed", "arrow-down"]], things: [
    { id: "desk", picture: "desk-lamp", name: "Desk lamp", x: 23.6, w: 9.6, tall: 0.87, light: true, on: false, value: 60, range: light, say: lamp },
    { id: "radio", picture: "radio", name: "Radio", x: 35.4, w: 7, tall: 0.95, on: false, say: (on) => (on ? "The late concert" : "Off") } ] },
  { id: "bed", name: "Bedroom", box: [6, 25.6, 27.6, 16.4], floor: 41, pieces: [{ picture: "bed", x: 8, w: 12.4, tall: 0.9 }], ways: [["work", "arrow-up"], ["bath", "arrow-right"], ["kitchen", "arrow-down"]], things: [
    { id: "lava", picture: "lava-lamp", name: "Night lamp", x: 19.6, w: 6.6, tall: 1.06, light: true, on: false, value: 30, range: light, say: lamp },
    { id: "blind", picture: "blind", name: "Blind", x: 25, w: 7.4, tall: 1, hang: true, on: true, value: 60, range: [0, 100, 10], say: (on, v) => (on ? `${v}% down` : "Up") } ] },
  { id: "bath", name: "Bathroom", box: [35, 25.6, 23.2, 16.4], floor: 41, pieces: [{ picture: "bathroom-sink", x: 50, w: 7, tall: 1 }], ways: [["bed", "arrow-left"], ["living", "arrow-down"]], things: [
    { id: "lantern", picture: "paper-lantern", name: "Lantern", x: 49.6, w: 6.4, tall: 1, hang: true, light: true, on: true, value: 80, range: light, say: lamp },
    { id: "tub", picture: "bathtub", name: "Bath", x: 36.2, w: 11.6, tall: 0.92, on: true, value: 38, range: [34, 42, 1], say: (on, v) => (on ? `Filling, ${v} degrees` : "Empty") } ] },
  { id: "kitchen", name: "Kitchen", box: [6, 43.6, 21, 16.4], floor: 59, pieces: [], ways: [["bed", "arrow-up"], ["living", "arrow-right"]], things: [
    { id: "chandelier", picture: "chandelier", name: "Big lamp", x: 12.6, w: 7, tall: 1, hang: true, light: true, on: false, value: 70, range: light, say: lamp },
    { id: "fridge", picture: "fridge", name: "Fridge", x: 7, w: 9, tall: 1.19, on: true, say: (on) => (on ? "The door is open" : "Closed, 4 degrees") },
    { id: "kettle", picture: "kettle", name: "Kettle", x: 18.4, w: 7, tall: 1, on: false, say: (on) => (on ? "Coming to the boil" : "Off") } ] },
  { id: "living", name: "Living room", box: [28.4, 43.6, 29.8, 16.4], floor: 59, pieces: [{ picture: "sofa", x: 30, w: 11, tall: 0.79 }], ways: [["bath", "arrow-up"], ["kitchen", "arrow-left"]], things: [
    { id: "lamp", picture: "floor-lamp", name: "Floor lamp", x: 40, w: 9.6, tall: 1, light: true, on: true, value: 90, range: light, say: lamp },
    { id: "tv", picture: "tv", name: "Television", x: 50, w: 7.4, tall: 1, on: false, say: (on) => (on ? "Fish, with the sound off" : "Off") },
    { id: "heat", picture: "thermostat", name: "Heating", x: 30.4, w: 3.6, tall: 1, hang: true, on: true, value: 20, range: [15, 24, 1], say: (on, v) => (on ? `${v} degrees` : "Off") } ] },
]
export const room = (id: string) => ROOMS.find((r) => r.id === id)!
export const START = Object.fromEntries(ROOMS.flatMap((r) => r.things.map((t) => [t.id, { on: t.on, value: t.value ?? 0 }])))
/** A moment is the whole house set at once. What is not named goes off. */
export const MOMENTS = [
  { id: "leave", name: "Going out", picture: "door", say: "All off. Heating at 16.", on: { heat: 16, blind: 0 } },
  { id: "evening", name: "Evening", picture: "steaming-mug", say: "Warm lamps downstairs.", on: { heat: 21, lamp: 60, chandelier: 40, lava: 30, blind: 100 } },
  { id: "night", name: "Night", picture: "crescent-moon", say: "Only the night lamp.", on: { heat: 17, lava: 10, blind: 100 } },
] as { id: string; name: string; picture: string; say: string; on: Record<string, number> }[]
export type Note = { at: string; text: string; room: string }
export const NOTES: Note[] = [
  { at: "18:42", text: "Fridge door left open", room: "kitchen" }, { at: "18:31", text: "Somebody runs a bath", room: "bath" },
  { at: "17:05", text: "Blind down a little", room: "bed" }, { at: "16:58", text: "Heating up to 20 degrees", room: "living" }, { at: "08:12", text: "Everybody out", room: "living" },
]
