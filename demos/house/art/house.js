// The house this app lives in, and two things the 1,000 pictures do not have. Drawn with pencil/tools/render.mjs:
//   node pencil/tools/render.mjs demos/house/art/house.js --out demos/house/art/drawn --names demos/house/art/names.ts --sheet look.png --size 1100
// The rooms in data.ts use the same numbers, so that a room can be lit, pressed and walked into.
const wall = (color, x, y, x2, y2, shade = 0.25) => ["p", color, `M${x} ${y} L${x2} ${y + 0.1} L${x2 + 0.1} ${y2} L${x - 0.1} ${y2 + 0.1} Z`, { shade, line: 0.5 }]
const floor = (color, x, x2, y) => ["p", color, `M${x} ${y} L${x2} ${y + 0.1} L${x2} ${y + 1.5} L${x} ${y + 1.4} Z`, { shade: 0.5, line: 0.4 }]
const tiles = []
for (let r = 0; r < 4; r++) { const y = 6.6 + r * 4.4, half = (y - 1.6) * 1.27; for (const s of [-1, 1]) tiles.push(["s", `M${(32 + s * (half + 1.2)).toFixed(1)} ${y} L${(32 + s * (half - 3.6)).toFixed(1)} ${(y + 0.3).toFixed(1)}`, 0.35]) }
export const house = {
  cutaway: { weight: 0.42, tags: ["scene", "topic", "house", "rooms"], parts: [
    ["p", "red", "M44.6 3.4 L49.4 3.3 L49.6 17 L44.7 13 Z", { shade: 0.7 }], ["p", "brown", "M43.8 2 L50.2 1.9 L50.3 4 L43.9 4.1 Z", { shade: 0.6 }],
    ["p", "red", "M32 1.4 L62 24.6 L2 24.7 Z", { shade: 0.5 }],
    ["p", "brown", "M4.6 24 L59.5 23.9 L59.7 61.4 L4.4 61.5 Z", { shade: 0.5 }],
    ["p", "cream", "M32 7.4 L51.6 22.4 L12.4 22.5 Z", { shade: 0.2, line: 0.5 }],
    wall("cream", 6, 25.6, 33.6, 42), wall("cream", 35, 25.6, 58.2, 42), wall("cream", 6, 43.6, 27, 60), wall("cream", 28.4, 43.6, 58.2, 60),
    floor("brown", 13.5, 50.5, 21.3), floor("purple", 6, 33.6, 40.7), floor("teal", 35, 58.2, 40.7), floor("moss", 6, 27, 58.7), floor("orange", 28.4, 58.2, 58.7),
    ...tiles, ["ground", 32, 62.2, 30],
  ] },
  thermostat: { weight: 1.1, tags: ["topic", "heating", "warm", "temperature", "degrees"], parts: [
    ["p", "white", "M10 9 Q10.4 5.8 14 5.7 L50.4 5.4 Q54 5.8 54.2 9.2 L54.8 54.6 Q54.4 58.2 50.8 58.4 L13.6 58.6 Q9.8 58.2 9.6 54.6 Z"],
    ["p", "orange", "O32 28.6 17.4"], ["p", "cream", "O32 28.6 11.6", { line: 0.8 }], ["p", "red", "M30 29.6 L41.8 18.4 L34.4 31.8 Z", { shade: 0.3, line: 0.7 }],
    ["s", "M20 52.4 L44 52", 1.4], ["g", "M18.4 24 Q20.4 17.4 26 14.6", 1.7] ] },
  blind: { weight: 1, tags: ["topic", "window", "shade", "curtain", "daylight"], parts: [
    ["p", "brown", "M9 6 L55 5.6 L55.6 58 L8.6 58.4 Z"], ["p", "sky", "M13.4 11 L50.6 10.8 L51 53.4 L13.2 53.8 Z", { shade: 0.3 }], ["p", "yellow", "O41 43 5.4", { shade: 0.2, line: 0.7 }],
    ["p", "cream", "M11 9 L53 8.8 L53.2 17 L10.8 17.3 Z", { shade: 0.5, line: 0.8 }], ["p", "white", "M11.2 17.3 L53 17 L53.3 25.2 L11 25.5 Z", { shade: 0.5, line: 0.8 }], ["p", "cream", "M11.2 25.5 L53 25.2 L53.3 33.6 L11 33.9 Z", { shade: 0.5, line: 0.8 }],
    ["s", "M46.4 33.6 L46.6 45", 1.1], ["p", "red", "O46.6 46.6 2.3", { shade: 0.2, line: 0.8 }] ] },
}
