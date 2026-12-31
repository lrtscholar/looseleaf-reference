export type Status = "New" | "Baking" | "Ready" | "Collected" | "Cancelled"
export type Channel = "Counter" | "Café" | "Online"
export type Line = { product: string; qty: number; price: number }
export type Order = { no: number; customer: string; phone: string; channel: Channel; due: number; status: Status; lines: Line[]; note?: string; log: Partial<Record<Status, string>> }
export type StockItem = { id: string; name: string; unit: string; have: number; low: number; full: number; supplier: string; cost: number; ordered?: boolean }

export const STEPS = ["New", "Baking", "Ready", "Collected"] as const satisfies readonly Status[]
export const STATUSES: Status[] = [...STEPS, "Cancelled"]
export const SAY: Record<Status, string> = { New: "Order taken", Baking: "In the oven", Ready: "Boxed, on the shelf", Collected: "Collected", Cancelled: "Cancelled" }
export const NEXT: Partial<Record<Status, Status>> = { New: "Baking", Baking: "Ready", Ready: "Collected" }
/** One accent per channel, used for the flag on an order and the dot in the table. */
export const CHANNEL = { Counter: "sky", "Café": "grape", Online: "grass" } as const

const PRICE = { "Country sourdough": 5.2, "Seeded rye": 4.8, Baguette: 2.4, "Butter croissant": 2.6, "Cinnamon bun": 3.1, "Lemon drizzle": 18, "Birthday sponge": 34 }
const l = (product: keyof typeof PRICE, qty: number): Line => ({ product, qty, price: PRICE[product] })
const at = (...times: string[]) => Object.fromEntries(times.map((t, i) => [STEPS[i], t]))

export const ORDERS: Order[] = [
  { no: 1284, customer: "Ada Moss", phone: "555 0142", channel: "Online", due: 8.5, status: "Collected", lines: [l("Country sourdough", 1), l("Butter croissant", 4)], log: at("Wed 18:02", "05:10", "07:15", "08:24") },
  { no: 1285, customer: "Corner Table", phone: "555 0117", channel: "Café", due: 9, status: "Ready", lines: [l("Country sourdough", 6), l("Baguette", 10), l("Butter croissant", 24)], note: "Crates back tomorrow.", log: at("Wed 14:20", "04:40", "07:50") },
  { no: 1286, customer: "Ben Okafor", phone: "555 0168", channel: "Counter", due: 10, status: "Ready", lines: [l("Seeded rye", 2)], log: at("Wed 16:45", "05:10", "07:30") },
  { no: 1287, customer: "Cleo Hart", phone: "555 0121", channel: "Online", due: 11.5, status: "Baking", lines: [l("Birthday sponge", 1), l("Cinnamon bun", 6)], note: "Write “Happy 7th, Otis”. No nuts.", log: at("Tue 11:08", "07:40") },
  { no: 1288, customer: "Dev Rao", phone: "555 0109", channel: "Counter", due: 12, status: "Baking", lines: [l("Baguette", 3), l("Country sourdough", 1)], log: at("Wed 17:30", "08:05") },
  { no: 1289, customer: "Night Owl Bar", phone: "555 0190", channel: "Café", due: 14, status: "New", lines: [l("Baguette", 18), l("Seeded rye", 4)], log: at("07:12") },
  { no: 1290, customer: "Elin Berg", phone: "555 0133", channel: "Online", due: 15, status: "New", lines: [l("Lemon drizzle", 1)], log: at("07:48") },
  { no: 1291, customer: "Farah Aziz", phone: "555 0155", channel: "Online", due: 16, status: "Cancelled", lines: [l("Cinnamon bun", 12)], log: { New: "Wed 20:15", Cancelled: "07:20" } },
  { no: 1292, customer: "Gus Lindqvist", phone: "555 0171", channel: "Counter", due: 16.5, status: "New", lines: [l("Cinnamon bun", 4), l("Butter croissant", 4)], log: at("08:10") },
]

export const WEEK = [["Fri", 612], ["Sat", 948], ["Sun", 731], ["Mon", 388], ["Tue", 420], ["Wed", 505], ["Thu", 286]].map(([day, sales]) => ({ day, sales }))

/** Tomorrow, Friday 18 September. */
export const BAKE = [
  { product: "Country sourdough", ordered: 14, shop: 22, hint: "Feed the starter by 16:00" },
  { product: "Butter croissant", ordered: 30, shop: 42, hint: "Laminate tonight" },
  { product: "Baguette", ordered: 16, shop: 24, hint: "Poolish by 20:00" },
  { product: "Seeded rye", ordered: 4, shop: 8, hint: "Soak the seeds tonight" },
  { product: "Lemon drizzle", ordered: 2, shop: 1, hint: "Bake at 07:00" },
]

export const STOCK: StockItem[] = [
  { id: "flour", name: "Strong white flour", unit: "kg", have: 18, low: 40, full: 120, supplier: "Hill Mill", cost: 96 },
  { id: "butter", name: "Butter", unit: "kg", have: 3, low: 8, full: 24, supplier: "Fen Dairy", cost: 142.5 },
  { id: "yeast", name: "Fresh yeast", unit: "g", have: 200, low: 500, full: 2000, supplier: "Hill Mill", cost: 11.4 },
  { id: "rye", name: "Rye flour", unit: "kg", have: 32, low: 15, full: 50, supplier: "Hill Mill", cost: 52 },
  { id: "eggs", name: "Eggs", unit: "", have: 210, low: 120, full: 360, supplier: "Fen Dairy", cost: 48 },
  { id: "sugar", name: "Caster sugar", unit: "kg", have: 19, low: 10, full: 30, supplier: "Pantry & Co", cost: 27 },
  { id: "seeds", name: "Mixed seeds", unit: "kg", have: 7, low: 4, full: 12, supplier: "Pantry & Co", cost: 38 },
  { id: "boxes", name: "Cake boxes", unit: "", have: 64, low: 40, full: 150, supplier: "Pantry & Co", cost: 30 },
]

export const total = (o: Order) => o.lines.reduce((s, x) => s + x.qty * x.price, 0)
export const items = (o: Order) => o.lines.reduce((s, x) => s + x.qty, 0)
export const money = (n: number) => n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const clock = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`
export const isLow = (s: StockItem) => s.have < s.low
