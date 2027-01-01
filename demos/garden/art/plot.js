// This garden and what grows in it. Drawn with the pencil engine:
//   node pencil/tools/render.mjs demos/garden/art/plot.js --out demos/garden/art/drawn --names demos/garden/art/plot-names.ts --size 1400
//   node pencil/tools/render.mjs demos/garden/art/plants.js --out demos/garden/art/drawn --names demos/garden/art/plants-names.ts --size 560
// plot: 64 x 64. The boxes of the places in data.ts use the same numbers.
const f = (n) => Math.round(n * 10) / 10
export const BEDS = [[3, 21], [34.6, 20.7], [3.3, 35], [34.3, 35.3], [2.9, 49.3], [34.7, 49]]
const bed = ([x, y], i) => {
  const r = x + 26.4, lean = [0.3, -0.2, 0.2, -0.3, 0.1, 0.3][i]
  return [
    ["p", "brown", `M${f(x + 0.9)} ${y + 2.8} L${f(r - 0.8)} ${f(y + 2.6 + lean)} L${r} ${y + 9.6} L${x} ${y + 9.8} Z`, { shade: 0.9, line: 0.7 }],
    ["s", `M${f(x + 3)} ${f(y + 5)} L${f(x + 11)} ${f(y + 4.8)}`, 0.5], ["s", `M${f(x + 14)} ${f(y + 6)} L${f(x + 23)} ${f(y + 6.2)}`, 0.5],
    ["p", "tan", `M${f(x - 0.5)} ${y + 9.3} L${f(r + 0.5)} ${f(y + 9.1 + lean)} L${f(r + 0.4)} ${f(y + 12.9)} L${f(x - 0.4)} ${f(y + 13.1)} Z`, { shade: 0.5, line: 0.9 }],
    ["p", "brown", `M${f(x - 0.9)} ${y + 8.7} L${f(x + 1.1)} ${y + 8.6} L${f(x + 1)} ${y + 13.4} L${f(x - 0.8)} ${y + 13.5} Z`, { shade: 0.5, line: 0.7 }],
    ["p", "brown", `M${f(r - 1)} ${y + 8.5} L${f(r + 1)} ${y + 8.6} L${f(r + 0.9)} ${y + 13.4} L${f(r - 1.1)} ${y + 13.3} Z`, { shade: 0.5, line: 0.7 }],
  ]
}
const post = (x, h) => ["p", "cream", `M${x} 14 L${f(x + 0.1)} ${h} L${f(x + 1.2)} ${f(h - 1.3)} L${f(x + 2.3)} ${f(h + 0.1)} L${f(x + 2.4)} 14 Z`, { shade: 0.5, line: 0.6 }]
export const garden = {
  plot: { weight: 0.42, tags: ["scene", "topic", "garden", "allotment", "plot"], parts: [
    ...[21.4, 25, 28.6, 32.2, 35.8, 39.4, 43, 57.4, 60.4].map((x, i) => post(x, [5.4, 5, 5.6, 5.1, 5.3, 4.8, 5.5, 5.2, 5.6][i])),
    ["p", "tan", "M20 7.6 L62.6 7.2 L62.7 8.8 L20 9.2 Z", { shade: 0.5, line: 0.5 }],
    ["p", "green", "M1.6 13.4 Q16 11.6 32 12.6 Q50 11.4 62 13 L62.6 62.8 Q40 63.4 1.3 63 Z", { shade: 0.45, line: 0.8 }],
    ["p", "cream", "M30.4 16.6 Q32 16 33.4 16.5 L33.3 62.9 L30.5 63 Z", { shade: 0.5, line: 0.5 }],
    ["p", "cream", "M5 16.9 Q30 16 60 16.6 L60 19.3 Q30 19 5 19.5 Z", { shade: 0.5, line: 0 }],
    ...[[31.9, 24], [31.6, 30], [32.2, 36.6], [31.7, 43], [32, 50], [31.8, 57]].map(([x, y]) => ["s", `M${f(x - 0.9)} ${y} Q${x} ${f(y - 0.7)} ${f(x + 0.9)} ${f(y + 0.1)}`, 0.5]),
    ...BEDS.flatMap(bed),
  ] },
}
