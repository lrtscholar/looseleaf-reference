import { WriteOn } from "@/components/extras/write-on"
import type { ArtDef } from "@/lib/ink/art/types"

const POT: ArtDef = { grid: 64, parts: [
  ["f", "tomato", "M21.2 51 L44.6 50.7 L42 60 L24.8 60.2 Z"],
  ["s", "M17.2 45.2 L47 44.8 L46.4 50.2 L18 50.5 Z", 1.05],
  ["s", "M20 50.8 L23 60.4 L41.4 60.2 L44.4 50.6", 1.05],
  ["s", "M32 44.6 C33.2 37 30.4 31 31.8 24 C32.6 19.6 31.6 16 32 12.4", 0.95, { end: "flick" }],
] }
/** Where each leaf leaves the stem, from the bottom up, and which way it points. */
const SPOTS: [number, number, 1 | -1][] = [[32.3, 40, 1], [32, 36.6, -1], [31.4, 31.4, 1], [31.3, 28, -1], [31.8, 23, 1], [32.1, 20, -1], [32, 16.2, 1], [31.9, 14, -1]]
const n = (v: number) => v.toFixed(1)
function leaf([x, y, s]: [number, number, 1 | -1], i: number): ArtDef {
  const k = (1 - i * 0.06) * s, u = 1 - i * 0.06
  const at = (dx: number, dy: number) => `${n(x + dx * k)} ${n(y + dy * u)}`
  return { grid: 64, parts: [
    ["f", "grass", `M${at(2.2, -0.2)} C${at(4.4, -6.6)} ${at(11, -9.4)} ${at(19.4, -8.2)} C${at(17.8, -0.8)} ${at(10.6, 2.6)} ${at(2.2, -0.2)} Z`],
    ["s", `M${at(0.4, 0)} C${at(2.6, -7.8)} ${at(9.8, -11)} ${at(19.4, -9.8)} C${at(17.8, -1.6)} ${at(9.8, 2)} ${at(0.4, 0)} Z`, 1],
    ["s", `M${at(1.6, -0.6)} Q${at(7, -3.2)} ${at(12.6, -6.4)}`, 0.7, { end: "flick" }],
  ] }
}
const LEAVES = SPOTS.map(leaf)
const BLOOM: ArtDef = { grid: 64, parts: [
  ["f", "bubblegum", "M32.6 11.4 C25.8 11.6 23.4 6.6 26.2 2.8 Q29 3.4 30.4 5.4 Q31.4 2.4 33.2 1.2 Q35 2.8 35.6 5.4 Q37.4 3.2 40 3 C42 7.4 39.2 11.6 32.6 11.4 Z"],
  ["s", "M32 12.4 C24.4 12.6 21.8 6.8 24.8 2.2 Q28 2.8 29.4 5 Q30.4 1.8 32.4 0.6 Q34.6 2.2 35.2 5 Q37 2.6 40.2 2.4 C42.4 7.2 39.4 12.6 32 12.4 Z", 1],
] }

/** A pot plant that puts out one leaf for every job done, and flowers when the list is finished. */
export function GrowingPlant({ leaves, bloom, size = 132 }: { leaves: number; bloom: boolean; size?: number }) {
  const layer = "absolute inset-0"
  return (
    <div aria-hidden className="relative shrink-0" style={{ width: size, height: size }}>
      <WriteOn def={POT} size={size} animate={false} className={layer} />
      {LEAVES.slice(0, leaves).map((d, i) => <WriteOn key={i} def={d} size={size} pace={1} delay={0.35} className={layer} />)}
      {bloom ? <WriteOn def={BLOOM} size={size} pace={1.2} delay={0.9} className={layer} /> : null}
    </div>
  )
}
